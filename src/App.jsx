import { useEffect, useRef, useState } from 'react'
import { CONFIG } from './config.js'
import { sendSignup, signupCounts } from './signup.js'
import {
  AnalyticsProvider,
  useAnalyticsContext
} from './analytics/AnalyticsProvider'
import { AnalyticsErrorBoundary } from './analytics/ErrorBoundary'
import { useAnalytics } from './analytics/useAnalytics'
import { Accent, Crop, LivingWeave, Logo } from './art.jsx'
import { A, titleOf, useRoute } from './route.jsx'
import { ABOUT, FAQ } from './faq.js'
import { Facts, Intro, Missing } from './guides.jsx'
import { Apps, GetPage, JOIN, LAUNCHED, LaunchHero } from './launch.jsx'
import { Legal, People, Story } from './pages.jsx'
import { Drive, DriveBand } from './drive.jsx'

const img = (n) => `${import.meta.env.BASE_URL}img/${n}`

const STEPS = [
  {
    id: 'pick',
    c: 'cream',
    t: 'Pick',
    p: 'Browse fresh produce by the basket, crate or bag. Every listing shows how fresh it is, from Fresh to Clearance.',
    s: 'app-pick.webp',
    a: 'Korè marketplace with peppers, tomatoes and strawberries'
  },
  {
    id: 'mix',
    c: 'gold',
    t: 'Mix',
    p: 'Tomatoes from Ogun, grains from Ekiti, yams from Imo. Different farms, one cart.',
    s: 'app-mix.webp',
    a: 'A cart with items from several farms'
  },
  {
    id: 'pay',
    c: 'mint',
    t: 'Pay',
    p: 'Pay once, online, through Paystack. You see delivery and platform fees before you confirm.',
    s: 'app-pay.webp',
    a: 'Order review with fees and total'
  },
  {
    id: 'watch',
    c: 'green',
    t: 'Watch',
    p: 'Follow your order live on the map, from the farm road to your gate.',
    s: 'app-watch.webp',
    v: 'track.mp4',
    a: 'Live map with the order on its way to Lagos'
  },
  {
    id: 'check',
    c: 'cream',
    t: 'Check',
    p: 'Look at your food first. Share your delivery code only when you are happy with it.',
    s: 'app-check.webp',
    a: 'Delivery code screen when the rider arrives'
  }
]

function Phone({ s, className = '' }) {
  const v = useRef(null)
  useEffect(() => {
    const el = v.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()),
      { threshold: 0.2 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div className={`phone ${className}`}>
      {s.v ? (
        <video
          ref={v}
          muted
          loop
          playsInline
          preload="none"
          poster={img(s.s)}
          src={img(s.v)}
          aria-label={s.a}
        />
      ) : (
        <img
          src={img(s.s)}
          alt={s.a}
          width="620"
          height="1342"
          loading="lazy"
        />
      )}
    </div>
  )
}

function Steps() {
  const [on, setOn] = useState(0)
  const refs = useRef([])
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setOn(+e.target.dataset.i)),
      { rootMargin: '-48% 0px -48% 0px' }
    )
    refs.current.forEach((r) => io.observe(r))
    return () => io.disconnect()
  }, [])
  return (
    <section
      id="how"
      className={`steps ${STEPS[on].c}`}
      aria-label="How Korè works"
    >
      <div className="track">
        <div className="words">
          {STEPS.map((s, i) => (
            <article
              key={s.id}
              ref={(r) => {
                refs.current[i] = r
              }}
              data-i={i}
              className={`step ${s.c} ${i === on ? 'on' : ''}`}
            >
              <div>
                <h2>{s.t}.</h2>
                <p>{s.p}</p>
              </div>
              <Phone s={s} className="inline" />
            </article>
          ))}
        </div>
        <div className="stage" aria-hidden="true">
          <div className="phone big">
            {STEPS.map((s, i) =>
              s.v ? (
                <StageVideo key={s.id} s={s} on={i === on} />
              ) : (
                <img
                  key={s.id}
                  src={img(s.s)}
                  alt=""
                  loading="lazy"
                  className={i === on ? 'on' : ''}
                />
              )
            )}
          </div>
          <div className="dots">
            {STEPS.map((s, i) => (
              <Accent key={s.id} className={i <= on ? 'on' : ''} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function StageVideo({ s, on }) {
  const v = useRef(null)
  useEffect(() => {
    const el = v.current
    if (on && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.currentTime = 0
      el.play().catch(() => {})
    } else el.pause()
  }, [on])
  return (
    <video
      ref={v}
      muted
      loop
      playsInline
      preload="none"
      poster={img(s.s)}
      src={img(s.v)}
      className={on ? 'on' : ''}
    />
  )
}

const CHECKS = ['Open it', 'Smell it', 'Count it']
function Code() {
  const [done, setDone] = useState([])
  const [sent, setSent] = useState(false)
  const ready = done.length === CHECKS.length
  const tap = (i) => {
    setSent(false)
    setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]))
  }
  const say = sent
    ? 'Delivery confirmed. Now the seller can withdraw.'
    : ready
      ? 'Happy? Share your code with the rider.'
      : 'The seller has seen your payment, but cannot withdraw it yet.'
  return (
    <section id="safe" className="code green">
      <div className="in two">
        <div>
          <h2>Bad tomatoes? Keep your code.</h2>
          <p className="lead">
            Every order has its own delivery code. Until you share it, the
            seller cannot withdraw your money. If something is wrong, keep the
            code and report it in the app.
          </p>
          <p className="try">Try it. Your rider is at the gate.</p>
          <div className="checks">
            {CHECKS.map((c, i) => (
              <button
                key={c}
                type="button"
                aria-pressed={done.includes(i)}
                onClick={() => tap(i)}
              >
                <Accent />
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className={`lock ${sent ? 'open' : ''}`}>
          <svg viewBox="0 0 250 326" aria-hidden="true">
            <path
              className="sh"
              d="M62 160V98a63 63 0 0 1 126 0v62"
              fill="none"
              strokeWidth="26"
              strokeLinecap="round"
            />
            <rect x="22" y="146" width="206" height="170" rx="34" />
            <path className="key" d="M90 198L160 231V268L90 235Z" />
          </svg>
          <div
            className={`digits ${ready ? 'show' : ''}`}
            aria-label={
              ready
                ? 'Your code is 4 7 2 2 1 0'
                : 'Code hidden until you check your food'
            }
          >
            {[...'472210'].map((d, i) => (
              <span key={i} style={{ '--i': i }}>
                {ready ? d : ''}
              </span>
            ))}
          </div>
          <p role="status">{say}</p>
          <button
            type="button"
            className="btn"
            disabled={!ready}
            onClick={() => setSent(!sent)}
          >
            {sent ? 'Start again' : 'Share my code'}
          </button>
        </div>
      </div>
    </section>
  )
}

const DOORS = [
  {
    id: 'sellers',
    c: 'gold',
    r: 'farmer',
    t: 'You grew it. Sell it yourself.',
    i: 'farm.webp',
    a: 'Farmers sorting fresh tomatoes and peppers into crates',
    l: [
      'Set your own price and minimum order',
      'Say honestly how fresh it is',
      'Korè picks the right delivery type',
      'Get paid to your bank once the buyer confirms'
    ],
    b: 'Sell on Korè'
  },
  {
    id: 'kitchens',
    c: 'mint',
    r: 'restaurant',
    t: 'Your kitchen, minus the 4 a.m. market run.',
    i: 'market.webp',
    a: 'A trader beside crates of tomatoes, onions and peppers',
    l: [
      'Switch to Bulk for wholesale quantities',
      'Buy from several farms in one checkout',
      'Track every order live',
      'Reorder from your past orders'
    ],
    b: 'Buy for my kitchen'
  }
]

const TEAM = [
  [
    'Toluwanimi Davis Timothy',
    'Co-founder and Chief Executive Officer',
    'toluwanimi.webp'
  ],
  ['Samuel Ayomide', 'Co-founder and Chief Technology Officer', 'samuel.webp'],
  ['Opeyemi Adebayo Ososanya', 'Founding Product Designer', 'opeyemi.webp']
]

// How many people have joined, straight from the waitlist. Hidden if it cannot be read.
function Joined() {
  const [counts, setCounts] = useState(null)
  useEffect(() => {
    let live = true
    signupCounts().then((c) => live && setCounts(c))
    return () => {
      live = false
    }
  }, [])
  const shown = [
    ['farmer', 'farmer'],
    ['restaurant', 'restaurant'],
    ['wholesaler', 'wholesaler'],
    ['household', 'household']
  ].filter(([k]) => counts?.[k] > 0)
  if (!shown.length) return null
  return (
    <div className="joined">
      <h3>Already joined</h3>
      <ul>
        {shown.map(([k, t]) => (
          <li key={k}>
            <b>{counts[k].toLocaleString('en-NG')}</b> {t}
            {counts[k] === 1 ? '' : 's'}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Join({ role, setRole }) {
  const [state, setState] = useState('')
  const [note, setNote] = useState('')
  const { trackWaitlist, trackError } = useAnalytics()
  const seen = useRef(new Set())
  const once = (stage, params) => {
    if (seen.current.has(stage)) return
    seen.current.add(stage)
    trackWaitlist(stage, params)
  }
  const focus = (e) => {
    if (e.target.type === 'radio' || e.target.tagName !== 'INPUT') return
    once('started', { source: 'waitlist_form' })
    if (e.target.name === 'name') once('name_entered')
    if (e.target.name === 'email') once('email_entered')
  }
  const attempt = () =>
    trackWaitlist('submission_attempt', { button_location: 'join', role })
  // The browser reports every invalid field, so count one failed try per click.
  const failing = useRef(false)
  const invalid = () => {
    if (failing.current) return
    failing.current = true
    setTimeout(() => {
      failing.current = false
    })
    attempt()
    trackWaitlist('validation_error', {
      role,
      error_message: 'Validation failed'
    })
  }
  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const d = Object.fromEntries(new FormData(form))
    attempt()
    if (CONFIG.signupUrl) {
      setState('wait')
      try {
        const r = await sendSignup({ role, ...d })
        setNote(r.message || '')
        setState(r.success ? 'ok' : 'no')
        if (r.success) {
          trackWaitlist('submission_success', { role, email: d.email })
          seen.current.clear()
          form.reset()
        } else {
          trackWaitlist(
            /already|duplicate/i.test(r.message)
              ? 'duplicate_email'
              : 'submission_failed',
            { role, error_message: r.message }
          )
        }
      } catch (err) {
        setState('bad')
        trackWaitlist('server_error', { role, error_message: err.message })
        trackError({
          message: err.message || 'Waitlist submission failed',
          stack: err.stack,
          error_type: 'waitlist_api_error'
        })
      }
      return
    }
    const body = `Name: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nLocation: ${d.location}\nI am a: ${role}`
    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Korè waitlist')}&body=${encodeURIComponent(body)}`
    setState('mail')
  }
  const roles = [
    ['household', 'Household'],
    ['restaurant', 'Restaurant'],
    ['farmer', 'Farmer'],
    ['wholesaler', 'Wholesaler'],
    ['hotel', 'Hotel'],
    ['retailer', 'Retailer'],
    ['consumer', 'Consumer'],
    ['investor', 'Investor'],
    ['partner', 'Partner']
  ]
  const msg = {
    wait: 'Sending your details.',
    ok: 'You are on the list. We will contact you soon.',
    no: note || `We could not add you. Please email ${CONFIG.email}.`,
    bad: `That did not send. Please try again, or email ${CONFIG.email}.`,
    mail: `Your email app should open with your details filled in. If it does not, write to ${CONFIG.email}.`
  }[state]
  return (
    <section id="join" className="join gold">
      <div className="in two">
        <div>
          <h2>Be first in line.</h2>
          <p className="lead">
            Join the waitlist and we will tell you the moment Korè opens in your
            area.
          </p>
          <Joined />
          <Crop name="tomato" />
        </div>
        <form onSubmit={submit} onFocus={focus} onInvalidCapture={invalid}>
          <fieldset>
            <legend>I am a</legend>
            {roles.map(([v, t]) => (
              <label key={v} className="pill">
                <input
                  type="radio"
                  name="r"
                  id={`r-${v}`}
                  checked={role === v}
                  onChange={() => setRole(v)}
                />
                <span>{t}</span>
              </label>
            ))}
          </fieldset>
          <label htmlFor="f-name">
            Your name
            <input id="f-name" name="name" autoComplete="name" required />
          </label>
          <label htmlFor="f-phone">
            Phone number
            <input
              id="f-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+234 800 000 0000"
              required
            />
          </label>
          <label htmlFor="f-email">
            Email address
            <input
              id="f-email"
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </label>
          <label htmlFor="f-location">
            Town or area
            <input
              id="f-location"
              name="location"
              placeholder="For example, Surulere"
              required
            />
          </label>
          <button className="btn dark" disabled={state === 'wait'}>
            Join the waitlist
          </button>
          <p role="status" className="msg">
            {msg}
          </p>
          <p className="msg">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </form>
      </div>
    </section>
  )
}

const NAV = [
  ['How it works', 'how-it-works'],
  ['Sellers', 'sell'],
  ['Kitchens', 'buy'],
  ['Drivers', 'drive'],
  ['Story', 'story'],
  ['Team', 'team'],
  ['Questions', 'faq']
]

const place = (to) => (to.startsWith('#') ? to : `/${to}`)

function Header({ page }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const { trackCTA } = useAnalytics()
  const go = (section, name, to) => {
    trackCTA({ button_name: name, section, destination: place(to) })
    close()
  }
  const links = (section) =>
    NAV.map(([t, to]) => (
      <A
        key={t}
        to={to}
        onClick={() => go(section, t, to)}
        aria-current={to === page ? 'page' : undefined}
      >
        {t}
      </A>
    ))
  return (
    <header className="nav">
      <div className="in">
        <A to="" aria-label="Korè home" onClick={close}>
          <Logo />
        </A>
        <nav aria-label="Main">{links('desktop_navigation')}</nav>
        {page === 'drive' ? (
          <A
            className="btn small"
            to="#signup"
            onClick={() => go('header', 'Sign up', '#signup')}
          >
            Sign up
          </A>
        ) : (
          <A
            className="btn small"
            to={JOIN.to}
            onClick={() => go('header', JOIN.text, JOIN.to)}
          >
            {JOIN.text}
          </A>
        )}
        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          <Accent />
          <Accent />
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
      </div>
      <nav id="menu" className="drawer" aria-label="Menu" hidden={!open}>
        {links('mobile_navigation')}
      </nav>
    </header>
  )
}

function Footer() {
  const { openSettings } = useAnalyticsContext()
  return (
    <footer className="green">
      <div className="in">
        <Logo />
        <div className="cols">
          <div>
            <h2>Korè</h2>
            <A to="how-it-works">How it works</A>
            <A to="sell">For farmers and sellers</A>
            <A to="buy">For homes and kitchens</A>
            <A to="drive">For drivers</A>
            <A to="areas">Where we deliver</A>
            <A to="faq">Questions</A>
          </div>
          <div>
            <h2>Company</h2>
            <A to="story">Our story</A>
            <A to="team">Team</A>
            <A to="#careers">Careers</A>
            <A to="privacy">Privacy policy</A>
            <A to="terms">Terms and conditions</A>
            <button type="button" onClick={openSettings}>
              Cookie settings
            </button>
          </div>
          <div>
            <h2>Talk to us</h2>
            <a href={CONFIG.whatsapp}>WhatsApp</a>
            <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a>
          </div>
          <div>
            <h2>Follow</h2>
            {Object.entries(CONFIG.social).map(([n, u]) => (
              <a key={n} href={u}>
                {n}
              </a>
            ))}
          </div>
        </div>
        <p className="fine">
          © 2026 Korè. IKORE LABS LTD, RC 9614851. All rights reserved. Screens
          show sample products and prices.
        </p>
      </div>
    </footer>
  )
}

const WHY = [
  [
    'Speed and convenience',
    'Order online and get your food within 24 to 48 hours.'
  ],
  [
    'Secure payments',
    'Every payment goes through Paystack, to verified sellers.'
  ],
  [
    'Prices you can see',
    'No hidden markups. You see the exact cost at every step.'
  ],
  [
    'Freshness you can check',
    'A freshness label on every listing, and your own eyes at the gate.'
  ]
]

const Answers = ({ list }) =>
  list.map(([q, a], i) => (
    <details key={q} open={i === 0}>
      <summary>
        {q}
        <Accent />
      </summary>
      <p>{a}</p>
    </details>
  ))

function Questions() {
  return (
    <section className="faq cream">
      <div className="in two">
        <div>
          <h2>Good questions.</h2>
          <p className="lead ask">Still unsure? Ask a real person.</p>
          <a className="btn dark" href={CONFIG.whatsapp}>
            Chat on WhatsApp
          </a>
        </div>
        <div>
          <Answers list={[...ABOUT, ...FAQ]} />
        </div>
      </div>
    </section>
  )
}

function Door({ d, setRole }) {
  return (
    <section id={d.id} className={`door ${d.c}`}>
      <div className="in two">
        <div className="cut">
          <img
            src={img(d.i)}
            alt={d.a}
            width="1000"
            height="855"
            loading="lazy"
          />
        </div>
        <div>
          <h2>{d.t}</h2>
          <ul>
            {d.l.map((x) => (
              <li key={x}>
                <Accent />
                {x}
              </li>
            ))}
          </ul>
          <A className="btn dark" to={JOIN.to} onClick={() => setRole(d.r)}>
            {d.b}
          </A>
        </div>
      </div>
    </section>
  )
}

function Home({ role, setRole }) {
  const { trackCTA } = useAnalytics()
  const hero = (name, to) =>
    trackCTA({ button_name: name, section: 'hero', destination: place(to) })
  return (
    <>
      {LAUNCHED ? (
        <LaunchHero />
      ) : (
        <section id="top" className="hero green">
          <div className="in">
            <div className="pitch">
              <h1>Fresh food, straight from the farm.</h1>
              <p className="lead">
                Korè connects Nigerian farmers with the people who cook. Fill
                one cart from several farms, watch it travel, and check it
                before anyone gets paid.
              </p>
              <div className="row">
                <A
                  className="btn"
                  to={JOIN.to}
                  onClick={() => hero(JOIN.text, JOIN.to)}
                >
                  {JOIN.text}
                </A>
                <A
                  className="btn line"
                  to="#how"
                  onClick={() => hero('See how it works', '#how')}
                >
                  See how it works
                </A>
              </div>
            </div>
            <LivingWeave />
          </div>
        </section>
      )}
      <Steps />
      <Code />
      {DOORS.map((d) => (
        <Door key={d.id} d={d} setRole={setRole} />
      ))}
      <DriveBand />
      <section className="waste green">
        <div className="in">
          <h2>45 of every 100 tomatoes never made it.</h2>
          <div
            className="hundred"
            role="img"
            aria-label="100 marks, 45 of them empty"
          >
            {Array.from({ length: 100 }, (_, i) => (
              <Accent key={i} className={(i * 37) % 100 < 45 ? 'lost' : ''} />
            ))}
          </div>
          <p className="lead">
            That is about how much of Nigeria’s fresh tomato harvest was lost in
            2017. Stop food waste. Start direct trade.
          </p>
          <p className="src">
            Source:{' '}
            <a href="https://www.pwc.com/ng/en/assets/pdf/nigeria-tomato-industry.pdf">
              PwC, Nigeria’s tomato industry
            </a>
          </p>
          <A className="btn" to="story">
            Read our story
          </A>
        </div>
      </section>
      <section className="why white">
        <div className="in two">
          <h2>Why choose Korè?</h2>
          <dl>
            {WHY.map(([t, p]) => (
              <div key={t}>
                <dt>
                  <Accent />
                  {t}
                </dt>
                <dd>{p}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section id="questions" className="faq cream">
        <div className="in two">
          <div>
            <h2>Good questions.</h2>
            <p className="lead ask">Still unsure? Ask a real person.</p>
            <a className="btn dark" href={CONFIG.whatsapp}>
              Chat on WhatsApp
            </a>
          </div>
          <div>
            <Answers list={FAQ} />
          </div>
        </div>
      </section>
      <section className="team white">
        <div className="in">
          <h2>Built in Nigeria, by people who know the market.</h2>
          <div className="people">
            {TEAM.map(([n, r, p]) => (
              <A key={n} to="team">
                <span className="cut">
                  <img
                    src={img(p)}
                    alt={n}
                    width="900"
                    height="674"
                    loading="lazy"
                  />
                </span>
                <h3>{n}</h3>
                <p>{r}</p>
              </A>
            ))}
          </div>
          <A className="btn dark" to="team">
            Meet the team
          </A>
        </div>
      </section>
      {LAUNCHED ? <Apps /> : <Join role={role} setRole={setRole} />}
    </>
  )
}

export default function App({ page: first }) {
  const route = useRoute(first)
  const [role, setRole] = useState('household')
  const { page, anchor, n } = route
  useEffect(() => {
    document.title = titleOf(page)[0]
    if (!n && !anchor) return
    const el = anchor && document.getElementById(anchor)
    if (el) el.scrollIntoView()
    else scrollTo({ top: 0, behavior: 'instant' })
  }, [route])
  return (
    <AnalyticsErrorBoundary>
      <AnalyticsProvider path={`/${page}`} title={titleOf(page)[0]}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header page={page} />
        <main id="main" key={page}>
          {page === '' && <Home role={role} setRole={setRole} />}
          {page === 'how-it-works' && (
            <>
              <Intro page={page} join={() => {}} />
              <Steps />
              <Code />
            </>
          )}
          {page === 'sell' && (
            <>
              <Intro page={page} join={() => setRole('farmer')} />
              <Door d={DOORS[0]} setRole={setRole} />
              <Facts page={page} />
            </>
          )}
          {page === 'buy' && (
            <>
              <Intro page={page} join={() => setRole('household')} />
              <Door d={DOORS[1]} setRole={setRole} />
              <Facts page={page} />
            </>
          )}
          {page === 'areas' && (
            <>
              <Intro page={page} join={() => {}} />
              <Facts page={page} />
              <DriveBand />
            </>
          )}
          {page === 'faq' && (
            <>
              <Intro page={page} />
              <Questions />
            </>
          )}
          {page === 'missing' && <Missing />}
          {page === 'get' && <GetPage />}
          {page === 'drive' && <Drive />}
          {page === 'story' && <Story />}
          {page === 'team' && <People />}
          {(page === 'privacy' || page === 'terms') && <Legal kind={page} />}
        </main>
        <Footer />
      </AnalyticsProvider>
    </AnalyticsErrorBoundary>
  )
}
