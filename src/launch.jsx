import { useEffect, useState } from 'react'
import { CONFIG } from './config.js'
import { Accent, Crop } from './art.jsx'
import { A, LAUNCHED } from './route.jsx'
import { QR } from './qr.js'

// Everything that only shows once CONFIG.launched is true.
export { LAUNCHED }
export const JOIN = LAUNCHED
  ? { to: '#apps', text: 'Get Korè' }
  : { to: '#join', text: 'Join the waitlist' }
const img = (n) => `${import.meta.env.BASE_URL}img/${n}`

const WAYS = {
  ios: ['Download for iPhone', 'App Store'],
  android: ['Download for Android', 'Google Play'],
  web: ['Use it on the web', 'Nothing to install']
}
const device = () => {
  const ua = navigator.userAgent
  if (
    /iPhone|iPad|iPod/.test(ua) ||
    (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  )
    return 'ios'
  return /Android/.test(ua) ? 'android' : 'web'
}
// The visitor's own device comes first. Until we know it, the web app does.
function useDevice() {
  const [d, set] = useState('web')
  useEffect(() => set(device()), [])
  return d
}

function Way({ app, way, first }) {
  const [msg, setMsg] = useState('')
  const url = CONFIG.apps[app][way]
  const [text, sub] = WAYS[way]
  // Only possible in a preview. A real launch build stops if a link is missing.
  const none = url
    ? undefined
    : (e) => {
        e.preventDefault()
        setMsg('Preview only. This link gets added on launch day.')
      }
  return (
    <>
      <a
        className={`way ${first ? 'first' : ''}`}
        href={url || '#apps'}
        onClick={none}
      >
        <b>{text}</b>
        <span>{sub}</span>
        <Accent />
      </a>
      {msg && (
        <p className="note" role="status">
          {msg}
        </p>
      )}
    </>
  )
}
const Ways = ({ app, d }) => (
  <div className="ways">
    {[d, ...Object.keys(WAYS).filter((w) => w !== d)].map((w, i) => (
      <Way key={w} app={app} way={w} first={i === 0} />
    ))}
  </div>
)

const Code = () => (
  <figure className="scan">
    <svg
      viewBox={`-3 -3 ${QR.size + 6} ${QR.size + 6}`}
      role="img"
      aria-label="QR code that opens kore.ng/get"
      shapeRendering="crispEdges"
    >
      <rect x="-3" y="-3" width="100%" height="100%" fill="#fff" />
      <path d={QR.path} fill="#0F2C20" />
    </svg>
    <figcaption>
      <b>On a computer?</b> Point your phone camera here and we will open the
      right store.
    </figcaption>
  </figure>
)

export function LaunchHero() {
  const d = useDevice()
  return (
    <section id="top" className="live gold">
      <div className="in">
        <div className="pitch">
          <h1>The market is open.</h1>
          <p className="lead">
            Fresh food, straight from Nigerian farms. Download Korè, or open it
            in your browser and place your first order.
          </p>
          <Ways app="buy" d={d} />
          <p className="sell">
            Growing or selling food? <A to="#apps">Open your shop</A>
          </p>
        </div>
        <div className="show" aria-hidden="true">
          <Crop name="tomato" />
          <div className="phone back">
            <img src={img('app-watch.webp')} alt="" width="620" height="1342" />
          </div>
          <div className="phone front">
            <img src={img('app-pick.webp')} alt="" width="620" height="1342" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function Apps({ page }) {
  const d = useDevice()
  const H = page ? 'h1' : 'h2'
  return (
    <section id="apps" className="apps">
      <div className="top green">
        <div className="in">
          <div>
            <H>{page ? 'Get Korè.' : 'Phone or browser. You choose.'}</H>
            <p className="lead">
              Two apps, one market. Both work on iPhone, Android and the web.
            </p>
          </div>
          <Code />
        </div>
      </div>
      <div className="pair">
        <div className="mint">
          <div>
            <h3>I want to buy</h3>
            <p>For homes, restaurants, caterers and hotels.</p>
            <Ways app="buy" d={d} />
          </div>
          <div className="phone">
            <img
              src={img('app-mix.webp')}
              alt="The buyer app, showing a cart from several farms"
              width="620"
              height="1342"
              loading="lazy"
            />
          </div>
        </div>
        <div className="cream">
          <div>
            <h3>I want to sell</h3>
            <p>For farmers, wholesalers and suppliers.</p>
            <Ways app="sell" d={d} />
          </div>
          <div className="phone">
            <img
              src={img('app-sell.webp')}
              alt="The seller app, showing the add product screen"
              width="620"
              height="1342"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

// kore.ng/get: one short link for posters, flyers and QR codes. Phones go straight to their store.
export function GetPage() {
  useEffect(() => {
    const url = CONFIG.apps.buy[device()]
    if (url && device() !== 'web') location.replace(url)
  }, [])
  return <Apps page />
}
