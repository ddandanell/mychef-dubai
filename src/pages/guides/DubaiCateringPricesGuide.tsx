import { NonCateringVisual } from '@/components/catering/CateringEditorial'
import { inquiryHref } from '@/lib/inquiry'
// KEYWORD LOCK — generated from docs/seo/myCHEF-AE-SEO-STANDARD.json (npm run seo:locks); the contract wins, edit it there.
//   /dubai-catering-prices-guide
//     primary:     "catering prices dubai"
//     subkeywords: "catering cost per person dubai" · "how much does catering cost in dubai" · "catering price list dubai" · "event catering cost dubai" · "how much does catering cost for 50 guests dubai" · "event catering prices dubai 2026" · "birthday catering prices dubai" · "catering food price list"
//   Rule: primary in title, H1, first 100 words and one H2. Subkeywords inside sentences only. Never target another page's primary.
// END KEYWORD LOCK
import { useRef } from 'react'
import { useWhatsAppMessage } from '@/context/WhatsAppMessageContext'
import { Link } from 'react-router'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useScrollTrigger } from '@/hooks/useScrollTrigger'
import {
  Banknote,
  Users,
  ChefHat,
  MapPin,
  ClipboardList,
  Phone,
  ArrowRight,
  Check,
} from 'lucide-react'
import SEO from '../../components/SEO'
import TrustSignalStrip from '../../components/TrustSignalStrip'
import FaqAccordion from '../../components/FaqAccordion'
import { SectionLabel } from '../../components/system'
import {
  CATERING_FORMATS,
  formatFrom,
  formatTypical,
  formatTypicalCell,
} from '@/content/cateringPricing'


const WHATSAPP_NUMBER = '971551744849'
const WHATSAPP_MESSAGE = encodeURIComponent('Hi myCHEF Dubai, I\'d like a custom catering quote for my event (via mychef.ae/dubai-catering-prices-guide)')
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

/* ────────────────────── Data ────────────────────── */

const priceTable = CATERING_FORMATS.map((format) => ({
  format: format.label,
  from: format.fromPerPerson,
  typicalMin: format.typicalMin,
  typicalMax: format.typicalMax,
  estimate: format.calculatorEstimate,
  note: format.note,
}))

const costFactors = [
  {
    icon: Users,
    title: 'Guest Count',
    description: 'Larger events often reduce the per-head cost because fixed expenses are spread across more guests. Smaller, highly personalised dinners usually carry a higher per-person rate.',
  },
  {
    icon: ChefHat,
    title: 'Cuisine & Ingredients',
    description: 'Premium proteins, imported specialties, seasonal produce, and bespoke menus affect the final price. Simple, seasonal menus are typically more cost-efficient.',
  },
  {
    icon: ClipboardList,
    title: 'Service & Staffing',
    description: 'Waiters, bartenders, chefs, and event managers are scaled to your format. Plated service and live stations require more staff than buffet or family-style setups.',
  },
  {
    icon: MapPin,
    title: 'Venue & Location',
    description: 'Off-site venues, villas without a full kitchen, yacht galleys, or remote locations may require extra transport, mobile kitchen equipment, and logistics planning.',
  },
  {
    icon: Banknote,
    title: 'Add-Ons',
    description: 'Bar service, bespoke cakes, grazing tables, rentals, florals, and extended service hours are added to the base menu cost and quoted separately.',
  },
]

const quoteSteps = [
  'Share your date, guest count, venue, and event style.',
  'Describe cuisines, dietary needs, and any must-have dishes.',
  'Confirm service format: canapés, buffet, plated, BBQ, or mixed.',
  'Ask for an itemised proposal with food, staff, rentals, and VAT.',
  'Request a tasting if the menu is complex or high-value.',
]

const whyCustom = [
  'You pay only for the dishes, staff, and rentals your event actually needs.',
  'Menus adapt to dietary restrictions, religious requirements, and guest preferences.',
  'Transparent itemisation avoids surprise charges on the day.',
  'Portion sizes and service style match the event format and duration.',
]

const dubaiExamples = [
  { title: 'Marina Apartment Dinner Party', description: 'A 12-guest seated dinner with a private chef, served at a Dubai Marina apartment with city views.' },
  { title: 'Emirates Hills Villa BBQ', description: 'A poolside BBQ for 40 guests with live grill stations, mezze, and salads in Emirates Hills.' },
  { title: 'Palm Jumeirah Yacht Cruise', description: 'Canapés and grazing for 25 guests on an afternoon cruise around Palm Jumeirah.' },
  { title: 'DIFC Boardroom Lunch', description: 'A working lunch buffet for 30 corporate guests in a DIFC office with dietary options.' },
]

const internalLinks = [
  { title: 'Private Chef Dubai', link: '/private-chef-dubai', description: 'Personal chef service for intimate dinners and daily dining.' },
  { title: 'BBQ Catering Dubai', link: '/bbq-catering-dubai', description: 'Grill-focused menus for villas, poolsides, and outdoor events.' },
  { title: 'Yacht Catering Dubai', link: '/yachts', description: 'Compact, elegant menus designed for Dubai yacht events.' },
  { title: 'Corporate Catering Dubai', link: '/corporate', description: 'Buffets, working lunches, and boardroom catering for offices.' },
  { title: 'Wedding Catering Dubai', link: '/wedding-catering-dubai', description: 'Multi-course and banquet-style catering for Dubai weddings.' },
  { title: 'Villa Catering Ideas', link: '/villa-catering-ideas-dubai', description: 'Menu formats and setups designed for Dubai villas and homes.' },
]

const faqs = [
  {
    q: 'How much does catering cost per person in Dubai?',
    a: 'Drop-off food starts from AED 90 per person. Canapés start from AED 150, with a typical staffed range of AED 180–350 and a calculator estimate of AED 280. Buffets start from AED 120 (typical AED 220–420, calculator estimate AED 220). Chef-led plated dining is typically AED 700–950. Household chef visit rates are separate.',
  },
  {
    q: 'What is included in a catering quote?',
    a: 'A detailed quote typically includes menu design, ingredients, chef and service staff, transport, setup, service, and clear-down. Rentals, bar service, bespoke cakes, and VAT are usually listed separately so you can see exactly what you are paying for.',
  },
  {
    q: 'Why is a custom quote better than a package price?',
    a: 'Custom quotes match your guest count, dietary needs, venue, and service style. Packages can include items you do not want or omit things you need. Itemised custom pricing is more transparent and easier to adjust.',
  },
  {
    q: 'Does guest count change the per-person price?',
    a: 'Yes. Larger events generally lower the per-head cost because fixed logistics are spread across more guests. Smaller, highly bespoke dinners carry a higher per-person rate due to dedicated staff and preparation.',
  },
  {
    q: 'Are there extra charges for off-site or villa venues?',
    a: 'Villas, outdoor locations, and yachts may require mobile kitchen equipment, generators, extra transport, or additional staff. These are quoted based on a site or venue briefing rather than hidden in the menu price.',
  },
  {
    q: 'How do I get an accurate catering quote?',
    a: 'Provide the date, guest count, venue or area, preferred cuisine, dietary requirements, and service format. The more detail you share, the more precise the proposal. Tastings can help refine larger or more complex menus.',
  },
  {
    q: 'How much does catering cost in Dubai?',
    a: 'Catering costs in Dubai depend on the occasion: guest count, menu, service style and staffing move the figure. Drop-off starts from AED 90 per person, while a standard staffed buffet starts from AED 120. Other formats have their own starting prices. Send the date, headcount and venue and you get an itemised proposal: food, chefs, staff, hire and 5% VAT shown separately: usually within a working day.',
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

const articleSchema = {
  '@type': 'Article',
  headline: 'Dubai Catering Prices Guide: What to Budget for Your Event',
  description: 'A practical guide to Dubai catering prices per person for private chef, canapés, buffet, plated dinner, BBQ, and yacht catering, plus factors that affect cost.',
  author: { '@type': 'Organization', name: 'myCHEF Dubai', '@id': 'https://www.mychef.ae/#organization' },
  publisher: { '@id': 'https://www.mychef.ae/#organization' },
  datePublished: '2026-07-01',
  dateModified: '2026-07-22',
}

const serviceSchema = {
  '@type': 'Service',
  name: 'Dubai Catering Prices Guide',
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
    { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://www.mychef.ae/guides' },
    { '@type': 'ListItem', position: 3, name: 'Dubai Catering Prices Guide', item: 'https://www.mychef.ae/dubai-catering-prices-guide' },
  ],
}

const formatOffers = priceTable.map((row) => {
  const typical = formatTypical(row.typicalMin, row.typicalMax)
  const description = typical
    ? `${formatFrom(row.from)}. ${typical} (not a myCHEF floor). Final quote depends on guest count, menu, venue, and service level.`
    : `${formatFrom(row.from)}. Final quote depends on guest count, menu, venue, and service level.`
  return {
    '@type': 'Offer',
    name: `${row.format}: Dubai`,
    description,
    url: 'https://www.mychef.ae/dubai-catering-prices-guide',
    price: String(row.from),
    priceCurrency: 'AED',
    availability: 'https://schema.org/InStock',
  }
})

const aggregateOfferSchema = {
  '@type': 'AggregateOffer',
  name: 'Dubai Catering Prices Guide',
  description: 'Indicative per-person catering prices in Dubai for private chef, canapés, buffet, plated dinner, BBQ, and yacht catering. Prices are starting points; final quotes are tailored to each event.',
  url: 'https://www.mychef.ae/dubai-catering-prices-guide',
  priceCurrency: 'AED',
  lowPrice: '90',
  highPrice: '950',
  offers: formatOffers,
}

const schema = {
  '@context': 'https://schema.org',
  '@graph': [serviceSchema, articleSchema, aggregateOfferSchema, faqSchema, breadcrumbSchema],
}

/* ────────────────────── Component ────────────────────── */

export default function DubaiCateringPricesGuide() {
  useWhatsAppMessage(WHATSAPP_MESSAGE)
  useScrollTrigger()
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!containerRef.current) return

    gsap.to('.price-hero-h1', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
    gsap.to('.price-hero-sub', { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: 'power3.out' })
    gsap.to('.price-hero-cta', { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, delay: 0.6, ease: 'power3.out' })

    gsap.to('.price-table-row', {
      scrollTrigger: { trigger: '.price-table', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out',
    })

    gsap.to('.price-factor-card', {
      scrollTrigger: { trigger: '.price-factors', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
    })

    gsap.to('.price-quote-item', {
      scrollTrigger: { trigger: '.price-quote', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, x: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.price-dubai-card', {
      scrollTrigger: { trigger: '.price-dubai', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
    })

    gsap.to('.price-link-item', {
      scrollTrigger: { trigger: '.price-links', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out',
    })

    gsap.to('.price-faq-item', {
      scrollTrigger: { trigger: '.price-faq', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.price-cta', {
      scrollTrigger: { trigger: '.price-cta', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
    })
  }, { scope: containerRef })

  return (
    <div ref={containerRef}>
      <SEO
        title="Catering Prices Dubai 2026 | Cost Guide | myCHEF"
        description="2026 catering prices in Dubai per person: private chefs, canapés, buffet, BBQ and yacht events from AED 90. See what drives cost and request an itemised quote."
        canonicalPath="/dubai-catering-prices-guide"
        ogImage="/service-catering.webp"
        schema={schema}
      />

      {/* ═══════════════ Hero ═══════════════ */}
      <NonCateringVisual><section className="relative min-h-[85dvh] md:min-h-[85dvh] md:min-h-[100dvh] flex items-center justify-center bg-black overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed max-lg:bg-scroll"
          style={{ backgroundImage: 'url(/images/catering-dubai-hero.webp)' }}
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 container-custom text-center max-w-[800px] py-20">
          <nav className="mb-6 opacity-0 translate-y-4 price-hero-h1">
            <ol className="flex items-center justify-center gap-2 font-inter text-body-sm">
              <li><Link to="/" className="text-gray-400 hover:text-gold transition-colors">Home</Link></li>
              <li className="text-gray-400">/</li>
              <li><Link to="/guides" className="text-gray-400 hover:text-gold transition-colors">Guides</Link></li>
              <li className="text-gray-400">/</li>
              <li><span className="text-gold">Dubai Catering Prices Guide</span></li>
            </ol>
          </nav>

          <h1 className="font-playfair text-fluid-h1 font-semibold text-white leading-tight mb-6 opacity-0 translate-y-10 price-hero-h1">
            Catering Prices Dubai Guide: What to Budget for Your Event
          </h1>
          <p className="font-inter text-lg text-white/90 max-w-[640px] mx-auto mb-8 leading-relaxed opacity-0 translate-y-5 price-hero-sub">
            A practical breakdown of Dubai catering costs per person, the factors that move the price, and how to request a custom quote that fits your event.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={inquiryHref('/dubai-catering-prices-guide')} className="btn-primary opacity-0 translate-y-4 price-hero-cta">Request your quote</Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary opacity-0 translate-y-4 price-hero-cta"
            >
              <Phone size={16} className="mr-2" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section></NonCateringVisual>

      <TrustSignalStrip />

      {/* ═══════════════ Opening ═══════════════ */}
      <section className="bg-white section-padding">
        <div className="container-custom max-w-[820px] text-center">
          <SectionLabel align="center">PLANNING & BUDGETING</SectionLabel>
          <h2 className="font-playfair text-h2 text-black mb-6">
            Understand Catering Costs Before You Book
          </h2>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed mb-5">
            Catering prices in Dubai vary widely depending on the format, guest count, cuisine, and venue. A private chef dinner for ten will be priced very differently from a buffet for eighty or a yacht cruise for thirty. Understanding the range for each format helps you set a realistic budget and compare quotes on equal terms.
          </p>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed mb-5">
            Drop-off from AED 90. Staffed buffet from AED 120. Canapés and stations from AED 150. Plated AED 700 to 950. Yacht from AED 280. 5% VAT as its own line. The written quote is the event total.
          </p>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed">
            This guide explains typical per-person costs for the most popular Dubai catering formats and the key factors that affect your final quote. For a precise figure, we always recommend a custom proposal based on your specific event details.
          </p>
        </div>
      </section>

      {/* ═══════════════ Price Table ═══════════════ */}
      <section className="bg-black section-padding">
        <div className="container-custom max-w-[1000px]">
          <div className="text-center mb-12">
            <SectionLabel align="center" tone="dark">2026 PRICE RANGES</SectionLabel>
            <h2 className="font-playfair text-h2 text-white">
              Catering Costs Per Person in Dubai
            </h2>
            <p className="font-inter text-body text-gray-400 max-w-[640px] mx-auto mt-4">
              “From” shows the myCHEF starting price for each format. Indicative market ranges provide broader planning context; your menu, guest count and service requirements determine the final quote. For household cooking, a four-hour Fridge Reset is AED 1,350 single or AED 900 member with 4+ prepaid visits per month. A ten-hour Chef by the Day is AED 2,000 single or AED 1,450 member. Before 5% VAT; groceries at actual cost, no markup, and zone transport AED 40–130 per visit are separate. Compare <Link to="/private-chef-dubai/pricing" className="text-gold underline underline-offset-4">private chef Dubai prices</Link> for the complete visit rate card.
            </p>
          </div>

          <div className="price-table overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr className="border-b border-[#333]">
                  <th className="text-left font-inter text-sm uppercase tracking-wider text-gold py-4 px-4">Format</th>
                  <th className="text-left font-inter text-sm uppercase tracking-wider text-gold py-4 px-4">From</th>
                  <th className="text-left font-inter text-sm uppercase tracking-wider text-gold py-4 px-4">Indicative market</th>
                  <th className="text-left font-inter text-sm uppercase tracking-wider text-gold py-4 px-4">Notes</th>
                </tr>
              </thead>
              <tbody>
                {priceTable.map((row, i) => (
                  <tr key={i} className="price-table-row border-b border-charcoal-light opacity-0 translate-y-4">
                    <td className="py-4 px-4 font-playfair text-white text-lg">{row.format}</td>
                    <td className="py-4 px-4 font-inter text-gray-400">AED {row.from}</td>
                    <td className="py-4 px-4 font-inter text-gray-400">{formatTypicalCell(row.typicalMin, row.typicalMax)}</td>
                    <td className="py-4 px-4 font-inter text-body-sm text-gray-500">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══════════════ Cost Factors ═══════════════ */}
      <section className="bg-black section-padding pt-0">
        <div className="container-custom">
          <div className="text-center mb-12">
            <SectionLabel align="center" tone="dark">WHAT DRIVES THE PRICE</SectionLabel>
            <h2 className="font-playfair text-h2 text-white">
              Factors That Affect Catering Cost
            </h2>
          </div>

          <div className="price-factors grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {costFactors.map((factor, i) => {
              const Icon = factor.icon
              return (
                <div key={i} className="price-factor-card bg-charcoal p-8 opacity-0 translate-y-12">
                  <Icon size={36} className="text-gold mb-4" />
                  <h3 className="font-playfair text-h3 text-white mb-3">{factor.title}</h3>
                  <p className="font-inter text-body-sm text-gray-400 leading-relaxed">{factor.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════ Quote Steps ═══════════════ */}
      <section className="bg-cream section-padding">
        <div className="container-custom max-w-[900px]">
          <h2 className="font-playfair text-h2 text-black text-center mb-12">
            How to Get an Accurate Catering Quote
          </h2>

          <div className="price-quote space-y-4">
            {quoteSteps.map((step, i) => (
              <div key={i} className="price-quote-item flex items-start gap-4 bg-white p-6 opacity-0 -translate-x-5">
                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-gold text-black font-inter text-sm font-medium">
                  {i + 1}
                </span>
                <p className="font-inter text-body text-black leading-relaxed pt-0.5">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Why Custom Quotes ═══════════════ */}
      <section className="bg-white section-padding">
        <div className="container-custom max-w-[900px]">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionLabel>BETTER THAN PACKAGES</SectionLabel>
              <h2 className="font-playfair text-h2 text-black mb-6">
                Why Custom Quotes Beat Fixed Packages
              </h2>
              <p className="font-inter text-body-lg text-gray-500 leading-relaxed mb-6">
                Fixed packages can look simple, but they often force you into a predetermined menu, guest count band, or service style that does not match your event. A custom quote starts from your brief and builds outward.
              </p>
              <Link to={inquiryHref('/dubai-catering-prices-guide')} className="btn-primary">Request your quote</Link>
            </div>
            <div className="space-y-4">
              {whyCustom.map((item, i) => (
                <div key={i} className="flex gap-3">
                  <Check size={20} className="text-gold-ink flex-shrink-0 mt-0.5" />
                  <p className="font-inter text-body text-gray-500 leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ Dubai Examples ═══════════════ */}
      <section className="bg-black section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <SectionLabel align="center" tone="dark">DUBAI EVENT EXAMPLES</SectionLabel>
            <h2 className="font-playfair text-h2 text-white">
              Typical Catering Scenarios in Dubai
            </h2>
          </div>

          <div className="price-dubai grid md:grid-cols-2 gap-6">
            {dubaiExamples.map((ex, i) => (
              <div key={i} className="price-dubai-card bg-charcoal p-8 opacity-0 translate-y-10">
                <h3 className="font-playfair text-h3 text-white mb-3">{ex.title}</h3>
                <p className="font-inter text-body-sm text-gray-400 leading-relaxed">{ex.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Internal Links ═══════════════ */}
      <section className="bg-charcoal section-padding">
        <div className="container-custom">
          <h2 className="font-playfair text-h3 text-white text-center mb-10">
            Related Catering Services & Guides
          </h2>

          <div className="price-links grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {internalLinks.map((link, i) => (
              <Link
                key={i}
                to={link.link}
                className="price-link-item group flex items-center justify-between bg-black p-6 opacity-0 hover:bg-[#222] transition-colors"
              >
                <div>
                  <h4 className="font-playfair text-h4 text-white mb-1">{link.title}</h4>
                  <p className="font-inter text-body-sm text-gray-400">{link.description}</p>
                </div>
                <ArrowRight size={18} className="text-gold flex-shrink-0 ml-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ FAQ ═══════════════ */}
      <section className="bg-white py-20">
        <div className="container-custom max-w-[800px]">
          <h2 className="font-playfair text-fluid-h2 text-black text-center mb-10">
            Catering prices Dubai: questions before you ask for a quote
          </h2>

          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* ═══════════════ Final CTA ═══════════════ */}
      <section className="bg-gradient-to-b from-charcoal to-black py-20">
        <div className="container-custom text-center price-cta opacity-0 translate-y-8">
          <h2 className="font-playfair text-h2 text-white mb-4">
            Get a Transparent Catering Quote
          </h2>
          <p className="font-inter text-body-lg text-gray-400 max-w-[600px] mx-auto mb-8">
            Tell us about your event and we will send an itemised custom proposal that matches your menu, guest count, and venue.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={inquiryHref('/dubai-catering-prices-guide')} className="btn-primary">Request your quote</Link>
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
