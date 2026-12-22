import { type ReactNode, useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import MagneticButton from './MagneticButton'
import UnicornHeroBackground from './UnicornHeroBackground'

export interface HeroBreadcrumb {
  label: string
  href?: string
}

export interface HeroAction {
  label: string
  href: string
  external?: boolean
  ctaLocation?: string
  track?: string
}

export interface HeroQuickLink {
  label: string
  href: string
}

export interface LuxuryEditorialHeroProps {
  image: string
  imageAlt: string
  imagePosition?: string
  kicker: string
  title: ReactNode
  subtitle: string
  priceHighlight?: string
  breadcrumbs: HeroBreadcrumb[]
  primaryCta: HeroAction
  secondaryCta?: HeroAction
  whatsappHref?: string
  whatsappLabel?: string
  trustItems: string[]
  quickLinks?: HeroQuickLink[]
  id?: string
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function ActionLink({
  action,
  className,
  children,
}: {
  action: HeroAction
  className: string
  children: ReactNode
}) {
  const isAnchor = action.href.startsWith('#')
  if (action.external) {
    return (
      <a
        href={action.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        data-cta-location={action.ctaLocation}
        data-track={action.track}
      >
        {children}
      </a>
    )
  }
  if (isAnchor) {
    return (
      <a
        href={action.href}
        className={className}
        data-cta-location={action.ctaLocation}
        data-track={action.track}
      >
        {children}
      </a>
    )
  }
  return (
    <Link
      to={action.href}
      className={className}
      data-cta-location={action.ctaLocation}
      data-track={action.track}
    >
      {children}
    </Link>
  )
}

export default function LuxuryEditorialHero({
  image,
  imageAlt,
  imagePosition = '70% 48%',
  kicker,
  title,
  subtitle,
  priceHighlight,
  breadcrumbs,
  primaryCta,
  secondaryCta,
  whatsappHref,
  whatsappLabel = 'WhatsApp · 15-Min Quote',
  trustItems,
  quickLinks,
  id,
}: LuxuryEditorialHeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion() || window.innerWidth < 1024) return
    const el = sectionRef.current
    const bg = bgRef.current
    if (!el || !bg) return

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      bg.style.transform = `translate3d(${(-nx * 12).toFixed(1)}px, ${(-ny * 8).toFixed(1)}px, 0) scale(1.035)`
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

  return (
    <section
      ref={sectionRef}
      id={id}
      data-catering-hero
      className="relative -mt-16 min-h-[86svh] md:min-h-[88svh] w-full overflow-hidden bg-[#0B0A09] text-[#F6F3EE] flex items-stretch"
    >
      {/* Full-Bleed Bespoke High-Resolution Editorial Photography */}
      <div
        ref={bgRef}
        className="absolute inset-0 transition-transform duration-700 ease-out will-change-transform scale-[1.02]"
      >
        <img
          src={image}
          alt={imageAlt}
          width={1344}
          height={756}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          style={{ objectPosition: imagePosition }}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Subtle Ambient Candlelight Aura + Unicorn Slot + Film Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(58% 55% at 74% 45%, rgba(200,169,126,0.16), transparent 72%)',
        }}
      />
      <UnicornHeroBackground projectId="" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.65) 0.5px, transparent 0.5px)',
          backgroundSize: '3px 3px',
        }}
      />

      {/* Architectural Scrims: Deep Obsidian Left for WCAG AAA Readability, Clear Right for Photography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(11,10,9,0.95) 0%, rgba(11,10,9,0.8) 44%, rgba(11,10,9,0.18) 100%), linear-gradient(180deg, rgba(11,10,9,0.52) 0%, rgba(11,10,9,0.06) 42%, rgba(11,10,9,0.84) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 md:hidden bg-gradient-to-b from-[#0B0A09]/92 via-[#0B0A09]/76 to-[#0B0A09]/74"
      />

      {/* Foreground Content Container */}
      <div
        className="relative z-10 container-custom flex min-h-[86svh] md:min-h-[88svh] w-full flex-col justify-between"
        style={{
          paddingTop: 'calc(5.25rem + env(safe-area-inset-top))',
          paddingBottom: 'calc(1.75rem + env(safe-area-inset-bottom))',
        }}
      >
        <div className="my-auto max-w-[40rem] py-5 md:py-9">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 font-inter text-xs text-[#E7CC93]/80">
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb.label} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true" className="text-white/35">/</span>}
                  {crumb.href ? (
                    <Link to={crumb.href} className="underline underline-offset-4 hover:text-white transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-[#F6F3EE]/90">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          {/* Pulsing Luxury Kicker */}
          <p
            style={{ color: '#E7CC93' }}
            className="mb-4 inline-flex max-w-full items-center gap-2.5 border border-[#C8A97E]/48 bg-[#0B0A09]/70 backdrop-blur-md px-3.5 py-1.5 font-inter text-[10px] md:text-[11px] font-medium uppercase tracking-[0.16em]"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E7CC93]" aria-hidden="true" />
            <span>{kicker}</span>
          </p>

          {/* Editorial Display H1 */}
          <h1
            style={{ color: '#FFFFFF' }}
            className="hero-title text-white text-left text-[2.2rem] leading-[1.06] md:text-[length:var(--hero-title-size)] [text-shadow:0_2px_28px_rgba(0,0,0,0.72)]"
          >
            {title}
          </h1>

          {/* Focused Benefit Subtitle */}
          <p
            style={{ color: 'rgba(246, 243, 238, 0.92)' }}
            className="hero-copy mt-4 md:mt-5 max-w-[35rem] text-left text-[1rem] leading-relaxed md:text-[length:var(--hero-body-size)] [text-shadow:0_1px_16px_rgba(0,0,0,0.7)]"
          >
            {subtitle}
          </p>

          {/* Optional Fact-Locked Starting Price Line */}
          {priceHighlight && (
            <p
              style={{ color: '#E7CC93' }}
              className="mt-3 font-inter text-xs md:text-sm font-medium tabular-nums [text-shadow:0_1px_12px_rgba(0,0,0,0.7)]"
            >
              {priceHighlight}
            </p>
          )}

          {/* Dual High-Contrast Luxury CTA Buttons */}
          <div className="mt-6 md:mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton strength={0.14}>
              <ActionLink
                action={primaryCta}
                className="btn-primary group inline-flex items-center justify-center gap-2 border border-[#F3DFB6] bg-gradient-to-r from-[#D4B47C] via-[#E5C992] to-[#C8A45C] px-6 py-3.5 font-inter text-xs font-semibold uppercase tracking-[0.12em] text-[#0B0A09] shadow-[0_10px_30px_rgba(200,169,126,0.28)] hover:brightness-105 transition-all duration-300"
              >
                <span>{primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </ActionLink>
            </MagneticButton>

            {secondaryCta && (
              <MagneticButton strength={0.14}>
                <ActionLink
                  action={secondaryCta}
                  className="btn-secondary inline-flex items-center justify-center gap-2 border border-[#C8A97E]/55 bg-[#0B0A09]/70 backdrop-blur-md px-6 py-3.5 font-inter text-xs font-semibold uppercase tracking-[0.12em] text-[#F6F3EE] hover:border-[#E7CC93] hover:text-[#E7CC93] transition-all duration-300"
                >
                  <span>{secondaryCta.label}</span>
                </ActionLink>
              </MagneticButton>
            )}

            {whatsappHref && (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp inline-flex items-center gap-2 border border-white/20 bg-[#0B0A09]/65 backdrop-blur-sm px-4 py-3.5 font-inter text-xs font-medium uppercase tracking-[0.11em] text-white/95 hover:border-[#C8A97E] hover:text-[#E7CC93] transition-colors"
                data-track="whatsapp_click"
              >
                <MessageCircle className="h-4 w-4 text-[#E7CC93]" aria-hidden="true" />
                <span>{whatsappLabel}</span>
              </a>
            )}
          </div>
        </div>

        {/* Bottom Architectural Rail: Trust Highlights & Quick Links (cleared from floating chat pill) */}
        <nav
          aria-label="Service highlights and related shortcuts"
          className="mt-4 hidden md:flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 pr-44"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-inter text-[11px] uppercase tracking-[0.13em] text-[#E7CC93]/90">
            {trustItems.map((item, idx) => (
              <span key={item} className="inline-flex items-center gap-5">
                {idx > 0 && <span className="text-white/25" aria-hidden="true">·</span>}
                <span>{item}</span>
              </span>
            ))}
          </div>

          {quickLinks && quickLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-inter text-[11px] uppercase tracking-[0.12em] text-white/80">
              {quickLinks.map((ql) => (
                ql.href.startsWith('#') ? (
                  <a key={ql.href} href={ql.href} className="underline underline-offset-4 hover:text-[#E7CC93] transition-colors">
                    {ql.label}
                  </a>
                ) : (
                  <Link key={ql.href} to={ql.href} className="underline underline-offset-4 hover:text-[#E7CC93] transition-colors">
                    {ql.label}
                  </Link>
                )
              ))}
            </div>
          )}
        </nav>
      </div>
    </section>
  )
}
