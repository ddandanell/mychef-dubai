import { NonCateringVisual } from '@/components/catering/CateringEditorial'
// KEYWORD LOCK — generated from docs/seo/myCHEF-AE-SEO-STANDARD.json (npm run seo:locks); the contract wins, edit it there.
//   /corporate-event-catering-dubai
//     primary:     "corporate event catering dubai"
//     subkeywords: "corporate event catering dubai price" · "corporate event catering dubai cost per person" · "best corporate event catering dubai" · "corporate event catering packages dubai" · "corporate event catering menu dubai" · "halal corporate event catering dubai" · "event catering in dubai" · "top event planner offering catering in dubai" · "catering event questionnaire" · "checklist catering event" · "corporate catering near me" · "event advantage catering"
//   Rule: primary in title, H1, first 100 words and one H2. Subkeywords inside sentences only. Never target another page's primary.
// END KEYWORD LOCK
import { Link } from 'react-router'
import { isParked } from '@/content/parkedUrls'
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react'
import SEO from '../components/SEO'
import PageHero from '../components/PageHero'
import TrustSignalStrip from '../components/TrustSignalStrip'
import CorporateTrustStrip from '../components/CorporateTrustStrip'
import LocationStrip from '../components/LocationStrip'
import FaqAccordion from '../components/FaqAccordion'
import { useWhatsAppMessage } from '@/context/WhatsAppMessageContext'
import { Section, Container, SectionLabel, DisplayHeading, BodyCopy } from '../components/system'
import CorporatePackageCompare from '@/components/corporate/CorporatePackageCompare'
import CorporateQuoteNeeds from '@/components/corporate/CorporateQuoteNeeds'
import CorporateSiblings from '@/components/corporate/CorporateSiblings'
import CorporateInventory from '@/components/corporate/CorporateInventory'
import {
  CORPORATE_PATHS,
} from '@/content/corporateCluster'
import { packagesForOwner } from '@/content/corporatePackages'
import {
  areaLinks,
  blocks,
  faqs,
  finalCta,
  hero,
  notThisPage,
  scope,
  seo,
  siblingLinks,
  eventRelatedLinks,
  specialities,
  steps,
  uplinks,
  type Block,
} from '@/content/corporateEventPage'

const CORPORATE_INQUIRY_HREF = '/inquiry?from=/corporate-event-catering-dubai'
const CORPORATE_WHATSAPP_MESSAGE = 'Hi myCHEF Dubai, I need catering for a company event. Date: __, Guests: __, Venue/area: __, Event type: __, Format: __ (via mychef.ae/corporate-event-catering-dubai)'
const CORPORATE_WHATSAPP_LINK = `https://wa.me/971551744849?text=${encodeURIComponent(CORPORATE_WHATSAPP_MESSAGE)}`

const HERO_IMAGE = '/images/corporate-event-catering-dubai-hero.webp'

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Corporate Event Catering Dubai',
      serviceType: 'Corporate event catering',
      description: seo.description,
      url: `https://www.mychef.ae${CORPORATE_PATHS.events}`,
      areaServed: { '@type': 'City', name: 'Dubai' },
      provider: { '@id': 'https://www.mychef.ae/#organization' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mychef.ae/' },
        { '@type': 'ListItem', position: 2, name: 'Corporate dining', item: 'https://www.mychef.ae/corporate' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Corporate event catering',
          item: `https://www.mychef.ae${CORPORATE_PATHS.events}`,
        },
      ],
    },
  ],
}

function TextBlock({ block }: { block: Block }) {
  return (
    <div id={block.id} className="scroll-mt-24 max-w-[760px]">
      <DisplayHeading size="h2" className="text-black mb-6">
        {block.h2}
      </DisplayHeading>
      {block.paragraphs.map((p) => (
        <BodyCopy key={p} tone="muted" className="mb-4 last:mb-0">
          {p}
        </BodyCopy>
      ))}
      {block.bullets ? (
        <ul className="mt-8 grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {block.bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 border-b border-gray-200 py-2.5">
              <span className="mt-2.5 h-px w-3 shrink-0 bg-gold-ink/60" aria-hidden />
              <span className="font-inter text-body-sm text-gray-700">{b}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {block.link ? (
        <Link
          to={block.link.href}
          className="group mt-8 inline-flex items-center gap-2 font-inter text-caption uppercase tracking-[0.14em] text-gold-ink hover:text-gold"
        >
          {block.link.label}
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </Link>
      ) : null}
    </div>
  )
}

export default function CorporateEventCatering() {
  useWhatsAppMessage(CORPORATE_WHATSAPP_MESSAGE)

  return (
    <div>
      <SEO
        title={seo.title}
        description={seo.description}
        canonicalPath={CORPORATE_PATHS.events}
        ogImage={HERO_IMAGE}
        hideSiteName
        preloadHero={HERO_IMAGE}
        schema={schema}
      />

      <NonCateringVisual><PageHero
        eyebrow={hero.eyebrow}
        title={hero.h1}
        subtitle={hero.subtitle}
        image={HERO_IMAGE}
        imageAlt="Guests at a company event in Dubai being served canapés by catering staff. Experience concept shown."
        imageWidth={1683}
        imageHeight={935}
        cta={{ label: hero.primaryCta, href: CORPORATE_INQUIRY_HREF }}
        secondaryCta={{ label: hero.secondaryCta, href: CORPORATE_WHATSAPP_LINK, external: true }}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Corporate dining', href: CORPORATE_PATHS.hub },
          { label: 'Corporate event catering' },
        ]}
        minHeight="full"
        overlay="dark"
        align="left"
        imagePosition="center 45%"
      /></NonCateringVisual>

      <TrustSignalStrip />
      <div className="bg-black">
        <CorporateTrustStrip />
      </div>

      <Section tone="white" rhythm="standard">
        <Container>
          <p className="font-inter text-caption uppercase tracking-[0.16em] text-gray-400">{hero.utility}</p>
        </Container>
      </Section>

      <Section tone="ivory" rhythm="chapter">
        <Container>
          <CorporatePackageCompare
            packages={packagesForOwner('/corporate-event-catering-dubai')}
            heading="Staff parties, networking and seasonal gatherings"
            intro={"Explore defined formats with clear starting prices: staffed buffets from AED 120 per person and canapés from AED 150. Private company dinners and galas are planned separately, with the complete scope and total confirmed in your proposal."}
          />
        </Container>
      </Section>

      <CorporateInventory path={CORPORATE_PATHS.events} quoteHref={CORPORATE_INQUIRY_HREF} />

      <Section tone="ivory" rhythm="connected">
        <Container>
          <CorporateSiblings items={[...siblingLinks, ...eventRelatedLinks]} />
        </Container>
      </Section>

      {/* Scope — what we do and what we do not */}
      <Section tone="white" rhythm="chapter">
        <Container>
          <SectionLabel>Scope</SectionLabel>
          <TextBlock block={scope} />
          <p className="mt-8 max-w-[760px] font-inter text-body text-gray-600 leading-relaxed">
            {uplinks.lead}{' '}
            <Link to={uplinks.corporateHref} className="text-gold-ink underline underline-offset-4 hover:text-gold">
              {uplinks.corporateLabel}
            </Link>
            . {uplinks.mid}{' '}
            <Link to={uplinks.luxuryHref} className="text-gold-ink underline underline-offset-4 hover:text-gold">
              {uplinks.luxuryLabel}
            </Link>
            .
          </p>
          <p className="mt-5 max-w-[760px] font-inter text-body text-gray-600 leading-relaxed">
            Launch days and viewing events have their own planning notes:{' '}
            <Link to="/blog/best-catering-companies-for-retail-launches-in-dubai" className="text-gold-ink underline underline-offset-4 hover:text-gold">
              retail launch catering
            </Link>
            {' '}and{' '}
            <Link to="/blog/catering-for-real-estate-open-houses-in-dubai-complete-guide" className="text-gold-ink underline underline-offset-4 hover:text-gold">
              open-house catering
            </Link>
            .
          </p>
        </Container>
      </Section>

      {/* Company parties — deliberately the first substantive section, ahead of galas */}
      <Section tone="ivory" rhythm="chapter">
        <Container>
          <SectionLabel>Company parties</SectionLabel>
          <TextBlock block={blocks[0]} />
        </Container>
      </Section>

      {/* Event types + speciality hand-off */}
      <Section tone="white" rhythm="chapter">
        <Container>
          <SectionLabel>Event types</SectionLabel>
          <TextBlock block={blocks[1]} />
          <div className="mt-12 grid gap-px border border-gray-200 bg-gray-200 sm:grid-cols-2 lg:grid-cols-3">
            {specialities.filter((s) => !isParked(s.href)).map((s) => (
              <Link key={s.href} to={s.href} className="group bg-white p-6 transition-colors hover:bg-cream">
                <h3 className="font-playfair text-h4 text-black transition-colors group-hover:text-gold-ink">
                  {s.title}
                </h3>
                <p className="mt-2 font-inter text-body-sm leading-relaxed text-gray-600">{s.text}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-inter text-caption uppercase tracking-[0.12em] text-gold-ink">
                  {s.linkLabel}
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Formats */}
      <Section tone="ivory" rhythm="chapter">
        <Container>
          <SectionLabel>Service formats</SectionLabel>
          <TextBlock block={blocks[2]} />
          <p className="mt-6 max-w-[760px] font-inter text-body-sm text-gray-500">
            Need food delivered with no team on site?{' '}
            <Link to="/drop-off-catering-dubai" className="text-gold-ink underline underline-offset-4 hover:text-gold">
              Drop-off catering
            </Link>
            . Planning the office end-of-year party or a client dinner in December? Festive menus and dates sit on{' '}
            <Link to="/christmas-catering-dubai" className="text-gold-ink underline underline-offset-4 hover:text-gold">
              corporate Christmas catering
            </Link>
            {' '}and{' '}
            <Link to="/new-year-catering-dubai" className="text-gold-ink underline underline-offset-4 hover:text-gold">
              New Year catering in Dubai
            </Link>
            .
          </p>
        </Container>
      </Section>

      {/* Menus & dietary */}
      <Section tone="white" rhythm="chapter">
        <Container>
          <SectionLabel>Menus</SectionLabel>
          <TextBlock block={blocks[3]} />
        </Container>
      </Section>

      {/* Logistics */}
      <Section tone="ivory" rhythm="chapter">
        <Container>
          <SectionLabel>Logistics</SectionLabel>
          <TextBlock block={blocks[4]} />
          <p className="mt-8 max-w-[760px] font-inter text-body-sm text-gray-500">
            {areaLinks.map((item, i) => (
              <span key={item.href}>
                {i > 0 && <span className="text-gray-300"> · </span>}
                <Link to={item.href} className="text-gold-ink underline underline-offset-4 hover:text-gold">
                  {item.label}
                </Link>
              </span>
            ))}
            <span className="text-gray-300"> · </span>
            <Link to="/locations" className="text-gold-ink underline underline-offset-4 hover:text-gold">
              Areas we serve
            </Link>
          </p>
        </Container>
      </Section>

      {/* Pricing & procurement */}
      <Section tone="white" rhythm="chapter">
        <Container>
          <SectionLabel>Pricing</SectionLabel>
          <TextBlock block={blocks[5]} />
        </Container>
      </Section>

      {/* How it works */}
      <Section tone="ivory" rhythm="chapter">
        <Container>
          <SectionLabel>How it works</SectionLabel>
          <TextBlock block={blocks[6]} />
          <ol className="relative mt-12 grid grid-cols-1 gap-y-8 lg:grid-cols-5 lg:gap-x-8">
            <span className="pointer-events-none absolute top-2 bottom-2 left-[4px] w-px bg-gold/30 lg:hidden" aria-hidden />
            <span className="pointer-events-none absolute top-[4px] right-0 left-0 hidden h-px bg-gold/30 lg:block" aria-hidden />
            {steps.map((s) => (
              <li key={s.n} className="relative pl-8 lg:pl-0 lg:pt-8">
                <span className="absolute top-[6px] left-0 h-[9px] w-[9px] bg-gold-ink lg:top-0" aria-hidden />
                <p className="mb-3 font-playfair text-h4 leading-none text-gold-ink select-none">{s.n}</p>
                <p className="mb-2 font-playfair text-h4 text-black">{s.title}</p>
                <p className="max-w-[38ch] font-inter text-body-sm leading-relaxed text-gray-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Recurring catering is a different product — send it away */}
      <Section tone="charcoal" rhythm="chapter">
        <Container>
          <div className="mb-10 max-w-[720px]">
            <SectionLabel tone="dark">Not an event?</SectionLabel>
            <DisplayHeading size="h2" className="mb-5 text-white">
              Regular Catering Runs on a Different Operation
            </DisplayHeading>
            <BodyCopy tone="light">
              Recurring workplace catering is planned, priced and staffed differently from a one-off event.
              These pages cover it properly.
            </BodyCopy>
          </div>
          <div className="grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {notThisPage.map((c) => (
              <Link key={c.href} to={c.href} className="group bg-black p-6 transition-colors hover:bg-white/[0.04]">
                <p className="mb-3 font-playfair text-h4 text-white">{c.q}</p>
                <p className="mb-6 font-inter text-body-sm leading-relaxed text-white/55">{c.a}</p>
                <span className="inline-flex items-center gap-2 font-inter text-caption uppercase tracking-[0.12em] text-gold">
                  {c.cta}
                  <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <section className="bg-cream py-24">
        <div className="container-custom max-w-[800px]">
          <h2 className="mb-10 font-playfair text-fluid-h2 text-black">Corporate Event Catering Dubai: Questions that come up before a company event</h2>
          <FaqAccordion items={[...faqs]} defaultOpen={-1} />
          <div className="mt-12">
            <CorporateQuoteNeeds inquiryHref={CORPORATE_INQUIRY_HREF} whatsappHref={CORPORATE_WHATSAPP_LINK} />
          </div>
          <p className="mt-8 font-inter text-body-sm text-gray-500">
            Planning the wider programme?{' '}
            <Link to={CORPORATE_PATHS.checklist} className="text-gold-ink underline underline-offset-4 hover:text-gold">
              Corporate catering checklist
            </Link>
            {' · '}
            <Link to={CORPORATE_PATHS.fullServiceVsDropOff} className="text-gold-ink underline underline-offset-4 hover:text-gold">
              Full service vs drop-off
            </Link>
            {' · '}
            <Link to={CORPORATE_PATHS.eventIdeas} className="text-gold-ink underline underline-offset-4 hover:text-gold">
              Corporate event catering ideas
            </Link>
          </p>
        </div>
      </section>

      <LocationStrip
        title="Company events across Dubai"
        subtitle={
          <>
            Most briefings we take are in{' '}
            <Link to="/locations/difc" className="text-gold hover:text-gold-light underline underline-offset-4 transition-colors">
              DIFC
            </Link>
            ,{' '}
              Business Bay
            {' '}
            and{' '}
              Downtown Dubai
            .
          </>
        }
      />

      <Section tone="charcoal" rhythm="chapter">
        <Container>
          <div className="max-w-[720px]">
            <DisplayHeading size="h2" className="mb-6 text-white">
              {finalCta.h2}
            </DisplayHeading>
            <BodyCopy tone="light" className="mb-9 text-body-lg">
              {finalCta.body}
            </BodyCopy>
            <div className="flex flex-wrap gap-4">
              <Link to={CORPORATE_INQUIRY_HREF} className="btn-primary">
                {finalCta.primary}
              </Link>
              <a
                href={CORPORATE_WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2"
              >
                <MessageCircle size={16} />
                {finalCta.secondary}
              </a>
            </div>
            <p className="mt-8 font-inter text-body-sm text-white/45">
              Recurring workplace catering sits on{' '}
              <Link to={CORPORATE_PATHS.hub} className="text-gold hover:text-gold-light">
                Corporate catering in Dubai
              </Link>
              . Weddings, villas and yachts sit on{' '}
              <Link to="/catering-dubai" className="text-gold hover:text-gold-light">
                Luxury catering in Dubai
              </Link>
              .
            </p>
          </div>
        </Container>
      </Section>
    </div>
  )
}
