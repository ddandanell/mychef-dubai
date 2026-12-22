import { NonCateringVisual } from '@/components/catering/CateringEditorial'
// KEYWORD LOCK — generated from docs/seo/myCHEF-AE-SEO-STANDARD.json (npm run seo:locks); the contract wins, edit it there.
//   /events
//     primary:     "event catering dubai"
//     subkeywords: "private event catering dubai" · "event caterers dubai" · "event catering packages dubai" · "small event catering dubai" · "outdoor event catering dubai" · "wedding event catering dubai" · "birthday event catering dubai" · "brand event catering dubai" · "business event catering dubai" · "launch event catering dubai" · "networking event catering dubai" · "official event catering dubai"
//   Rule: primary in title, H1, first 100 words and one H2. Subkeywords inside sentences only. Never target another page's primary.
// END KEYWORD LOCK
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import LuxuryEditorialHero from '../components/LuxuryEditorialHero'
import TrustSignalStrip from '../components/TrustSignalStrip'
import FaqAccordion from '../components/FaqAccordion'
import LocationStrip from '../components/LocationStrip'
import {
  Section,
  Container,
  SectionLabel,
  DisplayHeading,
  BodyCopy,
  SequenceRail,
  CTAGroup,
} from '../components/system'
import { useWhatsAppMessage } from '@/context/WhatsAppMessageContext'
import { CATERING_PATHS } from '@/content/cateringCluster'
import {
  EVENTS_KEYWORD_LOCK,
  EVENTS_ROOT,
  EVENTS_SIBLING_LINKS,
  EVENTS_WHATSAPP_LINK,
  EVENTS_WHATSAPP_MESSAGE,
  coreEvents,
  decisionModule,
  eventFaqs,
  eventsHeroCopy,
  exampleEvents,
  includedItems,
  jumpNav,
  menuFormats,
  otherEvents,
  priceRows,
  pricingIntro,
  pricingNotes,
  proofItems,
  siloIntro,
  startSteps,
} from '@/content/eventsPage'

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://www.mychef.ae/events#service',
      name: 'Event Catering Dubai',
      serviceType: 'Event Catering',
      description:
        'Event catering in Dubai for weddings, birthdays, private parties and corporate events. Delivered food, buffet, live stations, canapés or chef-led plated dining. Event buffets start from AED 120 per person.',
      url: 'https://www.mychef.ae/events',
      provider: { '@id': 'https://www.mychef.ae/#organization' },
      areaServed: { '@id': 'https://www.mychef.ae/#place-dubai' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Event catering formats',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Wedding Catering', url: 'https://www.mychef.ae/wedding-catering-dubai' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Birthday Catering', url: 'https://www.mychef.ae/birthday-catering-dubai' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Private Party Catering', url: 'https://www.mychef.ae/private-party-catering-dubai' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Corporate Event Catering', url: 'https://www.mychef.ae/corporate-event-catering-dubai' } },
        ],
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mychef.ae/' },
        { '@type': 'ListItem', position: 2, name: 'Events', item: 'https://www.mychef.ae/events' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: eventFaqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ],
}

export default function Events() {
  useWhatsAppMessage(EVENTS_WHATSAPP_MESSAGE)

  return (
    <div>
      <SEO
        title={EVENTS_KEYWORD_LOCK.title}
        description={EVENTS_KEYWORD_LOCK.description}
        canonicalPath={EVENTS_ROOT}
        ogImage="/images/hero-flagship-events.webp"
        hideSiteName
        preloadHero="/images/hero-flagship-events.webp"
        schema={schema}
      />

      <LuxuryEditorialHero
        image="/images/hero-flagship-events.webp"
        imageAlt="Candlelit luxury Dubai villa garden dining table dressed with fine ivory linen, crystal stemware and palms at twilight"
        imagePosition="64% 52%"
        kicker="myCHEF Dubai · Weddings, Galas & Private Parties"
        title={<>Event Catering Dubai for{' '}<br /><em className="font-normal italic text-[#E7CC93]">Weddings and Parties</em></>}
        subtitle="Event catering in Dubai for weddings, milestone birthdays, villa parties and galas. Choose delivered platters, staffed buffets, live stations or plated dinners tailored to your venue."
        priceHighlight={eventsHeroCopy.priceLine}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Events' }]}
        primaryCta={{ label: 'Get an Event Quote', href: '/inquiry?from=/events', ctaLocation: 'events_hero' }}
        secondaryCta={{ label: 'Explore Event Formats', href: '#event-types', ctaLocation: 'events_hero' }}
        whatsappHref={EVENTS_WHATSAPP_LINK}
        trustItems={['15-min written proposal', 'Chefs, waiters & clear-down', 'Villas, yachts & venues']}
        quickLinks={[
          { label: 'Christmas Catering', href: '/christmas-catering-dubai' },
          { label: "New Year's Eve", href: '/new-year-catering-dubai' },
          { label: 'Menus & Prices', href: '/menus' },
        ]}
      />
      <TrustSignalStrip />

      <nav aria-label="On this page" className="border-b border-gray-200 bg-white">
        <div className="container-custom flex flex-wrap gap-x-5 gap-y-2 py-4">
          {jumpNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-inter text-caption uppercase tracking-[0.12em] text-gray-500 hover:text-gold-ink"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <Section tone="ivory" rhythm="connected">
        <Container>
          <p className="font-inter text-caption uppercase tracking-[0.12em] text-gold-ink mb-4">Also in this silo</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {EVENTS_SIBLING_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className="font-inter text-body-sm text-gray-700 underline decoration-gold/40 underline-offset-4 hover:text-gold-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 font-inter text-body-sm text-gray-600 max-w-[62ch]">
            Start with the occasion you are hosting below. If you are comparing catering services in Dubai, see our{' '}
            <Link to="/catering-dubai" className="text-gold-ink underline underline-offset-4 hover:text-gold">
              food delivery and staffed catering options
            </Link>
            {' '}with starting prices and what is included. For regular cooking in your own kitchen, see how to book a{' '}
            <Link to="/private-chef-dubai" className="text-gold-ink underline underline-offset-4 hover:text-gold">
              private chef in Dubai
            </Link>
            . A one-off chef-led dinner, tasting or desert dinner belongs on{' '}
            <Link to={siloIntro.diningHref} className="text-gold-ink underline underline-offset-4 hover:text-gold">
              {siloIntro.diningLabel}
            </Link>
            . Christmas, Diwali, Ramadan and{' '}
            <Link
              to="/uae-national-day-catering-dubai"
              className="text-gold-ink underline underline-offset-4 hover:text-gold"
            >
              UAE National Day catering
            </Link>
            {' '}sit on our seasonal calendar — a Christmas Eve or Christmas Day table has its own menus and published prices on{' '}
            <Link
              to="/christmas-catering-dubai"
              className="text-gold-ink underline underline-offset-4 hover:text-gold"
            >
              Christmas catering in Dubai
            </Link>
            , while 31 December countdowns and Lunar New Year feasts sit on{' '}
            <Link
              to="/new-year-catering-dubai"
              className="text-gold-ink underline underline-offset-4 hover:text-gold"
            >
              New Year catering in Dubai
            </Link>
            . Private event catering in Dubai here is one brief for that night: food, chefs and service sized to the
            room you already have.
          </p>
          <p className="font-inter text-body text-gray-500 leading-relaxed mt-5">Feeding a corporate audience or production crew behind the event? Our <Link to="/corporate" className="text-gold-ink underline underline-offset-4">corporate catering in Dubai</Link> follows strict call times, meal breaks and loading-dock schedules.</p>
        </Container>
      </Section>

      <Section id="event-types" tone="white" rhythm="chapter">
        <Container>
          <SectionLabel>WHAT ARE YOU HOSTING?</SectionLabel>
          <DisplayHeading className="text-black mb-4">Catering for the occasion you want to celebrate</DisplayHeading>
          <BodyCopy className="mb-12">
            Explore the occasion you are planning, from weddings and birthdays to corporate receptions, villa dinners and yacht celebrations.
          </BodyCopy>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreEvents.map((item) => (
              <article key={item.href} className="border border-gray-200">
                <NonCateringVisual><Link to={item.href} data-track="event_card" className="block aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    width={1600}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </Link></NonCateringVisual>
                <div className="p-6">
                  <h3 className="font-playfair text-h4 text-black mb-2">{item.title}</h3>
                  <p className="font-inter text-body-sm text-gray-600 leading-relaxed mb-4">{item.body}</p>
                  <Link
                    to={item.href}
                    data-track="event_card"
                    className="inline-flex items-center gap-2 font-inter text-caption uppercase tracking-[0.12em] text-gold-ink hover:text-gold"
                  >
                    {item.linkLabel} <ArrowRight size={14} aria-hidden />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <ul className="mt-12 max-w-3xl divide-y divide-gray-200 border-y border-gray-200">
            {otherEvents.map((item) => (
              <li key={`${item.href}-${item.title}`}>
                <Link
                  to={item.href}
                  data-track="event_card"
                  className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <span className="font-inter text-body text-gray-600">{item.title}</span>
                  <span className="inline-flex items-center gap-2 font-inter text-caption uppercase tracking-[0.12em] text-gold-ink group-hover:text-gold">
                    {item.linkLabel} <ArrowRight size={14} aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="pricing" tone="charcoal" rhythm="chapter">
        <Container className="max-w-3xl">
          <SectionLabel tone="dark">FORMATS AND PRICES</SectionLabel>
          <DisplayHeading className="text-white mb-6">Event catering prices in Dubai</DisplayHeading>
          {pricingIntro.map((p) => (
            <p key={p.slice(0, 32)} className="font-inter text-body text-gray-300 leading-relaxed mb-5 max-w-[65ch]">
              {p}
            </p>
          ))}
          <div className="overflow-x-auto mb-8">
            <table className="w-full text-left font-inter text-body-sm text-gray-300">
              <thead>
                <tr className="border-b border-white/15">
                  <th className="py-3 pr-4 font-medium text-white">Format</th>
                  <th className="py-3 pr-4 font-medium text-white">What it is</th>
                  <th className="py-3 pr-4 font-medium text-white">Staff</th>
                  <th className="py-3 font-medium text-white">From</th>
                </tr>
              </thead>
              <tbody>
                {priceRows.map((row) => (
                  <tr key={row.format} className="border-b border-white/10">
                    <td className="py-3 pr-4 text-white">
                      <Link to={row.href} data-track="price_table" className="hover:text-gold">
                        {row.format}
                      </Link>
                    </td>
                    <td className="py-3 pr-4">{row.what}</td>
                    <td className="py-3 pr-4">{row.staff}</td>
                    <td className="py-3">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mb-8 space-y-2">
            {pricingNotes.map((note) => (
              <li key={note} className="font-inter text-body-sm text-gray-400">
                {note}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-6">
            <Link
              to={CATERING_PATHS.packages}
              data-track="price_table"
              className="inline-flex items-center gap-2 font-inter text-caption uppercase tracking-[0.12em] text-gold hover:text-gold-light"
            >
              View catering packages <ArrowRight size={14} aria-hidden />
            </Link>
            <Link
              to="/buffet-vs-plated-dubai"
              data-track="price_table"
              className="inline-flex items-center gap-2 font-inter text-caption uppercase tracking-[0.12em] text-gold hover:text-gold-light"
            >
              Compare catering formats <ArrowRight size={14} aria-hidden />
            </Link>
            <Link
              to="/inquiry?from=/events"
              data-track="price_table"
              className="inline-flex items-center gap-2 font-inter text-caption uppercase tracking-[0.12em] text-gold hover:text-gold-light"
            >
              Get an itemised quote <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
        </Container>
      </Section>

      <Section tone="white" rhythm="standard">
        <Container className="max-w-3xl">
          <SectionLabel>PRIVATE CHEF OR EVENT CATERING</SectionLabel>
          <DisplayHeading className="text-black mb-6">{decisionModule.h2}</DisplayHeading>
          <BodyCopy className="mb-4">
            <strong className="text-black">{decisionModule.privateChefLead}</strong> {decisionModule.privateChefBody}
          </BodyCopy>
          <BodyCopy className="mb-4">
            <strong className="text-black">{decisionModule.eventLead}</strong> {decisionModule.eventBody}
          </BodyCopy>
          <BodyCopy className="mb-4">{decisionModule.catering}</BodyCopy>
          <BodyCopy className="mb-5">{decisionModule.dining}</BodyCopy>
          <div className="flex flex-wrap gap-6">
            <Link
              to={decisionModule.chefHref}
              className="inline-flex items-center gap-2 font-inter text-caption uppercase tracking-[0.12em] text-gold-ink hover:text-gold"
            >
              {decisionModule.chefLabel} <ArrowRight size={14} aria-hidden />
            </Link>
            <Link
              to={decisionModule.cateringHref}
              className="inline-flex items-center gap-2 font-inter text-caption uppercase tracking-[0.12em] text-gold-ink hover:text-gold"
            >
              {decisionModule.cateringLabel} <ArrowRight size={14} aria-hidden />
            </Link>
            <Link
              to={decisionModule.diningHref}
              className="inline-flex items-center gap-2 font-inter text-caption uppercase tracking-[0.12em] text-gold-ink hover:text-gold"
            >
              {decisionModule.diningLabel} <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
        </Container>
      </Section>

      <Section tone="ivory" rhythm="chapter">
        <Container>
          <SectionLabel>WHAT IS INCLUDED</SectionLabel>
          <DisplayHeading className="text-black mb-12">Menu, chefs, staff, equipment, bar, setup and cleanup</DisplayHeading>
          <div className="grid md:grid-cols-2 gap-8">
            {includedItems.map((item) => (
              <div key={item.title} className="border-t border-gray-200 pt-6">
                <h3 className="font-playfair text-h4 text-black mb-3">{item.title}</h3>
                <p className="font-inter text-body-sm text-gray-600 leading-relaxed max-w-[52ch]">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="menus" tone="white" rhythm="chapter">
        <Container>
          <SectionLabel>HOW THE FOOD IS SERVED</SectionLabel>
          <DisplayHeading className="text-black mb-4">From drop-off to plated service</DisplayHeading>
          <BodyCopy className="mb-12">
            Choose a service format below, then explore menu inspiration through{' '}
            <Link to="/cuisines-dubai" className="text-gold-ink underline underline-offset-4 hover:text-gold">
              Cuisines
            </Link>
            .
          </BodyCopy>
          <div className="grid md:grid-cols-2 gap-x-12 border-t border-gray-200">
            {menuFormats.map((style) => (
              <Link
                key={style.title}
                to={style.href}
                className="group flex items-start gap-5 border-b border-gray-200 py-6"
              >
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-4">
                    <h3 className="font-playfair text-h4 text-black transition-colors group-hover:text-gold-ink">{style.title}</h3>
                    <ArrowRight size={16} className="flex-shrink-0 text-gold-ink opacity-0 -translate-x-1 transition-all group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
                  </span>
                  <p className="mt-1 font-inter text-body-sm text-gray-500 leading-relaxed">{style.body}</p>
                  <span className="mt-3 inline-block font-inter text-caption uppercase tracking-[0.12em] text-gold-ink">{style.linkLabel}</span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="how-it-works" tone="ivory" rhythm="chapter">
        <Container>
          <SectionLabel>HOW IT STARTS</SectionLabel>
          <DisplayHeading className="text-black mb-12">From your first enquiry to a confirmed service</DisplayHeading>
          <SequenceRail steps={[...startSteps]} />
        </Container>
      </Section>

      <Section id="examples" tone="white" rhythm="chapter">
        <Container>
          <SectionLabel>HOW THIS LOOKS IN PRACTICE</SectionLabel>
          <DisplayHeading className="text-black mb-4">Illustrative event formats</DisplayHeading>
          <BodyCopy className="mb-12">
            These examples show how a menu and service could be arranged. Guest counts and settings are illustrative, rather than documented client results. Explore more on our{' '}
            <Link to="/case-studies" className="text-gold-ink underline underline-offset-4 hover:text-gold">
              case studies
            </Link>{' '}
            page.
          </BodyCopy>
          <div className="grid md:grid-cols-3 gap-8">
            {exampleEvents.map((item) => (
              <article key={item.title} className="border border-gray-200 p-6">
                <h3 className="font-playfair text-h4 text-black mb-2">{item.title}</h3>
                <p className="font-inter text-caption uppercase tracking-[0.12em] text-gold-ink mb-3">
                  {item.guests} · {item.venue}
                </p>
                <p className="font-inter text-body-sm text-gray-600 leading-relaxed mb-3">{item.setup}</p>
                <p className="font-inter text-body-sm text-gray-500 leading-relaxed mb-4">{item.outcome}</p>
                <Link
                  to={item.href}
                  className="inline-flex items-center gap-2 font-inter text-caption uppercase tracking-[0.12em] text-gold-ink hover:text-gold"
                >
                  {item.linkLabel} <ArrowRight size={14} aria-hidden />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ivory" rhythm="chapter">
        <Container>
          <SectionLabel>WHY MYCHEF</SectionLabel>
          <DisplayHeading className="text-black mb-12">Explore our service approach</DisplayHeading>
          <div className="grid md:grid-cols-2 gap-8">
            {proofItems.map((item) => (
              <div key={item.title} className="border-t border-gray-200 pt-6">
                <h3 className="font-playfair text-h4 text-black mb-3">{item.title}</h3>
                <p className="font-inter text-body-sm text-gray-600 leading-relaxed mb-4 max-w-[52ch]">{item.body}</p>
                <Link
                  to={item.href}
                  className="inline-flex items-center gap-2 font-inter text-caption uppercase tracking-[0.12em] text-gold-ink hover:text-gold"
                >
                  {item.linkLabel} <ArrowRight size={14} aria-hidden />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="faqs" tone="white" rhythm="standard">
        <Container className="max-w-[800px]">
          <SectionLabel align="center">BEFORE YOU BOOK</SectionLabel>
          <DisplayHeading className="text-black text-center mb-10">What should I know before I book?</DisplayHeading>
          <FaqAccordion items={[...eventFaqs]} showJumpNav />
        </Container>
      </Section>

      <LocationStrip
        title="Event catering across Dubai"
        subtitle={
          <>
            Available across Dubai including{' '}
            Palm Jumeirah,{' '}
            Dubai Marina
            {' '}and{' '}
            Downtown Dubai
            . See{' '}
            <Link to="/locations" className="text-gold hover:text-gold-light underline underline-offset-4 transition-colors">areas we serve</Link>.
          </>
        }
      />

      <Section id="get-quote" tone="dark" rhythm="chapter">
        <Container className="max-w-3xl">
          <SectionLabel tone="dark">TELL US WHAT YOU ARE PLANNING</SectionLabel>
          <DisplayHeading className="text-white mb-6">Date, venue and guest count is enough to start</DisplayHeading>
          <p className="font-inter text-body text-gray-300 leading-relaxed mb-8 max-w-[58ch]">
            Event buffets start from AED 120 per person. You do not need to build the event before contacting us. We typically reply within 15 minutes during business hours.
          </p>
          <CTAGroup>
            <Link to="/inquiry?from=/events" className="btn-primary">
              Get an itemised event-catering quote
            </Link>
            <a
              href={EVENTS_WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Chat on WhatsApp
            </a>
          </CTAGroup>
        </Container>
      </Section>
    </div>
  )
}
