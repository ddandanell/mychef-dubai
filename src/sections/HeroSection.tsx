import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { deferNonCritical } from '../lib/deferNonCritical'
import { buildWhatsAppLink } from '../lib/whatsapp'

const WHATSAPP_LINK = buildWhatsAppLink(
  "Hi myCHEF, I'd like a quote. My date, guest count and area are:",
  { source: 'mychef.ae', medium: 'cta_button', campaign: 'home_whatsapp' }
)

const HERO_ALT =
  "Luxury Christmas tree, Burj Khalifa skyline and candlelit festive feast prepared by a private chef in a Dubai residence"

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const eyebrowRef = useRef<HTMLParagraphElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subtextRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const reduced = prefersReducedMotion()
    if (reduced) {
      gsap.set([eyebrowRef.current, headlineRef.current, subtextRef.current, ctaRef.current, statsRef.current], {
        opacity: 1, y: 0,
      })
      return
    }

    let ctx: gsap.Context | null = null
    deferNonCritical(() => {
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        tl.fromTo(eyebrowRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45 }
        )
        .fromTo(headlineRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.2'
        )
        .fromTo(subtextRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.3'
        )
        .fromTo(ctaRef.current?.children || [],
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.08 },
          '-=0.2'
        )
        .fromTo(statsRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.2'
        )
      }, sectionRef)
    })

    return () => {
      if (ctx) ctx.revert()
    }
  }, [])

  useEffect(() => {
    if (prefersReducedMotion() || !imageRef.current) return

    let scrollY = 0
    let ticking = false
    let active = true

    const updateTransform = () => {
      if (!active) return
      if (imageRef.current) {
        const rate = scrollY * 0.12
        imageRef.current.style.transform = `scale(1.04) translateY(${rate}px)`
      }
      ticking = false
    }

    const handleScroll = () => {
      scrollY = window.scrollY
      if (!ticking) {
        rafRef.current = requestAnimationFrame(updateTransform)
        ticking = true
      }
    }

    deferNonCritical(() => {
      if (!active) return
      window.addEventListener('scroll', handleScroll, { passive: true })
    })

    return () => {
      active = false
      window.removeEventListener('scroll', handleScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-stretch overflow-hidden -mt-16"
    >
      <div className="absolute inset-0 overflow-hidden">
        <picture>
          <source media="(max-width: 767px)" type="image/webp" srcSet="/images/home-festive-hero-christmas-2026-mobile.webp" />
          <source media="(max-width: 767px)" srcSet="/images/home-festive-hero-christmas-2026-mobile.jpg" />
          <source type="image/webp" srcSet="/images/home-festive-hero-christmas-2026.webp" />
          <img
            ref={imageRef}
            src="/images/home-festive-hero-christmas-2026.jpg"
            alt={HERO_ALT}
            width={1280}
            height={720}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[50%_36%] md:object-[70%_48%] scale-[1.04] will-change-transform"
          />
        </picture>
        {/* Desktop: left-weighted scrim for copy, open right so the tree and skyline stay vivid. */}
        <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-black/90 via-black/62 to-black/10" />
        <div className="absolute inset-0 hidden md:block bg-gradient-to-t from-black/50 via-transparent to-black/42" />
        <div className="absolute inset-y-0 left-0 hidden w-[58%] md:block bg-gradient-to-r from-black/35 to-transparent" />
        {/* Mobile: readable upper copy, lighter lower frame so the tree and feast stay luminous. */}
        <div className="absolute inset-0 md:hidden bg-gradient-to-b from-black/86 via-black/58 to-black/28" />
        <div className="absolute inset-0 md:hidden bg-gradient-to-t from-black/55 via-transparent to-black/22" />
      </div>

      <div
        className="relative z-10 container-custom flex min-h-[100svh] w-full flex-col justify-start md:justify-center"
        style={{
          paddingTop: 'calc(4.55rem + env(safe-area-inset-top))',
          paddingBottom: 'calc(5.1rem + env(safe-area-inset-bottom))',
        }}
      >
        <p
          ref={eyebrowRef}
          className="mb-3 md:mb-5 inline-flex max-w-full items-center self-start border border-gold/50 bg-black/45 px-3 py-1.5 font-inter text-[10px] md:text-caption font-medium uppercase tracking-[0.12em] md:tracking-[0.14em] text-gold opacity-0"
        >
          Now booking · Christmas (24–25 Dec) &amp; New Year&apos;s Eve (31 Dec)
        </p>

        <h1
          ref={headlineRef}
          className="hero-title text-white opacity-0 max-w-[34rem] lg:max-w-[40rem] text-left text-[2rem] leading-[1.12] md:text-[length:var(--hero-title-size)] [text-shadow:0_2px_22px_rgba(0,0,0,0.72)]"
        >
          Catering and chefs at home in Dubai, designed around you.
        </h1>

        <p
          ref={subtextRef}
          className="hero-copy mt-3 md:mt-5 text-white max-w-[34rem] opacity-0 text-left text-[0.98rem] leading-snug md:text-[length:var(--hero-body-size)] md:leading-[var(--hero-body-line)] [text-shadow:0_1px_16px_rgba(0,0,0,0.7)]"
        >
          Bespoke Christmas &amp; New Year&apos;s Eve menus, cooked and served in your Dubai villa, penthouse or yacht, with private chef dining and full-service catering.
        </p>

        <div ref={ctaRef} className="mt-4 md:mt-7 flex w-full flex-col items-start gap-2.5 md:gap-3">
          <p className="font-inter text-body-sm text-white/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.65)]">
            <Link to="/private-chef-dubai" className="text-gold underline underline-offset-4 hover:text-gold-light">
              Private chef Dubai
            </Link>
            <span className="mx-2 text-white/40" aria-hidden="true">·</span>
            <Link to="/catering-dubai" className="text-gold underline underline-offset-4 hover:text-gold-light">
              Catering Dubai
            </Link>
          </p>
          <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-row sm:flex-wrap">
            <Link to="/inquiry" className="btn-primary px-3 text-center text-[11px] sm:w-auto sm:px-8 sm:text-button">
              Get a tailored quote
            </Link>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary bg-black/70 px-3 text-center text-[11px] sm:w-auto sm:px-8 sm:text-button"
              data-cta-location="home_hero"
            >
              WhatsApp
            </a>
          </div>
          <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-row sm:flex-wrap">
            <Link
              to="/christmas-catering-dubai"
              className="btn-secondary bg-black/70 px-3 text-center text-[11px] sm:w-auto sm:px-6 sm:text-button"
            >
              Christmas Menu
            </Link>
            <Link
              to="/new-year-catering-dubai"
              className="btn-secondary bg-black/70 px-3 text-center text-[11px] sm:w-auto sm:px-6 sm:text-button"
            >
              New Year&apos;s Eve Menu
            </Link>
          </div>
        </div>

        <p className="mt-2.5 hidden md:mt-3 md:flex font-inter text-body-sm text-white/80 items-center gap-2 justify-start [text-shadow:0_1px_12px_rgba(0,0,0,0.65)]">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold" aria-hidden="true" />
          Typical reply within 15 min during business hours, 9am to 9pm · No obligation
        </p>

        <div
          ref={statsRef}
          className="mt-4 hidden md:mt-9 md:block opacity-0"
        >
          <dl className="grid grid-cols-3 gap-3 sm:gap-0 max-w-[36rem] sm:divide-x sm:divide-white/15">
            <div className="text-left sm:px-6 sm:first:pl-0">
              <dt className="font-inter text-[10px] md:text-caption text-white/70 uppercase tracking-wider">Where we cook</dt>
              <dd className="stat-number font-playfair text-base md:text-3xl text-white mt-1 leading-tight [text-shadow:0_1px_12px_rgba(0,0,0,0.65)]">Villas, yachts &amp; homes</dd>
            </div>
            <div className="text-left sm:px-6">
              <dt className="font-inter text-[10px] md:text-caption text-white/70 uppercase tracking-wider">Guests</dt>
              <dd className="stat-number font-playfair text-base md:text-3xl text-white mt-1 leading-tight [text-shadow:0_1px_12px_rgba(0,0,0,0.65)]">2 to 500+</dd>
            </div>
            <div className="text-left sm:px-6">
              <dt className="font-inter text-[10px] md:text-caption text-white/70 uppercase tracking-wider">Kitchen</dt>
              <dd className="stat-number font-playfair text-base md:text-3xl text-white mt-1 leading-tight [text-shadow:0_1px_12px_rgba(0,0,0,0.65)]">Halal-first</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
