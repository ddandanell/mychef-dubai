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
  "Luxury private chef plating a festive Christmas and New Year's Eve dinner on a candlelit Dubai terrace"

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
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 },
          '-=0.2'
        )
        .fromTo(statsRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.2'
        )

        const statNumbers = statsRef.current?.querySelectorAll('.stat-number')
        if (statNumbers) {
          statNumbers.forEach((el) => {
            const valueEl = el.querySelector('.stat-value')
            const targetAttr = el.getAttribute('data-target')
            if (!valueEl || !targetAttr) return
            const target = parseInt(targetAttr, 10)
            const suffix = el.getAttribute('data-suffix') || ''
            const obj = { val: 0 }
            gsap.to(obj, {
              val: target,
              duration: 1.6,
              delay: 0.8,
              ease: 'power2.out',
              onUpdate: () => {
                valueEl.textContent = Math.round(obj.val) + suffix
              },
            })
          })
        }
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
        const rate = scrollY * 0.15
        imageRef.current.style.transform = `scale(1.05) translateY(${rate}px)`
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
      className="relative min-h-[85dvh] md:min-h-[80dvh] flex items-center justify-center overflow-hidden -mt-16"
    >
      <div className="absolute inset-0 overflow-hidden">
        <picture>
          <source media="(max-width: 767px)" type="image/webp" srcSet="/images/home-festive-hero-2026-mobile.webp" />
          <source media="(max-width: 767px)" srcSet="/images/home-festive-hero-2026-mobile.jpg" />
          <source type="image/webp" srcSet="/images/home-festive-hero-2026.webp" />
          <img
            ref={imageRef}
            src="/images/home-festive-hero-2026.jpg"
            alt={HERO_ALT}
            width={1280}
            height={720}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-[28%_34%] md:object-[68%_46%] scale-105 will-change-transform"
          />
        </picture>
        {/* Left-weighted scrim, with extra bottom cover so stats stay readable on the table. */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/82 via-black/52 to-black/34 md:from-black/90 md:via-black/68 md:to-black/42" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/86 via-black/28 to-black/42" />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      <div className="relative z-10 container-custom" style={{ paddingTop: 'calc(4.25rem + env(safe-area-inset-top))', paddingBottom: '3.5rem' }}>
        <p
          ref={eyebrowRef}
          className="mb-4 md:mb-5 inline-flex items-center border border-gold/45 bg-black/25 px-3 py-1.5 font-inter text-[11px] md:text-caption font-medium uppercase tracking-[0.16em] text-gold opacity-0"
        >
          Now booking · Christmas &amp; New Year&apos;s Eve 2026
        </p>

        <h1
          ref={headlineRef}
          className="hero-title text-white opacity-0 max-w-[38rem] lg:max-w-[46rem] text-left"
        >
          Catering and chefs at home in Dubai, designed around you.
        </h1>

        <p
          ref={subtextRef}
          className="hero-copy mt-4 md:mt-5 text-white/95 max-w-[36rem] opacity-0 text-left"
        >
          Private chef dining and full-service catering in Dubai, with Christmas &amp; New Year&apos;s Eve menus for festive tables. Every chef is vetted before they cook.
        </p>

        <div ref={ctaRef} className="mt-6 md:mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 items-start justify-start">
          <Link to="/inquiry" className="btn-primary text-center">
            Get a tailored quote
          </Link>
          <Link to="/private-chef-dubai" className="btn-secondary bg-black/45 text-center">
            Private chef Dubai
          </Link>
          <Link to="/catering-dubai" className="btn-secondary bg-black/45 text-center">
            Request catering
          </Link>
        </div>
        <p className="mt-3 font-inter text-body-sm text-white/80 text-left">
          Or{' '}
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold underline underline-offset-4 hover:text-gold-light"
          >
            WhatsApp
          </a>
        </p>
        <p className="mt-4 font-inter text-body-sm text-white/75 flex items-center gap-2 justify-start">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-gold" aria-hidden="true" />
          Typical reply within 15 min during business hours, 9am to 9pm · No obligation
        </p>

        <div
          ref={statsRef}
          className="mt-8 md:mt-10 opacity-0"
        >
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 max-w-[36rem] sm:divide-x sm:divide-white/15">
            <div className="text-left sm:px-6 sm:first:pl-0">
              <dt className="font-inter text-caption text-white/65 uppercase tracking-wider">Where we cook</dt>
              <dd className="stat-number font-playfair text-2xl md:text-3xl text-white mt-1 leading-tight">Villas, yachts &amp; homes</dd>
            </div>
            <div className="text-left sm:px-6">
              <dt className="font-inter text-caption text-white/65 uppercase tracking-wider">Guests per booking</dt>
              <dd className="stat-number font-playfair text-2xl md:text-3xl text-white mt-1 leading-tight">2 to 500+</dd>
            </div>
            <div className="text-left sm:px-6">
              <dt className="font-inter text-caption text-white/65 uppercase tracking-wider">Kitchen standard</dt>
              <dd className="stat-number font-playfair text-2xl md:text-3xl text-white mt-1 leading-tight">Halal-first</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
