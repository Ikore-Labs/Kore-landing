import { useEffect, useRef } from 'react'
import { Accent } from '@/art.jsx'
import './CookieConsent.css'

interface CookieConsentBannerProps {
  onAcceptAll: () => void
  onRejectNonEssential: () => void
  onCustomize: () => void
}

export default function CookieConsentBanner({
  onAcceptAll,
  onRejectNonEssential,
  onCustomize
}: CookieConsentBannerProps) {
  const bannerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Focus banner for accessibility when mounted
    const timer = setTimeout(() => {
      if (bannerRef.current) {
        bannerRef.current.focus()
      }
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      ref={bannerRef}
      className="cookies"
      role="region"
      aria-label="Cookie Privacy Notice"
      tabIndex={-1}
    >
      <h2>
        <Accent />
        We value your privacy
      </h2>
      <p>
        Korè uses essential cookies for platform security, and optional
        analytics to help us measure site performance and improve our
        agricultural marketplace. <a href="/privacy">Learn more</a>
      </p>
      <div className="cookies-row">
        <button type="button" className="btn small" onClick={onAcceptAll}>
          Accept all
        </button>
        <button
          type="button"
          className="btn small dark"
          onClick={onRejectNonEssential}
        >
          Reject optional
        </button>
      </div>
      <button type="button" className="cookies-link" onClick={onCustomize}>
        Choose what to allow
      </button>
    </div>
  )
}
