import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ArrowUpRight, Clock3, Mail, MessageCircle, Sparkles, X } from 'lucide-react'
import { isChefServiceSource } from '@/lib/householdInquiry'
import { chefEnquiryCopy } from '@/content/chefEnquiryCopy'
import { buildWhatsAppLink } from '@/lib/whatsapp'
import { inquiryHref } from '@/lib/inquiry'
import '@/styles/contact-chat.css'
import '@/styles/festive-concierge.css'

const DISMISSED_KEY = 'mychef-chat-dismissed'
const SHOWN_KEY = 'mychef-chat-shown'
const FESTIVE_DISMISSED_KEY = 'mychef-festive-concierge-dismissed'
const FESTIVE_SHOWN_KEY = 'mychef-festive-concierge-shown'
let greeted = false
let dismissed = false
let festiveDismissed = false

function readFlag(key: string) {
  try { return sessionStorage.getItem(key) === '1' } catch { return false }
}
function saveFlag(key: string) {
  try { sessionStorage.setItem(key, '1') } catch { /* Contact remains usable without storage. */ }
}

const topicMap: Record<string, string> = {
  '/': 'our private chef and catering services',
  '/catering-dubai': 'catering in Dubai',
  '/catering-packages-dubai': 'our catering packages',
  '/private-chef-dubai': 'private chef service',
  '/private-chef-dubai/pricing': 'private chef prices',
  '/luxury-dining-experiences': 'luxury dining experiences',
  '/events': 'event catering',
  '/corporate': 'corporate catering',
  '/villas-private-residences': 'villa catering',
  '/yachts': 'yacht catering',
  '/private-party-catering-dubai': 'party catering',
  '/wedding-catering-dubai': 'wedding catering',
  '/wedding-catering-checklist-dubai': 'wedding catering planning',
  '/blog/wedding-catering-cost-dubai': 'wedding catering cost',
  '/birthday-catering-dubai': 'birthday catering',
  '/cuisines-dubai': 'world cuisines',
  '/menus': 'our menus',
  '/guides': 'our planning guides',
  '/dubai-food-trends-report-2026': 'Dubai food trends',
  '/dubai-event-catering-price-guide-2026': 'event catering prices',
  '/inquiry': 'your custom quote',
}

function getTopic(pathname: string): string {
  if (pathname === '/full-time-private-chef-dubai') return 'a dedicated household chef'
  if (topicMap[pathname]) return topicMap[pathname]
  if (isChefServiceSource(pathname)) return chefEnquiryCopy(pathname).topic
  if (pathname.startsWith('/locations/')) return 'catering in this area'
  if (pathname.startsWith('/blog/')) return 'this topic'
  if (pathname.startsWith('/chefs/')) return 'Our Chefs'
  return 'our private chef and catering services'
}

const FESTIVE_WHATSAPP = buildWhatsAppLink(
  "Hi myCHEF Dubai, I'd like to check availability for your Christmas or New Year's Eve menu.",
  { source: 'mychef.ae', medium: 'contact_chat', campaign: 'home_festive_concierge' }
)

const INQUIRY_FORM_SELECTOR = '#quote_request, #yacht-quote-form, #household-enquiry, #private-chef-plan, #contact-quote-form form'

function formFieldFocused() {
  const active = document.activeElement
  return active instanceof HTMLElement
    && !!active.closest('form')
    && active.matches('input, textarea, select, [contenteditable="true"]')
}

function useMobileFormClearance(path: string) {
  const [clear, setClear] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const visible = new Set<Element>()
    let observer: IntersectionObserver | null = null

    const sync = () => {
      setClear(media.matches && (visible.size > 0 || formFieldFocused()))
    }

    let observedKey = ''
    const observeForms = () => {
      if (!media.matches) {
        observer?.disconnect()
        visible.clear()
        observedKey = ''
        setClear(false)
        return
      }
      const forms = [...document.querySelectorAll(INQUIRY_FORM_SELECTOR)]
      const nextKey = forms.map((form) => form.id || form.tagName).join('|')
      if (nextKey === observedKey && observer) {
        sync()
        return
      }
      observer?.disconnect()
      visible.clear()
      observedKey = nextKey
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target)
          else visible.delete(entry.target)
        }
        sync()
      }, { threshold: 0.01 })
      forms.forEach((form) => observer?.observe(form))
      sync()
    }

    observeForms()
    const onMedia = () => observeForms()
    const onFocusOut = () => window.setTimeout(sync, 0)
    let mutationTimer = 0
    const onMutation = () => {
      window.clearTimeout(mutationTimer)
      mutationTimer = window.setTimeout(observeForms, 50)
    }
    media.addEventListener('change', onMedia)
    document.addEventListener('focusin', sync)
    document.addEventListener('focusout', onFocusOut)
    const mutation = new MutationObserver(onMutation)
    mutation.observe(document.body, { childList: true, subtree: true })
    return () => {
      observer?.disconnect()
      mutation.disconnect()
      window.clearTimeout(mutationTimer)
      media.removeEventListener('change', onMedia)
      document.removeEventListener('focusin', sync)
      document.removeEventListener('focusout', onFocusOut)
    }
  }, [path])

  return clear
}

export default function FloatingChefChat() {
  const { pathname } = useLocation()
  const [bubbleOpen, setBubbleOpen] = useState(false)
  const launcher = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLElement>(null)
  const interacted = useRef(false)
  const path = pathname.replace(/\/$/, '') || '/'
  const householdPage = isChefServiceSource(path)
  const festiveHome = path === '/'
  const raised = path === '/private-chef-dubai/pricing' ? 'mc-contact--pricing' : path === '/yachts' ? 'mc-contact--yacht' : ''
  const formClear = useMobileFormClearance(path)
  const quoteLink = inquiryHref(path === '/inquiry' ? undefined : path)

  useEffect(() => {
    setBubbleOpen(false)
    if (festiveHome) {
      if (festiveDismissed || readFlag(FESTIVE_DISMISSED_KEY) || readFlag(FESTIVE_SHOWN_KEY)) return
      const timer = window.setTimeout(() => {
        if (window.matchMedia('(max-width: 767px)').matches || interacted.current || document.hidden || document.querySelector('[role="dialog"]') || document.activeElement?.matches('input, textarea, select, [contenteditable="true"]')) return
        saveFlag(FESTIVE_SHOWN_KEY)
        setBubbleOpen(true)
      }, 2500)
      return () => window.clearTimeout(timer)
    }

    // Keep the launcher on every public page. Do not interrupt an enquiry form
    // or confirmation page. Household pages keep help available without covering
    // service choices and menus; other pages greet only once per tab.
    if (householdPage || greeted || dismissed || readFlag(DISMISSED_KEY) || readFlag(SHOWN_KEY) || ['/inquiry', '/thank-you'].includes(path)) return
    const timer = window.setTimeout(() => {
      if (window.matchMedia('(max-width: 767px)').matches || interacted.current || document.hidden || document.querySelector('[role="dialog"]') || document.activeElement?.matches('input, textarea, select, [contenteditable="true"]')) return
      greeted = true
      saveFlag(SHOWN_KEY)
      setBubbleOpen(true)
    }, 4500)
    return () => window.clearTimeout(timer)
  }, [path, householdPage, festiveHome])

  useEffect(() => {
    if (formClear) setBubbleOpen(false)
  }, [formClear])

  const close = () => {
    interacted.current = true
    if (festiveHome) {
      festiveDismissed = true
      saveFlag(FESTIVE_DISMISSED_KEY)
    } else {
      dismissed = true
      saveFlag(DISMISSED_KEY)
    }
    setBubbleOpen(false)
    launcher.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (!bubbleOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (festiveHome) {
        festiveDismissed = true
        saveFlag(FESTIVE_DISMISSED_KEY)
      } else {
        dismissed = true
        saveFlag(DISMISSED_KEY)
      }
      interacted.current = true
      if (panel.current?.contains(document.activeElement)) launcher.current?.focus({ preventScroll: true })
      setBubbleOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [bubbleOpen, festiveHome])

  const whatsapp = buildWhatsAppLink(`Hi myCHEF Dubai, can you tell me more about ${getTopic(path)}?`, { medium: 'contact_chat', campaign: path })

  if (festiveHome) {
    return (
      <aside data-floating-chef-chat data-festive-concierge className="mc-festive" aria-label="myCHEF Festive Concierge">
        {bubbleOpen && (
          <section ref={panel} id="mychef-festive-concierge-panel" className="mc-festive-panel" aria-labelledby="mychef-festive-concierge-heading">
            <header className="mc-festive-header">
              <span className="mc-festive-mark"><Sparkles size={18} aria-hidden="true" /></span>
              <div>
                <p className="mc-festive-kicker">Festive season</p>
                <h2 id="mychef-festive-concierge-heading">myCHEF Festive Concierge</h2>
                <p className="mc-festive-status">
                  <span className="mc-festive-dot" aria-hidden="true" />
                  Fast reply · Dec 24–25 &amp; Dec 31
                </p>
              </div>
              <button type="button" onClick={close} className="mc-festive-close" aria-label="Minimize festive concierge">
                <X size={20} aria-hidden="true" />
              </button>
            </header>
            <div className="mc-festive-body">
              <p className="mc-festive-message">
                Need a Christmas or New Year&apos;s Eve menu in Dubai? Pick an occasion below or message our chef concierge directly on WhatsApp for quick availability.
              </p>
              <div className="mc-festive-actions">
                <Link to="/christmas-catering-dubai" className="mc-festive-action" onClick={close}>
                  View Christmas Menu (Dec 24–25)
                </Link>
                <Link to="/new-year-catering-dubai" className="mc-festive-action" onClick={close}>
                  View New Year&apos;s Eve Menu (Dec 31)
                </Link>
                <Link to={quoteLink} className="mc-festive-action" onClick={close}>
                  Request a written quote
                </Link>
                <a
                  className="mc-festive-whatsapp"
                  data-placement="sticky"
                  data-cta-location="festive_concierge"
                  href={FESTIVE_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp Now
                </a>
              </div>
            </div>
          </section>
        )}
        <button
          ref={launcher}
          type="button"
          className="mc-festive-launcher"
          aria-label={bubbleOpen ? 'Minimize festive concierge' : 'Open festive menu concierge'}
          aria-expanded={bubbleOpen}
          aria-controls="mychef-festive-concierge-panel"
          onClick={() => {
            if (bubbleOpen) close()
            else {
              interacted.current = true
              saveFlag(FESTIVE_SHOWN_KEY)
              setBubbleOpen(true)
            }
          }}
        >
          {bubbleOpen ? <X size={20} aria-hidden="true" /> : <Sparkles size={18} aria-hidden="true" />}
          <span>{bubbleOpen ? 'Minimize' : 'Festive Menu Concierge'}</span>
        </button>
      </aside>
    )
  }

  return <aside data-floating-chef-chat className={`mc-contact ${raised}${formClear ? ' mc-contact--form-clear' : ''}`} aria-label="Contact myCHEF" aria-hidden={formClear || undefined}>
    {bubbleOpen && <section ref={panel} id="mychef-contact-panel" className="mc-contact-panel" aria-labelledby="mychef-contact-heading">
      <header className="mc-contact-header">
        <span className="mc-contact-mark"><MessageCircle size={22} aria-hidden="true" /></span>
        <div><p className="mc-contact-eyebrow">{householdPage ? 'YOUR HOME. YOUR KIND OF FOOD.' : 'YOUR OCCASION. OUR EXPERTISE.'}</p><h2 id="mychef-contact-heading">{householdPage ? 'Let’s plan food for your home.' : 'Let’s plan something special.'}</h2></div>
        <button type="button" onClick={close} className="mc-contact-close" aria-label="Close contact chat"><X size={20} aria-hidden="true" /></button>
      </header>
      <div className="mc-contact-body">
        <div className="mc-contact-reply"><Clock3 size={20} aria-hidden="true" /><p>We reply in around <strong>15 minutes</strong> on average during business hours.</p></div>
        <p className="mc-contact-hours">9am–9pm Dubai time</p>
        <p className="mc-contact-invitation">{householdPage ? 'Tell us your Dubai area, household size and preferred cooking days. We will help you find the right service.' : 'A chef at home or an occasion to celebrate? Tell us what you have in mind.'}</p>
        <a className="mc-contact-whatsapp" data-placement="sticky" data-cta-location="contact_chat" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true" />Chat on WhatsApp<ArrowUpRight size={18} aria-hidden="true" /></a>
        <Link className="mc-contact-quote" data-placement="sticky" data-cta-location="contact_chat" to={quoteLink} onClick={close}>Request a written quote<ArrowUpRight size={16} aria-hidden="true" /></Link>
        <a className="mc-contact-email" data-placement="sticky" data-cta-location="contact_chat" href="mailto:info@mychef.ae?subject=myCHEF%20enquiry"><Mail size={18} aria-hidden="true" />Prefer email? Write to us</a>
        <p className="mc-contact-note">Clear, itemised pricing before you book.</p>
      </div>
    </section>}
    <button ref={launcher} type="button" className="mc-contact-launcher" aria-label={bubbleOpen ? 'Close contact chat' : 'Open contact chat'} aria-expanded={bubbleOpen} aria-controls="mychef-contact-panel" onClick={() => {
      if (bubbleOpen) close()
      else {
        interacted.current = true
        greeted = true
        saveFlag(SHOWN_KEY)
        setBubbleOpen(true)
      }
    }}>
      {bubbleOpen ? <X size={22} aria-hidden="true" /> : <MessageCircle size={22} aria-hidden="true" />}
      <span>{bubbleOpen ? 'Close chat' : 'Chat with myCHEF'}</span>
    </button>
  </aside>
}
