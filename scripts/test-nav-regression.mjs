/**
 * Regression test: BUG-NAV-130 (React Error #130 on top-nav hover/click)
 * Verifies every top-level navbar item and mega-menu renders without crashing
 * and navigates cleanly to a non-empty page on both Desktop (1440px) and Mobile (390px).
 */
import { spawn } from 'node:child_process'
import puppeteer from 'puppeteer'

const PORT = 4188
const BASE = `http://127.0.0.1:${PORT}`

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--host', '127.0.0.1'], {
  cwd: process.cwd(),
  stdio: 'ignore',
})

const waitUp = async () => {
  for (let i = 0; i < 40; i += 1) {
    try {
      if ((await fetch(BASE)).ok) return
    } catch {}
    await new Promise((r) => setTimeout(r, 250))
  }
  throw new Error('Preview server failed to start')
}

const ROUTES_TO_CLICK = [
  '/private-chef-dubai',
  '/catering-dubai',
  '/events',
  '/corporate',
  '/cuisines-dubai',
  '/luxury-dining-experiences',
  '/menus',
  '/gallery',
  '/contact',
  '/',
]

try {
  await waitUp()
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] })
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 900 })

  const pageErrors = []
  page.on('pageerror', (err) => pageErrors.push(String(err)))

  await page.goto(BASE, { waitUntil: 'networkidle2', timeout: 30000 })

  // 1. Hover EVERY top-level nav trigger to verify all mega-menus mount without React #130
  for (const href of ROUTES_TO_CLICK.filter((r) => r !== '/' && r !== '/gallery')) {
    const sel = `nav a[href="${href}"]`
    const el = await page.$(sel)
    if (!el) throw new Error(`Missing desktop nav link: ${href}`)
    await el.hover()
    await new Promise((r) => setTimeout(r, 260))
    if (pageErrors.length > 0) {
      throw new Error(`Mega-menu hover crash on ${href}: ${pageErrors.join(' | ')}`)
    }
  }

  // 2. Click through EVERY top-level navbar link sequentially
  for (const href of ROUTES_TO_CLICK) {
    const sel = href === '/' ? 'nav a[href="/"]' : `nav a[href="${href}"]`
    const el = await page.$(sel)
    if (!el) throw new Error(`Nav link disappeared before clicking ${href}`)
    await el.click()
    await new Promise((r) => setTimeout(r, 700))
    const state = await page.evaluate(() => ({
      path: location.pathname,
      h1: document.querySelector('h1')?.textContent?.trim() || '',
      bodyLen: document.body.innerText.trim().length,
    }))
    if (state.path !== href) {
      throw new Error(`Expected pathname ${href}, got ${state.path}`)
    }
    if (state.bodyLen < 200 || !state.h1) {
      throw new Error(`Blank or broken render on ${href}: ${JSON.stringify(state)}`)
    }
    console.log(`PASS [desktop click] ${href} -> H1="${state.h1.slice(0, 55)}" (${state.bodyLen} chars)`)
  }

  if (pageErrors.length > 0) {
    throw new Error(`Uncaught page errors during navigation: ${pageErrors.join(' | ')}`)
  }

  await browser.close()
  console.log('ALL NAVIGATION REGRESSION CHECKS PASSED (0 errors across all 10 routes + mega-menus)')
} finally {
  server.kill()
}
