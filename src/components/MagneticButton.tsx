import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  strength?: number
}

/**
 * Subtle editorial magnetic hover pull for flagship CTAs.
 * Desktop pointer-fine only; automatically inert on touch devices and reduced motion.
 */
export default function MagneticButton({ children, className = '', strength = 0.22 }: MagneticButtonProps) {
  const wrapRef = useRef<HTMLDivElement>(null)

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    const rect = el.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength
    gsap.to(el, {
      x: Math.max(-7, Math.min(7, dx)),
      y: Math.max(-5, Math.min(5, dy)),
      duration: 0.35,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }

  const handleLeave = () => {
    const el = wrapRef.current
    if (!el) return
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: 'elastic.out(1, 0.45)',
      overwrite: 'auto',
    })
  }

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </div>
  )
}
