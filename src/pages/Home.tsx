// KEYWORD LOCK — generated from docs/seo/myCHEF-AE-SEO-STANDARD.json (npm run seo:locks); the contract wins, edit it there.
//   /
//     primary:     "mychef dubai"
//     subkeywords: "my chef dubai" · "fine dining at home dubai"
//   Rule: primary in title, H1, first 100 words and one H2. Subkeywords inside sentences only. Never target another page's primary.
// END KEYWORD LOCK
import { Helmet } from 'react-helmet-async'
import { HouseholdCallout } from '@/components/household/HouseholdSections'
import { Link } from 'react-router'
import SEO from '@/components/SEO'
import TrustSignalStrip from '@/components/TrustSignalStrip'
import LocationStrip from '@/components/LocationStrip'
import HeroSection from '@/sections/HeroSection'
import FestiveMenusSection from '@/sections/FestiveMenusSection'
import ServicesSection from '@/sections/ServicesSection'
import FestivePlanningSection from '@/sections/FestivePlanningSection'
import TrustSection from '@/sections/TrustSection'
import HowItWorksSection from '@/sections/HowItWorksSection'
import LocationsSection from '@/sections/LocationsSection'
import TeamSection from '@/sections/TeamSection'
import CTASection from '@/sections/CTASection'
import StarterPackagesSection from '@/sections/StarterPackagesSection'
import GuidesTeaserSection from '@/sections/GuidesTeaserSection'
import LeadMagnetModal from '@/sections/LeadMagnetModal'
import { homepageGraph } from '@/lib/organizationSchema'
import ClientReviews from '@/components/ClientReviews'
import { pageWorkHero } from '@/content/previousWork'

export default function Home() {
  return (
    <>
      <SEO
        title="myCHEF Dubai | Catering and Chefs at Home"
        description="Explore myCHEF Dubai for chef visits, household cooking and event catering. Compare services, menus and prices, then plan your home meals or celebration."
        canonicalPath="/"
        ogImage={pageWorkHero('/')!.src}
        hideSiteName
        schema={homepageGraph()}
      />
      <Helmet>
        <link
          rel="preload"
          as="image"
          type="image/webp"
          href="/images/home-festive-hero-christmas-2026-mobile.webp"
          media="(max-width: 767px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          type="image/webp"
          href="/images/home-festive-hero-christmas-2026.webp"
          media="(min-width: 768px)"
          fetchPriority="high"
        />
      </Helmet>
      <HeroSection />
      <FestiveMenusSection />
      <TrustSignalStrip />
      <ServicesSection />
      <ClientReviews inline />
      <FestivePlanningSection />
      <HouseholdCallout/>
      <StarterPackagesSection
        campaign="home"
        eyebrow="PRICING"
        title="Starting prices for a chef in your kitchen, or for catering"
        subtitle="Real starting prices for the evenings we are asked for most. Tell us your date and guest count and we will shape one around you."
      />
      <TrustSection />
      <HowItWorksSection />
      <LocationsSection />
      <LocationStrip title="Chefs and catering across Dubai" eyebrow="Areas we cover" />
      <GuidesTeaserSection />

      {/* Experience links */}
      <section className="bg-white py-12">
        <div className="container-custom max-w-[900px] text-center">
          <p className="font-inter text-body text-gray-600 leading-relaxed">
            Book{' '}
            <Link to="/private-chef-dubai" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">private chef Dubai</Link>
            {' services for cooking visits or a long-term household arrangement. Explore '}
            <Link to="/our-chefs" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">our chefs and cooking styles</Link>
            {' to see who could cook for you, or choose '}
            <Link to="/weekly-meal-prep-dubai" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">weekly meal prep</Link>
            {' for meals prepared for later. For a gathering, compare our '}
            <Link to="/catering-dubai" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">catering services in Dubai</Link>
            {' and choose the food and staffing your venue needs. Our '}
            <Link to="/events" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">event catering options</Link>
            {' cover celebrations at home and larger gatherings. If you already have a yacht booked, explore '}
            <Link to="/yachts" className="text-gold-ink hover:text-gold underline underline-offset-4 transition-colors">yacht catering</Link>
            {' for the food and onboard service; yacht hire is separate.'}
          </p>
        </div>
      </section>

      <TeamSection />

      <CTASection />
      <LeadMagnetModal />
    </>
  )
}
