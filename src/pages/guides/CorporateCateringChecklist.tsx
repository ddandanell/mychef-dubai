import { NonCateringVisual } from '@/components/catering/CateringEditorial'
// KEYWORD LOCK — generated from docs/seo/myCHEF-AE-SEO-STANDARD.json (npm run seo:locks); the contract wins, edit it there.
//   /corporate-catering-checklist-dubai
//     primary:     "corporate catering checklist dubai"
//     subkeywords: "how to plan corporate catering dubai" · "corporate event catering checklist" · "what to ask a corporate caterer dubai" · "catering checklist for caterers" · "catering checklist for events" · "corporate catering services in dubai" · "dubai catering prices" · "catering checklist"
//   Rule: primary in title, H1, first 100 words and one H2. Subkeywords inside sentences only. Never target another page's primary.
// END KEYWORD LOCK
import { useRef } from 'react'
import { useWhatsAppMessage } from '@/context/WhatsAppMessageContext'
import { Link } from 'react-router'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useScrollTrigger } from '@/hooks/useScrollTrigger'
import {
  Phone,
  ArrowRight,
  Check,
} from 'lucide-react'
import SEO from '../../components/SEO'
import TrustSignalStrip from '../../components/TrustSignalStrip'
import FaqAccordion from '../../components/FaqAccordion'
import { howToSchema } from '../../utils/schema'
import { SectionLabel } from '../../components/system'
import CorporatePackageCompare from '@/components/corporate/CorporatePackageCompare'
import CorporateInventory from '@/components/corporate/CorporateInventory'
import { packageById } from '@/content/corporatePackages'


const WHATSAPP_NUMBER = '971551744849'
const WHATSAPP_MESSAGE = encodeURIComponent('Hi myCHEF Dubai, I\'d like a corporate catering checklist and quote (via mychef.ae/corporate-catering-checklist-dubai)')
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

/* ────────────────────── Data ────────────────────── */

const preEvent = [
  {
    title: 'Confirm headcount',
    description: 'Collect RSVPs and dietary requirements early. Build in a small buffer for last-minute attendees and no-shows.',
  },
  {
    title: 'Define the format',
    description: 'Breakfast, working lunch, boardroom meeting, standing canapé reception, or buffet? The format shapes menu, staff, and timing.',
  },
  {
    title: 'Set the timing',
    description: 'Agree on arrival, service, and clear-down windows. Corporate events usually run to tight schedules, so precision matters.',
  },
  {
    title: 'Agree the budget',
    description: 'Set a per-person budget range and ask for an itemised quote covering food, staff, rentals, transport, and VAT.',
  },
  {
    title: 'Handle dietary needs',
    description: 'Gather vegetarian, vegan, halal, gluten-free, and allergy information. A professional caterer builds these into the menu seamlessly.',
  },
  {
    title: 'Brief the venue',
    description: 'Share loading access, parking, kitchen facilities, power, and security requirements with your caterer well in advance.',
  },
]

const menuFormats = [
  {
    title: 'Breakfast catering',
    description: 'Pastries, fruit, yoghurt, eggs, smoothie bowls, granola, and barista coffee for early meetings and launches.',
  },
  {
    title: 'Working lunch',
    description: 'Individual boxed lunches or shared platters that are easy to eat while continuing discussion. Clean and efficient.',
  },
  {
    title: 'Buffet lunch',
    description: 'Hot and cold stations for larger groups, with clear dietary labels and fast service lines.',
  },
  {
    title: 'Canapé reception',
    description: 'Circulating bites and drinks for networking events, product launches, and client entertaining.',
  },
]

const serviceFlow = [
  'Caterer arrives and sets up before guests enter the room.',
  'Food is refreshed and kept at correct temperature throughout service.',
  'Staff maintain discreet, professional service without interrupting meetings.',
  'Dietary options are clearly labelled and separately served where needed.',
  'Clear-down happens efficiently between sessions or after the event.',
]

const postEvent = [
  'Review attendance against the order to refine future events.',
  'Collect feedback on food quality, variety, and service timing.',
  'Confirm final invoice matches the agreed quote and any last-minute changes.',
  'Update your preferred caterer brief with lessons learned for next time.',
]

const dubaiExamples = [
  { title: 'DIFC boardroom lunch', description: 'A working lunch for senior executives with individually plated meals and dietary-labelled options.' },
  { title: 'Business Bay product launch', description: 'Canapés and mocktails served during a networking reception for press and clients.' },
  { title: 'Dubai Media City breakfast briefing', description: 'Continental breakfast, fresh juice, and coffee for an early-morning team update.' },
  { title: 'JAFZA training-day buffet', description: 'Hot and cold buffet stations for a full-day training session with rotating seating.' },
]

const internalLinks = [
  { title: 'Corporate Catering Dubai', link: '/corporate', description: 'fully-coordinated catering for offices and events.' },
  { title: 'Office Catering Dubai', link: '/office-catering-dubai', description: 'Daily and one-off office lunch solutions.' },
  { title: 'Business Lunch Catering', link: '/business-lunch-catering-dubai', description: 'Refined lunches for meetings and client entertaining.' },
  { title: 'Conference Catering Dubai', link: '/conference-catering-dubai', description: 'Multi-day event catering for conferences and seminars.' },
  { title: 'Canapé Catering Dubai', link: '/canape-catering-dubai', description: 'Bite-sized menus for corporate receptions.' },
  { title: 'Dubai Catering Prices Guide', link: '/dubai-catering-prices-guide', description: 'Budget guidance for corporate catering formats.' },
]

const faqs = [
  {
    q: 'How far in advance should I order corporate catering in Dubai?',
    a: 'For regular office lunches, one to two days is usually enough. For large events, launches, or conferences, book one to two weeks ahead. During peak season, earlier is safer.',
  },
  {
    q: 'What information does a caterer need for a corporate event?',
    a: 'Headcount, event format, timing, venue address, dietary requirements, budget, and any branding or presentation preferences. The more detail you share, the smoother the service.',
  },
  {
    q: 'Can you cater dietary requirements for corporate groups?',
    a: 'Yes. We handle vegetarian, vegan, halal, gluten-free, dairy-free, and allergen requirements as standard. All dishes are clearly labelled so guests can choose confidently.',
  },
  {
    q: 'What is the best format for a working lunch?',
    a: 'Boxed lunches, individual platters, or buffet stations with easy-to-eat dishes work best. The goal is minimal interruption, quick service, and easy cleanup.',
  },
  {
    q: 'Do you provide staff for corporate events?',
    a: 'Yes. Service levels are matched to the format. A working lunch may need only delivery and setup, while a canapé reception or buffet requires waiters, a chef, and an event manager.',
  },
  {
    q: 'Is setup and cleanup included?',
    a: 'Yes. Corporate catering includes delivery, setup, service where required, and clear-down. We aim to leave the meeting room or event space exactly as we found it.',
  },
  {
    q: 'What to ask a corporate caterer Dubai?',
    a: 'For companies we work to a fixed timing, invoice properly, cater dietary requirements per employee and keep the set-up clean and quick. One contact, one itemised quote, and the same team every time if you want continuity.',
  },
  {
    q: 'How to plan corporate catering Dubai?',
    a: 'How to plan corporate catering Dubai starts from a set format that we adjust to your event rather than selling a fixed box: menu length, service style, staff and equipment are chosen for the day. Ask for the format closest to what you are planning and we shape it from there.',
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
  headline: 'Corporate Catering Checklist for Dubai Businesses',
  description: 'A corporate catering checklist for Dubai: pre-event planning, menu formats, service flow, post-event follow-up, and office event tips.',
  author: { '@type': 'Organization', name: 'myCHEF Dubai', '@id': 'https://www.mychef.ae/#organization' },
  publisher: { '@id': 'https://www.mychef.ae/#organization' },
  datePublished: '2026-07-01',
  dateModified: '2026-07-22',
}

const serviceSchema = {
  '@type': 'Service',
  name: 'Corporate Catering Checklist Dubai',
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
    { '@type': 'ListItem', position: 3, name: 'Corporate Catering Checklist Dubai', item: 'https://www.mychef.ae/corporate-catering-checklist-dubai' },
  ],
}

const howToCorporateSchema = howToSchema(
  'How to Plan Corporate Catering in Dubai',
  'A checklist for planning corporate catering in Dubai, covering pre-event planning, menu formats, service flow, and post-event follow-up.',
  [
    { name: 'Pre-event planning', text: preEvent.map((item) => `${item.title}: ${item.description}`).join(' ') },
    { name: 'Menu formats', text: menuFormats.map((item) => `${item.title}: ${item.description}`).join(' ') },
    { name: 'Service flow', text: serviceFlow.join(' ') },
    { name: 'Post-event follow-up', text: postEvent.join(' ') },
  ],
)

const schema = {
  '@context': 'https://schema.org',
  '@graph': [serviceSchema, articleSchema, howToCorporateSchema, faqSchema, breadcrumbSchema],
}

/* ────────────────────── Component ────────────────────── */

export default function CorporateCateringChecklist() {
  useWhatsAppMessage(WHATSAPP_MESSAGE)
  useScrollTrigger()
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (!containerRef.current) return

    gsap.to('.corp-hero-h1', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
    gsap.to('.corp-hero-sub', { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: 'power3.out' })
    gsap.to('.corp-hero-cta', { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, delay: 0.6, ease: 'power3.out' })

    gsap.to('.corp-pre-item', {
      scrollTrigger: { trigger: '.corp-pre', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
    })

    gsap.to('.corp-format-card', {
      scrollTrigger: { trigger: '.corp-formats', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
    })

    gsap.to('.corp-flow-item', {
      scrollTrigger: { trigger: '.corp-flow', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, x: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.corp-dubai-card', {
      scrollTrigger: { trigger: '.corp-dubai', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
    })

    gsap.to('.corp-link-item', {
      scrollTrigger: { trigger: '.corp-links', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out',
    })

    gsap.to('.corp-faq-item', {
      scrollTrigger: { trigger: '.corp-faq', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out',
    })

    gsap.to('.corp-cta', {
      scrollTrigger: { trigger: '.corp-cta', start: 'top 85%', toggleActions: 'play none none none' },
      opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
    })
  }, { scope: containerRef })

  return (
    <div ref={containerRef}>
      <SEO
        title="Corporate Catering Checklist Dubai"
        description="Corporate catering checklist Dubai: what to lock before you brief. Headcount, format, access, dietary notes and an itemised proposal."
        canonicalPath="/corporate-catering-checklist-dubai"
        ogImage="/images/corporate-catering-checklist-dubai-hero.webp"
        schema={schema}
      />

      {/* ═══════════════ Hero ═══════════════ */}
      <NonCateringVisual><section className="relative min-h-[85dvh] md:min-h-[85dvh] md:min-h-[100dvh] flex items-center justify-center bg-black overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed max-lg:bg-scroll"
          style={{ backgroundImage: 'url(/images/corporate-catering-checklist-dubai-hero.webp)' }}
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 container-custom text-center max-w-[800px] py-20">
          <nav className="mb-6 opacity-0 translate-y-4 corp-hero-h1">
            <ol className="flex items-center justify-center gap-2 font-inter text-body-sm">
              <li><Link to="/" className="text-gray-400 hover:text-gold transition-colors">Home</Link></li>
              <li className="text-gray-400">/</li>
              <li><Link to="/guides" className="text-gray-400 hover:text-gold transition-colors">Guides</Link></li>
              <li className="text-gray-400">/</li>
              <li><span className="text-gold">Corporate Catering Checklist Dubai</span></li>
            </ol>
          </nav>

          <h1 className="font-playfair text-fluid-h1 font-semibold text-white leading-tight mb-6 opacity-0 translate-y-10 corp-hero-h1">
            Corporate Catering Checklist Dubai
          </h1>
          <p className="font-inter text-lg text-white/90 max-w-[640px] mx-auto mb-8 leading-relaxed opacity-0 translate-y-5 corp-hero-sub">
            A practical checklist for office breakfasts, working lunches, board meetings and company events. Explore our service options at{' '}
            <Link to="/corporate" className="text-gold underline underline-offset-4 hover:text-gold-light">corporate catering in Dubai</Link>.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/corporate" className="btn-primary opacity-0 translate-y-4 corp-hero-cta">Corporate catering</Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary opacity-0 translate-y-4 corp-hero-cta"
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
          <SectionLabel align="center">OFFICE & BUSINESS EVENTS</SectionLabel>
          <h2 className="font-playfair text-h2 text-black mb-6">
            The list before you brief the kitchen
          </h2>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed mb-5">
            Use this checklist to confirm headcount, dietary requirements, format, timings, costs and follow-up. It supports both smaller meetings and larger company occasions. For menus and service options, explore{' '}
            <Link to="/corporate" className="text-gold-ink underline underline-offset-4 hover:text-gold">corporate catering in Dubai</Link>.
          </p>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed mb-5">
            A corporate catering checklist in Dubai is useful when timing is fixed, the invoice is itemised, and dietary requirements are tracked per person. Plan around the room and the running order: who cooks, what the quote itemises, who buys the food, and how the kitchen is left.
          </p>
          <p className="font-inter text-body-lg text-gray-500 leading-relaxed">
            Use the list with your team. When you are ready to book, go to{' '}
            <Link to="/corporate" className="text-gold-ink underline underline-offset-4 hover:text-gold">corporate catering</Link>
            {' '}or{' '}
            <Link to="/office-catering-dubai" className="text-gold-ink underline underline-offset-4 hover:text-gold">office catering in Dubai</Link>.
          </p>
        </div>
      </section>

      {/* ═══════════════ Pre-Event Planning ═══════════════ */}
      <section className="bg-black section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <SectionLabel align="center" tone="dark">BEFORE THE EVENT</SectionLabel>
            <h2 className="font-playfair text-h2 text-white">
              Pre-Event Planning Checklist
            </h2>
          </div>

          <div className="corp-pre grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {preEvent.map((item, i) => (
              <div key={i} className="corp-pre-item bg-charcoal p-8 opacity-0 translate-y-12">
                <h3 className="font-playfair text-h3 text-white mb-3">{item.title}</h3>
                <p className="font-inter text-body-sm text-gray-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Menu Formats ═══════════════ */}
      <section className="bg-cream section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <SectionLabel align="center">MENU FORMATS</SectionLabel>
            <h2 className="font-playfair text-h2 text-black">
              Corporate Catering Formats
            </h2>
          </div>

          <div className="corp-formats grid md:grid-cols-2 gap-6">
            {menuFormats.map((fmt, i) => (
              <div key={i} className="corp-format-card bg-white p-8 opacity-0 translate-y-10">
                <h3 className="font-playfair text-h3 text-black mb-3">{fmt.title}</h3>
                <p className="font-inter text-body-sm text-gray-500 leading-relaxed">{fmt.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Service Flow ═══════════════ */}
      <section className="bg-white section-padding">
        <div className="container-custom max-w-[900px]">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <SectionLabel>ON THE DAY</SectionLabel>
              <h2 className="font-playfair text-h2 text-black mb-6">
                Service Flow Checklist
              </h2>
              <p className="font-inter text-body-lg text-gray-500 leading-relaxed">
                Corporate events run to tight schedules. A clear service flow keeps the event on time and lets attendees focus on the agenda rather than the catering.
              </p>
            </div>
            <div className="space-y-4">
              {serviceFlow.map((item, i) => (
                <div key={i} className="corp-flow-item flex gap-3 p-5 border border-gray-200 opacity-0 -translate-x-5">
                  <Check size={20} className="text-gold flex-shrink-0 mt-0.5" />
                  <p className="font-inter text-body text-black leading-relaxed">{item}</p>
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
            <SectionLabel align="center" tone="dark">DUBAI BUSINESS SCENARIOS</SectionLabel>
            <h2 className="font-playfair text-h2 text-white">
              Corporate Catering Across Dubai
            </h2>
          </div>

          <div className="corp-dubai grid md:grid-cols-2 gap-6">
            {dubaiExamples.map((ex, i) => (
              <div key={i} className="corp-dubai-card bg-charcoal p-8 opacity-0 translate-y-10">
                <h3 className="font-playfair text-h3 text-white mb-3">{ex.title}</h3>
                <p className="font-inter text-body-sm text-gray-400 leading-relaxed">{ex.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Post-Event ═══════════════ */}
      <section className="bg-charcoal section-padding">
        <div className="container-custom max-w-[900px]">
          <div className="text-center mb-12">
            <SectionLabel align="center" tone="dark">AFTER THE EVENT</SectionLabel>
            <h2 className="font-playfair text-h2 text-white">
              Post-Event Follow-Up
            </h2>
          </div>

          <div className="space-y-4">
            {postEvent.map((item, i) => (
              <div key={i} className="flex gap-3 p-5 bg-black">
                <Check size={20} className="text-gold flex-shrink-0 mt-0.5" />
                <p className="font-inter text-body text-gray-400 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ Internal Links ═══════════════ */}
      <section className="bg-black section-padding">
        <div className="container-custom">
          <h2 className="font-playfair text-h3 text-white text-center mb-10">
            Related Corporate Services & Guides
          </h2>

          <div className="corp-links grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {internalLinks.map((link, i) => (
              <Link
                key={i}
                to={link.link}
                className="corp-link-item group flex items-center justify-between bg-charcoal p-6 opacity-0 hover:bg-[#222] transition-colors"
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

      <section className="bg-cream section-padding">
        <div className="container-custom">
          <CorporatePackageCompare
            packages={[
              packageById('corp-office-lunch-dropoff')!,
              packageById('corp-conf-full-day')!,
              packageById('corp-event-networking')!,
              packageById('corp-dinner-package')!,
            ]}
            heading="Match the occasion to a package"
            intro="Use this checklist with the published starting prices. The written quote is the offer."
          />
        </div>
      </section>

      <CorporateInventory path="/corporate-catering-checklist-dubai" quoteHref="/inquiry" />

      {/* ═══════════════ FAQ ═══════════════ */}
      <section className="bg-white py-20">
        <div className="container-custom max-w-[800px]">
          <h2 className="font-playfair text-fluid-h2 text-black text-center mb-10">
            Corporate Catering Checklist Dubai: the questions we get before a booking
          </h2>

          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* ═══════════════ Final CTA ═══════════════ */}
      <section className="bg-gradient-to-b from-charcoal to-black py-20">
        <div className="container-custom text-center corp-cta opacity-0 translate-y-8">
          <h2 className="font-playfair text-h2 text-white mb-4">
            Plan Your Next Corporate Event
          </h2>
          <p className="font-inter text-body-lg text-gray-400 max-w-[600px] mx-auto mb-8">
            Send the headcount, date, area and format. You get an itemised proposal: food, staff, delivery, equipment and 5% VAT as separate lines.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/inquiry" className="btn-primary">Request your quote</Link>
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
