import { useEffect, useState } from 'react'
import { CONFIG } from './config.js'

// Small router. Normal build: every page in TITLES has its own address, such as /drive.
// Preview build (VITE_HASH=1): the same pages as #story, #team and so on.
export const HASH = import.meta.env.VITE_HASH === '1'
export const LAUNCHED = CONFIG.launched || import.meta.env.VITE_LAUNCH === '1'
const SOON = LAUNCHED ? '' : ' Join the waitlist.'
// Each page's title and description, as shown in search results.
export const TITLES = {
  '': [
    'Korè | Fresh food straight from Nigerian farms',
    `Korè (Kore) is a Nigerian online marketplace for fresh farm produce. Fill one cart from several farms and follow it live to your gate.${SOON}`
  ],
  'how-it-works': [
    'How Korè works | Order fresh farm produce',
    'Pick your food, mix farms in one cart, pay online, watch it travel and check it at your gate. See how ordering on Korè works.'
  ],
  sell: [
    'Sell on Korè | Sell farm produce online in Nigeria',
    `Farmers, wholesalers and traders: set your own price and sell to homes, restaurants and shops. Joining Korè is free.${SOON}`
  ],
  buy: [
    'Buy on Korè | Fresh farm produce online in Nigeria',
    `Tomatoes, peppers, yams, grains and more, straight from Nigerian farms. Buy small or in bulk, starting in Lagos and Ogun.${SOON}`
  ],
  areas: [
    'Where we deliver | Farm produce in Lagos and Ogun',
    `Korè brings fresh farm produce to homes, restaurants and shops in Lagos and Ogun first. See how delivery works.${SOON}`
  ],
  faq: [
    'Questions about Korè',
    'What Korè costs, where it works, how fresh the food is, when sellers get paid and what to do if something goes wrong.'
  ],
  drive: [
    'Drive with Korè | Bike, keke, van or truck',
    'Deliver fresh food with your bike, keke, van or truck. Sign up as a Korè delivery partner in Lagos and Ogun.'
  ],
  story: [
    'Our story | Korè',
    'Why two Nigerian engineers are building Korè, and how direct trade between farms and kitchens can cut food waste.'
  ],
  team: [
    'Team and careers | Korè',
    'Meet the co-founders and staff building Korè, the Nigerian farm produce marketplace, and find out how to join them.'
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
      'Get the Korè app for iPhone, Android or web | Korè',
      'Download Korè for iPhone or Android, or open it in your browser. Buy fresh food or sell your harvest.'
    ]
  })
}
export const titleOf = (page) => TITLES[page] || ['Page not found | Korè', '']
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
  const parts = location.pathname
    .split('/')
    .filter((p) => p && p !== 'index.html')
  if (!parts.length) return ''
  return parts.length === 1 && parts[0] in TITLES ? parts[0] : 'missing'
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
