// KEYWORD LOCK — generated from docs/seo/myCHEF-AE-SEO-STANDARD.json (npm run seo:locks); the contract wins, edit it there.
//   /christmas-catering-dubai
//     primary:     "christmas catering dubai"
//     subkeywords: "christmas catering dubai price" · "christmas catering cost per person dubai" · "best christmas catering dubai" · "christmas catering packages dubai" · "christmas catering menu dubai" · "halal christmas catering dubai" · "christmas dinner catering dubai" · "christmas turkey catering dubai" · "christmas dinner delivery dubai" · "how much does a full christmas dinner cost" · "christmas meals dubai" · "festive catering"
//   Rule: primary in title, H1, first 100 words and one H2. Subkeywords inside sentences only. Never target another page's primary.
// END KEYWORD LOCK
import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowDown, ArrowLeft, ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react'
import SEO from '@/components/SEO'
import FaqAccordion from '@/components/FaqAccordion'
import LocationStrip from '@/components/LocationStrip'
import { useWhatsAppMessage } from '@/context/WhatsAppMessageContext'
import { christmasExtras, christmasMenus, type ChristmasMenu, type ChristmasPhotoId } from '@/content/christmasMenus'
import photos from '@/content/christmasPhotos.json'
import { buildWhatsAppLink } from '@/lib/whatsapp'
import '@/styles/christmas-catering.css'

const PATH = '/christmas-catering-dubai'
const URL = 'https://www.mychef.ae' + PATH
const IMAGE_PATH = '/images/christmas-2026'
const HERO = '3561'
const CALL = 'tel:+971551744849'
const INQUIRY = '/inquiry?from=/christmas-catering-dubai'
const PHOTO_SIZES = '(min-width: 1080px) 498px, (min-width: 768px) 46vw, calc(100vw - 40px)'
const GALLERY_SIZES = '(min-width: 1080px) 330px, (min-width: 768px) 30vw, calc(50vw - 26px)'
const number = new Intl.NumberFormat('en-AE')
const price = (value: number) => 'AED ' + number.format(value)
const [classic, , , traditional] = christmasMenus

const faq = [
  { q: 'How much does a full Christmas dinner cost in Dubai?', a: `The Classic buffet is ${price(classic.rates[0])} per guest up to 19 guests and ${price(classic.rates[1] ?? classic.rates[0])} per guest for 20–45 guests. Deluxe and Premium have their own rates. All three buffets have a minimum charge of 15 guests. The family-style Traditional menu is ${price(traditional.rates[0])} per person with a 10-guest minimum. Call for a private-chef quote.` },
  { q: 'What is included in the Christmas buffets?', a: 'Classic, Deluxe and Premium include skilled waiters, plates, cutlery, glasses and a Christmas-themed buffet setup. Seating, bar service and other extras can be booked with catering. Staffing, equipment and décor for the Traditional menu are agreed separately.' },
  { q: 'Can a private chef cook Christmas dinner at our home or villa?', a: 'Yes, subject to availability and the kitchen facilities. Choose any of the four menus and call us for a custom quote. We confirm ingredients, staffing, equipment, setup and hours for your location.' },
  { q: 'Can you deliver a roast turkey for Christmas?', a: 'Yes. Roast turkey delivery starts at AED 1,620 for a 6 kg bird, which serves approximately 12. It comes with gravy, cranberry sauce and a choice of rice or roast baby potatoes with steamed baby vegetables. Delivery charges depend on the Dubai address.' },
  { q: 'Can you accommodate vegetarian guests or halal requirements?', a: 'Yes. Classic, Deluxe and Premium buffets are halal-sourced by default for halal Christmas catering Dubai bookings. Traditional Christmas includes ham, cured meats, pigs in blankets and one separately prepared vegetarian portion. Share halal requirements, allergies and dietary needs when you enquire so we confirm every dish in writing.' },
  { q: 'Can I book Christmas Eve or Christmas Day?', a: 'Enquire for Christmas Eve, Christmas Day lunch or dinner, or another festive date in Dubai. Share your date and approximate guest count so we can check availability.' },
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service', '@id': URL + '#service', name: 'Christmas Catering Dubai', url: URL,
      serviceType: 'Christmas buffet catering, private-chef Christmas dinners and roast turkey delivery',
      provider: { '@id': 'https://www.mychef.ae/#organization' },
      areaServed: { '@type': 'City', name: 'Dubai' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Christmas Catering Dubai Menus & Packages',
        itemListElement: [
          { '@type': 'Offer', name: 'Classic Christmas Buffet', priceCurrency: 'AED', price: '459', description: 'AED 459 per guest (20–45 guests) or AED 493 per guest (up to 19 guests). 15-guest minimum. Waiters, tableware, glasses and festive setup included.' },
          { '@type': 'Offer', name: 'Deluxe Christmas Buffet', priceCurrency: 'AED', price: '510', description: 'AED 510 per guest (20–45 guests) or AED 595 per guest (up to 19 guests). 15-guest minimum. Roast turkey, beef tenderloin, salmon, waiters and festive setup included.' },
          { '@type': 'Offer', name: 'Premium Christmas Buffet', priceCurrency: 'AED', price: '850', description: 'AED 850 per guest (20–45 guests) or AED 1,020 per guest (up to 19 guests). 15-guest minimum. Chilled seafood bar, live chef carving, waiters and setup included.' },
          { '@type': 'Offer', name: 'Traditional Christmas Menu', priceCurrency: 'AED', price: '1200', description: 'AED 1,200 per guest, 10-guest minimum. Family-style turkey, glazed ham, Beef Wellington and one separate vegetarian Wellington.' },
          { '@type': 'Offer', name: 'Christmas Roast Turkey Delivery (6 kg)', priceCurrency: 'AED', price: '1620', description: 'AED 270 per kg, minimum 6 kg bird (AED 1,620, serves ~12) with cranberry sauce, gravy and sides.' },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faq.map(({ q, a }) => ({
        '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mychef.ae/' },
        { '@type': 'ListItem', position: 2, name: 'Catering Dubai', item: 'https://www.mychef.ae/catering-dubai' },
        { '@type': 'ListItem', position: 3, name: 'Christmas catering', item: URL },
      ],
    },
  ],
}

function ChristmasPhoto({ id, sizes = PHOTO_SIZES, eager = false }: {
  id: ChristmasPhotoId
  sizes?: string
  eager?: boolean
}) {
  const { alt, width, height, variants } = photos[id]
  return (
    <picture className="christmas-picture">
      <source type="image/webp" srcSet={variants.map(w => `${IMAGE_PATH}/${id}-${w}.webp ${w}w`).join(', ')} sizes={sizes} />
      <img
        src={`${IMAGE_PATH}/${id}-${variants[variants.length - 1]}.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  )
}

function ContactButtons({ topic, placement, dark = false }: { topic: string; placement: string; dark?: boolean }) {
  return (
    <div className={`christmas-actions${dark ? ' christmas-actions-dark' : ''}`}>
      <Link to={INQUIRY} data-cta-location={placement} className="christmas-button">
        <Mail size={19} aria-hidden /> Request a quote <span className="sr-only"> about {topic}</span>
      </Link>
      <a href={buildWhatsAppLink(`Hi myCHEF Dubai, I'd like to enquire about ${topic}.`, { medium: 'christmas_cta', campaign: 'christmas_catering' })} target="_blank" rel="noopener noreferrer" data-cta-location={placement} className="christmas-button christmas-button-outline">
        <MessageCircle size={19} aria-hidden /> WhatsApp myCHEF <span className="sr-only"> about {topic}</span>
      </a>
    </div>
  )
}

function MenuRates({ menu }: { menu: ChristmasMenu }) {
  const [small, large] = menu.rates
  return (
    <div className="christmas-rates">
      {large === undefined ? (
        <p><strong>{price(small)}</strong> per person · Minimum {menu.minimum} guests</p>
      ) : (
        <>
          <dl>
            <div><dt>Up to 19 guests</dt><dd><strong>{price(small)}</strong> per guest</dd></div>
            <div><dt>20–45 guests</dt><dd><strong>{price(large)}</strong> per guest</dd></div>
          </dl>
          <p>Minimum charge of {menu.minimum} guests. For 46 guests or more, request a quotation.</p>
        </>
      )}
    </div>
  )
}

function MenuSection({ menu }: { menu: ChristmasMenu }) {
  return (
    <section id={menu.id} className="christmas-section christmas-menu" aria-labelledby={menu.id + '-heading'}>
      <div className="christmas-container">
        {menu === traditional && <span id="british-christmas-dinner" className="christmas-anchor" />}
        <h2 id={menu.id + '-heading'}>{menu.name}</h2>
        <figure className="christmas-menu-banner">
          <ChristmasPhoto id={menu.stock} sizes="(min-width: 1080px) 1030px, calc(100vw - 40px)" />
          <figcaption>Illustrative stock image; actual dishes and presentation may vary.</figcaption>
        </figure>
        <MenuRates menu={menu} />
        {menu === traditional && (
          <p className="christmas-note">Includes ham, cured meats and pigs in blankets. The vegetarian portion for one is prepared separately. Staffing, equipment and décor are confirmed in your quotation.</p>
        )}
        <div className="christmas-courses">
          {menu.courses.map(({ heading, items, note }) => (
            <div key={heading}>
              <h3>{heading}</h3>
              <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
              {note && <p>{note}</p>}
            </div>
          ))}
        </div>
        <ContactButtons topic={menu.name} placement={menu.id} />
        <figure className="christmas-menu-example">
          <ChristmasPhoto id={menu.photo} />
          <figcaption>From our Christmas events. Your setup and dishes are confirmed in your proposal.</figcaption>
        </figure>
      </div>
    </section>
  )
}

const gallery = Object.keys(photos).filter(id => !id.endsWith('-stock')) as ChristmasPhotoId[]
const PAGE_SIZE = 9

function ChristmasGallery() {
  const [page, setPage] = useState(0)
  const heading = useRef<HTMLHeadingElement>(null)
  const pageCount = Math.ceil(gallery.length / PAGE_SIZE)
  const offset = page * PAGE_SIZE
  const visible = gallery.slice(offset, offset + PAGE_SIZE)

  function moveTo(next: number) {
    setPage(next)
    heading.current?.focus()
  }

  return (
    <section id="christmas-previous-work" className="christmas-section christmas-gallery" aria-labelledby="christmas-gallery-title">
      <div className="christmas-container">
        <h2 id="christmas-gallery-title" ref={heading} tabIndex={-1}>Photos from myCHEF Christmas events</h2>
        <p>See how festive buffets, dining tables and food displays have been arranged at previous Christmas events.</p>
        <p className="christmas-gallery-count" aria-live="polite">Photos {offset + 1}–{offset + visible.length} of {gallery.length}</p>
        <div id="christmas-gallery-photos" className="christmas-gallery-grid">
          {visible.map(id => <ChristmasPhoto key={id} id={id} sizes={GALLERY_SIZES} />)}
        </div>
        <nav aria-label="Christmas photo gallery pages" className="christmas-pagination">
          <button type="button" aria-controls="christmas-gallery-photos" disabled={page === 0} onClick={() => moveTo(page - 1)}><ArrowLeft size={17} aria-hidden /> Previous <span className="sr-only"> photos</span></button>
          <span>Page {page + 1} of {pageCount}</span>
          <button type="button" aria-controls="christmas-gallery-photos" disabled={page === pageCount - 1} onClick={() => moveTo(page + 1)}>Next <span className="sr-only"> photos</span><ArrowRight size={17} aria-hidden /></button>
        </nav>
      </div>
    </section>
  )
}

export default function ChristmasCatering() {
  useWhatsAppMessage("Hi myCHEF Dubai, I'd like to discuss Christmas catering. Date: __ Guests: __ Area: __")
  return (
    <article className="christmas-page">
      <SEO
        title="Christmas Catering Dubai | Menus & Turkey | myCHEF"
        description="Compare 4 Christmas catering menus in Dubai from AED 459/guest, private chef dinners, or 6 kg roast turkey delivery (AED 1,620). Written quote in 15 mins."
        canonicalPath={PATH}
        ogImage={`${IMAGE_PATH}/${HERO}-960.webp`}
        schema={schema}
      />

      <header className="christmas-hero" data-catering-hero>
        <div className="christmas-hero-bg" aria-hidden="true">
          <img
            src="/images/christmas-coming-dubai-hero.webp"
            alt=""
            width={1344}
            height={756}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="christmas-hero-scrim" aria-hidden="true" />
        <div className="christmas-hero-grain" aria-hidden="true" />
        <div className="christmas-container">
          <div className="christmas-hero-content">
            <nav className="christmas-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link><span aria-hidden>/</span><Link to="/catering-dubai">Catering</Link><span aria-hidden>/</span><span aria-current="page">Christmas catering</span>
            </nav>
            <p className="christmas-kicker">
              <span className="christmas-kicker-dot" aria-hidden="true" />
              <span>Christmas Is Coming · 24 &amp; 25 December Dubai</span>
            </p>
            <h1>Christmas Catering Dubai</h1>
            <p className="christmas-hero-lead">Host Christmas Eve dinner or Christmas Day lunch in Dubai without spending the day in the kitchen. Staffed buffets start from AED 459 per guest with waiters, plates, cutlery, glasses and festive setup included, and whole 6 kg roast turkey delivery starts at AED 1,620.</p>
            <ContactButtons topic="Christmas catering" placement="christmas_intro" dark />
            <div className="christmas-trust-strip" aria-label="Service highlights">
              <span>Written quote in 15 mins</span>
              <span>Waiters &amp; tableware included</span>
              <span>Halal buffets available</span>
              <span>24 &amp; 25 Dec slots fill first</span>
            </div>
            <a className="christmas-text-link" href="#choose-your-christmas-menu">Compare all 4 menus &amp; prices <ArrowDown size={17} aria-hidden /></a>
          </div>
        </div>
      </header>

      <nav className="christmas-jumps" aria-label="Christmas catering options">
        <div className="christmas-container">
          <a href="#choose-your-christmas-menu">Menus &amp; prices</a>
          <a href="#private-chef-christmas">Christmas chef</a>
          <a href="#turkey-delivery">Turkey delivery</a>
          <a href="#christmas-previous-work">Photo gallery</a>
          <a href="#christmas-extras">Extras</a>
          <a href="#christmas-terms">Booking terms</a>
        </div>
      </nav>

      <section id="choose-your-christmas-menu" className="christmas-section christmas-overview" data-catering-expansion>
        <div className="christmas-container">
          <span id="catering-planning" className="christmas-anchor" />
          <h2>Christmas Catering Dubai Menus &amp; Prices</h2>
          <p>Every Christmas catering Dubai price is published below so you can compare menus before you enquire. Classic, Deluxe and Premium buffets include skilled waiters, plates, cutlery, glasses and a Christmas-themed buffet setup, while Traditional is a seated family-style roast. For other hosted celebrations, see our <Link to="/events">event catering in Dubai</Link> or <Link to="/corporate">corporate catering in Dubai</Link>.</p>
          <div className="christmas-compare-wrap">
            <table className="christmas-compare-table">
              <caption className="sr-only">Christmas catering Dubai menus, prices per person and minimums</caption>
              <thead>
                <tr>
                  <th scope="col">Menu / Format</th>
                  <th scope="col">Up to 19 guests</th>
                  <th scope="col">20–45 guests</th>
                  <th scope="col">Minimum</th>
                  <th scope="col">Included service</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row"><a href="#classic-christmas-menu">Classic Buffet</a></th>
                  <td>AED 493 / guest</td>
                  <td>AED 459 / guest</td>
                  <td>15 guests</td>
                  <td>Waiters, plates, cutlery, glasses &amp; festive setup (halal-sourced)</td>
                </tr>
                <tr className="is-popular">
                  <th scope="row"><a href="#deluxe-christmas-menu">Deluxe Buffet</a> <span className="christmas-badge">Most booked</span></th>
                  <td>AED 595 / guest</td>
                  <td>AED 510 / guest</td>
                  <td>15 guests</td>
                  <td>Turkey, beef tenderloin, salmon, waiters, tableware &amp; punch (halal)</td>
                </tr>
                <tr>
                  <th scope="row"><a href="#premium-christmas-menu">Premium Buffet</a></th>
                  <td>AED 1,020 / guest</td>
                  <td>AED 850 / guest</td>
                  <td>15 guests</td>
                  <td>Chilled seafood bar, live chef carving, waiters, tableware &amp; setup</td>
                </tr>
                <tr>
                  <th scope="row"><a href="#traditional-christmas-menu">Traditional Menu</a></th>
                  <td>AED 1,200 / guest</td>
                  <td>AED 1,200 / guest</td>
                  <td>10 guests</td>
                  <td>Family-style 3 centrepieces + 1 vegetarian Wellington; staffing quoted</td>
                </tr>
                <tr>
                  <th scope="row"><a href="#turkey-delivery">Roast Turkey Delivery</a></th>
                  <td colSpan={2}>AED 270 / kg (from AED 1,620 for 6 kg · ~12 people)</td>
                  <td>6 kg bird</td>
                  <td>Cranberry sauce, turkey gravy &amp; sides delivered to your Dubai address</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Comparing Christmas catering cost per person Dubai options for a home lunch or corporate Christmas party? All four Christmas catering packages Dubai hosts book can be adjusted for guest count, dietary notes and venue access in Palm Jumeirah, Emirates Hills, Dubai Hills, Downtown or DIFC.</p>
          <div className="christmas-cro-bar">
            <p><strong>Not sure which menu fits your headcount?</strong> Message your date, guest count and area on WhatsApp for a written recommendation in 15 minutes.</p>
            <ContactButtons topic="choosing a Christmas menu" placement="christmas_compare_bar" dark />
          </div>
          <div className="christmas-comparison">
            {christmasMenus.map(menu => (
              <div key={menu.id}>
                <h3><a href={'#' + menu.id}>{menu.name}</a></h3>
                <p>{menu.intro}</p>
                <MenuRates menu={menu} />
                <a className="christmas-text-link" href={'#' + menu.id}>See full menu <span className="sr-only"> for {menu.name}</span><ArrowDown size={17} aria-hidden /></a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {christmasMenus.map(menu => <MenuSection key={menu.id} menu={menu} />)}

      <section id="private-chef-christmas" className="christmas-section christmas-dark">
        <div className="christmas-container christmas-narrow">
          <h2>Private chef for Christmas dinner</h2>
          <p>For seated Christmas dinner catering Dubai families want cooked fresh in their own villa kitchen, use any Christmas catering menu Dubai option above as your starting point with a <Link to="/private-chef-dubai">private chef in Dubai</Link>. Your chef brings the ingredients, cooks and plates each course on your schedule, and leaves the kitchen clean. Hosts looking for the best Christmas catering Dubai offers for smaller tables or yachts also book our <Link to="/yachts">yacht catering in Dubai</Link> and <Link to="/villas-private-residences">villa catering in Dubai</Link> for Christmas Eve and Christmas Day Christmas meals Dubai guests remember.</p>
          <a className="christmas-text-link christmas-phone" href={CALL} data-cta-location="christmas_private_chef"><Phone size={19} aria-hidden /> Call myCHEF on +971 55 174 4849 for a custom quotation</a>
          <ContactButtons topic="a private-chef Christmas quotation" placement="christmas_private_chef" dark />
        </div>
      </section>

      <section id="turkey-delivery" className="christmas-section">
        <div className="christmas-container christmas-split">
          <div>
            <h2>Christmas roast turkey delivery</h2>
            <p>Need fast Christmas dinner delivery Dubai hosts can put straight on the table? Our Christmas turkey catering Dubai service delivers a slow-roasted whole turkey with house-made cranberry sauce and rich turkey gravy, plus your choice of festive rice or crispy roast baby potatoes and steamed baby vegetables.</p>
            <p className="christmas-rates"><strong>AED 270 per kg</strong><br />Minimum 6 kg · AED 1,620 · Approximately 12 people</p>
            <p>Delivery charges depend on your Dubai address. Message us on WhatsApp with your date, weight and location to lock in a delivery slot before 24 and 25 December fill up.</p>
            <ContactButtons topic="Christmas roast turkey delivery" placement="christmas_turkey" />
          </div>
          <figure className="christmas-turkey-photo"><ChristmasPhoto id="3657" /><figcaption>Roast presentation from a previous Christmas event.</figcaption></figure>
        </div>
      </section>

      <ChristmasGallery />

      <section id="christmas-extras" className="christmas-section">
        <div className="christmas-container christmas-narrow">
          <h2>Optional extras for Christmas catering</h2>
          <p>Furniture, equipment, bar service and other extras are available with a catering booking.</p>
          <table className="christmas-extras">
            <caption className="sr-only">Christmas catering extras and rates</caption>
            <thead><tr><th scope="col">Extra</th><th scope="col">Price</th></tr></thead>
            <tbody>
              {christmasExtras.map(([item, rate]) => <tr key={item}><th scope="row">{item}</th><td>{rate}</td></tr>)}
              <tr><th scope="row">Return seating transport for fewer than 60 guests</th><td>AED 425</td></tr>
              <tr><th scope="row">Return seating transport for 61–100 guests</th><td>AED 850</td></tr>
              <tr><th scope="row">Return seating transport for exactly 60 guests or more than 100</th><td>Request a quotation</td></tr>
            </tbody>
          </table>
          <p>Return seating transport applies when seating is required.</p>
        </div>
      </section>

      <section id="christmas-terms" className="christmas-section christmas-overview">
        <div className="christmas-container christmas-narrow">
          <h2>Christmas catering booking terms</h2>
          <div className="christmas-terms">
            <h3>Event and guest count</h3>
            <p>We cater events in Dubai. The event schedule is up to four hours. Please consume food within three hours of display. Last-minute extensions are subject to agreement at AED 340 per server per hour.</p>
            <p>Classic, Deluxe and Premium have a 15-guest minimum charge. Traditional Christmas has a 10-guest minimum. Confirm your final guest count in writing. A decrease in guests can change the price tier. The price on your quotation is the price you accept when you pay the deposit.</p>
            <p>You can request additions, removals or substitutions. Higher-cost substitutions and additions beyond the menu structure affect the price and are confirmed before you pay.</p>
            <h3>Confirmation and payment</h3>
            <p>A 50% deposit confirms the booking and is acceptance of the quotation and the booking terms. The remaining 50% is due seven days before the event. A booking made inside seven days is payable in full on confirmation. Payment is by bank transfer or a secure card link. There is no card surcharge.</p>
            <p>The full wording is on the <Link to="/private-client-booking-terms">private client booking terms</Link>. Send the brief through the <Link to={INQUIRY}>quote form</Link> and we will reply with a written proposal.</p>
            <h3>Cancellation</h3>
            <ul>
              <li>15 days or more before the event · the deposit is refunded less committed costs; we may retain 5% of the booking value for administration</li>
              <li>8 to 14 days before · half the deposit is refunded, less committed costs</li>
              <li>48 hours to 7 days before · the deposit is retained in full, together with committed costs</li>
              <li>Less than 48 hours · up to 100% of the booking value may be payable</li>
            </ul>
            <p>Cancel in writing to info@mychef.ae or the WhatsApp thread used for the booking. Days are calendar dates in Dubai time.</p>
          </div>
        </div>
      </section>

      <section className="christmas-section">
        <div className="christmas-container christmas-narrow">
          <h2>Christmas catering questions</h2>
          <FaqAccordion items={faq} />
          <p className="christmas-related">
            <Link to="/new-year-catering-dubai">New Year catering in Dubai</Link> ·{' '}
            <Link to="/blog/how-much-does-christmas-catering-cost-in-dubai">Christmas catering cost guide</Link> ·{' '}
            <Link to="/blog/christmas-lunch-at-home-planning-dubai">Plan Christmas lunch at home</Link> ·{' '}
            <Link to="/private-chef-dubai">Private chef in Dubai</Link> ·{' '}
            <Link to="/catering-dubai">Explore catering services in Dubai</Link>
          </p>
        </div>
      </section>

      <LocationStrip title="Christmas catering across Dubai" />

      <section id="christmas-contact" className="christmas-section christmas-dark christmas-close">
        <div className="christmas-container">
          <h2>Lock in your Christmas dinner date</h2>
          <p>Send your date, guest count, Dubai address and preferred menu — buffet, private chef or roast turkey delivery. You get a clear written quote within 15 minutes during business hours with zero hidden fees for your festive catering in Dubai. myCHEF coordinates the booking and licensed culinary partners prepare the food.</p>
          <ContactButtons topic="your Christmas dinner" placement="christmas_contact" dark />
          <p className="christmas-number">WhatsApp +971 55 174 4849 · Also hosting on 31 December? See <Link to="/new-year-catering-dubai" style={{ color: 'var(--christmas-gold)', textDecoration: 'underline' }}>New Year catering in Dubai</Link>.</p>
          <p className="christmas-brand">myCHEF is a brand of Numini FZC.</p>
        </div>
      </section>
    </article>
  )
}
