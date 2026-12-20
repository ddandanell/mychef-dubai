import { NonCateringVisual } from '@/components/catering/CateringEditorial'
import EditorialHero from './private-chef/EditorialHero'
import { isChefDesignPage } from '@/content/privateChefDesign'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { inquiryHref } from '@/lib/inquiry'
import { Phone, ArrowRight } from 'lucide-react'
import SEO from './SEO'
import TrustSignalStrip from './TrustSignalStrip'
import BlogRelated from './BlogRelated'
import { getSeoContent, type SeoPage, type SeoImage } from '../content/seo'
import { CONTEXTUAL_LINKS, pillarsFor, getPost } from '../content/blogTaxonomy'
import { isParked } from '@/content/parkedUrls'
import BlogFigure from './BlogFigure'
import BlogProse from './blog/BlogProse'
import BlogReadingLink from './blog/BlogReadingLink'

const WHATSAPP_LINK = 'https://wa.me/971551744849'
const SITE = 'https://www.mychef.ae'

declare global {
  interface Window {
    __SEO__?: { path: string; data: SeoPage }
  }
}
// Max in-body contextual links per page, so linking stays natural and un-spammy.
const LINK_BUDGET = 8

interface RenderedBlock {
  heading: string
  paragraphs: string[]
}

/** Heading-locked figures first; leftover images keep the old even-spacing so other posts do not move. */
function placeInlineImages(blocks: RenderedBlock[], inlineImages: SeoImage[]): Map<number, SeoImage> {
  const byIndex = new Map<number, SeoImage>()
  if (inlineImages.length === 0 || blocks.length === 0) return byIndex

  const headingIndex = new Map(blocks.map((b, i) => [b.heading, i]))
  const unplaced: SeoImage[] = []

  for (const image of inlineImages) {
    const locked = image.after_heading ? headingIndex.get(image.after_heading) : undefined
    if (locked !== undefined) byIndex.set(locked, image)
    else unplaced.push(image)
  }

  if (unplaced.length === 0) return byIndex

  const step = Math.max(1, Math.floor(blocks.length / (unplaced.length + 1)))
  let used = -1
  unplaced.forEach((image, i) => {
    let pos = Math.min(blocks.length - 1, (i + 1) * step - 1)
    while (pos < blocks.length && (pos <= used || byIndex.has(pos))) pos += 1
    if (pos >= blocks.length) return
    byIndex.set(pos, image)
    used = pos
  })

  return byIndex
}

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Stable heading id for in-page anchor links (Table of Contents). */
const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60)

// Show a Table of Contents once a post has enough sections to warrant one.
const TOC_MIN_SECTIONS = 4

interface LinkState {
  usedPhrases: Set<string>
  usedUrls: Set<string>
  budget: number
}

/**
 * Turn plain body text into React nodes, linking the FIRST occurrence of each known
 * phrase to its target page. Skips the current page, dedupes by phrase and URL, and
 * respects a page-wide budget so linking reads naturally.
 */
function linkify(text: string, currentPath: string, state: LinkState, keyBase: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let remaining = text
  let part = 0

  while (remaining.length > 0) {
    let best: { index: number; length: number; url: string; phrase: string; matched: string } | null = null

    for (const { phrase, url } of CONTEXTUAL_LINKS) {
      if (state.budget <= 0) break
      if (url === currentPath) continue
      if (state.usedPhrases.has(phrase) || state.usedUrls.has(url)) continue
      const m = new RegExp(`\\b${escapeRegExp(phrase)}\\b`, 'i').exec(remaining)
      if (m && (best === null || m.index < best.index || (m.index === best.index && phrase.length > best.length))) {
        best = { index: m.index, length: phrase.length, url, phrase, matched: m[0] }
      }
    }

    if (!best) {
      nodes.push(remaining)
      break
    }

    if (best.index > 0) nodes.push(remaining.slice(0, best.index))
    nodes.push(
      <Link
        key={`${keyBase}-${part++}`}
        to={best.url}
        className="text-gold underline underline-offset-2 decoration-gold/40 hover:decoration-gold transition-colors"
      >
        {best.matched}
      </Link>,
    )
    state.usedPhrases.add(best.phrase)
    state.usedUrls.add(best.url)
    state.budget -= 1
    remaining = remaining.slice(best.index + best.matched.length)
  }

  return nodes
}

/**
 * The prerender inlines this route's payload as `window.__SEO__` (see
 * scripts/prerender.ts). Reading it synchronously lets the first client render
 * match the prerendered HTML so hydrateRoot adopts it without clearing/rebuilding.
 */
function readInlineSeo(pathname: string): SeoPage | null {
  if (typeof window === 'undefined') return null
  const inline = window.__SEO__
  if (!inline) return null
  const norm = pathname === '/' ? '/' : pathname.replace(/\/$/, '')
  return inline.path === pathname || inline.path === norm ? inline.data : null
}

/**
 * Renders a full, on-brand page from the MYCHEF-BLOCK-MAP handoff for routes that have
 * no bespoke component (the David blog set and the best-catering-companies page). Uses
 * existing design tokens plus the blog imagery, contextual internal links, a related
 * module and Article/FAQ schema. Because these routes are in FULLPAGE_ROUTES, the shared
 * SeoContent/SeoHead injectors skip them, so this component owns the whole page.
 */
export default function HandoffPage({ initialData }: { initialData?: SeoPage } = {}) {
  const { pathname } = useLocation()
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/$/, '')
  const [data, setData] = useState<SeoPage | null>(() => initialData || readInlineSeo(normalizedPath))
  const firstRun = useRef(true)

  useEffect(() => {
    let active = true
    // Keep the inlined copy on the initial route instead of blanking + refetching.
    if (firstRun.current) {
      firstRun.current = false
      if (readInlineSeo(normalizedPath)) return
    }
    setData(null)
    getSeoContent(normalizedPath).then((loaded) => {
      if (active) setData(loaded)
    })
    return () => {
      active = false
    }
  }, [normalizedPath])

  if (!data) return null

  const head = data.head ?? {}
  const heading = head.h1 || head.title || ''
  const opening = data.opening_paragraph?.[0]
  const isBlog = pathname.startsWith('/blog/')

  // SEO title: strip the handoff's trailing brand so the shared <SEO> suffix isn't doubled.
  const seoTitle = (head.title || heading).replace(/\s*\|\s*myCHEF(?:\s+Dubai)?\s*$/i, '')

  const blocks: RenderedBlock[] = [
    ...(data.replace_in_block ?? []).map((b) => ({ heading: b.new_heading, paragraphs: b.new_paragraphs })),
    ...(data.add_block ?? []).map((b) => ({ heading: b.new_heading, paragraphs: b.new_paragraphs })),
  ].filter((b) => Boolean(b.heading) && Array.isArray(b.paragraphs) && b.paragraphs.length > 0)

  // Blog imagery: a hero figure at the top of the article; inline figures follow after_heading when set.
  const images = data.images ?? []
  const heroImage = images.find((im) => im.role === 'hero') ?? null
  const inlineImages = images.filter((im) => im.role !== 'hero')
  const imageAfterBlock = placeInlineImages(blocks, inlineImages)

  // Internal linking: contextual body links share one page-wide budget/state.
  const linkState: LinkState = { usedPhrases: new Set(), usedUrls: new Set(), budget: LINK_BUDGET }
  // Show only the verified service destinations for this guide; never link to itself or a parked page.
  const pillars = pillarsFor(normalizedPath).filter((p) => p.url !== normalizedPath && !isParked(p.url))

  // Table of contents from the H2 headings (unique ids, dedupe collisions).
  const usedIds = new Set<string>()
  const toc = blocks.map((b) => {
    let id = slugify(b.heading) || 'section'
    let n = 2
    while (usedIds.has(id)) id = `${slugify(b.heading)}-${n++}`
    usedIds.add(id)
    return { id, heading: b.heading }
  })
  const showToc = isBlog && toc.length >= TOC_MIN_SECTIONS

  // Structured data: Article + BreadcrumbList. FAQPage only ships on /faq.
  const canonical = `${SITE}${pathname}`
  const graph: Record<string, unknown>[] = []
  if (isBlog) {
    graph.push({
      '@type': 'Article',
      headline: seoTitle,
      description: head.meta_description,
      image: heroImage ? [`${SITE}${heroImage.src}`] : undefined,
      author: { '@type': 'Organization', name: 'myCHEF Dubai', '@id': 'https://www.mychef.ae/#organization' },
      publisher: { '@id': 'https://www.mychef.ae/#organization' },
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
      datePublished: '2026-08-01',
      dateModified: data.updated_at || '2026-08-24',
    })
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
        { '@type': 'ListItem', position: 3, name: seoTitle, item: canonical },
      ],
    })
  }
  const schema = graph.length > 0 ? { '@context': 'https://schema.org', '@graph': graph } : undefined

  return (
    <div>
      <SEO title={seoTitle} description={head.meta_description} canonicalPath={pathname} ogImage={heroImage?.src} schema={schema} />

      {/* Hero */}
      {isChefDesignPage(pathname) ? <EditorialHero eyebrow="MYCHEF · PRACTICAL GUIDES" title={heading} subtitle={opening} image={heroImage?.src} imageAlt={heroImage?.alt} cta={{label:"Explore household plans",href:"/private-chef-dubai/pricing"}} secondaryCta={{label:"Ask myCHEF",href:"/inquiry"}}/> : (<NonCateringVisual><section className="relative bg-black overflow-hidden section-padding pt-32 md:pt-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(200,164,92,0.12)_0%,transparent_60%)]" />
        <div className="relative z-10 container-custom max-w-[900px]">
          <nav className="mb-6">
            <ol className="flex items-center gap-2 font-inter text-body-sm">
              <li><Link to="/" className="text-gray-400 hover:text-gold transition-colors">Home</Link></li>
              <li className="text-gray-400">/</li>
              {isBlog && (
                <>
                  <li><Link to="/blog" className="text-gray-400 hover:text-gold transition-colors">Blog</Link></li>
                  <li className="text-gray-400">/</li>
                </>
              )}
              <li><span className="text-gold">{heading}</span></li>
            </ol>
          </nav>
          <h1 className="font-playfair text-fluid-h1 font-semibold text-white leading-tight mb-6">
            {heading}
          </h1>
          {opening && (
            <p className="font-inter text-body-lg text-gray-400 leading-relaxed max-w-[760px]">
              {opening}
            </p>
          )}
          {normalizedPath === '/best-catering-companies-dubai' && (
            <p className="mt-4 font-inter text-body text-gray-300 leading-relaxed max-w-[760px]">
              When you are ready to book a format rather than compare providers, start with{' '}
              <Link to="/catering-dubai" className="text-gold underline underline-offset-4 hover:text-gold-light">
                catering Dubai
              </Link>
              .
            </p>
          )}
        </div>
      </section></NonCateringVisual>)}

      <TrustSignalStrip />

      {/* Body */}
      <BlogProse className="bg-white section-padding">
        <div className="article-body container-custom max-w-[820px]">
          {heroImage && !isChefDesignPage(pathname) && <NonCateringVisual><BlogFigure image={heroImage} priority /></NonCateringVisual>}

          {pillars.length > 0 && (
            <nav aria-label="Explore the service" className="mb-10 border-y border-gray-200 py-6">
              <span className="font-inter text-caption uppercase tracking-wider text-gold mb-4 block">
                Explore the service
              </span>
              <ul className="flex flex-wrap gap-3">
                {pillars.map((p) => (
                  <li key={p.url}>
                    <Link
                      to={p.url}
                      className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-cream px-4 py-2 font-inter text-body-sm text-black hover:border-gold hover:text-gold transition-colors"
                    >
                      {p.label} <ArrowRight size={14} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {showToc && (
            <nav aria-label="Table of contents" className="mb-12 rounded-2xl border border-gray-200 bg-cream p-6">
              <span className="font-inter text-caption uppercase tracking-wider text-gold mb-4 block">
                On this page
              </span>
              <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-2 list-none">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="font-inter text-body-sm text-gray-600 hover:text-gold transition-colors"
                    >
                      {item.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {blocks.map((block, bi) => {
            const inline = imageAfterBlock.get(bi)
            return (
              <section key={`${block.heading}-${bi}`} className="mb-12">
                <h2 id={toc[bi].id} className="font-playfair text-h2 text-black mb-5 scroll-mt-28">{block.heading}</h2>
                {block.paragraphs.map((p, i) => (
                  <p key={i} className="font-inter text-body-lg text-gray-500 leading-relaxed mb-5">
                    {linkify(p, pathname, linkState, `${bi}-${i}`)}
                  </p>
                ))}
                <BlogReadingLink section={toc[bi].id}/>
                {inline && <BlogFigure image={inline} />}
              </section>
            )
          })}

          {data.references && data.references.length > 0 && (
            <aside className="mb-12 border-l-4 border-gold bg-gray-50 p-6">
              <h2 className="font-playfair text-h4 text-black mb-4">Sources and further reading</h2>
              <ul className="space-y-3 font-inter text-body-sm">
                {data.references.map((source) => (
                  <li key={source.url}>
                    <a href={source.url === '/inquiry' ? inquiryHref(pathname) : source.url} className="text-gold-ink underline underline-offset-4 hover:text-black">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}

        </div>
      </BlogProse>

      {/* Related reading (topic-aware) */}
      {isBlog && getPost(pathname) && <BlogRelated currentSlug={pathname} />}

      {/* CTA */}
      <section className="bg-gradient-to-b from-charcoal to-black section-padding">
        <div className="container-custom max-w-[720px] text-center">
          <h2 className="font-playfair text-h2 text-white mb-4">Plan it with myCHEF</h2>
          <p className="font-inter text-body-lg text-gray-400 mb-8">
            Share your date, guest count and venue. We will review your requirements and prepare a tailored written proposal.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={inquiryHref(pathname)} className="btn-primary">Request a Proposal</Link>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <Phone size={16} className="mr-2" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
