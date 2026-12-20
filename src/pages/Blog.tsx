// KEYWORD LOCK — generated from docs/seo/myCHEF-AE-SEO-STANDARD.json (npm run seo:locks); the contract wins, edit it there.
//   /blog
//     primary:     none (untargeted by decision)
//     subkeywords: none
//   Rule: primary in title, H1, first 100 words and one H2. Subkeywords inside sentences only. Never target another page's primary.
// END KEYWORD LOCK
import { useRef } from 'react'
import { Link, useParams } from 'react-router'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useScrollTrigger } from '@/hooks/useScrollTrigger'
import { ArrowRight, Phone, BookOpen } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import { BLOG_POSTS, BLOG_HUBS, postsInHub } from '../content/blogTaxonomy'
import { SectionLabel } from '../components/system'
import BlogPagination from '@/components/BlogPagination'
import { BLOG_PAGE_COUNT, BLOG_PAGE_SIZE, BLOG_START_HERE, blogPagePath } from '@/content/blogArchive'
import { blogImageDimensions } from '@/lib/blogImages'
import { inquiryHref } from '@/lib/inquiry'


const WHATSAPP_NUMBER = '971551744849'
const WHATSAPP_MESSAGE = encodeURIComponent('Hi myCHEF Dubai, I found your blog and would like to discuss catering (via mychef.ae/blog)')
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`


// Page-2+ descriptions carry the page number so every archive page has a unique
// meta description (audit: duplicate-description on /blog/page/2–10).
const pageDescription = (page: number) =>
  `Page ${page} of the myCHEF Dubai blog: private chef visits, catering guides, published AED prices, and how a dinner or office lunch in Dubai is planned.`

const collectionSchema = {
  '@type': 'CollectionPage',
  name: 'myCHEF Dubai Blog',
  url: 'https://www.mychef.ae/blog',
  description: 'The myCHEF Dubai blog: private chef and catering guides, real prices, menu ideas and the planning detail behind hosting well in Dubai.',
}

const breadcrumbSchema = {
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mychef.ae/' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.mychef.ae/blog' },
  ],
}

const schema = {
  '@context': 'https://schema.org',
  '@graph': [collectionSchema, breadcrumbSchema],
}

export default function Blog() {
  useScrollTrigger()
  const { page: rawPage } = useParams()
  const page = rawPage ? Number(rawPage) : 1
  const valid = Number.isInteger(page) && page >= 1 && page <= BLOG_PAGE_COUNT && (!rawPage || (page > 1 && String(page) === rawPage))
  const current = valid ? page : 1
  const archivePath = blogPagePath(current)
  const posts = BLOG_POSTS.slice((current - 1) * BLOG_PAGE_SIZE, current * BLOG_PAGE_SIZE)
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!containerRef.current) return

    gsap.to('.blog-cta', {
      scrollTrigger: { trigger: '.blog-cta', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
    })
  }, { scope: containerRef })

  if (!valid) return <section className="container-custom py-40 text-black"><SEO title="Blog page not found" canonicalPath="/blog" noindex /><h1>Blog page not found</h1><Link to="/blog">Browse the blog</Link></section>

  return (
    <div ref={containerRef}>
      <SEO
        title={current === 1 ? "Blog | myCHEF" : `Dubai Private Chef & Catering Blog, Page ${current} | myCHEF`}
        description={current === 1 ? "The myCHEF Dubai blog: private chef and catering guides, published prices, and how a night is actually run." : pageDescription(current)}
        canonicalPath={archivePath}
        ogImage="/images/mychef-dubai-blog-hero.webp"
        preloadHero="/images/mychef-dubai-blog-hero.webp"
        schema={current === 1 ? schema : { '@context': 'https://schema.org', '@graph': [
          { ...collectionSchema, name: `myCHEF Dubai Blog – Page ${current}`, url: `https://www.mychef.ae${archivePath}`, description: pageDescription(current) },
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mychef.ae/' },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.mychef.ae/blog' },
            { '@type': 'ListItem', position: 3, name: `Page ${current}`, item: `https://www.mychef.ae${archivePath}` },
          ] },
        ] }}
      />

      {/* ═══════════════ Hero ═══════════════ */}
      <PageHero
        eyebrow="News & Inspiration"
        title={current === 1 ? "Blog" : `Blog – Page ${current}`}
        subtitle={"Practical advice for hosting in Dubai, covering household chefs, event catering, menus and the details to confirm before you book."}
        image="/images/mychef-dubai-blog-hero.webp"
        imageAlt="Private chef evening in a Dubai villa: the host stays seated with guests while the culinary team finishes service"
        imageWidth={1920}
        imageHeight={1080}
        cta={{ label: 'Request a Custom Quote', href: '/inquiry' }}
        secondaryCta={{ label: 'Chat on WhatsApp', href: WHATSAPP_LINK, external: true }}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
        minHeight={current === 1 ? "large" : "medium"}
        overlay="medium"
        imagePosition="center 40%"
      />

      {/* ═══════════════ Browse by Topic ═══════════════ */}
      <section className="bg-cream section-padding border-b border-gray-200">
        <div className="container-custom max-w-[1100px]">
          <div className="text-center mb-12">
            <SectionLabel align="center">Browse by Topic</SectionLabel>
            <h2 className="font-playfair text-h2 text-black">
              Explore Our Guides by Theme
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_HUBS.map((hub) => (
              <Link
                key={hub.slug}
                to={`/blog/topic/${hub.slug}`}
                className="group block bg-white border border-gray-200 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:border-gold"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-playfair text-h4 text-black group-hover:text-gold-ink transition-colors">
                    {hub.title}
                  </h3>
                  <span className="font-inter text-xs text-gray-500">
                    {postsInHub(hub.slug).length}
                  </span>
                </div>
                <p className="font-inter text-body-sm text-gray-600 leading-relaxed mb-4">
                  {hub.description}
                </p>
                <span className="inline-flex items-center gap-1 font-inter text-body-sm uppercase tracking-wider text-gold-ink group-hover:text-gold transition-colors">
                  View topic <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {current === 1 && <section className="bg-white pt-12"><div className="container-custom max-w-[1100px]">
        <h2 className="font-playfair text-h3 text-black mb-5">Start with the essentials</h2>
        <div className="grid gap-4 md:grid-cols-3">{BLOG_START_HERE.map(path => BLOG_POSTS.find(p => p.slug === path)).filter(Boolean).map(post => <Link key={post!.slug} to={post!.slug} className="border border-gray-200 p-5 text-black hover:border-gold"><h3 className="font-playfair text-h4 mb-3">{post!.title}</h3><p className="text-sm text-gray-600">{post!.excerpt}</p></Link>)}</div>
      </div></section>}

      {current === 1 && (
        <section className="bg-cream section-padding border-b border-gray-200" data-blog-archive-index>
          <div className="container-custom max-w-[1100px]">
            <div className="text-center mb-10">
              <SectionLabel align="center">Complete index</SectionLabel>
              <h2 className="font-playfair text-h2 text-black">Every published guide</h2>
              <p className="font-inter text-body text-gray-600 max-w-[640px] mx-auto mt-4">
                Browse the full myCHEF Dubai journal from this page. Each article is linked here so a reader, or a crawler, can reach it without relying only on later archive pages.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-10">
              {BLOG_HUBS.map((hub) => (
                <div key={hub.slug}>
                  <h3 className="font-playfair text-h4 text-black mb-4">{hub.title}</h3>
                  <ul className="space-y-2">
                    {postsInHub(hub.slug).map((post) => (
                      <li key={post.slug}>
                        <Link to={post.slug} className="font-inter text-body-sm text-gray-600 hover:text-gold-ink underline-offset-4 hover:underline">
                          {post.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════ Blog Grid ═══════════════ */}
      <section className="bg-white section-padding">
        <div className="container-custom max-w-[1100px]">
          <div className="text-center mb-12">
            <SectionLabel align="center">Latest Posts</SectionLabel>
            <h2 className="font-playfair text-h2 text-black">
              Insights for Dubai Hosts
            </h2>
          </div>

          <div className="blog-grid grid md:grid-cols-2 gap-8" data-blog-archive>
            {posts.map((post) => (
              <Link
                key={post.slug}
                to={post.slug}
                className="blog-card group block bg-cream border border-gray-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    src={post.image}
                    srcSet={blogImageSrcSet(post.image)}
                    sizes="(min-width: 768px) 530px, calc(100vw - 40px)"
                    alt={(media.pages as Record<string, { hero: { alt: string } }>)[post.slug]?.hero.alt || post.title}
                    width={blogImageDimensions(post.image)?.width ?? 1200}
                    height={blogImageDimensions(post.image)?.height ?? 675}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-inter text-xs uppercase tracking-wider text-gold-ink font-medium">
                      {post.category}
                    </span>
                    <span className="text-gray-300">|</span>
                    <span className="font-inter text-xs text-gray-500">{post.date}</span>
                  </div>
                  <h3 className="font-playfair text-h3 text-black mb-3 group-hover:text-gold-ink transition-colors">
                    {post.title}
                  </h3>
                  <p className="font-inter text-body-sm text-gray-600 leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1 font-inter text-body-sm uppercase tracking-wider text-gold-ink group-hover:text-gold transition-colors">
                    Read More <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <BlogPagination current={current} />
        </div>
      </section>

      {/* ═══════════════ Final CTA ═══════════════ */}
      <section className="blog-cta bg-gradient-to-b from-black to-charcoal py-20 opacity-0 translate-y-8">
        <div className="container-custom text-center">
          <BookOpen size={40} className="text-gold mx-auto mb-6" aria-hidden="true" />
          <h2 className="font-playfair text-h2 text-white mb-4">
            Want a Bespoke Menu?
          </h2>
          <p className="font-inter text-body-lg text-gray-400 max-w-[600px] mx-auto mb-8">
            Whether you are planning a villa dinner, yacht cruise, or corporate event, we will design a menu and service plan tailored to your occasion.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={inquiryHref(archivePath)} className="btn-primary">
              Request My Custom Quote
            </Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Phone size={16} className="mr-2" />
              Chat on WhatsApp
            </a>
          </div>
          <p className="font-inter text-sm text-gray-400 mt-6">
            We typically reply within 15 minutes during business hours.
          </p>
        </div>
      </section>
    </div>
  )
}
import { blogImageSrcSet } from '@/lib/blogImages'

import media from '@/content/blogMedia.json'
