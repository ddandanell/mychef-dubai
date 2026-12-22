import { Link } from 'react-router'
import SEO from '@/components/SEO'
import PageHero from '@/components/PageHero'
import ChefMenuInspiration from '@/components/private-chef/ChefMenuInspiration'
import ClusterNav from '@/components/private-chef/ClusterNav'
import { ChefSection } from '@/components/private-chef/ChefSections'
import { HouseholdArrangements, HouseholdJourney, HouseholdLevels } from '@/components/household/HouseholdSections'
import { ManagedHouseholdPricing, LearningMonth, HouseholdFoodProfile, HouseholdContinuity, ManagedHouseholdEnquiry } from '@/components/household/ManagedHousehold'
import { HouseholdStartOffer, HouseholdBriefGuide, HouseholdDecisionChecks } from '@/components/household/HouseholdOffer'
import HouseholdImage from '@/components/household/HouseholdImage'
import FaqAccordion from '@/components/FaqAccordion'
import { FULL_TIME_START_PRICE, HOUSEHOLD_PATH, householdFaqs, householdImage } from '@/content/householdChefs'
import { householdInquiryHref } from '@/lib/householdInquiry'
import { householdSchema } from '@/lib/householdSchema'
import { useWhatsAppMessage } from '@/context/WhatsAppMessageContext'

export default function HouseholdChef() {
  useWhatsAppMessage('Hi myCHEF, I would like a dedicated full-time household chef. Dubai area: __. Adults and children: __. Preferred schedule: __. Start date: __. Monthly service budget: __. Please help me check the fit and timing.')
  return <div>
    <SEO title="Full Time Private Chef Dubai | Managed Household | myCHEF" description="Full time private chef Dubai from AED 15,000 a month on Managed Household, before VAT. Personal matching, a Learning Month and one myCHEF contact." canonicalPath={HOUSEHOLD_PATH} ogImage={householdImage('managed-household-table', 1536)} schema={householdSchema('myCHEF Managed Household — full-time private chef in Dubai', 'Personal household chef matching, onboarding, a Household Food Profile and ongoing relationship management.', householdFaqs, { price: FULL_TIME_START_PRICE, description: 'Dedicated full-time Managed Household service from AED 15,000 per month, before 5% VAT. AED 950 Match Activation, paid trials, groceries and agreed extras are separate. Final schedule and fee are confirmed in writing.', url: HOUSEHOLD_PATH })}/>
    <PageHero eyebrow="MYCHEF · YOUR HOUSEHOLD, UNDERSTOOD" title={<>Full Time Private Chef Dubai.{' '}<br/><em>Come home to your kind of food.</em></>} subtitle="A dedicated household chef Dubai families keep all year, with one myCHEF contact. Managed Household starts from AED 15,000/month before VAT; Match Activation is AED 950." cta={{ label: 'Check my start date', href: householdInquiryHref() }} secondaryCta={{ label: 'See the complete offer', href: '#household-offer' }}/>
    <ClusterNav/>
    <ChefSection id="household-offer"><HouseholdStartOffer/><nav className="mh-section-nav" aria-label="Managed Household guide"><a href="#how-it-works">How you begin</a><a href="#menu-inspiration">Menu ideas</a><a href="#food-profile">What we remember</a><a href="#managed-pricing">Fees & inclusions</a><a href="#continuity">If the match changes</a></nav></ChefSection>
    <ChefSection id="how-it-works" eyebrow="Four steps, with you in control" title="Full time private chef Dubai: how personal matching works." tone="pc-tone-cream"><div className="pc-split mh-process"><div><HouseholdImage id="managed-household-brief" alt="A household food discussion around a kitchen island"/><HouseholdBriefGuide/></div><HouseholdJourney/></div></ChefSection>
    <ChefMenuInspiration kind="household"/>
    <HouseholdFoodProfile/>
    <LearningMonth/>
    <HouseholdDecisionChecks/>
    <ChefSection id="arrangements" eyebrow="Two ways to make it work" title="A chef who lives in. Or comes each cooking day." tone="pc-tone-cream"><p className="pc-section-intro">Choose the living arrangement that suits your home. Both follow the same matching and management approach, with cooking days, hours and responsibilities agreed in writing.</p><HouseholdArrangements/><details id="chef-levels" className="mh-details"><summary>Need a cuisine specialist or a more senior chef?</summary><p className="pc-section-intro">Tell us the food and responsibilities first. These five culinary levels help us describe the experience your brief needs; you do not need to choose a level before enquiring.</p><HouseholdLevels/><div className="pc-actions"><Link className="pc-link" to="/our-chefs#household-profiles">Explore 25 cooking-style examples →</Link></div></details></ChefSection>
    <ChefSection id="managed-pricing" eyebrow="The complete price before commitment" title="Choose the scope. We confirm the full arrangement."><p className="pc-section-intro">When you hire a full time chef Dubai households get one clear monthly fee. Our full time private chef Dubai service starts from AED 15,000/month for a dedicated private chef for family meals, daily menus and kitchen routines. More senior culinary roles sit in our Premium or Executive tiers. These monthly arrangements are separate from daily chef bookings and their visit rates.</p><div className="mb-8 overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><thead><tr className="border-b border-black/15"><th className="py-3 pr-4 font-semibold">Tier</th><th className="py-3 pr-4 font-semibold">Indicative monthly fee (AED)</th><th className="py-3 font-semibold">Best suited for</th></tr></thead><tbody><tr className="border-b border-black/10"><td className="py-3 pr-4 font-medium">Managed Household</td><td className="py-3 pr-4">From AED 15,000/month</td><td className="py-3">Everyday family meals, school lunches and weekly routines</td></tr><tr className="border-b border-black/10"><td className="py-3 pr-4 font-medium">Premium</td><td className="py-3 pr-4">AED 24,000–30,000/month</td><td className="py-3">Multi-cuisine households, frequent hosting and specialist diets</td></tr><tr><td className="py-3 pr-4 font-medium">Executive / Estate</td><td className="py-3 pr-4">Individually quoted</td><td className="py-3">Large residences, fine dining entertaining and full kitchen leadership</td></tr></tbody></table></div><ManagedHouseholdPricing/></ChefSection>
    <HouseholdContinuity/>
    <ChefSection id="household-questions" eyebrow="Your questions, before you begin" title="The decisions that matter." tone="pc-tone-cream"><div className="pc-prose"><FaqAccordion items={householdFaqs} defaultOpen={-1}/><p>Need fewer cooking days? Compare <Link to="/weekly-meal-prep-dubai">weekly meal preparation</Link>, <Link to="/part-time-private-chef-dubai">part-time visits</Link> or <Link to="/private-chef-dubai/short-term-chef">short stays</Link>. For the full household offer, return to <Link to="/private-chef-dubai">private chef Dubai</Link>.</p></div></ChefSection>
    <ManagedHouseholdEnquiry/>
  </div>
}
