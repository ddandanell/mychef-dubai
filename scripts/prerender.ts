import type { AddressInfo } from "node:net"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import express from "express"
import type { Browser, Page } from "puppeteer"
import { BLOG_ARCHIVE_PATHS } from "../src/content/blogArchive"
import { BLOG_TOPIC_HUB_PATHS } from "../src/content/blogTaxonomy"
import { auditDist } from "./verify-google-brand.ts"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const IS_VERCEL = Boolean(process.env.VERCEL)

const DIST_DIR = path.resolve(__dirname, "../dist")
const SITEMAP_PATH = path.resolve(__dirname, "../dist/sitemap.xml")
// Pristine copy of the Vite SPA shell. Routes are rendered against THIS, not against
// dist/index.html, which the "/" route overwrites part-way through the run.
const SHELL_PATH = path.resolve(__dirname, "../dist/.spa-shell.html")
const FALLBACK_SITEMAP_PATH = path.resolve(__dirname, "../public/sitemap.xml")

const CONCURRENCY = Number(process.env.PRERENDER_CONCURRENCY || 2)
const RENDER_TIMEOUT_MS = 45000
const NAVIGATION_TIMEOUT_MS = 45000

// --- Inline SEO payload (window.__SEO__) ------------------------------------
// HandoffPage fetches its copy in a useEffect, so on the client's first paint it
// renders nothing. Inlining the route's payload lets it seed synchronously and
// paint the same markup the prerender captured. Injected as a plain (non-module)
// <script>, so it runs before the deferred module entry sets up React.
const SEO_ROUTES: Record<string, string> = JSON.parse(
  fs.readFileSync(path.resolve(__dirname, "../src/content/seo/routes.json"), "utf-8"),
)
const SEO_PAGES_DIR = path.resolve(__dirname, "../src/content/seo-pages")
const ROUTES_TSX = path.resolve(__dirname, "../src/routes.tsx")
const VERCEL_JSON = path.resolve(__dirname, "../vercel.json")

/** Static (non-parametric) paths declared in src/routes.tsx, keyed by whether HandoffPage renders them. */
function readRouteTable(): { paths: string[]; handoff: Set<string> } {
  const src = fs.readFileSync(ROUTES_TSX, "utf-8")
  const paths: string[] = []
  const handoff = new Set<string>()
  for (const m of src.matchAll(/\{\s*path:\s*"([^"]+)"\s*,\s*element:\s*<([A-Za-z0-9_]+)/g)) {
    const p = m[1]
    if (p.includes(":") || p.includes("*")) continue
    paths.push(p)
    if (m[2] === "HandoffPage") handoff.add(p)
  }
  return { paths, handoff }
}

const ROUTE_TABLE = readRouteTable()

/** Paths vercel.json 301s away. They must never be rendered — the redirect wins on Vercel, but a stale dist dir is still a smell. */
function redirectSources(): Set<string> {
  try {
    const cfg = JSON.parse(fs.readFileSync(VERCEL_JSON, "utf-8")) as { redirects?: { source: string }[] }
    return new Set((cfg.redirects ?? []).map((r) => r.source).filter((s) => !s.includes(":") && !s.includes("*")))
  } catch {
    return new Set()
  }
}

// Only HandoffPage routes seed from window.__SEO__ (commercial pages stopped
// rendering the digest on 2026-08-26), so only they get the inline payload.
// Everything else would just be ~10-15 KB of dead JSON per page.
function inlineSeoScript(route: string): string {
  if (!ROUTE_TABLE.handoff.has(route)) return ""
  const slug = SEO_ROUTES[route]
  if (!slug) return ""
  const file = path.join(SEO_PAGES_DIR, `${slug}.json`)
  if (!fs.existsSync(file)) return ""
  const full = JSON.parse(fs.readFileSync(file, "utf-8"))
  // Only the fields SeoContent/SeoHead read — keeps the inlined payload small.
  const data = {
    url: full.url,
    updated_at: full.updated_at,
    references: full.references,
    head: full.head,
    opening_paragraph: full.opening_paragraph,
    replace_in_block: full.replace_in_block,
    add_block: full.add_block,
    images: full.images,
    faq: full.faq,
  }
  const json = JSON.stringify({ path: route, data })
    .replace(/</g, "\\u003c")
    .replace(/[\u2028]/g, "\\u2028")
    .replace(/[\u2029]/g, "\\u2029")
  return `<script>window.__SEO__=${json}</script>`
}

// Routes that are deliberately SPA-only (vercel.json rewrites them to index.html).
const SPA_ONLY = new Set(["/thank-you"])

// Parked pages left the sitemap on purpose, and /locations/:slug expands only from the sitemap —
// so without this a parked area page ships as the empty SPA shell and its noindex never reaches
// a crawler that does not run JavaScript. A park has to be a real page saying noindex.
const PARKED_ROUTES: string[] = (() => {
  try {
    const raw = fs.readFileSync(path.resolve(__dirname, "../docs/seo/parked-urls.json"), "utf-8")
    return Object.keys(JSON.parse(raw).urls ?? {})
  } catch {
    return []
  }
})()

/**
 * Return the normalized list of routes to prerender: every URL in sitemap.xml
 * PLUS every static route declared in src/routes.tsx (dynamic expansions such
 * as /locations/:slug only come from the sitemap; /blog/topic/:hub is added
 * from BLOG_TOPIC_HUB_PATHS because those URLs are noindex and off the sitemap;
 * /blog/page/N is added from BLOG_ARCHIVE_PATHS because pagination stays off
 * the sitemap but /blog still links to those archive pages).
 * The union matters: noindex pages (legal pages, the nested private-chef
 * modules, blog topic hubs) are correctly absent from the sitemap but must
 * still ship as real HTML, and a sitemap-only source silently turned them
 * into the empty SPA shell.
 * Root route ("/") is always placed last so it does not overwrite
 * dist/index.html while other routes are still being rendered against the
 * SPA shell.
 */
function readRoutes(): string[] {
  const sitemapPath = fs.existsSync(SITEMAP_PATH)
    ? SITEMAP_PATH
    : FALLBACK_SITEMAP_PATH

  if (!fs.existsSync(sitemapPath)) {
    throw new Error(`sitemap.xml not found at ${SITEMAP_PATH} or ${FALLBACK_SITEMAP_PATH}`)
  }

  const sitemap = fs.readFileSync(sitemapPath, "utf-8")
  const fromSitemap = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)).map((match) => {
    const url = match[1].trim()
    const pathname = new URL(url).pathname
    return pathname === "/" ? "/" : pathname.replace(/\/$/, "")
  })

  const skip = redirectSources()
  const fromRoutes = ROUTE_TABLE.paths.filter((p) => !SPA_ONLY.has(p) && !skip.has(p))
  const extra = fromRoutes.filter((p) => !fromSitemap.includes(p))
  if (extra.length > 0) {
    console.log(`Prerendering ${extra.length} route(s) not in the sitemap (noindex/support pages): ${extra.join(", ")}`)
  }
  const topicExtra = BLOG_TOPIC_HUB_PATHS.filter((p) => !fromSitemap.includes(p) && !skip.has(p))
  if (topicExtra.length > 0) {
    console.log(`Prerendering ${topicExtra.length} noindex blog topic hub(s): ${topicExtra.join(", ")}`)
  }
  const archiveExtra = BLOG_ARCHIVE_PATHS.filter((p) => !fromSitemap.includes(p) && !skip.has(p))
  if (archiveExtra.length > 0) {
    console.log(`Prerendering ${archiveExtra.length} blog archive page(s): ${archiveExtra.join(", ")}`)
  }
  const dropped = fromSitemap.filter((p) => skip.has(p))
  if (dropped.length > 0) {
    console.warn(`WARNING: sitemap still lists redirected path(s), skipping: ${dropped.join(", ")}`)
  }

  // De-duplicate and sort root last. Parked pages are added explicitly: they left the sitemap on
  // purpose, and /locations/:slug expands only from the sitemap, so without this a parked area
  // page would ship as the empty SPA shell and its noindex would never reach a crawler.
  const unique = Array.from(
    new Set([
      ...fromSitemap.filter((p) => !skip.has(p)),
      ...extra,
      ...PARKED_ROUTES.filter((p) => !skip.has(p)),
      ...BLOG_TOPIC_HUB_PATHS.filter((p) => !skip.has(p)),
      ...BLOG_ARCHIVE_PATHS.filter((p) => !skip.has(p)),
    ]),
  )
  return unique.sort((a, b) => (a === "/" ? 1 : b === "/" ? -1 : a.localeCompare(b)))
}

/**
 * Start a tiny static server over the dist directory with SPA fallback.
 */
async function startServer(): Promise<{ server: import("http").Server; url: string }> {
  // Snapshot the shell before anything can overwrite dist/index.html.
  // Always re-copy: a stale snapshot left by a cached build would silently
  // prerender every route against the previous deployment's shell.
  fs.copyFileSync(path.join(DIST_DIR, "index.html"), SHELL_PATH)

  const app = express()

  // Disable caching so Puppeteer always sees the latest files
  app.use((_, res, next) => {
    res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate")
    res.setHeader("Pragma", "no-cache")
    res.setHeader("Expires", "0")
    next()
  })

  // Return empty script for /_vercel/* endpoints so analytics don't error during prerender
  app.get("/_vercel/*", (_req, res) => {
    res.type("application/javascript").send("// vercel mock")
  })

  app.use(express.static(DIST_DIR, { index: false, redirect: false, maxAge: 0 }))

  // SPA fallback: serve the pristine shell snapshot, never the live
  // dist/index.html — that file gets replaced by the prerendered "/" and would
  // otherwise leak the home page's markup into every route rendered after it.
  app.get("*", (req, res) => {
    if (path.extname(req.path) && req.path !== "") {
      res.status(404).end()
      return
    }

    const normalizedPath = req.path === "/" ? "/" : req.path.replace(/\/$/, "")
    const seoScript = inlineSeoScript(normalizedPath)
    if (seoScript) {
      let shell = fs.readFileSync(SHELL_PATH, "utf-8")
      if (shell.includes("</body>")) {
        shell = shell.replace("</body>", `${seoScript}</body>`)
      }
      res.setHeader("Content-Type", "text/html; charset=utf-8")
      res.send(shell)
      return
    }

    // dotfiles: "allow" is REQUIRED — the snapshot is called ".spa-shell.html"
    // and send/express default to dotfiles:"ignore", which 404s every route and
    // makes the whole prerender time out. This is what broke the build on bb0cb3a.
    res.sendFile(SHELL_PATH, {
      dotfiles: "allow",
      headers: { "Cache-Control": "no-store" },
    })
  })

  return new Promise((resolve, reject) => {
    const server = app.listen(0, "127.0.0.1", () => {
      const addr = server.address() as AddressInfo
      resolve({ server, url: `http://127.0.0.1:${addr.port}` })
    })
    server.on("error", reject)
  })
}

/**
 * Render a single route and write the resulting HTML to disk.
 */
/**
 * Launch a browser appropriate for the environment.
 * On Vercel builds we use @sparticuz/chromium, which ships a Chromium binary
 * compiled for Amazon Linux 2 / Lambda build containers. Locally we fall back
 * to the full puppeteer package so devs don't need to manage Chrome manually.
 */
async function launchBrowser(): Promise<Browser> {
  if (IS_VERCEL) {
    const chromium = await import("@sparticuz/chromium")
    const puppeteerCore = await import("puppeteer-core")
    return puppeteerCore.launch({
      args: chromium.default.args,
      executablePath: await chromium.default.executablePath(),
      headless: chromium.default.headless as "shell" | true,
    })
  }

  const puppeteer = await import("puppeteer")
  return puppeteer.launch({
    headless: true,
    timeout: 60000,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-background-timer-throttling",
      "--disable-backgrounding-occluded-windows",
      "--disable-renderer-backgrounding",
    ],
  })
}

/** Keep the last <title> and the last of each named meta — the route's own, not the shell's. */
function dedupeHead(html: string): string {
  const head = html.slice(0, html.indexOf("</head>") + 7)
  if (!head) return html
  let out = head

  // The app rewrites document.title in place, so the FIRST title is this route's and any later
  // one is the shell's leftover. Meta tags are appended instead, so there the LAST is the route's.
  const titles = [...head.matchAll(/<title>.*?<\/title>/g)].map((m) => m[0])
  for (const t of titles.slice(1)) out = out.replace(t, "")

  const named = new Map<string, string[]>()
  for (const m of head.matchAll(/<meta (?:name|property)="([^"]+)"[^>]*>/g)) {
    named.set(m[1], [...(named.get(m[1]) ?? []), m[0]])
  }
  for (const tags of named.values()) {
    for (const tag of tags.slice(0, -1)) out = out.replace(tag, "")
  }

  const canonicals = [...head.matchAll(/<link rel="canonical"[^>]*>/g)].map((m) => m[0])
  for (const c of canonicals.slice(0, -1)) out = out.replace(c, "")

  // Keep route metadata in the static HTML for crawlers, but mark the tags so the
  // client boot can remove this prerendered copy before Helmet creates its live copy.
  // These nodes are plain build output and are not owned by React.
  out = out.replace('<title>', '<title data-prerender-seo="true">')
  out = out.replace(
    /<meta (name|property)="([^"]+)"[^>]*>/g,
    (tag, _attribute, name) =>
      /^(description|robots|application-name|apple-mobile-web-app-title|og:|twitter:)/.test(name)
        ? tag.replace('<meta ', '<meta data-prerender-seo="true" ')
        : tag,
  )
  out = out.replace(
    /<link rel="canonical"/g,
    '<link data-prerender-seo="true" rel="canonical"',
  )

  return out + html.slice(head.length)
}

async function renderHtml(page: Page, baseUrl: string, route: string): Promise<string> {
  const url = `${baseUrl}${route === "/" ? "/" : route}`

  // Build-time rendering must not create production visits, leads or advertising hits.
  await page.evaluateOnNewDocument(() => { window.__MYCHEF_PRERENDER__ = true })

  await page.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: NAVIGATION_TIMEOUT_MS,
  })

  // Wait for React to mount real content and for the document to carry
  // meaningful text. This guards against capturing the empty SPA shell.
  await page.waitForFunction(
    () => {
      const root = document.getElementById("root")
      const title = document.title || ""
      const bodyText = document.body ? document.body.innerText.trim() : ""
      return (
        root !== null &&
        root.childElementCount > 0 &&
        title.length > 5 &&
        bodyText.length > 200
      )
    },
    { timeout: RENDER_TIMEOUT_MS },
  )

  // The expanded chef guides load as route-specific chunks. Wait for their
  // reading sections before saving HTML, so crawlers receive the full copy.
  const chefGuideRoutes: string[] = JSON.parse(fs.readFileSync(
    path.resolve(__dirname, '../src/content/private-chef-expansion/routes.json'), 'utf-8',
  ))
  if (chefGuideRoutes.includes(route)) {
    await page.waitForFunction(() => {
      const guide = document.querySelector('[data-chef-expansion]')
      return guide !== null
        && guide.querySelectorAll('.pc-reading-section').length === 7
        && (guide.textContent || '').length > 5000
    }, { timeout: RENDER_TIMEOUT_MS })
  }

  const cateringRoutes = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../src/content/cateringDesign.json'), 'utf-8'))
  if (route === '/canape-catering-dubai') {
    await page.waitForFunction(() => document.querySelectorAll('[data-canape-card]').length === 50 && document.querySelectorAll('.cn-faq details').length === 20, { timeout: RENDER_TIMEOUT_MS })
  } else if (route !== '/catering-dubai' && cateringRoutes[route]) {
    await page.waitForFunction(() => document.querySelector('[data-catering-expansion]') !== null && document.querySelector('[data-catering-hero]') !== null, { timeout: RENDER_TIMEOUT_MS })
  }

  // Brief pause so GSAP / ScrollTrigger entrance animations can settle
  // before we snapshot the DOM. Without this, elements that animate in
  // (fade/slide) may still be at initial visibility states.
  await new Promise((resolve) => setTimeout(resolve, 500))

  let html = nofollowInquiryQueryLinks(await page.content())

  // Puppeteer fires the fonts stylesheet's onload during prerender, flipping
  // media="print" -> media="all" and re-serializing it as render-blocking.
  // Reset it so the served HTML keeps the non-blocking load (onload re-applies it).
  html = html.replace(
    /(<link[^>]*fonts\.googleapis\.com[^>]*?)\smedia="all"/g,
    '$1 media="print"',
  )

  // The shell snapshot carries the home page's <title> and meta. The app appends this route's
  // own tags after them, so every prerendered page shipped two titles and two robots tags —
  // Google takes the first title and the most restrictive robots, which happened to work and
  // was one edit away from not working. Keep the last of each; that is the page's own.
  html = dedupeHead(html)

  // Give the browser the responsive hero image while it is still parsing the head,
  // rather than waiting until it reaches the image deep in the prerendered body.
  // Target the measured routes; srcset/sizes are copied from the actual
  // high-priority image so mobile does not download the desktop variant.
  const priorityHeroRoutes = new Set([
    '/about', '/bbq-catering-dubai', '/catering-dubai',
    '/breakfast-catering-dubai', '/private-party-catering-dubai',
    '/grazing-table-dubai', '/diwali-catering-dubai', '/corporate',
    '/blog/how-far-ahead-book-caterer-dubai',
  ])
  if (priorityHeroRoutes.has(route)) {
    const hero = [...html.matchAll(/<img\b[^>]*>/g)]
      .map((match) => match[0])
      .find((tag) => /fetchpriority="high"/i.test(tag))
    const attr = (name: string) => hero?.match(new RegExp(`(?:^|\\s)${name}="([^"]+)"`, 'i'))?.[1]
    const src = attr('src')
    if (!src) throw new Error(`Priority hero image missing on ${route}`)
    const srcset = attr('srcset')
    const sizes = attr('sizes')
    const preload = `<link rel="preload" as="image" href="${src}"${srcset ? ` imagesrcset="${srcset}"` : ''}${sizes ? ` imagesizes="${sizes}"` : ''} fetchpriority="high">`
    // Do not add a second preload if a route's own SEO component already made one.
    if (!html.slice(0, html.indexOf('</head>')).includes(`href="${src}"`)) {
      html = html.replace('</head>', `${preload}</head>`)
    }
  }

  // Inline this route's SEO payload (HandoffPage routes only) so the client
  // paints without a fetch round-trip / rebuild. Placed just before </body>,
  // outside #root.
  const seoScript = inlineSeoScript(route)
  if (seoScript && html.includes("</body>")) {
    html = html.replace("</body>", `${seoScript}</body>`)
  }

  return html
}

/** Keep enquiry CTAs usable while asking Google not to crawl 150+ query-string variants. */
function nofollowInquiryQueryLinks(html: string): string {
  return html.replace(/<a\b([^>]*?)>/gi, (full, attrs: string) => {
    const href = attrs.match(/\bhref=(["'])(.*?)\1/i)?.[2]
    if (!href || !/\/inquiry\?/i.test(href)) return full
    if (/\brel=/i.test(attrs)) {
      if (/\bnofollow\b/i.test(attrs)) return full
      return full.replace(/\brel=(["'])(.*?)\1/i, (_match, quote: string, rel: string) => `rel=${quote}${rel} nofollow${quote}`)
    }
    return `<a${attrs} rel="nofollow">`
  })
}

async function renderRoute(
  page: Page,
  baseUrl: string,
  route: string,
): Promise<{ route: string; outPath: string }> {
  try {
    const html = await renderHtml(page, baseUrl, route)

    const outDir = route === "/" ? DIST_DIR : path.join(DIST_DIR, route)
    fs.mkdirSync(outDir, { recursive: true })

    const outPath = path.join(outDir, "index.html")
    // Atomic write so a partially-written file is never served
    const tmpPath = `${outPath}.tmp`
    fs.writeFileSync(tmpPath, html, "utf-8")
    fs.renameSync(tmpPath, outPath)

    return { route, outPath }
  } catch (err) {
    console.error(`Failed route: ${route}`)
    throw err
  }
}

/**
 * Process routes with bounded concurrency.
 */
async function renderRoutes(
  browser: puppeteer.Browser,
  baseUrl: string,
  routes: string[],
): Promise<void> {
  let completed = 0
  const total = routes.length
  const queue = [...routes]

  async function worker(): Promise<void> {
    while (queue.length > 0) {
      const route = queue.shift()!
      let attempts = 0
      while (attempts < 2) {
        attempts++
        const page = await browser.newPage()
        try {
          const result = await renderRoute(page, baseUrl, route)
          completed += 1
          console.log(`[${completed}/${total}] ${result.route} -> ${result.outPath}`)
          break
        } catch (err) {
          if (attempts >= 2) {
            throw err
          }
          console.warn(`[RETRY] Route ${route} failed on attempt 1, retrying...`)
          await new Promise((r) => setTimeout(r, 1000))
        } finally {
          await page.close()
        }
      }
    }
  }

  const workers = Array.from({ length: CONCURRENCY }, () => worker())
  await Promise.all(workers)
}

async function main(): Promise<void> {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error(`dist directory not found at ${DIST_DIR}. Run vite build first.`)
  }

  let routes = readRoutes()
  const filter = process.argv[2]
  if (filter && !filter.startsWith("-")) {
    routes = routes.filter((r) => r === filter || r.includes(filter))
  }
  console.log(`Prerendering ${routes.length} routes from sitemap...`)

  const { server, url } = await startServer()

  const browser = await launchBrowser()

  try {
    // Regex extraction can find URLs inside malformed XML. Validate the actual
    // deployment file with an XML parser before publishing any rendered pages.
    const sitemapCheck = await browser.newPage()
    try {
      const xml = fs.readFileSync(SITEMAP_PATH, "utf8")
      const error = await sitemapCheck.evaluate((source) => {
        const doc = new DOMParser().parseFromString(source, "application/xml")
        const parseError = doc.querySelector("parsererror")
        if (parseError) return parseError.textContent || "Invalid sitemap XML"
        if (doc.documentElement.localName !== "urlset" ||
            doc.documentElement.namespaceURI !== "http://www.sitemaps.org/schemas/sitemap/0.9") {
          return "Expected a sitemap urlset with the standard namespace"
        }
        const entries = Array.from(doc.documentElement.children)
        const urls = entries.map((entry) => entry.querySelector(":scope > loc")?.textContent?.trim())
        if (!entries.length || entries.some((entry) => entry.localName !== "url") ||
            urls.some((value) => !value?.startsWith("https://www.mychef.ae/")) ||
            new Set(urls).size !== urls.length) {
          return "Sitemap has empty, duplicate or invalid URL entries"
        }
        return null
      }, xml)
      if (error) throw new Error(`Sitemap validation failed: ${error}`)
    } finally {
      await sitemapCheck.close()
    }
    await renderRoutes(browser, url, routes)
    const missingArchive = BLOG_ARCHIVE_PATHS.filter((route) => {
      const file = path.join(DIST_DIR, route.replace(/^\//, ""), "index.html")
      return !fs.existsSync(file)
    })
    if (missingArchive.length > 0) {
      throw new Error(`Missing prerendered blog archive page(s): ${missingArchive.join(", ")}`)
    }
    if (BLOG_ARCHIVE_PATHS.length > 0) {
      console.log(`Blog archive HTML present for ${BLOG_ARCHIVE_PATHS.length} page(s).`)
    }
    // SPA shell for the few routes that are deliberately not prerendered
    // (/inquiry, /thank-you, /seo/*). Unknown URLs must NOT hit this file —
    // vercel.json no longer catch-all rewrites, so Vercel serves 404.html.
    const fallbackPath = path.join(DIST_DIR, "fallback.html")
    fs.copyFileSync(SHELL_PATH, fallbackPath)
    console.log(`SPA fallback -> ${fallbackPath}`)

    const notFoundPage = await browser.newPage()
    try {
      const notFoundHtml = await renderHtml(notFoundPage, url, "/__not-found__")
      if (!/noindex/i.test(notFoundHtml) || !/page not found/i.test(notFoundHtml)) {
        throw new Error("404 snapshot missing noindex or Page Not Found")
      }
      const notFoundPath = path.join(DIST_DIR, "404.html")
      const tmpPath = `${notFoundPath}.tmp`
      fs.writeFileSync(tmpPath, notFoundHtml, "utf-8")
      fs.renameSync(tmpPath, notFoundPath)
      console.log(`404.html -> ${notFoundPath}`)
    } catch (err) {
      // public/404.html was already copied into dist by Vite. Keep that stub
      // rather than failing the whole prerender over a missing branded 404.
      console.warn("404.html prerender failed, keeping public/404.html stub:", err)
    } finally {
      await notFoundPage.close()
    }
    console.log("Prerender complete.")
    const brandIssues = auditDist(DIST_DIR)
    if (brandIssues.length) {
      for (const issue of brandIssues) {
        console.error(`GOOGLE BRAND  ${issue.file}  ${issue.problem}`)
      }
      throw new Error(`${brandIssues.length} Google brand issue(s) in prerendered HTML`)
    }
    console.log("Google brand check passed.")
  } finally {
    await browser.close()
    await new Promise<void>((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()))
    })
  }
}

main().catch((error) => {
  console.error("Prerender failed:", error)
  process.exit(1)
})
