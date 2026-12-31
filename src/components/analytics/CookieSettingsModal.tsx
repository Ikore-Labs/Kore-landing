import { useState, useEffect, useRef } from 'react'
import type { CookiePreferences } from '@/analytics/consent'
import { Accent } from '@/art.jsx'
import './CookieConsent.css'

const OPTIONAL: [keyof Omit<CookiePreferences, 'necessary'>, string, string][] =
  [
    [
      'analytics',
      'Analytics',
      'Helps us measure waitlist signups, page views, scroll depth, and interaction performance via Google Analytics 4.'
    ],
    [
      'functional',
      'Functional',
      'Enables enhanced UI state persistence, scroll position restoration, and local preferences.'
    ],
    [
      'marketing',
      'Marketing',
      'Enables campaign tracking and social platform integration insights.'
    ]
  ]

interface CookieSettingsModalProps {
  isOpen: boolean
  onClose: () => void
  currentConsent: CookiePreferences | null
  onSave: (preferences: CookiePreferences) => void
}

export default function CookieSettingsModal({
  isOpen,
  onClose,
  currentConsent,
  onSave
}: CookieSettingsModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const previousActiveElement = useRef<HTMLElement | null>(null)

  const [prefs, setPrefs] = useState<CookiePreferences>({
    necessary: true,
    analytics: currentConsent ? currentConsent.analytics : false,
    functional: currentConsent ? currentConsent.functional : false,
    marketing: currentConsent ? currentConsent.marketing : false
  })

  // Sync state when modal opens
  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement
      setPrefs({
        necessary: true,
        analytics: currentConsent ? currentConsent.analytics : false,
        functional: currentConsent ? currentConsent.functional : false,
        marketing: currentConsent ? currentConsent.marketing : false
      })
    }
  }, [isOpen, currentConsent])

  // Accessibility: Handle ESC key & Focus Trap
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, [tabindex]:not([tabindex="-1"])'
        )
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    if (modalRef.current) {
      modalRef.current.focus()
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
      if (previousActiveElement.current) {
        previousActiveElement.current.focus()
      }
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleToggle = (
    category: keyof Omit<CookiePreferences, 'necessary'>
  ) => {
    setPrefs((prev) => ({
      ...prev,
      [category]: !prev[category]
    }))
  }

  const handleSave = () => {
    onSave(prefs)
  }

  const handleAcceptAll = () => {
    onSave({
      necessary: true,
      analytics: true,
      functional: true,
      marketing: true
    })
  }

  const handleRejectAll = () => {
    onSave({
      necessary: true,
      analytics: false,
      functional: false,
      marketing: false
    })
  }

  return (
    <div className="cookies-back" onClick={onClose} role="presentation">
      <div
        ref={modalRef}
        className="cookies-box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookies-title"
        aria-describedby="cookies-desc"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cookies-top">
          <h2 id="cookies-title">Your cookies, your choice.</h2>
          <button
            type="button"
            className="cookies-link"
            onClick={onClose}
            aria-label="Close Cookie Preferences"
          >
            Close
          </button>
        </div>
        <div className="cookies-list">
          <p id="cookies-desc">
            Essential cookies are required to run the site. Optional cookies
            help us improve user experience and measure platform performance.
          </p>
          <div className="cookies-item">
            <div>
              <h3>Necessary</h3>
              <p>
                Required for core navigation, layout rendering, security, and
                accessibility.
              </p>
            </div>
            <span className="cookies-always">Always on</span>
          </div>
          {OPTIONAL.map(([key, name, text]) => (
            <label key={key} className="cookies-item">
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
              <input
                type="checkbox"
                role="switch"
                checked={prefs[key]}
                onChange={() => handleToggle(key)}
                aria-label={`${name} cookies`}
              />
              <span className="cookies-switch">
                <Accent />
              </span>
            </label>
          ))}
        </div>
        <div className="cookies-end">
          <button type="button" className="btn small" onClick={handleAcceptAll}>
            Accept all
          </button>
          <button type="button" className="btn small dark" onClick={handleSave}>
            Save choices
          </button>
          <button
            type="button"
            className="cookies-link"
            onClick={handleRejectAll}
          >
            Reject all
          </button>
        </div>
      </div>
    </div>
  )
}
