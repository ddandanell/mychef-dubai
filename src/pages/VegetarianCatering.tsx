import { NonCateringVisual } from '@/components/catering/CateringEditorial'
import { inquiryHref } from '@/lib/inquiry'
// KEYWORD LOCK — generated from docs/seo/myCHEF-AE-SEO-STANDARD.json (npm run seo:locks); the contract wins, edit it there.
//   /vegetarian-catering-dubai
//     primary:     "vegetarian catering dubai"
//     subkeywords: "vegetarian catering dubai price" · "vegetarian catering cost per person dubai" · "best vegetarian catering dubai" · "vegetarian catering packages dubai" · "vegetarian catering menu dubai" · "pure veg catering dubai" · "veg catering dubai" · "vegetarian buffet catering dubai" · "vegetarian meals for catering" · "best vegetarian food dubai" · "is vegetarian food available in dubai" · "vegetarian meal plans dubai"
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
  Carrot,
  Soup,
  Salad,
  Flame,
  Home,
  Building,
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


const WHATSAPP_NUMBER = '971551744849'
const WHATSAPP_MESSAGE = encodeURIComponent('Hi myCHEF Dubai, I\'d like to plan vegetarian catering in Dubai (via mychef.ae/vegetarian-catering-dubai)')
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

/* ────────────────────── Data ────────────────────── */

const vegFormats = [
  {
    icon: Soup,
    title: 'Indian & Jain Vegetarian',
    description: 'Indian vegetarian menus, including a Jain line without onion and garlic when you ask. Curries, dals, dosa and chaat as first-class dishes, not a side.',
    link: '/indian-catering-dubai',
  },
  {
    icon: Salad,
    title: 'Mezze & Mediterranean',
    description: 'Hummus, moutabal, falafel, vine leaves, fattoush and warm breads as a sharing table. Levantine mezze in more depth sits on Arabic catering.',
    link: '/catering-dubai',
  },
  {
    icon: Carrot,
    title: 'Garden Salads & Bowls',
    description: 'Vibrant seasonal salads, grain bowls, and roasted vegetable plates that feel light, fresh, and substantial all at once.',
    link: '/cuisines-dubai',
  },
  {
    icon: Flame,
    title: 'Vegetarian Live Stations',
    description: 'Pasta, dosa, stir-fry or grill stations cooked in front of guests. Fire still has to match the space. We check first.',
    link: '/live-cooking-stations-dubai',
  },
  {
    icon: Home,
    title: 'Villa & Garden Menus',
    description: 'Villa dinners and garden tables. Partner chefs cook on site, serve, and pack down. We are not the venue.',
    link: '/catering-dubai',
  },
  {
    icon: Building,
    title: 'Corporate Vegetarian',
    description: 'Inclusive vegetarian lunches and reception menus for offices and events where dietary variety and presentation both matter.',
    link: '/cuisines-dubai',
  },
]

const includedItems = [
  { title: 'Global Vegetarian Menus', description: 'Indian, Mediterranean, Levantine, and modern vegetarian dishes across one spread.' },
  { title: 'Jain-Friendly Options', description: 'Menus prepared without onion and garlic on request for Jain guests.' },
  { title: 'Mezze & Sharing Plates', description: 'Generous shared spreads of dips, breads, and small plates for grazing.' },
  { title: 'Seasonal Produce', description: 'Fresh seasonal vegetables, pulses, and herbs sourced from trusted suppliers.' },
  { title: 'Live Vegetarian Stations', description: 'Interactive stations cooking fresh dishes in front of your guests on request.' },
  { title: 'Allergen Awareness', description: 'Vegan, gluten-free, and nut-free elements arranged for mixed groups.' },
  { title: 'On-Site Service', description: 'Plating, service staff, and styling handled at your venue.' },
  { title: 'Full Setup & Pack-Down', description: 'We arrive, set up, serve, and clear away so you can simply host.' },
]

const useCases = [
  {
    title: 'Indian & Jain Celebrations',
    description: 'For festivals, pujas, and family gatherings, your chef prepares rich vegetarian Indian menus, including Jain-friendly dishes made without onion and garlic. Every spread is built to feel abundant and authentic for the occasion.',
  },
  {
    title: 'Mezze & Mediterranean Spreads',
    description: 'A vegetarian mezze table is one of the most generous ways to feed a crowd. Hummus, falafel, vine leaves, salads, and warm breads keep guests grazing and mingling throughout the event.',
  },
  {
    title: 'Villa & Garden Dinners',
    description: 'For at-home gatherings across Palm Jumeirah, Emirates Hills, and Dubai Hills, we bring a full vegetarian menu to your terrace or garden, cooking and serving on-site with care.',
  },
  {
    title: 'Inclusive Corporate Events',
    description: 'Vegetarian reception menus and working lunches suit diverse teams and dietary-aware events, pairing naturally with our wider healthy catering offering for offices across Dubai.',
  },
]

const galleryImages = [
  { src: '/menu-appetizer.webp', alt: 'Vegetarian appetizers and mezze in Dubai' },
  { src: '/menu-canapes.webp', alt: 'Vegetarian canapé selection' },
  { src: '/service-catering.webp', alt: 'Vegetarian catering set-up at a Dubai event' },
  { src: '/service-villa.webp', alt: 'Villa vegetarian dinner styling' },
  { src: '/service-events.webp', alt: 'Vegetarian event catering in Dubai' },
  { src: '/menu-dessert.webp', alt: 'Vegetarian dessert display' },
]

const locations = [
  { name: 'Palm Jumeirah', slug: 'palm-jumeirah' },
  { name: 'Downtown Dubai', slug: 'downtown-dubai' },
  { name: 'Dubai Marina', slug: 'dubai-marina' },
  { name: 'Emirates Hills', slug: 'emirates-hills' },
  { name: 'JBR', slug: 'jbr' },
  { name: 'DIFC', slug: 'difc' },
  { name: 'Business Bay', slug: 'business-bay' },
  { name: 'Jumeirah', slug: 'jumeirah' },
  { name: 'Arabian Ranches', slug: 'arabian-ranches' },
  { name: 'Dubai Hills', slug: 'dubai-hills' },
  { name: 'Bluewaters Island', slug: 'bluewaters-island' },
  { name: 'Jumeirah Islands', slug: 'jumeirah-islands' },
  { name: 'Al Barari', slug: 'al-barari' },
  { name: 'Umm Suqeim', slug: 'umm-suqeim' },
  { name: 'Meydan', slug: 'meydan' },
  { name: 'Dubai Creek Harbour', slug: 'dubai-creek-harbour' },
]

// Only areas whose page is live: an area whose page is parked is still served, it just
// does not get a link to a page Google has been asked to forget.
const liveLocations = locations.filter((l) => !isParked(locationPath(l.slug)))


const faqs = [
  {
    q: 'What styles of vegetarian food do you cater?',
    a: 'We span a wide range, Indian and Jain vegetarian, Mediterranean and Levantine mezze, modern salads and grain bowls, and live vegetarian stations. We can build a single-cuisine menu or a global spread, depending on your guests and occasion.',
  },
  {
    q: 'Can you prepare Jain food without onion and garlic?',
    a: 'Yes. We regularly prepare Jain-friendly menus without onion and garlic, and we take care over preparation and sourcing to respect the requirement. Let us know your needs when planning and we will design the menu accordingly.',
  },
  {
    q: 'Do you cater mixed vegetarian and non-vegetarian groups?',
    a: 'We do. Our vegetarian offering can stand entirely on its own, or sit alongside other dishes for a mixed guest list. We will advise the best approach based on your numbers and preferences.',
  },
  {
    q: 'Are vegan and gluten-free options available too?',
    a: 'Yes. Within a vegetarian menu we can arrange vegan, gluten-free, and nut-free elements for guests with additional needs. Share your guests’ requirements when planning and we will build the spread around them.',
  },
  {
    q: 'Can you provide live vegetarian cooking stations?',
    a: 'Yes. Pasta, dosa, stir-fry and grill stations cook in front of guests when the space allows. Apartment balconies and yachts have fire limits. We check first.',
  },
  {
    q: 'How far in advance should I book vegetarian catering?',
    a: 'For smaller gatherings, one to two weeks is ideal. For larger events or live stations, we recommend two to four weeks. During peak season from November to March, earlier booking is strongly advised.',
  },
]

const relatedServices = [
  {
    title: 'Vegan Catering',
    description: 'Fully plant-based fine dining, canapés, and dairy-free desserts for inclusive events.',
    image: '/menu-canapes.webp',
    link: '/vegan-catering-dubai',
  },
  {
    title: 'Healthy Catering',
    description: 'Nutrition-focused, balanced menus for wellness days and corporate events.',
    image: '/service-catering.webp',
    link: '/cuisines-dubai',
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
  name: 'Vegetarian Catering Dubai',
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
    { '@type': 'ListItem', position: 2, name: 'Vegetarian Catering Dubai', item: 'https://www.mychef.ae/vegetarian-catering-dubai' },
  ],
}

const schema = {
  '@context': 'https://schema.org',
  '@graph': [serviceSchema, faqSchema, breadcrumbSchema],
}

/* ────────────────────── Component ────────────────────── */

const PAGE_WHATSAPP_MESSAGE = "Hi myCHEF Dubai, I'd like a Vegetarian quote in Dubai. Date: __ Guests: __ Area: __"
export default function VegetarianCatering() {
  useScrollTrigger()
  useWhatsAppMessage(PAGE_WHATSAPP_MESSAGE)
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!containerRef.current) return

    gsap.to('.veg-hero-h1', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
    gsap.to('.veg-hero-sub', { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: 'power3.out' })
    gsap.to('.veg-hero-cta', { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, delay: 0.6, ease: 'power3.out' })

    gsap.to('.veg-fmt-card', {
      scrollTrigger: { trigger: '.veg-fmt-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
    })

    gsap.to('.veg-uc-item', {
      scrollTrigger: { trigger: '.veg-uc-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.veg-inc-item', {
      scrollTrigger: { trigger: '.veg-inc-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, x: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.veg-gallery-img', {
      scrollTrigger: { trigger: '.veg-gallery', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, scale: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out',
    })

    gsap.to('.veg-faq-item', {
      scrollTrigger: { trigger: '.veg-faq', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.veg-loc-item', {
      scrollTrigger: { trigger: '.veg-loc-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, duration: 0.5, stagger: 0.04, ease: 'power3.out',
    })

    gsap.to('.veg-rel-card', {
      scrollTrigger: { trigger: '.veg-rel-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
    })

    gsap.to('.veg-cta', {
      scrollTrigger: { trigger: '.veg-cta', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
    })
  }, { scope: containerRef })

  return (
    <div ref={containerRef}>
      <SEO
        title="Vegetarian Catering Dubai | myCHEF"
        description="Vegetarian Catering Dubai with a vetted myCHEF team. Menus, service and clear-down so you stay a guest at your own table."
        canonicalPath="/vegetarian-catering-dubai"
        ogImage="/menu-appetizer.webp"
        hideSiteName
        schema={schema}
      />

      {/* ═══════════════ Section 1: Hero ═══════════════ */}
      <NonCateringVisual><section className="relative min-h-[85dvh] md:min-h-[85dvh] md:min-h-[100dvh] flex items-center justify-center bg-black overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed max-lg:bg-scroll"
          style={{ backgroundImage: 'url(/images/vegetarian-catering-dubai-hero.webp)' }}
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 container-custom text-center max-w-[800px] py-20">
          <nav className="mb-6 opacity-0 translate-y-4 veg-hero-h1">
            <ol className="flex items-center justify-center gap-2 font-inter text-body-sm">
              <li><Link to="/" className="text-gray-400 hover:text-gold transition-colors">Home</Link></li>
              <li className="text-gray-400">/</li>
              <li><span className="text-gold">Vegetarian Catering Dubai</span></li>
            </ol>
          </nav>

          <h1 className="font-playfair text-fluid-h1 font-semibold text-white leading-tight mb-6 opacity-0 translate-y-10 veg-hero-h1">
            Vegetarian Catering Dubai
          </h1>
          <p className="font-inter text-lg text-white/90 max-w-[640px] mx-auto mb-8 leading-relaxed opacity-0 translate-y-5 veg-hero-sub">
            Vegetarian catering in Dubai, with generous menus inspired by Indian, Mediterranean and contemporary cooking. Tell us whether your guests include eggs and dairy, or require a fully plant-based or Jain menu.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={inquiryHref('/vegetarian-catering-dubai')} className="btn-primary opacity-0 translate-y-4 veg-hero-cta">Request your quote</Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary opacity-0 translate-y-4 veg-hero-cta"
            >
              <Phone size={16} className="mr-2" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
        <TrustSignalStrip className="mt-8" variant="dark" />
      </section></NonCateringVisual>

      {/* ═══════════════ Section 2: Opening ═══════════════ */}
      <section className="bg-white section-padding">
        <div className="container-custom max-w-[820px] text-center">
          <SectionLabel align="center">VEGETARIAN DINING IN DUBAI</SectionLabel>
          <h2 className="font-playfair text-h2 text-black mb-6">
            Vegetarian menus shaped around your preferences
          </h2>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed mb-5">
            Vegetarian catering in Dubai brings together vibrant mezze, regional Indian dishes and modern vegetable cooking. Meat and fish are excluded; eggs and dairy are included only as agreed. We plan vegan and Jain requirements separately so each guest receives an appropriate menu.
          </p>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed mb-5">
            Your proposal sets out the menu, guest count, service team and venue requirements. Review the inclusions, ingredient arrangements and final price before confirming your booking.
          </p>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed">
            For no animal products at all, see <Link to="/vegan-catering-dubai" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">vegan catering Dubai</Link>. For no onion or garlic, see <Link to="/inquiry?from=jain-catering-dubai" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">Jain catering Dubai</Link>. Formats sit on <Link to="/catering-dubai" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">catering in Dubai</Link>.
          </p>
        </div>
      </section>

      {/* ═══════════════ Section 3: Formats ═══════════════ */}
      <section className="bg-black section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <SectionLabel align="center" tone="dark">VEGETARIAN FORMATS</SectionLabel>
            <h2 className="font-playfair text-h2 text-white">
              Formats for a meat-free table
            </h2>
          </div>

          <div className="veg-fmt-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vegFormats.map((fmt, i) => {
              const Icon = fmt.icon
              return (
                <Link
                  key={i}
                  to={fmt.link}
                  className="veg-fmt-card group bg-charcoal p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] opacity-0 translate-y-12"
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

      {/* ═══════════════ Section 4: Use Cases ═══════════════ */}
      <section className="bg-black section-padding pt-0">
        <div className="container-custom">
          <div className="text-center mb-12">
            <SectionLabel align="center" tone="dark">WHERE VEGETARIAN SHINES</SectionLabel>
            <h2 className="font-playfair text-h2 text-white">
              Festivals, villas and office lunches
            </h2>
          </div>

          <div className="veg-uc-grid grid md:grid-cols-2 gap-6">
            {useCases.map((uc, i) => (
              <div key={i} className="veg-uc-item bg-charcoal p-8 opacity-0 translate-y-10">
                <h3 className="font-playfair text-h3 text-white mb-3">{uc.title}</h3>
                <p className="font-inter text-body-sm text-gray-400 leading-relaxed">{uc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 5: What's Included ═══════════════ */}
      <section className="bg-cream section-padding">
        <div className="container-custom max-w-[1000px]">
          <h2 className="font-playfair text-h2 text-black text-center mb-12">
            What your vegetarian catering proposal includes
          </h2>

          <div className="veg-inc-grid grid md:grid-cols-2 gap-6">
            {includedItems.map((item, i) => (
              <div key={i} className="veg-inc-item flex gap-3 opacity-0 -translate-x-5">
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

      {/* ═══════════════ Section 6: Gallery ═══════════════ */}
      <NonCateringVisual><section className="bg-black py-20">
        <div className="container-custom">
          <h2 className="font-playfair text-fluid-h2 text-white text-center mb-10">
            What vegetarian service looks like
          </h2>

          <div className="veg-gallery grid grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((img, i) => (
              <div key={i} className="veg-gallery-img aspect-[4/3] overflow-hidden opacity-0 scale-95">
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

      {/* ═══════════════ Section 7: FAQ ═══════════════ */}
      <section className="bg-white py-20">
        <div className="container-custom max-w-[800px]">
          <h2 className="font-playfair text-fluid-h2 text-black text-center mb-10">
            Vegetarian Catering Dubai: the questions we get before a booking
          </h2>

          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* ═══════════════ Section 8: Locations ═══════════════ */}
      <section className="bg-charcoal py-20">
        <div className="container-custom">
          <h2 className="font-playfair text-fluid-h2 text-white text-center mb-10">
            Catering Across Dubai
          </h2>

          <div className="veg-loc-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {liveLocations.map((loc) => (
              <Link
                key={loc.slug}
                to={locationPath(loc.slug)}
                className="veg-loc-item flex items-center gap-2 font-inter text-sm text-gray-400 hover:text-gold transition-colors opacity-0"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                {loc.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 9: Related Services ═══════════════ */}
      <section className="bg-black py-20">
        <div className="container-custom">
          <h3 className="font-playfair text-h3 text-white text-center mb-10">
            You May Also Like
          </h3>

          <div className="veg-rel-grid grid md:grid-cols-3 gap-6">
            {relatedServices.map((svc, i) => (
              <Link
                key={i}
                to={svc.link}
                className="veg-rel-card group bg-charcoal overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] opacity-0 translate-y-12"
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

      <LocationStrip title="Vegetarian catering across Dubai" />

      {/* ═══════════════ Section 10: CTA Banner ═══════════════ */}
      <section className="bg-gradient-to-b from-charcoal to-black py-20">
        <div className="container-custom text-center veg-cta opacity-0 translate-y-8">
          <h2 className="font-playfair text-h2 text-white mb-4">
            Send the vegetarian brief with the date
          </h2>
          <p className="font-inter text-body-lg text-gray-400 max-w-[600px] mx-auto mb-8">
            Name Indian, mezze or mixed, and whether Jain rules apply. We put dietary notes on the first menu draft and quote the night as an itemised figure.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={inquiryHref('/vegetarian-catering-dubai')} className="btn-primary">Request your quote</Link>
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
