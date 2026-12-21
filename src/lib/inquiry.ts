export const LAST_SERVICE_PAGE_KEY = 'mc_last_service_page'

const ACRONYMS = new Set(['bbq', 'vip', 'jbr', 'uae', 'nye', 'dj', 'ceo'])

const FROM_LABELS: Record<string, string> = {
  'catering-calculator': 'Catering calculator enquiry',
  yachts: 'Yacht catering',
  birthday: 'Birthday catering',
  'birthday-private': 'Birthday catering — private brief',
  corporate: 'Corporate catering',
  chef: 'Private chef',
  inquiry: 'Quote request',
  contact: 'Contact page',
}

function titleFromSlug(slug: string): string {
  return slug
    .split(/[-_/]+/)
    .filter(Boolean)
    .map((word) => {
      const lower = word.toLowerCase()
      if (ACRONYMS.has(lower)) return word.toUpperCase()
      return word.charAt(0).toUpperCase() + word.slice(1)
    })
    .join(' ')
}

export function rememberServicePage(pathname: string) {
  const path = pathname.split('?')[0]
  if (!path || path === '/inquiry' || path === '/thank-you' || path === '/seo') return
  try { sessionStorage.setItem(LAST_SERVICE_PAGE_KEY, path) } catch { /* Storage is optional. */ }
}

export function lastServicePage(): string {
  try { return sessionStorage.getItem(LAST_SERVICE_PAGE_KEY) || '' } catch { return '' }
}

function decodeSource(from: string): string {
  const raw = (from || '').trim()
  if (!raw) return ''
  try { return decodeURIComponent(raw).trim() } catch { return raw }
}

function sourceSlug(from: string): string {
  const decoded = decodeSource(from)
  if (!decoded) return ''
  const path = decoded.startsWith('/') ? decoded : `/${decoded}`
  return path.replace(/^\/+|\/+$/g, '')
}

export function serviceLabelFromSource(from: string, chef?: string | null): string {
  if (chef) return `Chef preference: ${chef.replace(/-/g, ' ')}`
  const raw = decodeSource(from)
  if (!raw || raw === '/') return 'Private chef and catering'
  if (FROM_LABELS[raw]) return FROM_LABELS[raw]
  const slug = sourceSlug(raw)
  if (!slug) return 'Private chef and catering'
  if (FROM_LABELS[slug]) return FROM_LABELS[slug]
  return titleFromSlug(slug) || 'Private chef and catering'
}

export function inquiryHref(fromPath?: string, extra?: Record<string, string>): string {
  const params = new URLSearchParams()
  if (fromPath) params.set('from', fromPath)
  if (extra) {
    for (const [key, value] of Object.entries(extra)) {
      if (value) params.set(key, value)
    }
  }
  const query = params.toString()
  return query ? `/inquiry?${query}` : '/inquiry'
}
