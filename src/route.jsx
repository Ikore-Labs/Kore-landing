import { useEffect, useState } from 'react'
import { CONFIG } from './config.js'

// Small router. Normal build: /drive, /story, /team, /privacy, /terms.
// Preview build (VITE_HASH=1): the same pages as #story, #team and so on.
export const HASH = import.meta.env.VITE_HASH === '1'
export const LAUNCHED = CONFIG.launched || import.meta.env.VITE_LAUNCH === '1'
export const TITLES = {
  '': [
    'Korè: fresh food, straight from the farm',
    'Buy fresh produce straight from Nigerian farms. One cart, several farms, live tracking, and a delivery code you only share after you check your food.'
  ],
  story: [
    'Our story | Korè',
    'Why two Nigerian engineers are building Korè, and how direct trade between farms and kitchens can cut food waste.'
  ],
  team: [
    'Team | Korè',
    'Meet the people building Korè, and find out how to join them.'
  ],
  drive: [
    'Drive with Korè',
    'Deliver fresh food with your bike, keke, van or truck. Sign up as a Korè delivery partner in Lagos and Ogun.'
  ],
  privacy: [
    'Privacy policy | Korè',
    'How IKORE LABS LTD, trading as Korè, collects, uses and protects your personal data under the NDPA 2023.'
  ],
  terms: [
    'Terms and conditions | Korè',
    'The terms for buying and selling on Korè, operated by IKORE LABS LTD.'
  ],
  ...(LAUNCHED && {
    get: [
      'Get Korè on your phone or the web',
      'Download Korè for iPhone or Android, or open it in your browser. Buy fresh food or sell your harvest.'
    ]
  })
}
// Sections that live on a page other than the home page.
const HOME_OF = {
  origin: 'story',
  waste: 'story',
  timeline: 'story',
  careers: 'team',
  signup: 'drive'
}
const pageOf = (a) =>
  HOME_OF[a] || (/^(privacy|terms)-\d+$/.exec(a) || [])[1] || ''

export function parse(to) {
  if (to.startsWith('#')) {
    const a = to.slice(1)
    return { page: pageOf(a), anchor: a === 'top' ? '' : a }
  }
  return { page: to in TITLES ? to : '', anchor: '' }
}
const pathPage = () => {
  const p = location.pathname.split('/').filter(Boolean)[0] || ''
  return p in TITLES ? p : ''
}
export function here() {
  const h = decodeURIComponent(location.hash.slice(1))
  if (HASH) return h && h in TITLES ? parse(h) : parse(`#${h}`)
  // Keeps your old link /team#origin-story working.
  if (h === 'origin-story') return { page: 'story', anchor: 'origin' }
  return { page: pathPage(), anchor: h }
}
const hrefOf = (to) => {
  const { page, anchor } = parse(to)
  if (HASH) return `#${anchor || page || 'top'}`
  return `/${page}${anchor ? `#${anchor}` : ''}`
}

let set = () => {}
export function A({ to, onClick, ...p }) {
  const click = (e) => {
    onClick?.(e)
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
    e.preventDefault()
    history.pushState(null, '', hrefOf(to))
    set(parse(to))
  }
  return <a href={hrefOf(to)} onClick={click} {...p} />
}

export function useRoute(first) {
  // The first render always matches the page text written at build time.
  const [r, put] = useState(() =>
    typeof location === 'undefined' || HASH
      ? { page: first || '', anchor: '', n: 0 }
      : {
          page: first ?? pathPage(),
          anchor: decodeURIComponent(location.hash.slice(1)),
          n: 0
        }
  )
  useEffect(() => {
    set = (v) => put((o) => ({ ...v, n: o.n + 1 }))
    const sync = () => set(here())
    if (location.hash && (HASH || location.hash === '#origin-story')) sync()
    addEventListener('popstate', sync)
    return () => removeEventListener('popstate', sync)
  }, [])
  return r
}
