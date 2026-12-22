import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ArrowUpRight, Flame, Sparkles } from 'lucide-react'
import { deferNonCritical } from '../lib/deferNonCritical'
import { buildWhatsAppLink } from '../lib/whatsapp'
import { inquiryHref } from '../lib/inquiry'
import MagneticButton from '../components/MagneticButton'
import UnicornHeroBackground from '../components/UnicornHeroBackground'

const WHATSAPP_LINK = buildWhatsAppLink(
  "Hi myCHEF, I'd like a quote for New Year's Eve or Christmas catering in Dubai. My date, guest count and area are:",
  { source: 'mychef.ae', medium: 'cta_button', campaign: 'home_festive_whatsapp' }
)

type FestiveSceneId = 'nye' | 'christmas'

const SCENES: Record<
  FestiveSceneId,
  {
    id: FestiveSceneId
    dateTag: string
    label: string
    priceTag: string
    href: string
    image: string
    alt: string
    accentGlow: string
    scrimDesktop: string
  }
> = {
  nye: {
    id: 'nye',
    dateTag: '31 DEC',
    label: "New Year's Eve",
    priceTag: 'Villas, yachts & rooftops · From AED 90/guest',
    href: '/new-year-catering-dubai',
    image: '/images/hero-nye-dubai-editorial.webp',
    alt: 'Private chef plating seared wagyu and caviar canapes on a candlelit Dubai villa terrace overlooking Burj Khalifa New Year fireworks',
    accentGlow: 'radial-gradient(60% 55% at 72% 42%, rgba(200,169,126,0.18), transparent 70%)',
    scrimDesktop: 'from-[#0B0A09]/95 via-[#0B0A09]/68 to-transparent',
  },
  christmas: {
    id: 'christmas',
    dateTag: '24–25 DEC',
    label: 'Christmas Catering',
    priceTag: '4 staffed buffets & roast turkey · From AED 459/guest',
    href: '/christmas-catering-dubai',
    image: '/images/hero-christmas-dubai-editorial.webp',
    alt: 'Candlelit Dubai villa Christmas dinner table with golden herb-crusted roast turkey, figs, pomegranate, brass candles and burgundy linen',
    accentGlow: 'radial-gradient(60% 55% at 72% 45%, rgba(200,169,126,0.16), transparent 70%)',
    scrimDesktop: 'from-[#0B0A09]/95 via-[#141210]/68 to-transparent',
  },
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgLayerRef = useRef<HTMLDivElement>(null)
  const eyebrowRef = useRef<HTMLParagraphElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subtextRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const [activeScene, setActiveScene] = useState<FestiveSceneId>('nye')
  const [userLocked, setUserLocked] = useState(false)

  // Subtle entrance micro-motion (transform only so prerendered LCP text is immediately visible at opacity: 1)
  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set([eyebrowRef.current, headlineRef.current, subtextRef.current, ctaRef.current], { y: 0 })
      return
    }

    let ctx: gsap.Context | null = null
    deferNonCritical(() => {
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.fromTo(eyebrowRef.current, { y: 10 }, { y: 0, duration: 0.45 })
          .fromTo(headlineRef.current, { y: 16 }, { y: 0, duration: 0.6 }, '-=0.25')
          .fromTo(subtextRef.current, { y: 12 }, { y: 0, duration: 0.5 }, '-=0.35')
          .fromTo(ctaRef.current?.children || [], { y: 10 }, { y: 0, duration: 0.45, stagger: 0.06 }, '-=0.25')
      }, sectionRef)
    })

    return () => {
      if (ctx) ctx.revert()
    }
  }, [])

  // Gentle auto-cycle between New Year's Eve & Christmas scenes until the user interacts
  useEffect(() => {
    if (userLocked || prefersReducedMotion()) return
    const timer = window.setInterval(() => {
      setActiveScene((prev) => (prev === 'nye' ? 'christmas' : 'nye'))
    }, 9500)
    return () => window.clearInterval(timer)
  }, [userLocked])

  // Subtle mouse-reactive parallax depth on desktop
  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion() || window.innerWidth < 1024) return
    const el = sectionRef.current
    const bg = bgLayerRef.current
    if (!el || !bg) return

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      bg.style.transform = `translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0) scale(1.035)`
    }
    const onLeave = () => {
      bg.style.transform = 'translate3d(0, 0, 0) scale(1.02)'
    }

    el.addEventListener('mousemove', onMove, { passive: true })
    el.addEventListener('mouseleave', onLeave, { passive: true })
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  const previewScene = (scene: FestiveSceneId) => {
    setUserLocked(true)
    setActiveScene(scene)
  }

  const current = SCENES[activeScene]

  return (
    <section
      ref={sectionRef}
      className="relative -mt-16 min-h-[100svh] w-full overflow-hidden bg-[#0B0A09] flex items-stretch"
    >
      {/* Dual-Scene Full-Bleed High-Resolution Editorial Photography Backdrop */}
      <div
        ref={bgLayerRef}
        className="absolute inset-0 transition-transform duration-700 ease-out will-change-transform scale-[1.02]"
      >
        <img
          src={SCENES.nye.image}
          alt={SCENES.nye.alt}
          width={1344}
          height={756}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover object-[74%_45%] md:object-center transition-opacity duration-700 ease-out ${
            activeScene === 'nye' ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <img
          src={SCENES.christmas.image}
          alt={SCENES.christmas.alt}
          width={1344}
          height={756}
          loading="eager"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover object-[72%_52%] md:object-center transition-opacity duration-700 ease-out ${
            activeScene === 'christmas' ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* Dynamic Ambient Candlelight & Scene Mood Tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{ background: current.accentGlow }}
      />
      <UnicornHeroBackground projectId="" />

      {/* Subtle Editorial Film Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.65) 0.5px, transparent 0.5px)',
          backgroundSize: '3px 3px',
        }}
      />

      {/* Architectural Scrims: Deep Obsidian Left for Effortless Readability, Clear Right for Photography */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 hidden md:block bg-gradient-to-r ${current.scrimDesktop} transition-colors duration-700`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block bg-gradient-to-t from-[#0B0A09]/80 via-transparent to-[#0B0A09]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 md:hidden bg-gradient-to-b from-[#0B0A09]/92 via-[#0B0A09]/76 to-[#0B0A09]/68"
      />

      {/* Foreground Editorial Stage */}
      <div
        className="relative z-10 container-custom flex min-h-[100svh] w-full flex-col justify-between"
        style={{
          paddingTop: 'calc(5.25rem + env(safe-area-inset-top))',
          paddingBottom: 'calc(1.75rem + env(safe-area-inset-bottom))',
        }}
      >
        <div className="my-auto max-w-[39rem] py-4 md:py-8">
          {/* Live Festive Season Status Pill */}
          <p
            ref={eyebrowRef}
            className="mb-4 md:mb-5 inline-flex max-w-full items-center gap-2.5 border border-[#C8A97E]/50 bg-[#0B0A09]/70 backdrop-blur-md px-3.5 py-1.5 font-inter text-[10px] md:text-[11px] font-medium uppercase tracking-[0.16em] text-[#E7CC93]"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8A97E] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E7CC93]" />
            </span>
            <span>Dubai Festive Season · 24–25 Dec &amp; 31 Dec Slots Open</span>
          </p>

          {/* Preserved Exact Headline */}
          <h1
            ref={headlineRef}
            className="hero-title text-white max-w-[34rem] lg:max-w-[40rem] text-left text-[2.1rem] leading-[1.06] md:text-[length:var(--hero-title-size)] [text-shadow:0_2px_28px_rgba(0,0,0,0.75)]"
          >
            Catering and chefs at home in Dubai,{' '}
            <em className="font-normal italic text-[#E7CC93]">designed around you.</em>
          </h1>

          {/* Preserved Exact Description */}
          <p
            ref={subtextRef}
            className="hero-copy mt-3.5 md:mt-5 text-white/92 max-w-[33rem] text-left text-[0.98rem] leading-snug md:text-[length:var(--hero-body-size)] md:leading-[var(--hero-body-line)] [text-shadow:0_1px_16px_rgba(0,0,0,0.72)]"
          >
            Licensed private chefs for your villa, penthouse or yacht, and full-service catering for Dubai gatherings. Menus, staff and prices agreed clearly before you book.
          </p>

          {/* Attention-Grabbing New Year & Christmas Primary Action Stage */}
          <div ref={ctaRef} className="mt-6 md:mt-8 flex w-full flex-col items-start gap-4">
            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 sm:max-w-[35rem]">
              <MagneticButton className="w-full" strength={0.14}>
                <Link
                  to="/new-year-catering-dubai"
                  onMouseEnter={() => previewScene('nye')}
                  onFocus={() => previewScene('nye')}
                  className={`btn-primary group relative flex w-full items-center justify-between gap-3 overflow-hidden border px-5 py-4 text-left normal-case tracking-normal transition-all duration-300 ${
                    activeScene === 'nye'
                      ? 'border-[#F3DFB6] bg-gradient-to-r from-[#D4B47C] via-[#E5C992] to-[#C8A45C] text-[#0B0A09] shadow-[0_12px_36px_rgba(200,169,126,0.34)]'
                      : 'border-[#C8A97E]/65 bg-[#C8A97E] text-[#0B0A09] hover:bg-[#DFC28C]'
                  }`}
                  data-cta-location="home_hero_nye"
                >
                  <span className="flex flex-col">
                    <span className="inline-flex items-center gap-1.5 font-inter text-[10px] font-bold uppercase tracking-[0.16em] text-[#0B0A09]/80">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      31 December · Villas &amp; Yachts
                    </span>
                    <span className="mt-0.5 font-playfair text-[1.15rem] font-semibold leading-tight text-[#0B0A09]">
                      New Year&apos;s Eve Catering
                    </span>
                    <span className="mt-0.5 font-inter text-[11px] font-medium text-[#0B0A09]/75 tabular-nums">
                      From AED 90/guest · Countdown &amp; Bar
                    </span>
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B0A09]/12 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4 text-[#0B0A09]" aria-hidden="true" />
                  </span>
                </Link>
              </MagneticButton>

              <MagneticButton className="w-full" strength={0.14}>
                <Link
                  to="/christmas-catering-dubai"
                  onMouseEnter={() => previewScene('christmas')}
                  onFocus={() => previewScene('christmas')}
                  className={`btn-festive group relative flex w-full items-center justify-between gap-3 overflow-hidden border px-5 py-4 text-left backdrop-blur-md transition-all duration-300 ${
                    activeScene === 'christmas'
                      ? 'border-[#E7CC93] bg-[#141210]/95 text-[#F6F3EE] shadow-[0_12px_36px_rgba(200,169,126,0.28)]'
                      : 'border-[#C8A97E]/50 bg-[#0B0A09]/80 text-[#F6F3EE] hover:border-[#E7CC93] hover:bg-[#141210]/95'
                  }`}
                  data-cta-location="home_hero_christmas"
                >
                  <span className="flex flex-col">
                    <span className="inline-flex items-center gap-1.5 font-inter text-[10px] font-bold uppercase tracking-[0.16em] text-[#E7CC93]">
                      <Flame className="h-3 w-3" aria-hidden="true" />
                      24 &amp; 25 Dec · 4 Menus &amp; Turkey
                    </span>
                    <span className="mt-0.5 font-playfair text-[1.15rem] font-semibold leading-tight text-white">
                      Christmas Catering
                    </span>
                    <span className="mt-0.5 font-inter text-[11px] font-medium text-[#FBF8F1]/80 tabular-nums">
                      From AED 459/guest · Turkey AED 1,620
                    </span>
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E7CC93]/18 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4 text-[#E7CC93]" aria-hidden="true" />
                  </span>
                </Link>
              </MagneticButton>
            </div>

            {/* Secondary Concierge Actions + Core Hub Links */}
            <nav
              aria-label="Primary services and booking"
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-1 font-inter text-xs text-white/90"
            >
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-location="home_hero_whatsapp"
                className="inline-flex items-center gap-2 border border-white/25 bg-[#0B0A09]/65 backdrop-blur-sm px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:border-[#C8A97E] hover:text-[#E7CC93] transition-colors"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>WhatsApp · 15-Min Quote</span>
              </a>
              <Link
                to="/menus"
                className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#E7CC93] underline underline-offset-4 hover:text-white transition-colors"
              >
                All Menus &amp; Prices
              </Link>
              <Link
                to="/private-chef-dubai"
                className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/85 underline underline-offset-4 hover:text-[#E7CC93] transition-colors"
              >
                Private Chef Dubai
              </Link>
              <Link
                to="/catering-dubai"
                className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/85 underline underline-offset-4 hover:text-[#E7CC93] transition-colors"
              >
                Catering Dubai
              </Link>
              <Link
                to={inquiryHref('/')}
                className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/75 underline underline-offset-4 hover:text-[#E7CC93] transition-colors"
              >
                Tailored Quote
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom Architectural Rail: Desktop Interactive Scene Switcher + Trust Facts (hidden on mobile to prevent chat pill overlap) */}
        <nav
          aria-label="Switch festive hero preview"
          className="mt-4 hidden md:flex items-center justify-between border-t border-white/15 pt-4 pr-44"
        >
          <div className="flex flex-wrap items-center gap-2">
            {(['nye', 'christmas'] as const).map((id, idx) => {
              const scene = SCENES[id]
              const isActive = activeScene === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => previewScene(id)}
                  onMouseEnter={() => previewScene(id)}
                  className={`inline-flex items-center gap-2.5 border px-3.5 py-2 text-left transition-all duration-300 backdrop-blur-md ${
                    isActive
                      ? 'border-[#C8A97E] bg-[#0B0A09]/85 text-white'
                      : 'border-white/15 bg-[#0B0A09]/45 text-white/65 hover:border-white/35 hover:text-white'
                  }`}
                >
                  <span className="font-inter text-[10px] font-semibold tracking-[0.14em] text-[#C8A97E]">
                    0{idx + 1}
                  </span>
                  <span className="font-inter text-[11px] font-medium uppercase tracking-[0.12em]">
                    {scene.label}
                  </span>
                  <span className="hidden sm:inline font-inter text-[10px] text-white/55">
                    · {scene.dateTag}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="hidden lg:flex items-center gap-5 font-inter text-[11px] uppercase tracking-[0.13em] text-white/75">
            <span>Villas, Yachts &amp; Homes</span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span>2 to 500+ Guests</span>
            <span className="text-white/30" aria-hidden="true">·</span>
            <span>Halal-First Kitchens</span>
          </div>
        </nav>
      </div>
    </section>
  )
}
