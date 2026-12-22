import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { deferNonCritical } from '../lib/deferNonCritical'
import { buildWhatsAppLink } from '../lib/whatsapp'
import { inquiryHref } from '../lib/inquiry'
import MagneticButton from '../components/MagneticButton'
import UnicornHeroBackground from '../components/UnicornHeroBackground'

const WHATSAPP_LINK = buildWhatsAppLink(
  "Hi myCHEF, I'd like a quote. My date, guest count and area are:",
  { source: 'mychef.ae', medium: 'cta_button', campaign: 'home_whatsapp' }
)

const FRAME_COUNT = 120
const FRAME_PATH = (index: number) => `/frames/home/frame_${String(index).padStart(4, '0')}.webp`

const HERO_ALT =
  'Private chef preparing a bespoke dinner and luxury catering service inside a Dubai residence'

const CHAPTERS = [
  { id: '01', label: 'The Kitchen' },
  { id: '02', label: 'The Table' },
  { id: '03', label: 'Your Evening' },
] as const

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function HeroSection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const eyebrowRef = useRef<HTMLParagraphElement>(null)
  const headlineRef = useRef<HTMLHeadingElement>(null)
  const subtextRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const copyLayerRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const [activeChapter, setActiveChapter] = useState(0)
  const [canvasReady, setCanvasReady] = useState(false)

  // Entrance micro-motion (transform only so prerendered LCP text is immediately visible at opacity: 1)
  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set([eyebrowRef.current, headlineRef.current, subtextRef.current, ctaRef.current, statsRef.current], {
        y: 0,
      })
      return
    }

    let ctx: gsap.Context | null = null
    deferNonCritical(() => {
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.fromTo(eyebrowRef.current, { y: 10 }, { y: 0, duration: 0.45 })
          .fromTo(headlineRef.current, { y: 16 }, { y: 0, duration: 0.6 }, '-=0.25')
          .fromTo(subtextRef.current, { y: 12 }, { y: 0, duration: 0.5 }, '-=0.35')
          .fromTo(ctaRef.current?.children || [], { y: 8 }, { y: 0, duration: 0.4, stagger: 0.06 }, '-=0.25')
          .fromTo(statsRef.current, { y: 10 }, { y: 0, duration: 0.45 }, '-=0.2')
      }, trackRef)
    })

    return () => {
      if (ctx) ctx.revert()
    }
  }, [])

  // 3D Scroll-Scrubbing WebP Canvas Engine synced to scroll position & ResizeObserver
  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return
    const canvas = canvasRef.current
    const track = trackRef.current
    if (!canvas || !track) return

    const ctx2d = canvas.getContext('2d', { alpha: false })
    if (!ctx2d) return

    let active = true
    let currentFrame = 0
    let targetFrame = 0
    let rafId: number | null = null
    const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null)

    const drawFrame = (frameIndex: number) => {
      if (!active || !canvas) return
      const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(frameIndex)))
      let img = frames[clamped]
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < FRAME_COUNT; offset += 1) {
          const prev = frames[clamped - offset]
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev
            break
          }
          const next = frames[clamped + offset]
          if (next && next.complete && next.naturalWidth > 0) {
            img = next
            break
          }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      const w = Math.round(rect.width || window.innerWidth)
      const h = Math.round(rect.height || window.innerHeight)
      if (w === 0 || h === 0) return

      const targetW = Math.round(w * dpr)
      const targetH = Math.round(h * dpr)
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW
        canvas.height = targetH
      }

      ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0)
      const imgRatio = img.naturalWidth / img.naturalHeight
      const viewRatio = w / h
      let drawW = w
      let drawH = h
      let dx = 0
      let dy = 0

      if (viewRatio > imgRatio) {
        drawW = w
        drawH = w / imgRatio
        dy = (h - drawH) * 0.45
      } else {
        drawH = h
        drawW = h * imgRatio
        dx = (w - drawW) * 0.62
      }

      ctx2d.drawImage(img, dx, dy, drawW, drawH)
    }

    const computeScrollProgress = () => {
      if (window.innerWidth < 768) return 0
      const rect = track.getBoundingClientRect()
      const scrollable = Math.max(1, rect.height - window.innerHeight)
      return Math.max(0, Math.min(1, -rect.top / scrollable))
    }

    const renderLoop = () => {
      if (!active) return
      const progress = computeScrollProgress()
      targetFrame = progress * (FRAME_COUNT - 1)
      currentFrame += (targetFrame - currentFrame) * 0.18
      if (Math.abs(targetFrame - currentFrame) < 0.05) {
        currentFrame = targetFrame
      }
      drawFrame(currentFrame)

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`
      }
      if (copyLayerRef.current && window.innerWidth >= 768) {
        copyLayerRef.current.style.transform = `translate3d(0, ${(-28 * progress).toFixed(2)}px, 0)`
      }
      const nextChapter = progress < 0.34 ? 0 : progress < 0.72 ? 1 : 2
      setActiveChapter((prev) => (prev === nextChapter ? prev : nextChapter))

      if (Math.abs(targetFrame - currentFrame) > 0.05) {
        rafId = requestAnimationFrame(renderLoop)
      } else {
        rafId = null
      }
    }

    const kickLoop = () => {
      if (!active || rafId !== null) return
      rafId = requestAnimationFrame(renderLoop)
    }

    const loadFrame = (idx: number) => {
      if (frames[idx]) return
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => {
        if (!active) return
        if (idx === 0) {
          setCanvasReady(true)
        }
        if (Math.abs(idx - Math.round(currentFrame)) <= 4) {
          drawFrame(currentFrame)
        }
      }
      img.src = FRAME_PATH(idx + 1)
      frames[idx] = img
    }

    // Load frame 0 immediately, then keyframe stride for instant scrub responsiveness, then fill all 120
    loadFrame(0)
    const preloadAll = () => {
      if (!active) return
      for (let i = 4; i < FRAME_COUNT; i += 4) loadFrame(i)
      let cursor = 1
      const loadBatch = () => {
        if (!active || cursor >= FRAME_COUNT) return
        const end = Math.min(FRAME_COUNT, cursor + 15)
        for (; cursor < end; cursor += 1) loadFrame(cursor)
        if (cursor < FRAME_COUNT) window.setTimeout(loadBatch, 60)
      }
      window.setTimeout(loadBatch, 100)
    }

    deferNonCritical(preloadAll)
    window.addEventListener('scroll', kickLoop, { passive: true })
    window.addEventListener('resize', kickLoop, { passive: true })
    const ro = new ResizeObserver(() => drawFrame(currentFrame))
    ro.observe(canvas)
    kickLoop()

    return () => {
      active = false
      if (rafId !== null) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', kickLoop)
      window.removeEventListener('resize', kickLoop)
      ro.disconnect()
    }
  }, [])

  return (
    <section
      ref={trackRef}
      className="relative -mt-16 min-h-[100svh] md:min-h-[210vh] bg-black"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-stretch overflow-hidden">
        {/* Instant-LCP base frame + DPR-scaled scroll-scrubbed canvas */}
        <div className="absolute inset-0 overflow-hidden bg-black">
          <img
            src={FRAME_PATH(1)}
            alt={HERO_ALT}
            width={1280}
            height={640}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[58%_46%] scale-[1.01]"
          />
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`absolute inset-0 hidden md:block h-full w-full transition-opacity duration-500 ${
              canvasReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <UnicornHeroBackground projectId="" />

          {/* Subtle editorial film grain & architectural scrims for crisp WCAG AA contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-overlay"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.6) 0.5px, transparent 0.5px)',
              backgroundSize: '3px 3px',
            }}
          />
          <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-black/92 via-black/62 to-black/15" />
          <div className="absolute inset-0 hidden md:block bg-gradient-to-t from-black/70 via-transparent to-black/45" />
          <div className="absolute inset-0 md:hidden bg-gradient-to-b from-black/88 via-black/62 to-black/38" />
          <div className="absolute inset-0 md:hidden bg-gradient-to-t from-black/70 via-transparent to-black/25" />
        </div>

        {/* Foreground editorial copy & conversion architecture */}
        <div
          ref={copyLayerRef}
          className="relative z-10 container-custom flex h-[100svh] w-full flex-col justify-start md:justify-center will-change-transform"
          style={{
            paddingTop: 'calc(4.6rem + env(safe-area-inset-top))',
            paddingBottom: 'calc(4.8rem + env(safe-area-inset-bottom))',
          }}
        >
          <p
            ref={eyebrowRef}
            className="mb-3 md:mb-5 inline-flex max-w-full items-center gap-2 self-start border border-gold/45 bg-black/55 backdrop-blur-sm px-3.5 py-1.5 font-inter text-[10px] md:text-caption font-medium uppercase tracking-[0.14em] text-gold"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
            <span>myCHEF Dubai · Private Chefs &amp; Bespoke Catering</span>
          </p>

          <h1
            ref={headlineRef}
            className="hero-title text-white max-w-[34rem] lg:max-w-[42rem] text-left text-[2rem] leading-[1.08] md:text-[length:var(--hero-title-size)] [text-shadow:0_2px_24px_rgba(0,0,0,0.72)]"
          >
            Catering and chefs at home in Dubai,{' '}
            <em className="font-normal italic text-gold-light">designed around you.</em>
          </h1>

          <p
            ref={subtextRef}
            className="hero-copy mt-3 md:mt-5 text-white/95 max-w-[34rem] text-left text-[0.98rem] leading-snug md:text-[length:var(--hero-body-size)] md:leading-[var(--hero-body-line)] [text-shadow:0_1px_16px_rgba(0,0,0,0.7)]"
          >
            Licensed private chefs for your villa, penthouse or yacht, and full-service catering for Dubai gatherings. Menus, staff and prices agreed clearly before you book.
          </p>

          <div ref={ctaRef} className="mt-4 md:mt-7 flex w-full flex-col items-start gap-2.5 md:gap-3.5">
            <p className="font-inter text-body-sm text-white/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.65)]">
              <Link to="/private-chef-dubai" className="text-gold underline underline-offset-4 hover:text-gold-light transition-colors">
                Private chef Dubai
              </Link>
              <span className="mx-2 text-white/40" aria-hidden="true">·</span>
              <Link to="/catering-dubai" className="text-gold underline underline-offset-4 hover:text-gold-light transition-colors">
                Catering Dubai
              </Link>
            </p>

            <div className="grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <MagneticButton className="w-full sm:w-auto">
                <Link
                  to="/menus"
                  className="btn-primary group inline-flex w-full items-center justify-center gap-2 px-3 text-center text-[11px] sm:w-auto sm:px-8 sm:text-button transition-all duration-300"
                >
                  <span>Explore Menus &amp; Prices</span>
                  <ArrowUpRight className="hidden sm:inline-block h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>
              </MagneticButton>
              <MagneticButton className="w-full sm:w-auto" strength={0.16}>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex w-full items-center justify-center gap-2 bg-black/65 backdrop-blur-sm px-3 text-center text-[11px] sm:w-auto sm:px-8 sm:text-button hover:bg-black/85 transition-all duration-300"
                  data-cta-location="home_hero"
                >
                  <span>Enquire on WhatsApp</span>
                </a>
              </MagneticButton>
              <Link
                to={inquiryHref('/')}
                className="col-span-2 sm:col-span-1 font-inter text-[11px] md:text-caption uppercase tracking-[0.12em] text-white/85 underline underline-offset-4 hover:text-gold transition-colors sm:ml-2"
              >
                Or request a tailored quote
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-0.5 font-inter text-[11px] md:text-caption uppercase tracking-[0.12em] text-white/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.75)]">
              <Link
                to="/christmas-catering-dubai"
                className="inline-flex min-h-9 items-center border-b border-gold/60 pb-0.5 hover:border-gold hover:text-gold transition-colors"
              >
                Christmas Menu
              </Link>
              <Link
                to="/new-year-catering-dubai"
                className="inline-flex min-h-9 items-center border-b border-gold/60 pb-0.5 hover:border-gold hover:text-gold transition-colors"
              >
                New Year&apos;s Eve Menu
              </Link>
            </div>
          </div>

          <p className="mt-2.5 flex md:mt-3.5 font-inter text-[12px] md:text-body-sm text-white/85 items-center gap-2 justify-start [text-shadow:0_1px_12px_rgba(0,0,0,0.65)]">
            <span className="inline-block w-1.5 h-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
            <span>Typical reply within 15 min, 9am–9pm Dubai time · No obligation</span>
          </p>

          <div ref={statsRef} className="mt-3 md:mt-9">
            <dl className="grid grid-cols-3 gap-2.5 sm:gap-0 max-w-[38rem] border-t border-white/15 pt-4 sm:divide-x sm:divide-white/15">
              <div className="text-left sm:px-6 sm:first:pl-0">
                <dt className="font-inter text-[10px] md:text-caption text-white/70 uppercase tracking-wider">Where we cook</dt>
                <dd className="stat-number font-playfair text-[13px] sm:text-base md:text-2xl text-white mt-0.5 md:mt-1 leading-tight [text-shadow:0_1px_12px_rgba(0,0,0,0.65)]">Villas, yachts &amp; homes</dd>
              </div>
              <div className="text-left sm:px-6">
                <dt className="font-inter text-[10px] md:text-caption text-white/70 uppercase tracking-wider">Guests</dt>
                <dd className="stat-number font-playfair text-[13px] sm:text-base md:text-2xl text-white mt-0.5 md:mt-1 leading-tight [text-shadow:0_1px_12px_rgba(0,0,0,0.65)]">2 to 500+</dd>
              </div>
              <div className="text-left sm:px-6">
                <dt className="font-inter text-[10px] md:text-caption text-white/70 uppercase tracking-wider">Kitchen</dt>
                <dd className="stat-number font-playfair text-[13px] sm:text-base md:text-2xl text-white mt-0.5 md:mt-1 leading-tight [text-shadow:0_1px_12px_rgba(0,0,0,0.65)]">Halal-first</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Desktop Scroll-Scrub Chapter Rail + Progress Bar (centered to avoid floating concierge overlap) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:flex items-center gap-5 border border-white/10 bg-black/55 backdrop-blur-md px-5 py-2.5 text-white/75"
        >
          <div className="flex items-center gap-4 font-inter text-[11px] uppercase tracking-[0.16em]">
            {CHAPTERS.map((ch, idx) => (
              <span
                key={ch.id}
                className={`transition-colors duration-300 ${
                  idx === activeChapter ? 'text-gold font-medium' : 'text-white/40'
                }`}
              >
                {ch.id} · {ch.label}
              </span>
            ))}
          </div>
          <div className="h-[1px] w-24 overflow-hidden bg-white/20">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left scale-x-0 bg-gold will-change-transform"
            />
          </div>
          <ChevronDown className="h-4 w-4 text-gold/80 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
