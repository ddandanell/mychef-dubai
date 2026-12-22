import { NonCateringVisual } from '@/components/catering/CateringEditorial'
// KEYWORD LOCK — generated from docs/seo/myCHEF-AE-SEO-STANDARD.json (npm run seo:locks); the contract wins, edit it there.
//   /new-year-catering-dubai
//     primary:     "new year catering dubai"
//     subkeywords: "new year catering dubai price" · "new year catering cost per person dubai" · "best new year catering dubai" · "new year catering packages dubai" · "new year catering menu dubai" · "halal new year catering dubai" · "new years eve catering dubai" · "chinese new year catering dubai buffet" · "new year dinner dubai" · "new year party food dubai" · "chinese new year dinner at home dubai" · "chinese new year set menu dubai"
//   Rule: primary in title, H1, first 100 words and one H2. Subkeywords inside sentences only. Never target another page's primary.
// END KEYWORD LOCK
import { useRef } from 'react'
import { Link } from 'react-router'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useScrollTrigger } from '@/hooks/useScrollTrigger'
import {
  Sparkles,
  Flame,
  PartyPopper,
  Wine,
  UtensilsCrossed,
  Check,
  Phone,
  ArrowRight,
  Ship,
  Home,
} from 'lucide-react'
import SEO from '../components/SEO'
import TrustSignalStrip from '../components/TrustSignalStrip'
import FaqAccordion from '../components/FaqAccordion'
import LocationStrip from '../components/LocationStrip'
import { useWhatsAppMessage } from '@/context/WhatsAppMessageContext'
import { eventSchema } from '../utils/schema'
import { SectionLabel } from '../components/system'


const WHATSAPP_NUMBER = '971551744849'
const WHATSAPP_MESSAGE = encodeURIComponent('Hi myCHEF Dubai, I\'d like to book New Year\'s Eve catering in Dubai (via mychef.ae/new-year-catering-dubai)')
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

/* ────────────────────── Data ────────────────────── */

const nyeFormats = [
  {
    icon: Sparkles,
    title: 'Gala Dinner',
    description: 'A refined multi-course dinner with elegant plating, wine pairing-style service, and a midnight toast for formal celebrations.',
    link: '/luxury-dining-experiences',
  },
  {
    icon: PartyPopper,
    title: 'Canapé Countdown Party',
    description: 'Circulating canapés, bowl food, and lively stations for cocktail-style parties where guests mingle until midnight.',
    link: '/cocktail-party-catering-dubai',
  },
  {
    icon: Flame,
    title: 'Live Station NYE BBQ',
    description: 'Outdoor grilling, carving stations, and firepit ambience for villa gardens and terraces on Dubai\'s coolest night of the year.',
    link: '/bbq-catering-dubai',
  },
  {
    icon: Ship,
    title: 'Yacht Countdown Catering',
    description: 'Compact, high-end menus designed for yacht galleys, so your guests can watch the fireworks from the water.',
    link: '/yachts',
  },
  {
    icon: Wine,
    title: 'Midnight Toast & Bar',
    description: 'Bartenders, mocktails, bubbles, and a structured midnight toast to mark the moment in style.',
    link: '/private-party-catering-dubai',
  },
  {
    icon: UtensilsCrossed,
    title: 'Family-Style Feast',
    description: 'Generous sharing platters and relaxed service for family gatherings and close friends welcoming the new year together.',
    link: '/catering-dubai',
  },
]

const includedItems = [
  { title: 'Custom NYE Menu Design', description: 'A menu built around your celebration style, guest count, and dietary requirements.' },
  { title: 'Canapés & Amuse-Bouches', description: 'Bite-sized openings and circulating starters to keep energy high early in the evening.' },
  { title: 'Plated Dinner or Buffet', description: 'Choose a formal multi-course dinner or a generous buffet format for larger groups.' },
  { title: 'Live Cooking Stations', description: 'Interactive grills, carving, and chef stations that add theatre to the countdown.' },
  { title: 'Midnight Toast Service', description: 'Structured service for the countdown moment, with bubbles, mocktails, or your preferred toast.' },
  { title: 'Bartenders & Drinks Service', description: 'Professional bar staff and drinks stations scaled to your guest list and format.' },
  { title: 'Event Staff & Hosts', description: 'Waiters, hosts, and support staff to keep service smooth from arrival to departure.' },
  { title: 'Setup, Service & Clear-Down', description: 'Full event support including kitchen setup, service, and post-party cleanup.' },
]

const useCases = [
  {
    title: 'Villa Fireworks Party',
    description: 'Host a private New Year\'s Eve party at your villa in Palm Jumeirah, Emirates Hills, or Dubai Hills with a tailored menu, bar service, and views of the city fireworks.',
  },
  {
    title: 'Yacht Countdown',
    description: 'Watch the fireworks from a yacht you have chartered, with galley-friendly menus, compact setups and a marine catering team.',
  },
  {
    title: 'Corporate Gala Dinner',
    description: 'Ring in the new year with clients, partners, or employees at a Downtown Dubai or DIFC venue with a refined gala menu and professional hospitality.',
  },
  {
    title: 'Rooftop Terrace Celebration',
    description: 'Transform a Dubai Marina or Downtown rooftop into an intimate countdown venue with canapés, cocktails, and a midnight toast under the city lights.',
  },
]

const howItWorks = [
  { step: '01', title: 'Share Your Vision', description: 'Tell us about your venue, guest count, preferred format, and any fireworks or entertainment plans.' },
  { step: '02', title: 'Menu & Format Planning', description: 'We design a menu and service format that matches the energy of your celebration, from gala to garden party.' },
  { step: '03', title: 'Receive a Proposal', description: 'You get a detailed proposal covering food, drinks, staff, timing, and logistics for the evening.' },
  { step: '04', title: 'Confirm & Reserve', description: 'Approve the details and secure your date. We coordinate with your venue or yacht crew as needed.' },
  { step: '05', title: 'Team Prep & Arrival', description: 'Chefs in our network and the event team arrive early with ingredients, equipment, and a clear service timeline.' },
  { step: '06', title: 'Countdown & Clear-Down', description: 'We serve through midnight, manage the toast, and clear down afterwards.' },
]

const faqs = [
  {
    q: 'Can you cater New Year\'s Eve on a yacht in Dubai?',
    a: 'Yes. We provide yacht-friendly menus, compact galley setups, and experienced service teams for New Year\'s Eve yacht celebrations in Dubai Marina, Palm Jumeirah, and surrounding waters.',
  },
  {
    q: 'Do you provide a midnight toast service?',
    a: 'Yes. We structure the service around the countdown moment, providing glassware, bubbles, mocktails or your chosen toast so the glasses are ready at midnight.',
  },
  {
    q: 'Can you handle large villa parties on New Year\'s Eve?',
    a: 'Yes. We regularly cater villa parties from thirty to several hundred guests, scaling the kitchen, menu, and staffing to match the size and style of your event.',
  },
  {
    q: 'What menu styles do you offer for New Year\'s Eve?',
    a: 'We offer gala dinners, canapé parties, live-station BBQs, family-style feasts, and yacht countdown menus. Each is adapted to your venue, guest count, and celebration style.',
  },
  {
    q: 'Do you include bar staff and bartenders?',
    a: 'Yes. We provide bartenders, drinks stations, and mocktail or champagne service as part of your package, scaled to the number of guests and the format of the evening.',
  },
  {
    q: 'How far in advance should I book New Year\'s Eve catering?',
    a: 'We recommend booking four to eight weeks in advance for New Year\'s Eve. Yachts, large villas, and prime venues are especially busy, so earlier planning is advised.',
  },
  { q: "How much does New Year's Eve catering cost in Dubai?", a: "New Year's Eve catering in Dubai is priced by custom quote, because the cost depends on your guest count, menu format, staffing, and venue rather than a fixed per-head rate. Once you share your date, headcount, and vision, we build a detailed proposal covering food, drinks, staff, and logistics, and 5% VAT applies. For a broader sense of how our pricing works, see our [private chef prices in Dubai](/private-chef-dubai/pricing)." },
  { q: "Why does New Year's Eve catering cost more than a regular event?", a: "New Year's Eve is Dubai's busiest night of the year, so ingredient sourcing, chef availability, and staffing all come at a premium during the countdown period. We stay transparent about this in your quote and show exactly what your investment covers, from menu design and shopping to on-site cooking, plating, and full cleanup. Booking early is the best way to lock in the format you want before peak demand fills our calendar." },
  { q: "What exactly is included in a New Year's Eve catering booking?", a: "Every booking includes custom menu design, ingredient sourcing and shopping, on-site cooking, plating and serving, and full cleanup afterwards, so you are not left with a kitchen to manage at midnight. We also structure the countdown moment with a midnight toast service, and serving staff and bartenders are available as an option scaled to your guest list. You host and enjoy the evening while our team handles every detail end to end." },
  { q: "Is your New Year's Eve catering halal?", a: "Yes, our New Year's Eve menus are halal sourced by default, using suppliers that meet Dubai food-safety standards. If your celebration includes guests with specific dietary or religious requirements, just tell us in advance and we adjust the menu accordingly. You can see how we approach this across our wider [halal catering in Dubai](/halal-catering-dubai)." },
  { q: "Are your chefs and kitchens licensed and food-safe?", a: "myCHEF coordinates services through culinary partners. Food handling, transport and service arrangements are reviewed for the booking. If your venue or organisation requires specific licensing or food-safety documentation, tell us early so the relevant information can be requested and reviewed before confirmation." },
  { q: "What is the minimum number of guests for New Year's Eve catering?", a: "We cater New Year's Eve celebrations across a wide range of sizes, from intimate dinners for a handful of guests to villa parties of several hundred. Rather than enforcing a rigid minimum, we scale the menu, kitchen setup, and staffing to fit your group and format. Share your expected headcount and we will recommend the format that works best for the night." },
  { q: "Can you cater a last-minute New Year's Eve booking?", a: "We do take late New Year's Eve bookings when our calendar allows, but the countdown period books up quickly, so availability is never guaranteed at the last minute. The sooner you reach out, the more menu, staffing, and format options remain open for your date. Message us and we typically reply within 15 minutes during business hours to confirm whether we can accommodate you." },
  { q: "Do you provide serving staff and waiters for the evening?", a: "Yes, professional serving staff, hosts, and bartenders are available as an option and scaled to your guest count and service style. For a formal gala dinner we bring plated-service waiters, while a canapé countdown party is staffed for circulating service and drinks. You tell us the format and we build the right team around it so service stays smooth from arrival to midnight." },
  { q: "Can you handle alcohol and a bar for our New Year's Eve party?", a: "Yes, we provide professional bartenders and structured drinks service, including a midnight toast with bubbles or mocktails scaled to your guest list. For events at private homes and villas, we coordinate the bar setup and service around your own supply and any licensing your venue requires. Let us know your preferences and we plan the bar side of the evening alongside the food." },
  { q: "Which Dubai areas and venues do you cater on New Year's Eve?", a: "We cater New Year's Eve celebrations across Dubai, including villas in Palm Jumeirah, Emirates Hills, and Dubai Hills, yachts in Dubai Marina, rooftops downtown, and corporate venues in DIFC. Many of these spots offer views of the Burj Khalifa or Atlantis fireworks, and we design compact setups that work in any kitchen or galley. We also cater [villas and private residences](/villas-private-residences) throughout the emirate." },
  { q: "How do you handle guests with allergies or special diets on the night?", a: "We build your New Year's Eve menu around any allergies, intolerances, or dietary preferences you share in advance, from vegan and vegetarian to gluten-free and nut-free requests. Because our chefs cook on-site and source ingredients themselves, we keep tight control over what goes into each dish. Just flag every requirement when you enquire so we can plan safe, delicious options for every guest." },
  { q: "How does the timing work so food is ready for the countdown?", a: "We plan a detailed service timeline around your countdown, arriving early to set up, prep, and cook so courses land at the right moments through the evening. Canapés and early courses keep energy high, the main service is timed before midnight, and the toast is structured for the exact countdown moment. Our team then manages the clear-down afterwards, so your night ends without any cleanup on your part." },
  { q: "Do you charge a deposit, and what happens if plans change?", a: "We confirm your New Year's Eve date with a booking arrangement covered in your proposal, and because this is a peak-demand night, terms are set out clearly before you commit. If your guest count or details shift, let us know as early as possible and we do our best to adapt the menu and staffing. Reach out through our [contact page](/contact) and we will walk you through the specifics for your event." },
  { q: "How is full-service catering different from a restaurant package on New Year's Eve?", a: "Full-service catering brings the chefs, menu and service to a villa, yacht or venue you already have, so you are not in a restaurant queue on a fixed set menu. The team cooks, serves and clears. You host the countdown at your own address." },
  {
    q: 'Do you also do new year dinner Dubai?',
    a: 'One team, your address, menu built for the occasion, and an itemised quote before you commit.',
  },
]

const relatedServices = [
  {
    title: 'Party Catering',
    description: 'Catering for celebrations of every size, from a small dinner to a large villa party.',
    image: '/service-events.webp',
    link: '/private-party-catering-dubai',
  },
  {
    title: 'Yacht Catering',
    description: 'Marine-friendly menus and service for yacht events, sunset cruises, and countdown celebrations.',
    image: '/service-luxury-dining.webp',
    link: '/yachts',
  },
  {
    title: 'Luxury Dining Experiences',
    description: 'Multi-course private dining, wine-style service, and refined menus for special occasions.',
    image: '/service-villa.webp',
    link: '/luxury-dining-experiences',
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
  name: "New Year's Eve Catering Dubai",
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
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'New Year Catering Dubai Formats & Starting Rates',
    itemListElement: [
      { '@type': 'Offer', name: 'Drop-Off New Year Party Food & Canapés', priceCurrency: 'AED', price: '90', description: 'Starting from AED 90 per person before 5% VAT. Ready-to-serve savoury and sweet platters delivered across Dubai.' },
      { '@type': 'Offer', name: 'Staffed New Year Buffet or Live BBQ', priceCurrency: 'AED', price: '120', description: 'Starting from AED 120–150 per person before 5% VAT. Chefs, live grill or carving stations, service staff and full clear-down.' },
      { '@type': 'Offer', name: 'Chef-Led Plated New Year Gala Dinner', priceCurrency: 'AED', price: '700', description: 'Starting from AED 700 per person before 5% VAT. Multi-course on-site cooking, plating, midnight toast and spotless kitchen cleanup.' },
    ],
  },
}

const breadcrumbSchema = {
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mychef.ae/' },
    { '@type': 'ListItem', position: 2, name: 'New Year\'s Eve Catering Dubai', item: 'https://www.mychef.ae/new-year-catering-dubai' },
  ],
}

const nyeEventSchema = eventSchema(
  "New Year's Eve Catering Dubai",
  'Gala dinners, yacht countdowns, and villa party catering for New Year\'s Eve in Dubai.',
  undefined,
  undefined,
  'Dubai',
  '/new-year-catering-dubai',
)

const schema = {
  '@context': 'https://schema.org',
  '@graph': [serviceSchema, nyeEventSchema, faqSchema, breadcrumbSchema],
}

/* ────────────────────── Component ────────────────────── */

const PAGE_WHATSAPP_MESSAGE = "Hi myCHEF Dubai, I'd like a New Year quote in Dubai. Date: __ Guests: __ Area: __"
export default function NewYearCatering() {
  useScrollTrigger()
  useWhatsAppMessage(PAGE_WHATSAPP_MESSAGE)
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!containerRef.current) return

    gsap.to('.nye-hero-h1', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
    gsap.to('.nye-hero-sub', { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: 'power3.out' })
    gsap.to('.nye-hero-cta', { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, delay: 0.6, ease: 'power3.out' })

    gsap.to('.nye-fmt-card', {
      scrollTrigger: { trigger: '.nye-fmt-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
    })

    gsap.to('.nye-uc-item', {
      scrollTrigger: { trigger: '.nye-uc-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.nye-inc-item', {
      scrollTrigger: { trigger: '.nye-inc-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, x: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.nye-step-item', {
      scrollTrigger: { trigger: '.nye-steps', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.nye-faq-item', {
      scrollTrigger: { trigger: '.nye-faq', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.nye-rel-card', {
      scrollTrigger: { trigger: '.nye-rel-grid', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
    })

    gsap.to('.nye-cta', {
      scrollTrigger: { trigger: '.nye-cta', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
    })
  }, { scope: containerRef })

  return (
    <div ref={containerRef}>
      <SEO
        title="New Year Catering Dubai | Custom Quote | myCHEF"
        description="New Year catering Dubai for villa, yacht and rooftop countdown nights: canapés, dinner or buffet, live stations, bar and midnight toast, then we clear down."
        canonicalPath="/new-year-catering-dubai"
        ogImage="/service-luxury-dining.webp"
        hideSiteName
        schema={schema}
      />

      {/* ═══════════════ Section 1: Hero ═══════════════ */}
      <NonCateringVisual><section className="relative min-h-[85dvh] md:min-h-[85dvh] md:min-h-[100dvh] flex items-center justify-center bg-black overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed max-lg:bg-scroll"
          style={{ backgroundImage: 'url(/images/new-year-catering-dubai-hero.webp)' }}
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 container-custom text-center max-w-[800px] py-20">
          <nav className="mb-6 opacity-0 translate-y-4 nye-hero-h1">
            <ol className="flex items-center justify-center gap-2 font-inter text-body-sm">
              <li><Link to="/" className="text-gray-400 hover:text-gold transition-colors">Home</Link></li>
              <li className="text-gray-400">/</li>
              <li><Link to="/events" className="text-gray-400 hover:text-gold transition-colors">Events</Link></li>
              <li className="text-gray-400">/</li>
              <li><span className="text-gold">New Year's Eve Catering Dubai</span></li>
            </ol>
          </nav>

          <h1 className="font-playfair text-fluid-h1 font-semibold text-white leading-tight mb-6 opacity-0 translate-y-10 nye-hero-h1">
            New Year Catering Dubai
          </h1>
          <p className="font-inter text-lg text-white/90 max-w-[640px] mx-auto mb-8 leading-relaxed opacity-0 translate-y-5 nye-hero-sub">
            Skip restaurant queues and minimum-spend markups. Book New Years Eve catering Dubai hosts rely on for Palm Jumeirah villas, chartered yachts and Downtown rooftops. Drop-off New Year party food starts from AED 90 per person and chef-led plated dinners from AED 700 per person (before 5% VAT; 31 December peak surcharge up to 50%, confirmed upfront). We cook, pour the midnight toast and leave your kitchen spotless.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/inquiry?from=/new-year-catering-dubai" className="btn-primary opacity-0 translate-y-4 nye-hero-cta">Get a New Year Quote</Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary opacity-0 translate-y-4 nye-hero-cta"
            >
              <Phone size={16} className="mr-2" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section></NonCateringVisual>

      <TrustSignalStrip variant="dark" />

      {/* ═══════════════ Urgency Banner ═══════════════ */}
      <section className="bg-gold py-4">
        <div className="container-custom text-center">
          <p className="font-inter text-sm font-medium text-black">
            Book early. 31 December fills first.
          </p>
        </div>
      </section>

      {/* ═══════════════ Section 2: Opening + Pricing Table ═══════════════ */}
      <section className="bg-[#F6F3EE] section-padding">
        <div className="container-custom max-w-[960px]">
          <div className="text-center max-w-[780px] mx-auto">
            <SectionLabel align="center">Dubai's Biggest Night</SectionLabel>
            <h2 className="font-playfair text-h2 text-[#0B0A09] mb-5">
              New Year catering Dubai, planned around the countdown
            </h2>
            <p className="font-inter text-body-lg text-[#4A433D] leading-relaxed mb-4">
              Watch the Burj Khalifa or Palm Jumeirah fireworks from your own terrace or chartered yacht instead of queuing for a fixed hotel set menu. Every New Year catering Dubai price is confirmed in writing before you pay a deposit, so you can compare New Year catering cost per person Dubai options across drop-off platters, live BBQ buffets and seated dinners.
            </p>
            <p className="font-inter text-body-lg text-[#4A433D] leading-relaxed mb-9">
              Share your venue, headcount and timing on WhatsApp and our team replies within 15 minutes with a clear menu and staffing plan. See how this connects with our <Link to="/events" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">event catering in Dubai</Link>, <Link to="/private-chef-dubai" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">private chef in Dubai</Link> and <Link to="/christmas-catering-dubai" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">Christmas catering in Dubai</Link>.
            </p>
          </div>

          <div className="overflow-x-auto border border-[#0B0A09]/15 bg-white shadow-sm">
            <table className="w-full min-w-[680px] text-left font-inter text-sm border-collapse tabular-nums">
              <caption className="sr-only">New Year catering Dubai formats, starting prices per person and inclusions</caption>
              <thead>
                <tr className="bg-[#0B0A09] text-[#F6F3EE] text-xs uppercase tracking-wider">
                  <th scope="col" className="py-4 px-5 font-semibold">Format</th>
                  <th scope="col" className="py-4 px-5 font-semibold">Starting Rate</th>
                  <th scope="col" className="py-4 px-5 font-semibold">Best For</th>
                  <th scope="col" className="py-4 px-5 font-semibold">What Is Included</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0B0A09]/10 text-[#3F3A35]">
                <tr>
                  <th scope="row" className="py-4 px-5 font-semibold text-[#0B0A09]">Drop-Off Party Food &amp; Canapés</th>
                  <td className="py-4 px-5 font-semibold text-[#0B0A09] whitespace-nowrap">From AED 90 / guest</td>
                  <td className="py-4 px-5">Apartments, rooftops &amp; casual house parties</td>
                  <td className="py-4 px-5">Ready-to-serve savoury &amp; sweet New Year party food Dubai platters delivered on time</td>
                </tr>
                <tr className="bg-[#FAF5EB]">
                  <th scope="row" className="py-4 px-5 font-semibold text-[#0B0A09]">
                    Staffed Buffet or Live BBQ
                    <span className="ml-2 inline-block px-2 py-0.5 text-[10px] uppercase tracking-wider bg-[#0B0A09] text-[#C8A97E] font-semibold align-middle">Most Booked</span>
                  </th>
                  <td className="py-4 px-5 font-semibold text-[#0B0A09] whitespace-nowrap">From AED 120–150 / guest</td>
                  <td className="py-4 px-5">Villa gardens (20–200+ guests) &amp; terraces</td>
                  <td className="py-4 px-5">Chefs, live grill/carving stations, buffet setup, service staff &amp; full clear-down</td>
                </tr>
                <tr>
                  <th scope="row" className="py-4 px-5 font-semibold text-[#0B0A09]">Chef-Led Plated Gala Dinner</th>
                  <td className="py-4 px-5 font-semibold text-[#0B0A09] whitespace-nowrap">From AED 700 / guest</td>
                  <td className="py-4 px-5">Seated villa dinners, penthouses &amp; VIP tables</td>
                  <td className="py-4 px-5">Multi-course on-site cooking, table plating, midnight toast &amp; spotless kitchen cleanup</td>
                </tr>
                <tr>
                  <th scope="row" className="py-4 px-5 font-semibold text-[#0B0A09]">Yacht Countdown Catering</th>
                  <td className="py-4 px-5 font-semibold text-[#0B0A09] whitespace-nowrap">Custom quote</td>
                  <td className="py-4 px-5">Chartered yachts in Dubai Marina &amp; Palm</td>
                  <td className="py-4 px-5">Galley-ready menu, marine-safe plating, bar staff &amp; fireworks service timing</td>
                </tr>
                <tr>
                  <th scope="row" className="py-4 px-5 font-semibold text-[#0B0A09]">Chinese New Year Buffet &amp; Set Menu</th>
                  <td className="py-4 px-5 font-semibold text-[#0B0A09] whitespace-nowrap">Custom quote</td>
                  <td className="py-4 px-5">Lunar New Year family dinners &amp; corporate events</td>
                  <td className="py-4 px-5">Prosperity dishes, sharing platters or plated courses, halal-ready by default</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="font-inter text-xs text-[#5E554D] mt-3 text-center">
            Rates exclude 5% VAT. 31 December bookings can carry up to a 50% peak-date surcharge, shown clearly in your written proposal before deposit. Compare <Link to="/menus" className="text-gold-ink underline underline-offset-4">catering menus in Dubai</Link> or <Link to="/private-chef-dubai/pricing" className="text-gold-ink underline underline-offset-4">private chef prices in Dubai</Link>.
          </p>

          <div className="mt-8 p-6 bg-[#141210] text-[#F6F3EE] border border-[#C8A97E]/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div>
              <p className="font-playfair text-xl text-white mb-1">Not sure which format fits your venue or headcount?</p>
              <p className="font-inter text-sm text-white/75">Send your date, guest count and Dubai area. We reply in 15 minutes with a clear written quote.</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link to="/inquiry?from=/new-year-catering-dubai" className="btn-primary text-sm">Get a Written Quote</Link>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm">
                <Phone size={15} className="mr-1.5" /> WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 3: Target Audience ═══════════════ */}
      <section className="bg-cream section-padding">
        <div className="container-custom max-w-[900px] text-center">
          <SectionLabel align="center">Who Our NYE Catering Is For</SectionLabel>
          <h2 className="font-playfair text-h2 text-black mb-6">
            Celebrate with your guests throughout the evening
          </h2>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed">
            New Year catering Dubai is for villa countdown parties, family tables, year-end galas and yachts you have chartered. We also cook in hotel suites, rooftop terraces and boardrooms. Menu, format and staffing follow the occasion and the room. You host; the team cooks, serves and clears after midnight.
          </p>
        </div>
      </section>

      {/* ═══════════════ Section 4: Formats / Menu Options ═══════════════ */}
      <section className="bg-[#0B0A09] section-padding">
        <div className="container-custom">
          <div className="text-center mb-12 max-w-[740px] mx-auto">
            <SectionLabel align="center" tone="dark">New Year's Eve Menus &amp; Formats</SectionLabel>
            <h2 className="font-playfair text-h2 text-white mb-4">
              Catering Styles for the Countdown
            </h2>
            <p className="font-inter text-body text-white/70 leading-relaxed">
              Every New Year catering menu Dubai chefs prepare is built around your room and guest count. Hosts looking for the best New Year catering Dubai offers pick from these six New Year catering packages Dubai villas, yachts and offices book most often — and every option is available as halal New Year catering Dubai by default.
            </p>
          </div>

          <div className="nye-fmt-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nyeFormats.map((fmt, i) => {
              const Icon = fmt.icon
              return (
                <Link
                  key={i}
                  to={fmt.link}
                  className="nye-fmt-card group bg-[#141210] border border-[#C8A97E]/15 hover:border-[#C8A97E]/45 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.45)] opacity-0 translate-y-12"
                >
                  <Icon size={32} className="text-[#C8A97E] mb-4" />
                  <h3 className="font-playfair text-h3 text-white mb-3">{fmt.title}</h3>
                  <p className="font-inter text-body-sm text-white/70 leading-relaxed mb-4">
                    {fmt.description}
                  </p>
                  <span className="inline-flex items-center gap-1 font-inter text-body-sm uppercase tracking-wider text-[#C8A97E] group-hover:text-white transition-colors">
                    Explore format <ArrowRight size={14} />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 5: What's Included ═══════════════ */}
      <section className="bg-cream section-padding">
        <div className="container-custom max-w-[1000px]">
          <h2 className="font-playfair text-h2 text-black text-center mb-12">
            What Our New Year's Eve Catering Includes
          </h2>

          <div className="nye-inc-grid grid md:grid-cols-2 gap-6">
            {includedItems.map((item, i) => (
              <div key={i} className="nye-inc-item flex gap-3 opacity-0 -translate-x-5">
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

      {/* ═══════════════ Section 6: How It Works ═══════════════ */}
      <section className="bg-black section-padding">
        <div className="container-custom max-w-[1000px]">
          <div className="text-center mb-12">
            <SectionLabel align="center" tone="dark">How It Works</SectionLabel>
            <h2 className="font-playfair text-h2 text-white">
              From Inquiry to Midnight Toast
            </h2>
          </div>

          <div className="nye-steps grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {howItWorks.map((step, i) => (
              <div key={i} className="nye-step-item bg-charcoal p-8 opacity-0 translate-y-10">
                <span className="font-playfair text-fluid-h3 text-gold/40 block mb-3">{step.step}</span>
                <h3 className="font-playfair text-h3 text-white mb-2">{step.title}</h3>
                <p className="font-inter text-body-sm text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 7: What the team does on the night ═══════════════ */}
      <section className="bg-white section-padding">
        <div className="container-custom max-w-[820px] text-center">
          <SectionLabel align="center">What the team does on the night</SectionLabel>
          <h2 className="font-playfair text-h2 text-black mb-6">
            Arrival, courses, toast, clear-down
          </h2>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed mb-5">
            New Year's Eve is a timing job. We plan guest arrival, the main service, the midnight toast and the clear-down. Teams cook in private villas, homes, offices, yachts and event spaces. The menu follows the venue you have, who is eating and how formal the night is.
          </p>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed mb-5">
            We do not sell a single off-the-shelf NYE package. You get a written proposal covering food, drinks, staffing and timing. Guest count, dietary notes and format go into that draft before you confirm.
          </p>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed">
            Hosting a Lunar New Year gathering in January or February? We also arrange a Chinese New Year catering Dubai buffet for offices and larger villa celebrations, as well as a private Chinese New Year dinner at home Dubai families book with a custom Chinese New Year set menu Dubai chefs prepare fresh in your kitchen. Hosting friends again on 1 January? Pair your countdown with our <Link to="/brunch-catering-dubai" className="text-gold-ink underline underline-offset-4 hover:text-gold">New Year's Day brunch catering in Dubai</Link>.
          </p>
        </div>
      </section>

      {/* ═══════════════ Section 8: Dubai Use Cases ═══════════════ */}
      <section className="bg-black section-padding pt-0">
        <div className="container-custom">
          <div className="text-center mb-12">
            <SectionLabel align="center" tone="dark">Dubai New Year's Eve Celebrations</SectionLabel>
            <h2 className="font-playfair text-h2 text-white">
              Addresses we cook the countdown at
            </h2>
          </div>

          <div className="nye-uc-grid grid md:grid-cols-2 gap-6">
            {useCases.map((uc, i) => (
              <div key={i} className="nye-uc-item bg-charcoal p-8 opacity-0 translate-y-10">
                <Home size={28} className="text-gold mb-4" />
                <h3 className="font-playfair text-h3 text-white mb-3">{uc.title}</h3>
                <p className="font-inter text-body-sm text-gray-400 leading-relaxed">{uc.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 9: Internal Links ═══════════════ */}
      <section className="bg-charcoal section-padding">
        <div className="container-custom max-w-[900px]">
          <h2 className="font-playfair text-h3 text-white text-center mb-8">
            Explore Related Services & Locations
          </h2>
          <p className="font-inter text-body text-gray-400 text-center mb-8 leading-relaxed">
            New Year's Eve catering sits next to our other event, yacht and dining pages. Use these if the brief is a party, a yacht you have chartered, or a plated dinner.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/events" className="px-5 py-2.5 border border-gold/30 text-gold font-inter text-sm hover:bg-gold hover:text-black transition-colors rounded-sm">Events</Link>
            <Link to="/catering-dubai" className="px-5 py-2.5 border border-gold/30 text-gold font-inter text-sm hover:bg-gold hover:text-black transition-colors rounded-sm">Catering Dubai</Link>
            <Link to="/private-party-catering-dubai" className="px-5 py-2.5 border border-gold/30 text-gold font-inter text-sm hover:bg-gold hover:text-black transition-colors rounded-sm">Party Catering</Link>
            <Link to="/yachts" className="px-5 py-2.5 border border-gold/30 text-gold font-inter text-sm hover:bg-gold hover:text-black transition-colors rounded-sm">Yacht Catering</Link>
            <Link to="/corporate" className="px-5 py-2.5 border border-gold/30 text-gold font-inter text-sm hover:bg-gold hover:text-black transition-colors rounded-sm">Corporate Catering</Link>
            <Link to="/villas-private-residences" className="px-5 py-2.5 border border-gold/30 text-gold font-inter text-sm hover:bg-gold hover:text-black transition-colors rounded-sm">Villa Catering</Link>
            <Link to="/luxury-dining-experiences" className="px-5 py-2.5 border border-gold/30 text-gold font-inter text-sm hover:bg-gold hover:text-black transition-colors rounded-sm">Luxury Dining</Link>
            <Link to="/bbq-catering-dubai" className="px-5 py-2.5 border border-gold/30 text-gold font-inter text-sm hover:bg-gold hover:text-black transition-colors rounded-sm">Live BBQ Catering</Link>
            <Link to="/locations/palm-jumeirah" className="px-5 py-2.5 border border-gold/30 text-gold font-inter text-sm hover:bg-gold hover:text-black transition-colors rounded-sm">Palm Jumeirah</Link>
            <Link to="/locations/dubai-marina" className="px-5 py-2.5 border border-gold/30 text-gold font-inter text-sm hover:bg-gold hover:text-black transition-colors rounded-sm">Dubai Marina</Link>
            <Link to="/locations/downtown-dubai" className="px-5 py-2.5 border border-gold/30 text-gold font-inter text-sm hover:bg-gold hover:text-black transition-colors rounded-sm">Downtown Dubai</Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 9b: Related Seasonal Services ═══════════════ */}
      <section className="bg-cream section-padding">
        <div className="container-custom max-w-[900px]">
          <h2 className="font-playfair text-h3 text-black text-center mb-8">
            Related Seasonal Services
          </h2>
          <p className="font-inter text-body text-gray-500 text-center mb-8 leading-relaxed">
            Celebrate the festive season across Dubai with these related catering services.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/christmas-catering-dubai" className="px-5 py-2.5 border border-gold/30 text-gold-ink font-inter text-sm hover:bg-gold hover:text-black transition-colors rounded-sm">Christmas Catering Dubai</Link>
            <Link to="/cocktail-party-catering-dubai" className="px-5 py-2.5 border border-gold/30 text-gold-ink font-inter text-sm hover:bg-gold hover:text-black transition-colors rounded-sm">Cocktail Party Catering Dubai</Link>
            <Link to="/brunch-catering-dubai" className="px-5 py-2.5 border border-gold/30 text-gold-ink font-inter text-sm hover:bg-gold hover:text-black transition-colors rounded-sm">Brunch Catering Dubai</Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ Section 10: FAQ ═══════════════ */}
      <section className="bg-white py-20">
        <div className="container-custom max-w-[800px]">
          <h2 className="font-playfair text-fluid-h2 text-black text-center mb-10">
            The questions we get before a New Year booking
          </h2>

          <FaqAccordion items={faqs} showJumpNav />
        </div>
      </section>

      {/* ═══════════════ Section 11: Related Services ═══════════════ */}
      <section className="bg-black py-20">
        <div className="container-custom">
          <h3 className="font-playfair text-h3 text-white text-center mb-10">
            You May Also Like
          </h3>

          <div className="nye-rel-grid grid md:grid-cols-3 gap-6">
            {relatedServices.map((svc, i) => (
              <Link
                key={i}
                to={svc.link}
                className="nye-rel-card group bg-charcoal overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)] opacity-0 translate-y-12"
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

      <LocationStrip title="New Year's Eve catering across Dubai" />

      {/* ═══════════════ Section 12: Final CTA ═══════════════ */}
      <section className="bg-gradient-to-b from-charcoal to-black py-20">
        <div className="container-custom text-center nye-cta opacity-0 translate-y-8">
          <h2 className="font-playfair text-h2 text-white mb-4">
            Lock in your 31 December chef &amp; catering team
          </h2>
          <p className="font-inter text-body-lg text-gray-400 max-w-[600px] mx-auto mb-8">
            Send your venue, guest count and preferred format on WhatsApp. We reply within 15 minutes with a clear menu, transparent quote, midnight toast timeline and full clear-down plan.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/inquiry?from=/new-year-catering-dubai" className="btn-primary">Get a New Year Quote</Link>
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
