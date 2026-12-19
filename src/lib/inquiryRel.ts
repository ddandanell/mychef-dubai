/** Query-string enquiry URLs are useful for attribution and wasteful as crawl targets. */
export function isInquiryQueryHref(href: string): boolean {
  try {
    const url = new URL(href, 'https://www.mychef.ae')
    return (url.pathname.replace(/\/$/, '') || '/') === '/inquiry' && url.search.length > 1
  } catch {
    return href.startsWith('/inquiry?')
  }
}

export function inquiryLinkRel(href: string, existing?: string): string | undefined {
  if (!isInquiryQueryHref(href)) return existing
  const parts = new Set((existing || '').split(/\s+/).filter(Boolean))
  parts.add('nofollow')
  return [...parts].join(' ')
}
