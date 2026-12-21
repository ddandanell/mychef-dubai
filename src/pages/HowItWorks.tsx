import ServiceImage from '@/components/private-chef/ServiceImage'
import { inquiryHref } from '@/lib/inquiry'
// KEYWORD LOCK — generated from docs/seo/myCHEF-AE-SEO-STANDARD.json (npm run seo:locks); the contract wins, edit it there.
//   /how-it-works
//     primary:     "how to book a private chef dubai"
//     subkeywords: "private chef booking process dubai" · "how does a private chef work in dubai" · "does a private chef bring the ingredients dubai" · "personal chef packages on offer in dubai" · "live in chef dubai"
//   Rule: primary in title, H1, first 100 words and one H2. Subkeywords inside sentences only. Never target another page's primary.
// END KEYWORD LOCK
import { useRef, useState } from 'react'
import { useWhatsAppMessage } from '@/context/WhatsAppMessageContext'
import { Link } from 'react-router'
import { Clock, Shield, Utensils, Users, Sparkles, Award, Plus, Minus } from 'lucide-react'
import gsap from 'gsap'
import { useScrollTrigger } from '@/hooks/useScrollTrigger'
import { useGSAP } from '@gsap/react'
import SEO from '@/components/SEO'
import PageHero from '@/components/PageHero'
import TrustSignalStrip from '@/components/TrustSignalStrip'
import { howToSchema } from '@/utils/schema'
import { SectionLabel } from '../components/system'
import { CANCELLATION_FAQ_ANSWER } from '@/content/bookingTerms'


const WHATSAPP_NUMBER = '971551744849'
const WHATSAPP_MESSAGE = encodeURIComponent('Hi myCHEF Dubai, I\'d like to request a quote (via mychef.ae/how-it-works)')
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`

const steps = [
  { num: '01', image: '/images/private-chef-2026/planning-1200.webp', title: 'Reach Out', desc: "Share your date, guest count, Dubai location and ideas through WhatsApp or the enquiry form. Include food preferences and any dietary requirements so we can develop a suitable proposal." },
  { num: '02', image: '/images/private-chef-2026/ingredients-1200.webp', title: 'We Design the Evening', desc: 'We shape the menu around your tastes and your guests, and choose the right chef to bring it to life.' },
  { num: '03', image: '/images/private-chef-2026/team-service-1200.webp', title: 'Your Chef Arrives, We Run the Room', desc: 'On the day, the chef we chose arrives early and cooks to order in your kitchen — while we choreograph every detail around it.' },
  { num: '04', image: '/images/private-chef-2026/villa-evening-1200.webp?v=20260927', title: 'You Simply Enjoy', desc: 'The courses are plated with precision; the service we arrange looks after your guests; the kitchen is left immaculate. All you keep is the memory.' },
]

const features = [
  { icon: Clock, title: 'Punctual Arrival', desc: 'The chef we choose arrives early, fully prepared. Timing is never an afterthought.' },
  { icon: Shield, title: 'Discreet Service', desc: 'The service team we arrange blends into the background. Your privacy is always respected.' },
  { icon: Utensils, title: 'Premium Ingredients', desc: 'Your chef brings the freshest, best available ingredients — locally and internationally.' },
  { icon: Users, title: 'Attentive Service Team', desc: 'An attentive service team we run, dedicated to your guests\' comfort.' },
  { icon: Sparkles, title: 'Immaculate Cleanup', desc: 'The kitchen is left cleaner than we found it. Every single time.' },
  { icon: Award, title: 'Flexible Menus', desc: 'Dietary restrictions, allergies, preferences — all accommodated without compromise.' },
]

const faqs = [
  { q: 'How far in advance should I book?', a: 'We recommend booking at least 48 hours in advance for private chef services and 1 week for larger catering events. However, we do accommodate last-minute requests when possible — contact us and we will do our best.' },
  { q: 'What areas of Dubai do you cover?', a: 'We serve all areas of Dubai including Palm Jumeirah, Downtown Dubai, Dubai Marina, Emirates Hills, JBR, DIFC, Business Bay, Jumeirah, Arabian Ranches, and everywhere in between.' },
  { q: 'Do you accommodate dietary restrictions?', a: 'Absolutely. We accommodate all dietary requirements including vegetarian, vegan, gluten-free, halal, kosher, nut allergies, and any other restrictions. Every menu is designed with you.' },
  { q: 'Do I need to provide anything?', a: 'Your chef brings all ingredients, cooking equipment, and serving tools. If you need tableware, glassware, or linens, let us know and we can arrange those as well.' },
  { q: 'How long does a private chef dinner typically last?', a: 'Private chef bookings start from four hours. We agree the time needed for setup, cooking, service and cleanup around your menu and schedule; a multi-course dinner may need longer.' },
  { q: 'Can I see sample menus?', a: 'Yes — visit our Menus page to explore the types of cuisine and dishes on offer. Keep in mind that every menu is bespoke and designed specifically for your event.' },
  { q: 'Is your service insured?', a: 'Every partner chef and service professional we work with is required to carry their own food-handling and personal liability protection and to be background-checked before an event. We verify this as part of vetting, so the licensed professionals preparing your food are properly covered.' },
  { q: 'What is your cancellation policy?', a: CANCELLATION_FAQ_ANSWER },
  { q: 'Do you cook, or do you bring a chef?', a: "myCHEF coordinates the brief and booking, while licensed culinary partners prepare the food. Your proposal confirms the menu, chef, service requirements and responsibilities, with one point of contact throughout." },
]

const timelineStages = [
  { timeframe: '24–48 hours', label: 'Last Minute', desc: 'Private chef dinners, small gatherings' },
  { timeframe: '3–7 days', label: 'Standard', desc: 'Medium events, villa dining, family dinners' },
  { timeframe: '1–2 weeks', label: 'Planned', desc: 'Corporate events, birthday parties, yacht dining' },
  { timeframe: '3+ weeks', label: 'Early', desc: 'Weddings, large celebrations, holiday events' },
]

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mychef.ae/' },
    { '@type': 'ListItem', position: 2, name: 'How It Works', item: 'https://www.mychef.ae/how-it-works' },
  ],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

const howItWorksSchema = howToSchema(
  'How to Book a Private Chef in Dubai with myCHEF',
  'A simple 4-step process to book a bespoke private chef experience in Dubai, from first message to final course.',
  steps.map((s) => ({ name: s.title, text: s.desc, image: s.image })),
)

export default function HowItWorks() {
  useWhatsAppMessage(WHATSAPP_MESSAGE)
  useScrollTrigger()
  const containerRef = useRef<HTMLDivElement>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useGSAP(() => {
    const ctx = gsap.context(() => {

      // Timeline steps
      gsap.from('.timeline-step', {
        opacity: 0, y: 30, duration: 0.8, stagger: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: '.timeline-section', start: 'top 80%', toggleActions: 'play none none none' },
      })

      // Timeline line draw
      gsap.from('.timeline-line', {
        scaleY: 0, duration: 1.5, ease: 'power2.out', transformOrigin: 'top center',
        scrollTrigger: { trigger: '.timeline-section', start: 'top 80%', toggleActions: 'play none none none' },
      })

      gsap.from('.feature-card', {
        opacity: 0, y: 50, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.features-grid', start: 'top 85%', toggleActions: 'play none none none' },
      })

      gsap.from('.timeline-stage', {
        opacity: 0, y: 20, duration: 0.6, stagger: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: '.booking-timeline', start: 'top 85%', toggleActions: 'play none none none' },
      })

      gsap.from('.hiw-cta-content', {
        opacity: 0, y: 30, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.hiw-cta', start: 'top 85%', toggleActions: 'play none none none' },
      })
    }, containerRef)
    return () => ctx.revert()
  }, { scope: containerRef })

  return (
    <div ref={containerRef}>
      <SEO
        title="How to Book a Private Chef Dubai for One Evening"
        description="How to book a private chef Dubai for a single evening: the occasion, the menu, the chef, the night itself. A chef who comes back every week is the household plan instead."
        canonicalPath="/how-it-works"
        ogImage="/images/private-chef-2026/planning-1200.webp"
        schema={{
          '@context': 'https://schema.org',
          '@graph': [breadcrumbSchema, faqSchema, howItWorksSchema],
        }}
      />

      {/* Section 1: Hero */}
      <PageHero
        eyebrow="THE EXPERIENCE"
        title="How to Book a Private Chef Dubai for One Evening"
        subtitle={"Plan a private dinner or one-off occasion with a menu and chef selected around your guests. For regular weekly cooking, our household chef plans follow a separate matching and scheduling process."}
        image="/images/private-chef-2026/planning-1200.webp"
        imageAlt="How myCHEF works"
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'How It Works' }]}
        minHeight="tall"
        overlay="dark"
      />

      <TrustSignalStrip />

      {/* Section 2: Timeline */}
      <section className="timeline-section bg-cream section-padding">
        <div className="container-custom max-w-[900px]">
          <div className="text-center mb-16">
            <SectionLabel align="center">THE JOURNEY</SectionLabel>
            <h2 className="font-playfair text-h2 text-black" style={{ lineHeight: '1.15' }}>Your Experience, Step by Step</h2><p className="font-inter text-body-lg text-gray-500 mt-6">The steps below describe a hosted occasion. For everyday meals or a longer arrangement, explore <Link to="/private-chef-dubai" className="text-gold-ink underline underline-offset-4">private chef Dubai</Link> and choose the cooking schedule you need.</p>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="timeline-line absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gold lg:-translate-x-px" />

            <div className="space-y-16">
              {steps.map((step, i) => (
                <div key={step.num} className={`timeline-step relative flex flex-col lg:flex-row gap-8 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  {/* Dot */}
                  <div className="absolute left-4 lg:left-1/2 w-4 h-4 rounded-full bg-gold border-4 border-cream lg:-translate-x-1/2 z-10" />

                  {/* Content */}
                  <div className={`ml-12 lg:ml-0 lg:w-[calc(50%-32px)] ${i % 2 === 0 ? 'lg:pr-8 lg:text-right' : 'lg:pl-8'}`}>
                    <span className="font-playfair text-[72px] text-gold-ink leading-none opacity-15 block mb-2">{step.num}</span>
                    <ServiceImage src={step.image} alt={step.title} width={640} height={400} className="w-full aspect-[16/10] object-cover mb-4" loading="lazy" decoding="async"/>
                    <h3 className="font-playfair text-h3 text-black mb-3">{step.title}</h3>
                    <p className="font-inter text-body text-gray-500" style={{ lineHeight: '1.7' }}>{step.desc}</p>
                  </div>
                  {/* Spacer for other side */}
                  <div className="hidden lg:block lg:w-[calc(50%-32px)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Features */}
      <section className="bg-black section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <SectionLabel align="center" tone="dark">THE DETAILS</SectionLabel>
            <h2 className="font-playfair text-h2 text-white" style={{ lineHeight: '1.15' }}>What You Can Always Expect</h2>
          </div>
          <div className="features-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f) => (
              <div key={f.title} className="feature-card text-center">
                <f.icon size={48} className="text-gold mx-auto mb-4" strokeWidth={1.5} />
                <h4 className="font-playfair text-h4 text-white mb-3">{f.title}</h4>
                <p className="font-inter text-body-sm text-gray-400" style={{ lineHeight: '1.6' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: FAQ Accordion */}
      <section className="bg-white section-padding">
        <div className="container-custom max-w-[800px]">
          <div className="text-center mb-12">
            <SectionLabel align="center">FAQ</SectionLabel>
            <h2 className="font-playfair text-h2 text-black" style={{ lineHeight: '1.15' }}>Common Questions</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {faqs.map((faq, i) => (
              <div key={i} className="py-6">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between text-left focus:outline-none"
                  aria-expanded={openFaq === i}
                >
                  <span className="font-inter text-body font-medium text-black pr-4">{faq.q}</span>
                  <span className="flex-shrink-0 text-gold-ink transition-transform duration-300" style={{ transform: openFaq === i ? 'rotate(45deg)' : 'rotate(0deg)' }}>
                    {openFaq === i ? <Minus size={20} /> : <Plus size={20} />}
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-300"
                  style={{ maxHeight: openFaq === i ? '300px' : '0', opacity: openFaq === i ? 1 : 0 }}
                >
                  <p className="pt-4 font-inter text-body text-gray-500" style={{ lineHeight: '1.7' }}>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Booking Timeline */}
      <section className="bg-charcoal py-20">
        <div className="booking-timeline container-custom max-w-[1000px]">
          <h3 className="font-playfair text-h3 text-white text-center mb-12" style={{ lineHeight: '1.2' }}>When Should You Book?</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connecting lines */}
            <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-charcoal-light" />
            {timelineStages.map((stage) => (
              <div key={stage.label} className="timeline-stage text-center relative z-10">
                <div className="w-4 h-4 rounded-full bg-gold mx-auto mb-4" />
                <p className="font-playfair text-h4 text-gold mb-1">{stage.timeframe}</p>
                <p className="font-inter text-body-sm font-medium text-white mb-2">{stage.label}</p>
                <p className="font-inter text-body-sm text-gray-400">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: CTA */}
      <section className="hiw-cta bg-black section-padding">
        <div className="hiw-cta-content container-custom text-center">
          <h2 className="font-playfair text-h2 text-white mb-4" style={{ lineHeight: '1.15' }}>How to book a private chef Dubai after you send the brief</h2>
          <p className="font-inter text-body text-gray-400 max-w-xl mx-auto mb-8">
            Date, guest count and area are enough to start. We reply with a written plan.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to={inquiryHref('/how-it-works')} className="btn-primary">Request your quote</Link>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-secondary">Chat on WhatsApp</a>
          </div>
        </div>
      </section>
    </div>
  )
}
