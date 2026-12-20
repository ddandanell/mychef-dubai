import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { SectionLabel } from '@/components/system'
import { buildWhatsAppLink } from '@/lib/whatsapp'
import { inquiryHref } from '@/lib/inquiry'

const WHATSAPP_LINK = buildWhatsAppLink(
  "Hi myCHEF, I'd like to discuss Christmas or New Year's Eve menus. My date, guest count and area are:",
  { source: 'mychef.ae', medium: 'cta_button', campaign: 'home_festive_menus' }
)

const cards = [
  {
    href: '/christmas-catering-dubai',
    eyebrow: '24–25 December · Private villas & homes',
    title: 'Christmas Menu & Festive Catering',
    description:
      'Bring Christmas dinner to your home, office or venue in Dubai. Choose a staffed buffet, a Traditional Christmas dinner, a private chef or roast turkey delivery.',
    highlights: [
      'Four festive menus, from staffed buffets to a Traditional dinner',
      'Private-chef Christmas dinner at your home or villa',
      'Staffed buffets include waiters, tableware and a Christmas setup',
    ],
    cta: 'View Christmas menus',
  },
  {
    href: '/new-year-catering-dubai',
    eyebrow: '31 December · Dubai villas, rooftops & yachts',
    title: "New Year's Eve Private Chef & Catering",
    description:
      "New Year's Eve catering for villa dinners, rooftop receptions and a yacht you have already booked, paced around the midnight countdown.",
    highlights: [
      'Multi-course dinner or a canapé reception',
      'Midnight toast, event staff, setup and clear-down',
      'Custom menu design, on-site cooking, plating and serving',
    ],
    cta: "View New Year's Eve menus",
  },
]

export default function FestiveMenusSection() {
  return (
    <section className="bg-cream section-padding border-t border-gold/25" aria-labelledby="festive-menus-title">
      <div className="container-custom">
        <div className="max-w-[720px] mb-10 md:mb-12">
          <SectionLabel>Festive season 2026 · 24–25 Dec &amp; 31 Dec</SectionLabel>
          <h2 id="festive-menus-title" className="font-playfair text-fluid-h2 text-black mb-4">
            Christmas &amp; New Year&apos;s Eve Menus
          </h2>
          <p className="font-inter text-body text-gray-600 leading-relaxed max-w-[62ch]">
            Two dated menus for private chef dinners and full-service catering in Dubai. Open the Christmas or New Year&apos;s Eve menu, then share the date, guest count and venue.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black/10 border border-black/10">
          {cards.map((card) => (
            <article key={card.href} className="bg-cream p-7 md:p-9 flex flex-col">
              <p className="font-inter text-caption uppercase tracking-[0.14em] text-gold-ink mb-4">
                {card.eyebrow}
              </p>
              <h3 className="font-playfair text-fluid-h3 text-black mb-4">{card.title}</h3>
              <p className="font-inter text-body text-gray-600 leading-relaxed mb-6">
                {card.description}
              </p>
              <ul className="mb-8 space-y-3">
                {card.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 font-inter text-body-sm text-gray-600">
                    <span className="mt-2 inline-block h-1.5 w-1.5 rounded-full bg-gold flex-shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={card.href}
                className="mt-auto inline-flex items-center gap-2 font-inter text-body-sm font-medium uppercase tracking-wider text-gold-ink hover:text-gold transition-colors"
              >
                {card.cta}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-8 md:mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
          <Link to={inquiryHref('/')} className="btn-primary text-center">
            Enquire about festive menus
          </Link>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-12 px-6 font-inter text-button font-medium uppercase tracking-wider text-gold-ink underline underline-offset-4 hover:text-gold"
          >
            WhatsApp myCHEF
          </a>
        </div>
      </div>
    </section>
  )
}
