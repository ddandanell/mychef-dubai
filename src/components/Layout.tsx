import { isCateringDesignPage } from './catering/CateringEditorial'
import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { rememberServicePage } from '@/lib/inquiry'
import Navbar from './Navbar'
import SmoothScrollProvider from './SmoothScrollProvider'
import SiloTrail from './SiloTrail'
import SiloChildren from './SiloChildren'
import Footer from './Footer'
import SiloSection from './SiloSection'
import BlogPlanningLinks from './BlogPlanningLinks'
import SupportServiceLink from './SupportServiceLink'
import MenuCatalogueLinks from './catalogues/MenuCatalogueLinks'
import ClientReviews from './ClientReviews'
import PreviousWorkPreview from './previous-work/PreviousWorkPreview'
import FloatingChefChat from './FloatingChefChat'
import SeoHead from './SeoHead'
import { WhatsAppMessageProvider } from '@/context/WhatsAppMessageContext'
import { preloadRoute } from '@/routes'
import { isChefDesignPage } from '@/content/privateChefDesign'
import '@/styles/private-chef-editorial.css'
import '@/styles/household-chefs.css'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation()
  const isCanape = pathname === '/canape-catering-dubai'
  const hasOwnPlanningLinks = isCanape || pathname === '/catering-dubai' || pathname === '/gallery'
  useEffect(() => {
    rememberServicePage(pathname)
  }, [pathname])

  useEffect(() => {
    const preload = (event: Event) => {
      const el = event.target
      if (!(el instanceof Element)) return
      const hit = el.closest('a[href^="/"]')
      if (!hit) return
      const href = hit.getAttribute('href')
      if (!href || href.startsWith('/seo')) return
      void preloadRoute(href.split('#')[0] ?? href)
    }
    document.addEventListener('pointerover', preload)
    document.addEventListener('pointerdown', preload)
    return () => {
      document.removeEventListener('pointerover', preload)
      document.removeEventListener('pointerdown', preload)
    }
  }, [])

  return (
    <div className={`${pathname === '/gallery' ? 'previous-work-page' : ''} flex min-h-[100dvh] flex-col bg-black text-white ${pathname.endsWith('/menus-prices') ? 'menu-catalogue-page' : ''} ${isCanape ? 'canape-design' : ''} ${isChefDesignPage(pathname) ? 'pc-design' : ''} ${isCateringDesignPage(pathname) ? 'ct-design' : ''} ${pathname.startsWith('/blog/') && !pathname.startsWith('/blog/topic/') && !pathname.startsWith('/blog/page/') ? 'blog-page' : ''}`}>
      <Navbar />
      <SmoothScrollProvider />
      <WhatsAppMessageProvider>
        <main id="main-content" tabIndex={-1} key={pathname} className="relative flex min-h-[calc(100dvh-4rem)] flex-1 flex-col overflow-x-clip focus:outline-none">
          {pathname !== '/gallery' && !isChefDesignPage(pathname) && !isCateringDesignPage(pathname) && <SiloTrail />}
          <div className="contents" data-mychef-route-content={pathname}>{children}</div>
          {pathname !== '/' && pathname !== '/yachts' && <ClientReviews key={pathname} />}
          {pathname !== '/gallery' && <MenuCatalogueLinks key={pathname} />}
          {pathname !== '/gallery' && <SupportServiceLink />}
          {!hasOwnPlanningLinks && <BlogPlanningLinks />}
          {!hasOwnPlanningLinks && !isChefDesignPage(pathname) && <SiloChildren />}
        </main>
        {!hasOwnPlanningLinks && !isChefDesignPage(pathname) && <SiloSection />}
        <PreviousWorkPreview />
        <Footer />
      </WhatsAppMessageProvider>
      <FloatingChefChat />
      <SeoHead />
    </div>
  )
}
