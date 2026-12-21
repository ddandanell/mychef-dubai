import { NonCateringVisual } from '@/components/catering/CateringEditorial'
import { inquiryHref } from '@/lib/inquiry'
// KEYWORD LOCK — generated from docs/seo/myCHEF-AE-SEO-STANDARD.json (npm run seo:locks); the contract wins, edit it there.
//   /production-catering-dubai
//     primary:     "production catering dubai"
//     subkeywords: "production catering dubai price" · "production catering dubai cost per person" · "production catering companies dubai" · "production catering packages dubai" · "production catering menu dubai" · "photoshoot catering dubai" · "film crew catering dubai" · "film set catering dubai" · "film production catering dubai"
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
  Camera,
  Coffee,
  Sunrise,
  Salad,
  Truck,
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
const WHATSAPP_MESSAGE = encodeURIComponent('Hi myCHEF Dubai, I\'d like to arrange production catering in Dubai (via mychef.ae/production-catering-dubai)')
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

/* ────────────────────── Data ────────────────────── */

const productionFormats = [
  {
    icon: Camera,
    title: 'Photo & Editorial Shoots',
    description: 'Lighter trays for photo and editorial days. Food is not placed next to cameras, laptops or monitors.',
    link: '/catering-dubai',
  },
  {
    icon: Coffee,
    title: 'Craft Services',
    description: 'Continuous craft tables of snacks, fruit, pastries, and hot drinks that keep production teams refuelled between setups without breaking the flow.',
    link: '/office-catering-dubai',
  },
  {
    icon: Sunrise,
    title: 'Early & Extended Hours',
    description: 'Pre-call breakfasts and late wrap meals for productions that start before dawn and run well into the night across multi-day schedules.',
    link: '/breakfast-catering-dubai',
  },
  {
    icon: Salad,
    title: 'Full Dietary Range',
    description: 'Vegetarian, vegan, gluten-free, halal, and allergy-aware options prepared alongside the main service so every member of the production is looked after.',
    link: '/corporate',
  },
  {
    icon: Truck,
    title: 'Mobile Location Service',
    description: 'Self-contained setups with our own equipment for studio, warehouse, desert, and on-street productions anywhere across the Dubai region.',
    link: '/catering-dubai',
  },
]

const useCases = [
  {
    title: 'TV & Commercial Productions',
    description: 'For television series, commercials, and branded content shot across Dubai, we run dependable daily service for large units, planning breakfast, lunch, and craft tables around the production schedule and adjusting as the day evolves.',
  },
  {
    title: 'Photo & Editorial Shoots',
    description: 'Fashion, product, and editorial shoots call for catering that looks as good as it tastes. We keep talent and crew supplied with fresh, light, beautifully presented food that suits long studio days without weighing anyone down.',
  },
  {
    title: 'Event & Live Productions',
    description: 'Behind every event production is a crew that needs feeding. From conferences and concerts to brand activations, we coordinate catering for the technical and operational teams who build, run, and break down the show.',
  },
  {
    title: 'Multi-Day & Remote Shoots',
    description: 'For extended schedules and locations away from any fixed kitchen, we arrive fully equipped and self-sufficient, delivering consistent catering and craft services across every day of the production.',
  },
  {
    title: 'Feature Films & Commercials',
    description: 'Film crew catering for feature shoots and high-end commercials across Dubai: pre-dawn call-time breakfasts, substantial hot lunches and a continuously stocked craft table, scaled to the headcount on the call sheet and adjusted day to day as numbers change.',
  },
  {
    title: 'Night Shoots & Wrap Meals',
    description: 'Twelve-hour days and overnight shoots need food at the right moments, not just at noon. We plan warm second meals and late wrap catering around your shooting blocks so the unit stays fuelled however far the schedule runs: desert, beach, industrial backlot or studio.',
  },
]

const includedItems = [
  { title: 'Timed to the call sheet', description: 'Breakfast, lunch and wrap meals sit in named windows. Late changes after the kitchen deadline are quoted again.' },
  { title: 'Craft services', description: 'Snacks, fruit and hot drinks kept stocked on set while you shoot.' },
  { title: 'Early and late sittings', description: 'Pre-call breakfasts and wrap meals when the day overruns. Hours are named in the booking.' },
  { title: 'Named dietary lines', description: 'Halal by default. Vegetarian, vegan and gluten-free when you name them. We do not describe a menu as allergen-free.' },
  { title: 'Kitchen that can travel', description: 'Studio, warehouse or remote site. Power and access are checked before the menu is locked.' },
  { title: 'Staff who stay off camera', description: 'The team sets, serves and clears around the shoot. They do not join the set.' },
]

const galleryImages = [
  { src: '/service-catering.webp', alt: 'Production catering buffet on a Dubai shoot' },
  { src: '/menu-appetizer.webp', alt: 'Fresh craft services selection for a production crew' },
  { src: '/service-events.webp', alt: 'On-location catering setup for an event production' },
  { src: '/service-corporate.webp', alt: 'Catering for a TV production team in Dubai' },
  { src: '/menu-seafood.webp', alt: 'Light plated catering for a photo shoot' },
  { src: '/service-villa.webp', alt: 'Production unit catering service in Dubai' },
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
    q: 'What types of production do you cater for?',
    a: 'we coordinate catering for television and broadcast shoots, commercials, photographic and editorial productions, branded content, and event productions across Dubai. Whether the unit is small or large, we scale the service to suit.',
  },
  {
    q: 'What does craft services include?',
    a: 'Our craft tables are kept continuously stocked with snacks, fresh fruit, pastries, and hot drinks throughout the shoot, so the production team can refuel between setups without losing momentum.',
  },
  {
    q: 'Can you cater early starts and late wraps?',
    a: 'Yes. We routinely serve pre-call breakfasts before dawn and provide wrap meals for productions running late into the night, planning our timings around your shooting schedule.',
  },
  {
    q: 'Do you handle a full range of dietary needs?',
    a: 'We do. Vegetarian, vegan, gluten-free, halal, and allergy-aware meals are prepared alongside the main service and clearly labelled. Share your requirements and we will make sure everyone on the production is covered.',
  },
  {
    q: 'Can you work at studios, warehouses, and remote locations?',
    a: 'Yes. Our setups are self-sufficient, with our own equipment, so we can deliver full production catering at studios, warehouses, desert, and on-street locations across the Dubai region.',
  },
  {
    q: 'How far in advance should we book?',
    a: 'For multi-day productions we recommend two to four weeks so we can plan logistics around your schedule and locations. For shorter or last-minute shoots, contact us and we will do our best to accommodate.',
  },
]

const relatedServices = [
  {
    title: 'Corporate Catering',
    description: 'Professional corporate dining, from working lunches to large functions.',
    image: '/service-corporate.webp',
    link: '/corporate',
  },
  {
    title: 'Office Catering',
    description: 'Reliable catering for meetings, working lunches, and office events.',
    image: '/menu-appetizer.webp',
    link: '/office-catering-dubai',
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
  name: 'Production Catering Dubai',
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
    { '@type': 'ListItem', position: 2, name: 'Production Catering Dubai', item: 'https://www.mychef.ae/production-catering-dubai' },
  ],
}

const schema = {
  '@context': 'https://schema.org',
  '@graph': [serviceSchema, faqSchema, breadcrumbSchema],
}

/* ────────────────────── Component ────────────────────── */

const PAGE_WHATSAPP_MESSAGE = "Hi myCHEF Dubai, I'd like a Production quote in Dubai. Date: __ Guests: __ Area: __"
export default function ProductionCatering() {
  useScrollTrigger()
  useWhatsAppMessage(PAGE_WHATSAPP_MESSAGE)
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!containerRef.current) return

    gsap.to('.prod-hero-h1', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
    gsap.to('.prod-hero-sub', { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: 'power3.out' })
    gsap.to('.prod-hero-cta', { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, delay: 0.6, ease: 'power3.out' })

    gsap.to('.prod-fmt-card', {
      scrollTrigger: { trigger: '.prod-fmt-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
    })

    gsap.to('.prod-uc-item', {
      scrollTrigger: { trigger: '.prod-uc-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.prod-inc-item', {
      scrollTrigger: { trigger: '.prod-inc-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, x: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.prod-gallery-img', {
      scrollTrigger: { trigger: '.prod-gallery', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, scale: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out',
    })

    gsap.to('.prod-faq-item', {
      scrollTrigger: { trigger: '.prod-faq', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.prod-loc-item', {
      scrollTrigger: { trigger: '.prod-loc-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, duration: 0.5, stagger: 0.04, ease: 'power3.out',
    })

    gsap.to('.prod-rel-card', {
      scrollTrigger: { trigger: '.prod-rel-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
    })

    gsap.to('.prod-cta', {
      scrollTrigger: { trigger: '.prod-cta', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
    })
  }, { scope: containerRef })

  return (
    <div ref={containerRef}>
      <SEO
        title="Production Catering Dubai | Film, TV & Photo Crews | myCHEF"
        description="Production catering Dubai for film, photo and event crews. Craft services and crew lunch from AED 90 per person, timed to the call sheet."
        canonicalPath="/production-catering-dubai"
        ogImage="/images/film-production-catering-dubai-hero.webp"
        hideSiteName
        schema={schema}
      />

      {/* ═══════════════ Section 1: Hero ═══════════════ */}
      <NonCateringVisual><section className="relative min-h-[85dvh] md:min-h-[85dvh] md:min-h-[100dvh] flex items-center justify-center bg-black overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed max-lg:bg-scroll"
          style={{ backgroundImage: 'url(/images/film-production-catering-dubai-hero.webp)' }}
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 container-custom text-center max-w-[800px] py-20">
          <nav className="mb-6 opacity-0 translate-y-4 prod-hero-h1">
            <ol className="flex items-center justify-center gap-2 font-inter text-body-sm">
              <li><Link to="/" className="text-gray-400 hover:text-gold transition-colors">Home</Link></li>
              <li className="text-gray-400">/</li>
              <li><span className="text-gold">Production Catering Dubai</span></li>
            </ol>
          </nav>

          <h1 className="font-playfair text-fluid-h1 font-semibold text-white leading-tight mb-6 opacity-0 translate-y-10 prod-hero-h1">
            Production Catering Dubai
          </h1>
          <p className="font-inter text-lg text-white/90 max-w-[640px] mx-auto mb-8 leading-relaxed opacity-0 translate-y-5 prod-hero-sub">
            Production catering for film, photography and event crews, planned around the call sheet. Craft services and crew lunches are quoted separately, each starting from AED 90 per person.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={inquiryHref('/production-catering-dubai')} className="btn-primary opacity-0 translate-y-4 prod-hero-cta">Request a corporate catering quote</Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary opacity-0 translate-y-4 prod-hero-cta"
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
          <SectionLabel align="center">CATERING THAT KEEPS PRODUCTION ON TIME</SectionLabel>
          <h2 className="font-playfair text-h2 text-black mb-6">
            Production catering Dubai, timed to the call sheet
          </h2>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed mb-5">
            Production catering in Dubai follows the rhythm of your shoot. Craft services provide snacks, fruit and hot drinks, while crew lunch supplies a complete meal during the agreed break. Each service starts from AED 90 per person and is quoted separately against the call sheet and headcount.
          </p>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed">
            Television, photo, branded content and live event crews use the same operation: a moving team, a call sheet, and food that has to arrive hot at the right moment. For stand hospitality, explore <Link to="/exhibition-catering-dubai" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">exhibition catering</Link>. Explore the full range of <Link to="/corporate" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">corporate catering in Dubai</Link>.
          </p>
          <p className="font-inter text-body text-gray-500 leading-relaxed mt-5">For meals needed on a continuing workplace schedule, compare our <Link to="/staff-meals-catering-dubai" className="text-gold-ink underline underline-offset-4">staff meal catering service</Link> and brief the team on shifts, headcount and delivery times. For the wider event formats behind a shoot or branded day, start with <Link to="/catering-dubai" className="text-gold-ink underline underline-offset-4">catering Dubai</Link>.</p>
        </div>
      </section>


      <section className="bg-cream section-padding">
        <div className="container-custom">
          <CorporatePackageCompare
            packages={packagesForOwner('/production-catering-dubai')}
            heading="Craft services and crew lunch"
            intro="Craft services and crew lunch are separate drop-off purchases, each from AED 90 per person. Craft services run through the call hours. Crew lunch is one hot meal per person named on the sheet."
          />
        </div>
      </section>

      <CorporateInventory path="/production-catering-dubai" quoteHref="/inquiry" />


      {/* ═══════════════ Section 3: Formats ═══════════════ */}
      <section className="bg-black section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <SectionLabel align="center" tone="dark">PRODUCTION FORMATS</SectionLabel>
            <h2 className="font-playfair text-h2 text-white">
              Catering for Every Production
            </h2>
          </div>

          <div className="prod-fmt-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productionFormats.map((fmt, i) => {
              const Icon = fmt.icon
              return (
                <Link
                  key={i}
                  to={fmt.link}
                  className="prod-fmt-card group bg-charcoal p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] opacity-0 translate-y-12"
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
            <SectionLabel align="center" tone="dark">WHO WE FEED</SectionLabel>
            <h2 className="font-playfair text-h2 text-white">
              Built for the Production
            </h2>
          </div>

          <div className="prod-uc-grid grid md:grid-cols-2 gap-6">
            {useCases.map((uc, i) => (
              <div key={i} className="prod-uc-item bg-charcoal p-8 opacity-0 translate-y-10">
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
            What Our Production Catering Includes
          </h2>

          <div className="prod-inc-grid grid md:grid-cols-2 gap-6">
            {includedItems.map((item, i) => (
              <div key={i} className="prod-inc-item flex gap-3 opacity-0 -translate-x-5">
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
            A Taste of Our Production Catering
          </h2>

          <div className="prod-gallery grid grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((img, i) => (
              <div key={i} className="prod-gallery-img aspect-[4/3] overflow-hidden opacity-0 scale-95">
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
            Production Catering Dubai: the questions we get before a booking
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

          <div className="prod-loc-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {liveLocations.map((loc) => (
              <Link
                key={loc.slug}
                to={locationPath(loc.slug)}
                className="prod-loc-item flex items-center gap-2 font-inter text-sm text-gray-400 hover:text-gold transition-colors opacity-0"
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

          <div className="prod-rel-grid grid md:grid-cols-3 gap-6">
            {relatedServices.map((svc, i) => (
              <Link
                key={i}
                to={svc.link}
                className="prod-rel-card group bg-charcoal overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] opacity-0 translate-y-12"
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

      <LocationStrip title="Production catering across Dubai" />

      {/* ═══════════════ Section 10: CTA Banner ═══════════════ */}
      <section className="bg-gradient-to-b from-charcoal to-black py-20">
        <div className="container-custom text-center prod-cta opacity-0 translate-y-8">
          <h2 className="font-playfair text-h2 text-white mb-4">
            Let's Plan Your Production Catering
          </h2>
          <p className="font-inter text-body-lg text-gray-400 max-w-[600px] mx-auto mb-8">
            Tell us about your shoot: the dates, locations, headcount, and dietary needs: and we'll build a catering plan that keeps your production fed, focused, and on schedule.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={inquiryHref('/production-catering-dubai')} className="btn-primary">Request a corporate catering quote</Link>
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
