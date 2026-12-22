import { useEffect, useRef } from 'react'

interface UnicornHeroBackgroundProps {
  /** Pass a Unicorn Studio project ID to activate a live interactive WebGL scene layer. */
  projectId?: string
  className?: string
}

declare global {
  interface Window {
    UnicornStudio?: {
      isInitialized?: boolean
      init?: () => Promise<unknown> | void
    }
  }
}

/**
 * Zero-CLS Unicorn Studio WebGL wrapper layer.
 * Renders inertly when `projectId` is empty or when `prefers-reduced-motion` is enabled,
 * allowing a one-line drop-in upgrade without layout shift or unused runtime scripts.
 */
export default function UnicornHeroBackground({
  projectId = '',
  className = '',
}: UnicornHeroBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!projectId || typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const initScene = () => {
      if (window.UnicornStudio && typeof window.UnicornStudio.init === 'function') {
        void window.UnicornStudio.init()
      }
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-unicorn-studio-sdk="true"]'
    )
    if (existing) {
      initScene()
      return
    }

    const script = document.createElement('script')
    script.src =
      'https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.25/dist/unicornStudio.umd.js'
    script.async = true
    script.dataset.unicornStudioSdk = 'true'
    script.onload = initScene
    document.head.appendChild(script)
  }, [projectId])

  if (!projectId) return null

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-us-project={projectId}
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  )
}
