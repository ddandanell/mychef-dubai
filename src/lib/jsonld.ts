import { getSiloPage } from '@/content/siloMap'
import { pageAuthorityFor } from '@/content/pageAuthority'
import {
  ORGANIZATION_ID,
  ORGANIZATION_SCHEMA,
  WEBSITE_SCHEMA,
  WEBSITE_ID,
} from '@/lib/organizationSchema'
import {
  DUBAI_PLACE_ID,
  PLACE_NODES,
  isCommunitySlug,
  placeId,
  serviceAreaRefs,
} from '@/lib/serviceAreas'

const SITE = 'https://www.mychef.ae'

const BANNED_TYPES = new Set([
  'Event',
  'HowTo',
  'Restaurant',
  'FoodEstablishment',
  'LocalBusiness',
])

/** FAQPage JSON-LD only where the accordion is on the page and the SEO contract lists FAQPage. */
const FAQ_JSONLD_PATHS = new Set([
  '/full-time-private-chef-dubai',
  '/private-chef-dubai/live-in-chef',
  '/private-chef-dubai/live-out-chef',
  '/private-chef-dubai/short-term-chef',
  '/faq',
  '/private-chef-dubai',
  '/private-chef-dubai/pricing',
  '/catering-dubai',
  '/yachts',
  // Seasonal commercial hub: visible 17-question accordion, contract schema[] lists FAQPage.
  '/christmas-catering-dubai',
  // Paid birthday landing: FaqAccordion renders birthdayFaqs on-page and the contract's
  // schema[] for /birthday-catering-dubai lists FAQPage.
  '/birthday-catering-dubai',
  '/events',
  '/wedding-catering-dubai',
  '/about',
  '/catering-packages-dubai',
  '/conference-catering-dubai',
  '/wellness-meal-prep-dubai',
])

function typeList(node: Record<string, unknown>): string[] {
  const t = node['@type']
  if (Array.isArray(t)) return t.filter((x): x is string => typeof x === 'string')
  return typeof t === 'string' ? [t] : []
}

function isFullOrg(node: Record<string, unknown>): boolean {
  const types = typeList(node)
  const orgLike = types.some((t) => t === 'Organization' || t === 'ProfessionalService' || t === 'FoodService')
  return orgLike && Boolean(node.legalName || node.logo || node.address)
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null
  return value as Record<string, unknown>
}

function incomingNodes(schema: unknown): Record<string, unknown>[] {
  const root = asRecord(schema)
  if (!root) return []
  const graph = root['@graph']
  if (Array.isArray(graph)) {
    return graph.map(asRecord).filter((n): n is Record<string, unknown> => Boolean(n))
  }
  return [root]
}

function sanitizeNode(node: Record<string, unknown>, pathname: string): Record<string, unknown> | null {
  const types = typeList(node)
  if (types.some((t) => BANNED_TYPES.has(t))) return null
  if (types.includes('FAQPage')) {
    if (!FAQ_JSONLD_PATHS.has(pathname)) return null
    const entities = Array.isArray(node.mainEntity) ? node.mainEntity : []
    if (!entities.length) return null
  }
  if (isFullOrg(node) && pathname !== '/' && pathname !== '/about') return null

  if (types.includes('AdministrativeArea') && pathname !== '/') return null

  const next: Record<string, unknown> = { ...node }
  delete next['@context']
  delete next.aggregateRating
  delete next.geo

  const provider = asRecord(next.provider)
  if (provider && provider['@id'] === ORGANIZATION_ID && (provider.legalName || provider.logo || provider.address || provider.telephone)) {
    next.provider = { '@id': ORGANIZATION_ID }
  }

  if (types.includes('Service')) {
    next.provider = { '@id': ORGANIZATION_ID }
    const loc = pathname.match(/^\/locations\/([^/]+)$/)
    if (loc && isCommunitySlug(loc[1])) {
      next.areaServed = { '@id': placeId(loc[1]) }
      if (!next['@id']) next['@id'] = `${SITE}${pathname}#service`
    } else {
      const silo = getSiloPage(pathname)
      next.areaServed = serviceAreaRefs(silo?.areas ?? [])
      if (!next['@id']) next['@id'] = `${SITE}${pathname}#service`
    }
  }

  if (types.includes('BreadcrumbList')) {
    const cleaned = namedBreadcrumbItems(next.itemListElement, pathname)
    if (!cleaned.length) return null
    next.itemListElement = cleaned
  }

  return next
}

function crumbName(el: Record<string, unknown>): string {
  if (typeof el.name === 'string' && el.name.trim()) return el.name.trim()
  const item = asRecord(el.item)
  if (item && typeof item.name === 'string' && item.name.trim()) return item.name.trim()
  return ''
}

function crumbUrl(el: Record<string, unknown>): string | undefined {
  if (typeof el.item === 'string' && el.item.trim()) return el.item.trim()
  const item = asRecord(el.item)
  if (!item) return undefined
  const id = item['@id']
  if (typeof id === 'string' && id.trim()) return id.trim()
  if (typeof item.url === 'string' && item.url.trim()) return item.url.trim()
  return undefined
}

function pathFromCrumbUrl(url: string | undefined): string | undefined {
  if (!url) return undefined
  if (url.startsWith(SITE)) {
    const path = url.slice(SITE.length) || '/'
    return path.startsWith('/') ? path : `/${path}`
  }
  if (url.startsWith('/')) return url
  return undefined
}

function nameFromSilo(pathname: string, url: string | undefined): string {
  const silo = getSiloPage(pathname)
  const trail = silo?.breadcrumb ?? []
  if (!trail.length) return ''
  const path = pathFromCrumbUrl(url)
  if (!path) {
    const last = trail[trail.length - 1]
    return last?.label?.trim() || ''
  }
  const match = trail.find((c) => c.url === path)
  return match?.label?.trim() || ''
}

/** Fill missing ListItem names from the contract trail. Only drop a crumb when neither schema nor contract has a name. */
function namedBreadcrumbItems(raw: unknown, pathname = ''): Record<string, unknown>[] {
  if (!Array.isArray(raw)) return []
  const out: Record<string, unknown>[] = []
  for (const entry of raw) {
    const el = asRecord(entry)
    if (!el) continue
    const item = crumbUrl(el)
    const name = crumbName(el) || nameFromSilo(pathname, item)
    if (!name) continue
    const next: Record<string, unknown> = {
      '@type': 'ListItem',
      position: out.length + 1,
      name,
    }
    if (item) next.item = item
    out.push(next)
  }
  return out
}

function breadcrumbFromSilo(items: { url: string; label: string }[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: namedBreadcrumbItems(
      items
        .filter((item) => item.label?.trim())
        .map((item) => ({
          '@type': 'ListItem',
          name: item.label.trim(),
          item: `${SITE}${item.url === '/' ? '/' : item.url}`,
        })),
    ),
  }
}

function hasType(nodes: Record<string, unknown>[], type: string): boolean {
  return nodes.some((n) => typeList(n).includes(type))
}

function normalizePath(pathname: string): string {
  if (!pathname) return '/'
  const clean = pathname.split('?')[0].split('#')[0]
  return clean.length > 1 ? clean.replace(/\/+$/, '') : '/'
}

/**
 * One JSON-LD document per URL.
 * Organisation lives on `/` and `/about` only. FAQPage only on `/faq` and the
 * three hubs that render a matching on-page accordion.
 * Breadcrumbs on every indexable URL except `/`.
 */
export function assemblePageGraph(
  pathname: string,
  incoming: unknown,
  metadata?: { title: string; description: string },
): Record<string, unknown> | undefined {
  const path = normalizePath(pathname)
  const authority = pageAuthorityFor(path)
  const nodes = incomingNodes(incoming)
    .map((n) => sanitizeNode(n, path))
    .filter((n): n is Record<string, unknown> => Boolean(n))
    .filter(n => !(authority?.purpose === 'editorial' && typeList(n).includes('Service')))

  if (path === '/' || path === '/about') {
    if (!hasType(nodes, 'Organization') && !hasType(nodes, 'ProfessionalService')) {
      nodes.unshift(ORGANIZATION_SCHEMA)
    }
  }
  if (path === '/' && !hasType(nodes, 'WebSite')) {
    nodes.push(WEBSITE_SCHEMA)
  }
  if (path === '/' && !nodes.some((n) => n['@id'] === DUBAI_PLACE_ID)) {
    nodes.push(...PLACE_NODES)
  }

  if (path !== '/' && !hasType(nodes, 'BreadcrumbList')) {
    const silo = getSiloPage(path)
    // Imported articles have a visible Home > Blog > Article trail even when
    // they have not yet been added to the historical silo map.
    const article = nodes.find((node) => typeList(node).some(type => type === 'Article' || type === 'BlogPosting'))
    if (path.startsWith('/blog/') && article && typeof article.headline === 'string') {
      nodes.push(breadcrumbFromSilo([
        { url: '/', label: 'Home' },
        { url: '/blog', label: 'Blog' },
        { url: path, label: article.headline },
      ]))
    } else if (silo?.breadcrumb?.length) {
      const crumbs = breadcrumbFromSilo(silo.breadcrumb)
      const items = crumbs.itemListElement
      if (Array.isArray(items) && items.length) nodes.push(crumbs)
    }
  }

  const url = `${SITE}${path}`
  const breadcrumb = nodes.find(node => typeList(node).includes('BreadcrumbList'))
  if (breadcrumb) breadcrumb['@id'] = `${url}#breadcrumb`
  const service = nodes.find(node => typeList(node).includes('Service'))
  if (service) {
    service['@id'] = `${url}#service`
    service.url = url
  }
  const article = nodes.find(node => typeList(node).some(type => type === 'Article' || type === 'BlogPosting'))
  if (article) {
    if (authority?.h1) article.headline = authority.h1
    if (authority?.description) article.description = authority.description
    article['@id'] = `${url}#article`
    article.publisher = { '@id': ORGANIZATION_ID }
    article.mainEntityOfPage = { '@id': `${url}#webpage` }
  }

  // Connect each page to the existing business and website entities. Reuse a
  // page's specific type (CollectionPage, ContactPage, etc.) instead of adding
  // a second competing page object. Prices and reviews are never inferred.
  if (metadata) {
    const pageTypes = new Set(['WebPage', 'AboutPage', 'ContactPage', 'CollectionPage', 'ProfilePage', 'FAQPage'])
    const page = nodes.find(node => typeList(node).some(type => pageTypes.has(type)) && !typeList(node).includes('FAQPage'))
      ?? { '@type': 'WebPage' }
    Object.assign(page, {
      '@id': `${url}#webpage`, url,
      name: metadata.title, description: metadata.description,
      inLanguage: 'en-AE',
      isPartOf: { '@id': WEBSITE_ID },
      publisher: { '@id': ORGANIZATION_ID },
      ...(breadcrumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
      ...(service ? { about: { '@id': `${url}#service` } } : { about: { '@id': ORGANIZATION_ID } }),
      ...(article ? { mainEntity: { '@id': `${url}#article` } } : {}),
    })
    if (!nodes.includes(page)) nodes.push(page)
  }

  if (!nodes.length) return undefined
  return { '@context': 'https://schema.org', '@graph': nodes }
}
