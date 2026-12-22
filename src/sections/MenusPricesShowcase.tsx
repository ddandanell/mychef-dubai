import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ArrowUpRight, Check, ChefHat, Building2 } from 'lucide-react'
import { useScrollTrigger } from '@/hooks/useScrollTrigger'
import { buildWhatsAppLink } from '@/lib/whatsapp'
import MagneticButton from '@/components/MagneticButton'

type MenuTab = 'private' | 'corporate'

interface MenuTier {
  name: string
  format: string
  price: string
  note: string
  inclusions: string[]
  href: string
  cta: string
}

const PRIVATE_TIERS: MenuTier[] = [
  {
    name: 'Fridge Reset & Weekly Prep',
    format: '4-hour visit · ~20–25 portions',
    price: 'AED 1,350',
    note: 'AED 900 member rate (4+ prepaid visits/month)',
    inclusions: [
      'Licensed chef cooks fresh in your own kitchen',
      'Labelled storage & reheating notes',
      'Spotless kitchen cleanup included',
    ],
    href: '/private-chef-dubai/pricing',
    cta: 'Compare visit rates',
  },
  {
    name: 'Private Dinner & Family Feast',
    format: '2 to 10+ guests · Plated or sharing',
    price: 'From AED 2,400',
    note: 'Date Night AED 2,400 · Family Feast AED 4,800 · Full Experience AED 5,500',
    inclusions: [
      'Bespoke multi-course menu agreed in advance',
      'Course-by-course plating & table service',
      'Signature plated menus AED 600–1,950/person',
    ],
    href: '/menus',
    cta: 'Explore dinner menus',
  },
  {
    name: 'Managed Household Chef',
    format: 'Dedicated full-time · Live-in or live-out',
    price: 'From AED 15,000/mo',
    note: 'AED 950 Match Activation · Paid trial & 30-day Learning Month',
    inclusions: [
      'Personal chef matching to your household cuisine',
      'Documented Household Food Profile',
      'One dedicated myCHEF manager all year',
    ],
    href: '/full-time-private-chef-dubai',
    cta: 'See full-time plans',
  },
]

const CORPORATE_TIERS: MenuTier[] = [
  {
    name: 'Office Drop-Off & Working Lunches',
    format: '10+ guests · Ready-to-serve platters',
    price: 'From AED 90/person',
    note: 'AED 900 minimum order · Before 5% VAT',
    inclusions: [
      'Breakfasts, coffee breaks & boardroom platters',
      'Halal-first sourcing with clear dietary labels',
      'Timed to your meeting agenda with itemised VAT invoice',
    ],
    href: '/business-lunch-catering-dubai',
    cta: 'Explore business lunches',
  },
  {
    name: 'Staffed Buffets, Canapés & Live Stations',
    format: '20+ guests · Full on-site hospitality team',
    price: 'From AED 120/person',
    note: 'Staffed buffet from AED 120 · Canapés, BBQ & live stations from AED 150',
    inclusions: [
      'Chefs, waiters, setup & clear-down itemised clearly',
      'Launches, awards, conferences & gala dinners',
      'Corporate Dinner Package from AED 4,500 (10–15 guests)',
    ],
    href: '/corporate/menus-prices',
    cta: 'View corporate menus',
  },
  {
    name: 'Yacht & Marina Catering',
    format: 'Chartered or private yachts · Marina loading',
    price: 'From AED 280/person',
    note: 'Before 5% VAT · Coordinated directly with your captain',
    inclusions: [
      'Canapés, deck buffets or onboard chef finishing',
      'Dubai Harbour, Marina & JBR loading windows',
      'Food, staff & tableware — yacht charter is separate',
    ],
    href: '/yachts',
    cta: 'Plan yacht catering',
  },
]

const WHATSAPP_MENU_LINK = buildWhatsAppLink(
  "Hi myCHEF Dubai, I've reviewed your menus and prices and would like a tailored proposal for my date and guest count:",
  { source: 'mychef.ae', medium: 'menus_showcase', campaign: 'home_menus_prices' }
)

export default function MenusPricesShowcase() {
  useScrollTrigger()
  const [activeTab, setActiveTab] = useState<MenuTab>('private')
  const sectionRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !gridRef.current) return
    const cards = gridRef.current.querySelectorAll('.menu-tier-card')
    gsap.fromTo(
      cards,
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.07, ease: 'power3.out' }
    )
  }, [activeTab])

  const tiers = activeTab === 'private' ? PRIVATE_TIERS : CORPORATE_TIERS

  return (
    <section
      ref={sectionRef}
      id="menus-prices-showcase"
      className="bg-[#F6F3EE] text-[#0B0A09] section-padding border-y border-black/10"
    >
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div className="max-w-[680px]">
            <p className="font-inter text-caption font-medium uppercase tracking-[0.16em] text-gold-ink mb-3">
              Transparent Menus &amp; Prices
            </p>
            <h2 className="font-playfair text-fluid-h2 text-[#0B0A09] mb-4">
              See the dishes, AED prices and inclusions before you enquire.
            </h2>
            <p className="font-inter text-body text-[#4A4742] leading-relaxed">
              No hidden markups or mystery quotes. Compare our published starting rates for private homes and corporate or yacht occasions, all shown clearly before 5% VAT.
            </p>
          </div>

          {/* Interactive Tab Switcher */}
          <div
            role="tablist"
            aria-label="Menu and pricing categories"
            className="inline-flex self-start lg:self-end border border-black/15 bg-white p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'private'}
              onClick={() => setActiveTab('private')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 font-inter text-caption font-medium uppercase tracking-[0.12em] transition-all duration-200 cursor-pointer ${
                activeTab === 'private'
                  ? 'bg-[#0B0A09] text-white'
                  : 'text-[#4A4742] hover:text-[#0B0A09]'
              }`}
            >
              <ChefHat className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              <span>Private Dinners &amp; Chefs</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'corporate'}
              onClick={() => setActiveTab('corporate')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 font-inter text-caption font-medium uppercase tracking-[0.12em] transition-all duration-200 cursor-pointer ${
                activeTab === 'corporate'
                  ? 'bg-[#0B0A09] text-white'
                  : 'text-[#4A4742] hover:text-[#0B0A09]'
              }`}
            >
              <Building2 className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              <span>Corporate, Events &amp; Yachts</span>
            </button>
          </div>
        </div>

        {/* Hairline Architectural Tier Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black/12 border border-black/12"
        >
          {tiers.map((tier) => (
            <article
              key={tier.name}
              className="menu-tier-card flex flex-col bg-white p-7 lg:p-9 transition-colors duration-300 hover:bg-[#FCFBF8]"
            >
              <p className="font-inter text-[11px] uppercase tracking-[0.14em] text-gold-ink mb-2">
                {tier.format}
              </p>
              <h3 className="font-playfair text-[1.6rem] leading-tight text-[#0B0A09] mb-4">
                {tier.name}
              </h3>
              <p className="font-playfair text-[2rem] leading-none text-[#0B0A09] tabular-nums mb-2">
                {tier.price}
              </p>
              <p className="font-inter text-[12px] text-[#5C5852] leading-snug mb-6 pb-6 border-b border-black/10">
                {tier.note}
              </p>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 font-inter text-body-sm text-[#35322E]">
                    <Check className="h-4 w-4 shrink-0 text-gold-ink mt-0.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={tier.href}
                className="group inline-flex items-center justify-between border-t border-black/10 pt-4 font-inter text-caption font-medium uppercase tracking-[0.12em] text-[#0B0A09] hover:text-gold-ink transition-colors"
              >
                <span>{tier.cta}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        {/* Bottom Action Strip */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-inter text-body-sm text-[#5C5852]">
            All published rates are before 5% VAT. Groceries for in-home chef visits are billed at actual supermarket cost with zero markup.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton strength={0.16}>
              <Link
                to="/menus"
                className="inline-flex items-center gap-2 bg-[#0B0A09] px-6 py-3 font-inter text-caption font-medium uppercase tracking-[0.14em] text-white hover:bg-[#23201C] transition-colors"
              >
                <span>Explore Full Menus &amp; Prices</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              </Link>
            </MagneticButton>
            <a
              href={WHATSAPP_MENU_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="font-inter text-caption font-medium uppercase tracking-[0.12em] text-gold-ink underline underline-offset-4 hover:text-[#0B0A09] transition-colors"
            >
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
