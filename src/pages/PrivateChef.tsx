// KEYWORD LOCK — generated from docs/seo/myCHEF-AE-SEO-STANDARD.json (npm run seo:locks); the contract wins, edit it there.
//   /private-chef-dubai
//     primary:     "private chef dubai"
//     subkeywords: "personal chef dubai" · "chef at home dubai" · "private chef in dubai" · "book a private chef dubai" · "private chef for dinner party dubai" · "home chef dubai" · "private chef" · "private chef near me" · "chef near me" · "private chef dubai daily" · "private chefs dubai" · "private chef dubai monthly"
//   Rule: primary in title, H1, first 100 words and one H2. Subkeywords inside sentences only. Never target another page's primary.
// END KEYWORD LOCK
import { ChefServiceChoice } from '@/components/household/HouseholdSections'
import SEO from '@/components/SEO'
import LuxuryEditorialHero from '@/components/LuxuryEditorialHero'
import { Link } from 'react-router'
import ClusterNav from '@/components/private-chef/ClusterNav'
import ServiceImage from '@/components/private-chef/ServiceImage'
import { ChefSection, Inclusions, ChefJourney, PricePreview, ChefEnquiry, ScheduleChoices } from '@/components/private-chef/ChefSections'
import ChefMenuInspiration from '@/components/private-chef/ChefMenuInspiration'
import FaqAccordion from '@/components/FaqAccordion'
import { parentFaqs } from '@/content/privateChefCluster'
import { chefVisitSchema } from '@/lib/householdSchema'
import { useWhatsAppMessage } from '@/context/WhatsAppMessageContext'
import { buildWhatsAppLink } from '@/lib/whatsapp'

const PRIVATE_CHEF_WHATSAPP = buildWhatsAppLink(
  'Hi myCHEF Dubai, I would like a private chef for my home. Location: __. Days per week: __. Household size: __. (via mychef.ae/private-chef-dubai)',
  { medium: 'hero_cta', campaign: 'private_chef_dubai' }
)

export default function PrivateChef() {
  useWhatsAppMessage('Hi myCHEF Dubai, I would like a private chef for my home. Location: __. Days per week: __. Household size: __. (via mychef.ae/private-chef-dubai)')
  return <div>
    <SEO title="Private Chef Dubai | From AED 1,350 a Visit | myCHEF" description="Private chef Dubai from AED 1,350 a visit, or AED 900 with four prepaid visits a month. A licensed chef cooks in your kitchen. Before 5% VAT." canonicalPath="/private-chef-dubai" ogImage="/images/hero-flagship-private-chef.webp" preloadHero="/images/hero-flagship-private-chef.webp" schema={chefVisitSchema('Private chef in Dubai', 'Recurring cooking visits, meal preparation and dedicated household chef arrangements, with menus, schedule and costs agreed in writing.', parentFaqs, true)}/>
    <LuxuryEditorialHero
      image="/images/hero-flagship-private-chef.webp"
      imageAlt="Licensed private chef plating fine dining courses under warm brass pendants inside a Dubai residence overlooking the night skyline"
      imagePosition="74% 45%"
      kicker="myCHEF Dubai · Licensed In-Home Chefs"
      title={<>Private Chef Dubai.{' '}<br/><em className="font-normal italic text-[#E7CC93]">Cooked around you.</em></>}
      subtitle="A licensed private chef cooks in your Dubai kitchen — single visits, weekly meal prep or a dedicated household chef. We confirm your menu, chef and full price in writing before booking."
      priceHighlight="Single visits from AED 1,350 · Member visits from AED 900 (4+ visits/mo) · Excl. 5% VAT"
      breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Private Chef Dubai' }]}
      primaryCta={{ label: 'Choose My Chef Service', href: '#chef-service-choice', ctaLocation: 'private_chef_hero' }}
      secondaryCta={{ label: 'Explore Plans & Prices', href: '/private-chef-dubai/pricing', ctaLocation: 'private_chef_hero' }}
      whatsappHref={PRIVATE_CHEF_WHATSAPP}
      trustItems={['Written quote in 15 mins', 'Groceries at actual cost', 'Halal-first kitchens', 'Spotless kitchen cleanup']}
      quickLinks={[
        { label: 'Christmas Chef', href: '/christmas-catering-dubai' },
        { label: "New Year's Eve", href: '/new-year-catering-dubai' },
        { label: 'All Menus', href: '/menus' },
      ]}
    />
    <ClusterNav/>
    <nav className="pc-page-nav" aria-label="On this page">
      <a href="#chef-service-choice">Services</a>
      <a href="#menu-inspiration">Menu ideas</a>
      <a href="#chef-prices">Visit prices</a>
      <a href="#chef-faqs">Questions</a>
      <a href="#chef-enquiry">Enquire</a>
    </nav>
    <ChefSection id="chef-service-choice" eyebrow="Two clear ways to begin" title={<>Book a little time.<br/><em>Or find your long-term chef.</em></>}><ChefServiceChoice/></ChefSection>
    <ChefSection eyebrow="Find your everyday fit" title="A plan for the way you live."><p className="pc-section-intro">Looking for a home chef Dubai families trust, a personal chef Dubai residents book for the week, or a chef at home Dubai hosts use for guests? Start with the meals you need and when you want to eat them. You can book a private chef Dubai visit for one evening, a private chef for dinner party Dubai gatherings, private chef Dubai daily cooking, or a private chef Dubai monthly plan. If you are searching for a private chef near me or chef near me across Dubai communities, our licensed private chefs Dubai wide cook Italian, Mediterranean, Arabic and Asian menus in your own kitchen.</p><ScheduleChoices/><p className="pc-fineprint">Here for a few days? Explore <Link className="underline underline-offset-4" to="/private-chef-dubai/short-term-chef">single visits and holiday stays</Link>. Need the same kitchen most days? See <Link className="underline underline-offset-4" to="/full-time-private-chef-dubai">full time private chef Dubai</Link>. Want batch cooking for the week? Compare <Link className="underline underline-offset-4" to="/weekly-meal-prep-dubai">weekly meal prep in Dubai</Link>. For a larger celebration, explore <Link className="underline underline-offset-4" to="/events">event catering in Dubai</Link>, or <Link className="underline underline-offset-4" to="/luxury-dining-experiences">a plated private dining experience</Link>.</p></ChefSection>
    <ChefMenuInspiration/>
    <ChefSection id="choosing-your-chef" eyebrow="Before you book" title="Choose your chef with a clear brief.">
      <div className="grid gap-8 md:grid-cols-3">
        <div><h3>The cooking you actually need</h3><p>Tell us your preferred cuisines, the meals to cover and whether food should be served fresh or stored for later. A personal chef in Dubai should fit your household, kitchen and schedule.</p><Link className="pc-link" to="/our-chefs">Explore chefs and cooking styles →</Link></div>
        <div><h3>A match you can assess</h3><p>Ask how the chef is selected and what responsibilities are included. For a long-term arrangement, review the paid trial process before committing to a household plan.</p><Link className="pc-link" to="/how-we-vet-our-chefs">Read our chef selection process →</Link></div>
        <div><h3>A complete price before confirming</h3><p>Compare the booked hours, grocery arrangements, transport and any assistant alongside the service fee. Single visits and prepaid member plans have different rates; your written proposal confirms the full scope.</p><Link className="pc-link" to="/private-chef-dubai/pricing">Compare current visit rates and inclusions →</Link></div>
      </div>
      <p className="pc-fineprint">Ready to book a chef at home? <Link className="underline underline-offset-4" to="/inquiry?from=/private-chef-dubai">Share your cooking days and household brief</Link>. We will review availability and the service you need.</p>
    </ChefSection>
    <ChefSection eyebrow="More than the meal" title="The details, thoughtfully handled." tone="pc-tone-cream"><Inclusions/></ChefSection>
    <ChefSection><div className="pc-split"><ServiceImage imageKey="planning"/><div><p className="pc-eyebrow">From the first conversation</p><h2>We learn your home.<br/><em>Then we get cooking.</em></h2><ChefJourney/><Link className="pc-link" to="/private-chef-dubai/how-it-works">How your chef arrangement works →</Link></div></div></ChefSection>

    <ChefSection id="chef-prices" eyebrow="Chef visits & recurring bookings" title="Private Chef Dubai prices, clearly explained." tone="pc-tone-cream"><PricePreview/><div className="mt-8 overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><thead><tr className="border-b border-black/15"><th className="py-3 pr-4 font-semibold">Service option</th><th className="py-3 pr-4 font-semibold">Time or output</th><th className="py-3 pr-4 font-semibold">Single rate (AED)</th><th className="py-3 font-semibold">Member rate (4+ visits/mo)</th></tr></thead><tbody><tr className="border-b border-black/10"><td className="py-3 pr-4 font-medium">Fridge Reset</td><td className="py-3 pr-4">4 hours (~20–25 portions)</td><td className="py-3 pr-4">AED 1,350</td><td className="py-3">AED 900</td></tr><tr className="border-b border-black/10"><td className="py-3 pr-4 font-medium">Fridge Reset (Chef Shops)</td><td className="py-3 pr-4">5 hours (includes shopping time)</td><td className="py-3 pr-4">AED 1,575</td><td className="py-3">AED 1,050</td></tr><tr className="border-b border-black/10"><td className="py-3 pr-4 font-medium">Chef by the Day</td><td className="py-3 pr-4">10 hours (full cooking day)</td><td className="py-3 pr-4">AED 2,000</td><td className="py-3">AED 1,450</td></tr><tr className="border-b border-black/10"><td className="py-3 pr-4 font-medium">Weekly Meal Packs</td><td className="py-3 pr-4">15, 30 or 45 meals</td><td className="py-3 pr-4">From AED 60/meal</td><td className="py-3">From AED 45/meal</td></tr><tr><td className="py-3 pr-4 font-medium">Managed Household (Full-Time)</td><td className="py-3 pr-4">Dedicated live-in or live-out chef</td><td className="py-3 pr-4" colSpan={2}>From AED 15,000/month (+ AED 950 Match Activation)</td></tr></tbody></table></div><p className="pc-fineprint mt-3">All published prices are before 5% VAT. Groceries are billed at actual cost with no markup, and Dubai zone transport is AED 40–130 per visit.</p></ChefSection>
    <ChefSection id="chef-faqs" eyebrow="Before you begin" title="A few helpful answers."><div className="pc-prose"><FaqAccordion items={[...parentFaqs]} defaultOpen={-1}/></div></ChefSection>
    <ChefEnquiry id="chef-enquiry"/>
  </div>
}
