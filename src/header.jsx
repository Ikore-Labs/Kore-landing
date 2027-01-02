import { useEffect, useRef, useState } from 'react'
import { useAnalytics } from './analytics/useAnalytics'
import { Logo } from './art.jsx'
import { JOIN } from './launch.jsx'
import { A } from './route.jsx'

// The middle of the header. On phones these move into the menu.
const MAIN = [
  ['How it works', 'how-it-works'],
  ['Sellers', 'sell'],
  ['Kitchens', 'buy'],
  ['Drivers', 'drive']
]
// Behind the More button.
const MORE = [
  ['Our story', 'story'],
  ['Team', 'team'],
  ['Questions', 'faq'],
  ['Where we deliver', 'areas']
]

export const place = (to) => (to.startsWith('#') ? to : `/${to}`)

const Flag = () => (
  <svg className="flag" viewBox="0 0 21 16" aria-hidden="true">
    <rect width="21" height="16" rx="3" fill="#fff" />
    <path d="M3 0h4v16H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3Z" fill="#008751" />
    <path d="M14 0h4a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-4Z" fill="#008751" />
  </svg>
)
const Chevron = () => (
  <svg className="chev" viewBox="0 0 20 20" aria-hidden="true">
    <circle cx="10" cy="10" r="8.5" />
    <path d="M6.5 8.5 10 12l3.5-3.5" />
  </svg>
)

export function Header({ page }) {
  const [open, setOpen] = useState(false)
  const menu = useRef(null)
  const button = useRef(null)
  const { trackCTA } = useAnalytics()

  useEffect(() => {
    if (!open) return
    const outside = (e) => {
      if (!menu.current.contains(e.target)) setOpen(false)
    }
    const key = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      button.current.focus()
    }
    addEventListener('pointerdown', outside)
    addEventListener('focusin', outside)
    addEventListener('keydown', key)
    return () => {
      removeEventListener('pointerdown', outside)
      removeEventListener('focusin', outside)
      removeEventListener('keydown', key)
    }
  }, [open])

  const go = (section, name, to) => {
    trackCTA({ button_name: name, section, destination: place(to) })
    setOpen(false)
  }
  const links = (list, section) =>
    list.map(([t, to]) => (
      <A
        key={to}
        to={to}
        onClick={() => go(section, t, to)}
        aria-current={to === page ? 'page' : undefined}
      >
        {t}
      </A>
    ))
  const [text, to] =
    page === 'drive' ? ['Sign up', '#signup'] : [JOIN.text, JOIN.to]

  return (
    <header className="bar">
      <div className="in">
        <div className="side">
          <A
            className="capsule home"
            to=""
            aria-label="Korè home"
            onClick={() => setOpen(false)}
          >
            <Logo />
          </A>
          <A
            className="capsule area"
            to="areas"
            onClick={() => go('header', 'Lagos & Ogun', 'areas')}
          >
            <Flag />
            Lagos & Ogun
          </A>
        </div>
        <nav className="capsule main" aria-label="Main">
          {links(MAIN, 'desktop_navigation')}
        </nav>
        <div className="side end">
          <div className="extra" ref={menu}>
            <button
              ref={button}
              type="button"
              className="capsule"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen(!open)}
            >
              <span className="for-wide">More</span>
              <span className="for-phone">Menu</span>
              <Chevron />
            </button>
            <nav id="menu" className="card" aria-label="More" hidden={!open}>
              <div className="for-phone">
                {links(MAIN, 'mobile_navigation')}
              </div>
              {links(MORE, 'more_menu')}
            </nav>
          </div>
          <A
            className="capsule cta"
            to={to}
            onClick={() => go('header', text, to)}
          >
            {text}
          </A>
        </div>
      </div>
    </header>
  )
}
