import { NonCateringVisual } from '@/components/catering/CateringEditorial'
import { inquiryHref } from '@/lib/inquiry'
// KEYWORD LOCK — generated from docs/seo/myCHEF-AE-SEO-STANDARD.json (npm run seo:locks); the contract wins, edit it there.
//   /product-launch-catering-dubai
//     primary:     "product launch catering dubai"
//     subkeywords: "product launch catering dubai price" · "product launch catering dubai cost per person" · "launch party catering dubai" · "product launch catering packages dubai" · "product launch catering menu dubai" · "catering for store opening dubai" · "catering planning checklist"
//   Rule: primary in title, H1, first 100 words and one H2. Subkeywords inside sentences only. Never target another page's primary.
// END KEYWORD LOCK
import { useRef } from 'react'
import { Link } from 'react-router'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useScrollTrigger } from '@/hooks/useScrollTrigger'
import { locationPath } from '@/data/locations'
import { isParked } from '@/content/parkedUrls'
import {
  Wine,
  Newspaper,
  Crown,
  Flame,
  CakeSlice,
  Cpu,
  Car,
  Gem,
  UtensilsCrossed,
  Landmark,
  Sparkles,
  Check,
  Phone,
  ArrowRight,
} from 'lucide-react'
import SEO from '../components/SEO'
import TrustSignalStrip from '../components/TrustSignalStrip'
import LocationStrip from '../components/LocationStrip'
import FaqAccordion from '../components/FaqAccordion'
import { useWhatsAppMessage } from '@/context/WhatsAppMessageContext'
import { SectionLabel } from '../components/system'
import CorporatePackageCompare from '@/components/corporate/CorporatePackageCompare'
import CorporateInventory from '@/components/corporate/CorporateInventory'
import { packagesForOwner } from '@/content/corporatePackages'


const WHATSAPP_NUMBER = '971551744849'
const WHATSAPP_MESSAGE = encodeURIComponent('Hi myCHEF Dubai, I would like to discuss product launch catering in Dubai (via mychef.ae/product-launch-catering-dubai)')
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

/* ────────────────────── Data ────────────────────── */

const launchFormats = [
  {
    icon: Wine,
    title: 'Canapé reception',
    description: 'Standing food guests can hold. Service that can pause for the reveal, then continue. Alcohol only where the venue is licensed and the proposal names it.',
    link: '/canape-catering-dubai',
  },
  {
    icon: Newspaper,
    title: 'Media & Press Lunch',
    description: 'Press hour: canapés or a short lunch, labelled plates, service that can pause for the reveal.',
    link: '/business-lunch-catering-dubai',
  },
  {
    icon: Crown,
    title: 'Investor dinner',
    description: 'A seated table for a known guest list. Courses timed to the conversation. Not a standing reception copied down in size.',
    link: '/luxury-dining-experiences',
  },
  {
    icon: Flame,
    title: 'Live cooking station',
    description: 'Cooking in the room when power, space and venue rules allow it. Quoted as a staffed line, not assumed.',
    link: '/live-cooking-stations-dubai',
  },
  {
    icon: CakeSlice,
    title: 'Dessert and coffee close',
    description: 'A sweet canapé and coffee if the hour needs a close. Brand colour on napkins if you send a brief.',
    link: '/dessert-table-catering-dubai',
  },
]

const industries = [
  { icon: Cpu, name: 'Technology & Startups' },
  { icon: Car, name: 'Automotive' },
  { icon: Gem, name: 'Fashion & Luxury Retail' },
  { icon: UtensilsCrossed, name: 'F&B and Hospitality' },
  { icon: Landmark, name: 'Finance & Real Estate' },
  { icon: Sparkles, name: 'Wellness & Beauty' },
]

const planningChecklist = [
  'Menu aligned with brand identity',
  'Dietary and cultural requirements',
  'Timed service around speeches / reveals',
  'Branded presentation and linens',
  'Photographer-friendly plating',
  'Dedicated event captain',
]

const includedItems = [
  { title: 'Menu written for the room', description: 'Canapés, a short lunch or a dessert close, planned around the reveal, the headcount and the venue rules.' },
  { title: 'Chef and service staff', description: 'People in the room sized to the format. Drop-off is food only. Staffed service is quoted as its own line.' },
  { title: 'Drinks as agreed', description: 'Soft drinks as standard. Alcohol only where the venue is licensed and it is named in the proposal.' },
  { title: 'Service that can pause', description: 'Food holds for speeches and the reveal, then continues so guests keep moving around the product.' },
  { title: 'Tableware for the format', description: 'Crockery, glass and napkins for the chosen service. Unusual hire is a separate line.' },
  { title: 'Setup, service and clear-down', description: 'The team builds, serves and packs down. Your staff stay with guests.' },
]

const galleryImages = [
  { src: '/images/canape-catering-dubai-hero.webp', alt: 'Canapé reception at a Dubai product launch event' },
  { src: '/images/corporate-catering-dubai-hero.webp', alt: 'Corporate launch catering in Dubai' },
  { src: '/images/live-cooking-stations-dubai-hero.webp', alt: 'Live cooking station theatre at a Dubai media event' },
  { src: '/images/cocktail-party-catering-dubai-hero.webp', alt: 'Drinks service for a brand launch in Dubai' },
  { src: '/images/dessert-table-catering-dubai-hero.webp', alt: 'Branded dessert display for a product launch' },
  { src: '/images/events-catering-dubai-hero.webp', alt: 'Product launch catering setup in Dubai' },
]

const locations = [
  { name: 'DIFC', slug: 'difc' },
  { name: 'Business Bay', slug: 'business-bay' },
  { name: 'Downtown Dubai', slug: 'downtown-dubai' },
  { name: 'Dubai Marina', slug: 'dubai-marina' },
  { name: 'DWTC', slug: 'dwtc' },
  { name: 'Palm Jumeirah', slug: 'palm-jumeirah' },
  { name: 'JBR', slug: 'jbr' },
  { name: 'Jumeirah', slug: 'jumeirah' },
  { name: 'Dubai Hills', slug: 'dubai-hills' },
  { name: 'Bluewaters Island', slug: 'bluewaters-island' },
  { name: 'Emirates Hills', slug: 'emirates-hills' },
  { name: 'Dubai Creek Harbour', slug: 'dubai-creek-harbour' },
]

// Only areas whose page is live: an area whose page is parked is still served, it just
// does not get a link to a page Google has been asked to forget.
const liveLocations = locations.filter((l) => !isParked(locationPath(l.slug)))


const faqs = [
  {
    q: 'Do you cater small product launches in Dubai?',
    a: 'Yes. A press preview for a small room is a normal booking. The menu and staff are sized to the guest list, not copied from a ballroom template.',
  },
  {
    q: 'Can the menu reflect our brand or product theme?',
    a: 'Colour, napkins and named dishes can follow a brief you send. That is quoted as part of the event, not assumed.',
  },
  {
    q: 'Do you provide service staff and bartenders?',
    a: 'Staffed service is quoted when you need people in the room. Bartenders and alcohol only where the venue is licensed and the proposal names them. Drop-off is food and layout only.',
  },
  {
    q: 'How far in advance should I book launch catering?',
    a: 'Send the date, venue, headcount and reveal time as soon as you have them. We typically reply within 15 minutes during business hours. Larger rooms need venue access checked before the menu is final.',
  },
  {
    q: 'Can you cater at venues, showrooms, or offices?',
    a: 'Yes. Offices, showrooms, hotels and partner venues across Dubai. We work to the venue’s access rules. Yacht hire stays with you; we cater the boat if you arrange it.',
  },
]

const relatedServices = [
  {
    title: 'Corporate Event Catering',
    description: 'fully-coordinated catering for conferences, galas, and company milestones across Dubai.',
    image: '/images/corporate-catering-dubai-hero.webp',
    link: '/corporate-event-catering-dubai',
  },
  {
    title: 'Conference Catering',
    description: 'Professional delegate dining, coffee breaks, and working lunches for large-scale conferences.',
    image: '/images/office-catering-dubai-hero.webp',
    link: '/conference-catering-dubai',
  },
]

const faqSchema = {
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

const serviceSchema = {
  '@type': 'Service',
  name: 'Product Launch Catering Dubai',
  serviceType: 'Catering Service',
  provider: {
    '@type': 'Organization',
    '@id': 'https://www.mychef.ae/#organization',
    name: 'myCHEF',
    url: 'https://www.mychef.ae',
    telephone: '+971-55-174-4849',
    areaServed: 'Dubai, UAE',
  },
  areaServed: 'Dubai, UAE',
}

const breadcrumbSchema = {
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mychef.ae/' },
    { '@type': 'ListItem', position: 2, name: 'Product Launch Catering Dubai', item: 'https://www.mychef.ae/product-launch-catering-dubai' },
  ],
}

const schema = {
  '@context': 'https://schema.org',
  '@graph': [serviceSchema, faqSchema, breadcrumbSchema],
}

/* ────────────────────── Component ────────────────────── */

const PAGE_WHATSAPP_MESSAGE = "Hi myCHEF Dubai, I'm interested in product launch catering in Dubai. Date: __ Guests: __ Area: __"
export default function ProductLaunchCatering() {
  useScrollTrigger()
  useWhatsAppMessage(PAGE_WHATSAPP_MESSAGE)
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!containerRef.current) return

    gsap.to('.plc-hero-h1', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
    gsap.to('.plc-hero-sub', { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: 'power3.out' })
    gsap.to('.plc-hero-cta', { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, delay: 0.6, ease: 'power3.out' })

    gsap.to('.plc-fmt-card', {
      scrollTrigger: { trigger: '.plc-fmt-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
    })

    gsap.to('.plc-ind-item', {
      scrollTrigger: { trigger: '.plc-ind-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.plc-check-item', {
      scrollTrigger: { trigger: '.plc-check-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, x: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.plc-inc-item', {
      scrollTrigger: { trigger: '.plc-inc-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, x: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.plc-gallery-img', {
      scrollTrigger: { trigger: '.plc-gallery', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, scale: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out',
    })

    gsap.to('.plc-faq-item', {
      scrollTrigger: { trigger: '.plc-faq', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.plc-loc-item', {
      scrollTrigger: { trigger: '.plc-loc-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, duration: 0.5, stagger: 0.04, ease: 'power3.out',
    })

    gsap.to('.plc-rel-card', {
      scrollTrigger: { trigger: '.plc-rel-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
    })

    gsap.to('.plc-cta', {
      scrollTrigger: { trigger: '.plc-cta', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
    })
  }, { scope: containerRef })

  return (
    <div ref={containerRef}>
      <SEO
        title="Product Launch Catering Dubai | Media & Press | myCHEF"
        description="Product launch catering Dubai: canapé receptions from AED 150 per person, timed to the reveal. Itemised quote."
        canonicalPath="/product-launch-catering-dubai"
        ogImage="/images/product-launch-catering-dubai-hero.webp"
        hideSiteName
        schema={schema}
      />

      {/* ═══════════════ Section 1: Hero ═══════════════ */}
      <NonCateringVisual><section className="relative min-h-[85dvh] md:min-h-[100dvh] flex items-center justify-center bg-black overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed max-lg:bg-scroll"
          style={{ backgroundImage: 'url(/images/product-launch-catering-dubai-hero.webp)' }}
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 container-custom text-center max-w-[800px] py-20">
          <nav className="mb-6 opacity-0 translate-y-4 plc-hero-h1">
            <ol className="flex items-center justify-center gap-2 font-inter text-body-sm">
              <li><Link to="/" className="text-gray-400 hover:text-gold transition-colors">Home</Link></li>
              <li className="text-gray-400">/</li>
              <li><span className="text-gold">Product Launch Catering Dubai</span></li>
            </ol>
          </nav>

          <h1 className="font-playfair text-fluid-h1 font-semibold text-white leading-tight mb-6 opacity-0 translate-y-10 plc-hero-h1">
            Product Launch Catering Dubai
          </h1>
          <p className="font-inter text-lg text-white/90 max-w-[640px] mx-auto mb-8 leading-relaxed opacity-0 translate-y-5 plc-hero-sub">
            Product launch catering with canapés and service planned around your reveal. Receptions start from AED 150 per person, with timings adapted to speeches, demonstrations and guest conversations.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={inquiryHref('/product-launch-catering-dubai')} className="btn-primary opacity-0 translate-y-4 plc-hero-cta">Request a corporate catering quote</Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary opacity-0 translate-y-4 plc-hero-cta"
            >
              <Phone size={16} className="mr-2" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section></NonCateringVisual>

      <TrustSignalStrip variant="dark" />

      {/* ═══════════════ Section 2: Opening ═══════════════ */}
      <section className="bg-white section-padding">
        <div className="container-custom max-w-[820px] text-center">
          <SectionLabel align="center">B2B EVENT CATERING</SectionLabel>
          <h2 className="font-playfair text-h2 text-black mb-6">
            Product launch catering Dubai, timed to the reveal
          </h2>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed mb-5">
            Product launch catering in Dubai keeps guests comfortably hosted while your product takes focus. Canapé receptions start from AED 150 per person, with service paused or resumed around the reveal, speeches and demonstrations.
          </p>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed mb-5">
            From investor rooms in DIFC to larger unveilings in Downtown Dubai, menus are planned for the tone of the event: canapés, a press lunch, or a dessert station. Dietary notes are labelled. Presentation is considered, without competing with the product.
          </p>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed">
            Explore our launch formats below, or see how we support wider <Link to="/corporate" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">corporate catering in Dubai</Link>, <Link to="/catering-dubai" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">luxury catering</Link>, <Link to="/corporate-event-catering-dubai" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">corporate event catering</Link>, and <Link to="/canape-catering-dubai" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">canapé catering</Link>.
          </p>
        </div>
      </section>


      <section className="bg-cream section-padding">
        <div className="container-custom">
          <CorporatePackageCompare
            packages={packagesForOwner('/product-launch-catering-dubai')}
            heading="Launch receptions"
            intro="Canapé receptions start from AED 150 per person. Food pauses for the reveal."
          />
        </div>
      </section>

      <CorporateInventory path="/product-launch-catering-dubai" quoteHref="/inquiry" />


      {/* ═══════════════ Section 3: Formats ═══════════════ */}
      <section className="bg-black section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <SectionLabel align="center" tone="dark">LAUNCH CATERING FORMATS</SectionLabel>
            <h2 className="font-playfair text-h2 text-white">
              Formats Built for Unveilings
            </h2>
          </div>

          <div className="plc-fmt-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {launchFormats.map((fmt, i) => {
              const Icon = fmt.icon
              return (
                <Link
                  key={i}
                  to={fmt.link}
                  className="plc-fmt-card group bg-charcoal p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] opacity-0 translate-y-12"
                >
                  <Icon size={36} className="text-gold mb-4" />
                  <h3 className="font-playfair text-h3 text-white mb-3">{fmt.title}</h3>
                  <p className="font-inter text-body-sm text-gray-400 leading-relaxed mb-4">
                    {fmt.description}
                  </p>
                  <span className="inline-flex items-center gap-1 font-inter text-body-sm uppercase tracking-wider text-gold group-hover:text-gold-light transition-colors">
                    Learn More <ArrowRight size={14} />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 4: Industries ═══════════════ */}
      <section className="bg-black section-padding pt-0">
        <div className="container-custom">
          <div className="text-center mb-12">
            <SectionLabel align="center" tone="dark">INDUSTRIES WE SERVE</SectionLabel>
            <h2 className="font-playfair text-h2 text-white">
              Catering for different launch settings
            </h2>
          </div>

          <div className="plc-ind-grid grid grid-cols-2 md:grid-cols-3 gap-6">
            {industries.map((ind, i) => {
              const Icon = ind.icon
              return (
                <div key={i} className="plc-ind-item bg-charcoal p-6 opacity-0 translate-y-10">
                  <Icon size={32} className="text-gold mb-4" />
                  <h3 className="font-playfair text-h4 text-white">{ind.name}</h3>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 5: Planning Checklist ═══════════════ */}
      <section className="bg-cream section-padding">
        <div className="container-custom max-w-[1000px]">
          <h2 className="font-playfair text-h2 text-black text-center mb-12">
            Launch Catering Planning Checklist
          </h2>

          <div className="plc-check-grid grid md:grid-cols-2 gap-6">
            {planningChecklist.map((item, i) => (
              <div key={i} className="plc-check-item flex gap-3 opacity-0 -translate-x-5">
                <Check size={20} className="text-gold-ink flex-shrink-0 mt-0.5" />
                <p className="font-inter text-body-lg text-black">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 6: What's Included ═══════════════ */}
      <section className="bg-white section-padding">
        <div className="container-custom max-w-[1000px]">
          <h2 className="font-playfair text-h2 text-black text-center mb-12">
            What's Included
          </h2>

          <div className="plc-inc-grid grid md:grid-cols-2 gap-6">
            {includedItems.map((item, i) => (
              <div key={i} className="plc-inc-item flex gap-3 opacity-0 -translate-x-5">
                <Check size={20} className="text-gold-ink flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-inter text-base font-medium text-black mb-1">{item.title}</h4>
                  <p className="font-inter text-body-sm text-gray-500 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 7: Gallery ═══════════════ */}
      <NonCateringVisual><section className="bg-black py-20">
        <div className="container-custom">
          <h2 className="font-playfair text-fluid-h2 text-white text-center mb-10">
            Launch Moments we coordinate catering for
          </h2>

          <div className="plc-gallery grid grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((img, i) => (
              <div key={i} className="plc-gallery-img aspect-[4/3] overflow-hidden opacity-0 scale-95">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  loading="lazy" decoding="async"/>
              </div>
            ))}
          </div>
        </div>
      </section></NonCateringVisual>

      {/* ═══════════════ Section 8: FAQ ═══════════════ */}
      <section className="bg-white py-20">
        <div className="container-custom max-w-[800px]">
          <h2 className="font-playfair text-fluid-h2 text-black text-center mb-10">
            Product Launch Catering Dubai: the questions we get before a booking
          </h2>

          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* ═══════════════ Section 9: Locations ═══════════════ */}
      <section className="bg-charcoal py-20">
        <div className="container-custom">
          <h2 className="font-playfair text-fluid-h2 text-white text-center mb-10">
            Launch Catering Locations
          </h2>

          <div className="plc-loc-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {liveLocations.map((loc) => (
              <Link
                key={loc.slug}
                to={locationPath(loc.slug)}
                className="plc-loc-item flex items-center gap-2 font-inter text-sm text-gray-400 hover:text-gold transition-colors opacity-0"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                {loc.name}
              </Link>
            ))}
            <Link
              to="/venue-partners"
              className="plc-loc-item flex items-center gap-2 font-inter text-sm text-gold hover:text-gold-light transition-colors opacity-0"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
              Our Dubai Venue Partners
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 10: Related Services ═══════════════ */}
      <section className="bg-black py-20">
        <div className="container-custom">
          <h3 className="font-playfair text-h3 text-white text-center mb-10">
            You May Also Like
          </h3>

          <div className="plc-rel-grid grid md:grid-cols-3 gap-6">
            {relatedServices.map((svc, i) => (
              <Link
                key={i}
                to={svc.link}
                className="plc-rel-card group bg-charcoal overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] opacity-0 translate-y-12"
              >
                <NonCateringVisual><div className="aspect-video overflow-hidden">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy" decoding="async"/>
                </div></NonCateringVisual>
                <div className="p-6">
                  <h4 className="font-playfair text-h4 text-white mb-2">{svc.title}</h4>
                  <p className="font-inter text-body-sm text-gray-400 mb-4">{svc.description}</p>
                  <span className="inline-flex items-center gap-1 font-inter text-body-sm uppercase tracking-wider text-gold group-hover:text-gold-light transition-colors">
                    {svc.title} <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LocationStrip title="Product launch catering across Dubai" />

      {/* ═══════════════ Section 11: CTA Banner ═══════════════ */}
      <section className="bg-gradient-to-b from-charcoal to-black py-20">
        <div className="container-custom text-center plc-cta opacity-0 translate-y-8">
          <h2 className="font-playfair text-h2 text-white mb-4">
            Ready to Launch?
          </h2>
          <p className="font-inter text-body-lg text-gray-400 max-w-[600px] mx-auto mb-8">
            Send the date, the room, the headcount and the reveal time. You get an itemised proposal. Dietary notes can follow.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={inquiryHref('/product-launch-catering-dubai')} className="btn-primary">Request a corporate catering quote</Link>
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
        </div>
      </section>
    </div>
  )
}
