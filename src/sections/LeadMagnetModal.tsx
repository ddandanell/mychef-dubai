import { useState, useEffect, useCallback, useRef } from 'react'
import { Link } from 'react-router'
import { X, Phone } from 'lucide-react'
import { trackEvent } from '../lib/analytics'
import { buildWhatsAppLink } from '../lib/whatsapp'
import { inquiryHref } from '../lib/inquiry'

const STORAGE_KEY = 'mychef_lead_magnet_dismissed'
const WHATSAPP_LINK = buildWhatsAppLink(
  'Hi myCHEF Dubai, please send me the private dining planning guide (via mychef.ae)',
  { source: 'mychef.ae', medium: 'lead_magnet', campaign: 'home_guide_modal' },
)

export default function LeadMagnetModal() {
  const [isVisible, setIsVisible] = useState(false)
  const impressionTracked = useRef(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const openModal = useCallback(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return
    } catch {
      return
    }
    if (window.matchMedia('(max-width: 767px)').matches) return
    if (
      document.querySelector('[role="dialog"]') ||
      document.querySelector('#mychef-festive-concierge-panel, #mychef-contact-panel') ||
      document.activeElement?.matches('input, textarea, select, [contenteditable="true"]')
    ) {
      return
    }
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setIsVisible(true)
  }, [])

  // Trigger after 30 seconds on desktop only
  useEffect(() => {
    const timer = setTimeout(openModal, 30000)
    return () => clearTimeout(timer)
  }, [openModal])

  // Trigger on scroll past 70% on desktop only
  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight
      if (scrollPercent > 0.7) {
        openModal()
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [openModal])

  const dismiss = useCallback(() => {
    setIsVisible(false)
    try {
      sessionStorage.setItem(STORAGE_KEY, 'true')
    } catch {
      // Storage may be unavailable in private browsing.
    }
    openerRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (!isVisible) return
    closeRef.current?.focus({ preventScroll: true })
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismiss()
    }
    document.addEventListener('keydown', onKey)
    if (!impressionTracked.current) {
      impressionTracked.current = true
      trackEvent('lead_magnet_impression', {
        page_path: window.location.pathname,
      })
    }
    return () => document.removeEventListener('keydown', onKey)
  }, [isVisible, dismiss])

  const handleWhatsAppClick = () => {
    trackEvent('lead_magnet_submit', {
      method: 'whatsapp',
      page_path: window.location.pathname,
    })
    dismiss()
  }

  if (!isVisible) return null

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-magnet-title"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" aria-hidden="true" />

      {/* Modal */}
      <div
        className="relative bg-charcoal max-w-[500px] w-full p-8 md:p-12 z-10 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          ref={closeRef}
          type="button"
          onClick={dismiss}
          className="absolute top-2 right-2 w-11 h-11 flex items-center justify-center text-gray-400 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal rounded-sm"
          aria-label="Close modal"
        >
          <X size={24} aria-hidden="true" />
        </button>

        <h2 id="lead-magnet-title" className="font-playfair text-h3 text-white mb-4">
          Get Our Private Dining Guide
        </h2>
        <p className="font-inter text-body-sm text-gray-400 leading-relaxed mb-8">
          Sample menus, published AED starting rates, kitchen prep checklists and what to confirm before booking a private chef or caterer in Dubai, sent on WhatsApp.
        </p>

        <div className="flex flex-col gap-3">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="btn-primary w-full inline-flex items-center justify-center gap-2"
          >
            <Phone size={18} aria-hidden="true" />
            Send Me the Guide on WhatsApp
          </a>
          <Link
            to={inquiryHref('/')}
            onClick={dismiss}
            className="btn-secondary w-full text-center"
          >
            Request a tailored quote
          </Link>
        </div>
      </div>
    </div>
  )
}
