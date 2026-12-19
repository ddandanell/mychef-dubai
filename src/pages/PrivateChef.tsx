// KEYWORD LOCK — generated from docs/seo/myCHEF-AE-SEO-STANDARD.json (npm run seo:locks); the contract wins, edit it there.
//   /private-chef-dubai
//     primary:     "private chef dubai"
//     subkeywords: "personal chef dubai" · "chef at home dubai" · "private chef in dubai" · "book a private chef dubai" · "private chef for dinner party dubai" · "home chef dubai" · "private chef" · "private chef near me" · "chef near me" · "private chef dubai daily" · "private chefs dubai" · "private chef dubai monthly"
//   Rule: primary in title, H1, first 100 words and one H2. Subkeywords inside sentences only. Never target another page's primary.
// END KEYWORD LOCK
import { ChefServiceChoice } from '@/components/household/HouseholdSections'
import SEO from '@/components/SEO'
import PageHero from '@/components/PageHero'
import { Link } from 'react-router'
import ClusterNav from '@/components/private-chef/ClusterNav'
import ServiceImage from '@/components/private-chef/ServiceImage'
import { ChefSection, Inclusions, ChefJourney, PricePreview, ChefEnquiry, ScheduleChoices } from '@/components/private-chef/ChefSections'
import ChefMenuInspiration from '@/components/private-chef/ChefMenuInspiration'
import FaqAccordion from '@/components/FaqAccordion'
import { parentFaqs } from '@/content/privateChefCluster'
import { householdSchema } from '@/lib/householdSchema'
import { useWhatsAppMessage } from '@/context/WhatsAppMessageContext'

export default function PrivateChef() {
  useWhatsAppMessage('Hi myCHEF Dubai, I would like a private chef for my home. Location: __. Days per week: __. Household size: __. (via mychef.ae/private-chef-dubai)')
  return <div>
    <SEO title="Private Chef Dubai | From AED 1,350 a Visit | myCHEF" description="Private chef Dubai from AED 1,350 a visit, or AED 900 with four prepaid visits a month. A licensed chef cooks in your kitchen. Before 5% VAT." canonicalPath="/private-chef-dubai" schema={householdSchema('Private chef in Dubai', 'Recurring cooking visits, meal preparation and dedicated household chef arrangements, with menus, schedule and costs agreed in writing.', parentFaqs)}/>
    <PageHero eyebrow="MYCHEF · AT HOME IN DUBAI" title={<>Private Chef Dubai.<br/><em>Cooked around you.</em></>} subtitle="Private chef Dubai, cooked in your kitchen. Choose one visit, weekly meal preparation or regular household cooking. Visits start at four hours. Single visits from AED 1,350; member visits from AED 900 with 4+ prepaid visits per month. Before 5% VAT, groceries and transport. We confirm your menu, chef and complete price before booking." cta={{label:'Choose my chef service',href:'#chef-service-choice'}} secondaryCta={{label:'Explore plans & prices',href:'/private-chef-dubai/pricing'}}/>
    <ClusterNav/>
    <nav className="pc-page-nav" aria-label="On this page">
      <a href="#chef-service-choice">Services</a>
      <a href="#menu-inspiration">Menu ideas</a>
      <a href="#chef-prices">Visit prices</a>
      <a href="#chef-faqs">Questions</a>
      <a href="#chef-enquiry">Enquire</a>
    </nav>
    <ChefSection id="chef-service-choice" eyebrow="Two clear ways to begin" title={<>Book a little time.<br/><em>Or find your long-term chef.</em></>}><ChefServiceChoice/></ChefSection>
    <ChefSection eyebrow="Find your everyday fit" title="A plan for the way you live."><p className="pc-section-intro">Looking for a home chef in Dubai or a chef at home Dubai households book for the week? Start with the meals you need and when you want to eat them. You can book a private chef Dubai visit for one dinner, a private chef for a dinner party, or a private chef Dubai monthly plan. Italian, Mediterranean and Thai menus are agreed in the dietary brief, along with the kitchen and the schedule.</p><ScheduleChoices/><p className="pc-fineprint">Here for a few days? Explore <Link className="underline underline-offset-4" to="/private-chef-dubai/short-term-chef">single visits and holiday stays</Link>. Need the same kitchen most days? See <Link className="underline underline-offset-4" to="/full-time-private-chef-dubai">full time private chef Dubai</Link>. For a celebration, explore <Link className="underline underline-offset-4" to="/events">menus, chefs and service</Link>, or <Link className="underline underline-offset-4" to="/luxury-dining-experiences">a plated private dining experience</Link>.</p></ChefSection>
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

    <ChefSection id="chef-prices" eyebrow="Chef visits & recurring bookings" title="Visit prices, clearly explained." tone="pc-tone-cream"><PricePreview/></ChefSection>
    <ChefSection id="chef-faqs" eyebrow="Before you begin" title="A few helpful answers."><div className="pc-prose"><FaqAccordion items={[...parentFaqs]} defaultOpen={-1}/></div></ChefSection>
    <ChefEnquiry id="chef-enquiry"/>
  </div>
}
