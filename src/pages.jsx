import { useRef } from 'react'
import { CONFIG } from './config.js'
import { useAnalytics } from './analytics/useAnalytics'
import { Accent, Crop } from './art.jsx'
import { A } from './route.jsx'
import { JOIN, LAUNCHED } from './launch.jsx'
import privacy from './content/privacy.json'
import terms from './content/terms.json'

const img = (n) => `${import.meta.env.BASE_URL}img/${n}`

/* ---------- Story ---------- */

const LIVES = [
  {
    c: 'gold',
    i: 'adeyemi.webp',
    a: 'A farmer sitting in his field, holding fresh tomatoes',
    t: 'Meet Adeyemi, a farmer without a market.',
    p: 'Every morning, Adeyemi wakes at 6 a.m. to tend his vegetable farm. He grows premium tomatoes, peppers and leafy greens. By midday he is sitting in the market square, hoping someone, anyone, will buy at whatever price he can get.',
    q: 'I have no direct connection to restaurants or bulk buyers. I can’t travel to find them. My produce sits and wilts.',
    n: '40%',
    s: 'of his harvest, lost to spoilage'
  },
  {
    c: 'mint',
    i: 'kofi.webp',
    a: 'A chef preparing vegetables in a restaurant kitchen',
    t: 'Meet Kofi, a chef searching for freshness.',
    p: 'Kofi runs a popular restaurant in Ghana. He buys from three different middlemen because he can’t find fresh, consistent suppliers. His tomatoes arrive three days old. His lettuce wilts before dinner service.',
    q: 'I don’t know where my ingredients come from. I can’t verify freshness. I pay premium prices and still get mediocre quality.',
    n: '3',
    s: 'middlemen, and still no guarantee of quality'
  }
]

const AIMS = [
  ['30%', 'more income for farmers', 'Direct access to the market'],
  ['40%', 'lower costs for buyers', 'No middleman markup'],
  ['12M', 'tonnes of food saved', 'In our first three years']
]

const DIFF = [
  [
    'Instant connection',
    'For buyers',
    'Find suppliers near you in real time, and reach fresh sources in hours, not weeks.'
  ],
  [
    'Verified sellers',
    'For everyone',
    'Transparent transactions with verified sellers and secure Paystack payments.'
  ],
  [
    'Fair pricing',
    'For everyone',
    'Prices follow freshness. Farmers earn more, buyers pay less, and everyone can see why.'
  ],
  [
    'Bulk and retail',
    'For farmers',
    'Sell to restaurants, to households, or both, with a separate minimum order for each.'
  ]
]

const TABLE = [
  'Direct buyer connection',
  'Freshness shown before you buy',
  'Transparent pricing',
  'Verified sellers',
  'Search by location'
]

const TIME = [
  [
    'Early 2026',
    'The problem became personal',
    'Toluwanimi and Samuel identified a painful gap in Nigerian commerce: more than 40 million small businesses with no trusted digital marketplace, and food wasted every year because farmers couldn’t reach buyers fast enough.'
  ],
  [
    'March 2026',
    'Company incorporated',
    'Ikore Labs Limited was formally incorporated in Nigeria under CAMA 2020.'
  ],
  [
    'April 2026',
    'Platform architecture built',
    'Samuel completed the core platform architecture. Toluwanimi defined the product roadmap, brand identity and go to market strategy.'
  ],
  [
    LAUNCHED ? 'Now' : 'Next',
    LAUNCHED ? 'Korè is live' : 'Korè goes live',
    'Our first 500 verified sellers, starting with food and agricultural goods, with Paystack payments and logistics built in.'
  ]
]

export function Story() {
  return (
    <>
      <section className="open green">
        <div className="in two">
          <div>
            <h1>How Korè was born.</h1>
            <p className="lead">
              Not from a whiteboard session. From a real problem, in a real
              country, affecting real people.
            </p>
          </div>
          <Crop name="maize" />
        </div>
      </section>
      {LIVES.map((l) => (
        <section key={l.t} className={`life ${l.c}`}>
          <div className="in two">
            <div className="cut">
              <img
                src={img(l.i)}
                alt={l.a}
                width="900"
                height="930"
                loading="lazy"
              />
            </div>
            <div>
              <h2>{l.t}</h2>
              <p>{l.p}</p>
              <blockquote>{l.q}</blockquote>
              <p className="figure">
                <b>{l.n}</b>
                {l.s}
              </p>
            </div>
          </div>
        </section>
      ))}
      <section id="waste" className="tonnes green">
        <div className="in">
          <p className="label">
            Adeyemi and Kofi are illustrative stories. The waste is real.
          </p>
          <h2>
            <b>38 million tonnes</b> of food is wasted in Nigeria every year.
          </h2>
          <div className="two">
            <p className="lead">
              That is the highest in Africa, according to the European Union. At
              the same time, about 139 million Nigerians live in poverty,
              according to the World Bank.
            </p>
            <div>
              <p className="lead">
                Farmers grow quality produce but lack reliable buyers.
                Households and businesses need fresh supply but struggle to find
                sources they can trust. Farmers can’t reach buyers. Buyers can’t
                find farmers. Everyone loses.
              </p>
              <p className="src">
                Sources:{' '}
                <a href="https://businessday.ng/agriculture/article/nigeria-tops-africa-in-food-waste-eu-sounds-alarm/">
                  BusinessDay on the EU figure
                </a>
                ,{' '}
                <a href="https://businessday.ng/business-economy/article/139m-nigerians-still-living-in-poverty-despite-reforms-world-bank/">
                  BusinessDay on the World Bank figure, 2025
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="aims cream">
        <div className="in">
          <h2>What if there was a better way?</h2>
          <p className="lead">
            Korè connects Adeyemi directly to Kofi. Real time discovery based on
            location, clear freshness, and trust built into every order. This is
            what we are aiming for.
          </p>
          <div className="three">
            {AIMS.map(([n, t, p]) => (
              <p key={n}>
                <b>{n}</b>
                <strong>{t}</strong>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>
      <section className="diff white">
        <div className="in">
          <h2>Why Korè is different.</h2>
          <p className="lead">
            We’re not another marketplace. We’re rebuilding trust in
            agricultural trade from the ground up.
          </p>
          <div className="four">
            {DIFF.map(([t, w, p]) => (
              <div key={t}>
                <Accent />
                <h3>{t}</h3>
                <p className="for">{w}</p>
                <p>{p}</p>
              </div>
            ))}
          </div>
          <div className="wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">What you get</th>
                  <th scope="col">Traditional market</th>
                  <th scope="col">Korè</th>
                </tr>
              </thead>
              <tbody>
                {TABLE.map((t) => (
                  <tr key={t}>
                    <th scope="row">{t}</th>
                    <td>No</td>
                    <td>
                      <Accent />
                      Yes
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section id="origin" className="origin gold">
        <div className="in">
          <h2>It started with a question.</h2>
          <div className="two">
            <div>
              <p className="ask">
                “Why does Nigeria produce enough food to feed itself, yet 38
                million tonnes rot every year while so many people live in
                poverty?”
              </p>
            </div>
            <div>
              <p>
                Korè didn’t start with a pitch deck. It started with a question
                Toluwanimi and Samuel couldn’t stop asking.
              </p>
              <p>
                The answer wasn’t a lack of farmers, goods or buyers. It was the
                complete absence of trusted, efficient digital infrastructure
                connecting the two ends of the market. Farmers couldn’t reach
                buyers at scale. Traders had no digital presence beyond a
                WhatsApp status. Buyers had no reliable platform for local
                produce. And nobody trusted anyone they hadn’t met face to face.
              </p>
              <p>
                Both engineers, both Nigerians, both deeply familiar with how
                commerce works on Lagos streets, they decided to build the
                missing layer. Not a clone of Amazon. Not a copy of Jumia.
                Something built from scratch for how Nigerians actually buy,
                sell, negotiate and transact.
              </p>
              <p>
                Food and agricultural goods come first, because that’s where the
                waste crisis is most urgent, and where the impact will be most
                immediate.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="say green">
        <div className="in">
          <p lang="yo">“Oja ti wa ni tiwa.”</p>
          <p>The market has always been ours. Now we’re building it.</p>
        </div>
      </section>
      <section id="timeline" className="time cream">
        <div className="in two">
          <h2>So far.</h2>
          <ol>
            {TIME.map(([d, t, p]) => (
              <li key={d}>
                <Accent />
                <div>
                  <p className="date">{d}</p>
                  <h3>{t}</h3>
                  <p>{p}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="next mint">
        <div className="in">
          <h2>Now meet the people.</h2>
          <div className="row">
            <A className="btn dark" to="team">
              Meet the team
            </A>
            <A className="btn dark" to={JOIN.to}>
              {JOIN.text}
            </A>
          </div>
        </div>
      </section>
    </>
  )
}

/* ---------- Team ---------- */

// People with `t`, their department, are staff. They show as cards, below the co-founders.
// To add someone, copy an entry, change the details and put their photo in public/img.
export const FOLK = [
  {
    c: 'gold',
    i: 'toluwanimi.webp',
    n: 'Toluwanimi Davis Timothy',
    r: 'Co-founder and Chief Executive Officer',
    w: 'Lagos, Nigeria',
    l: [
      ['Email', 'mailto:tolu@kore.ng'],
      ['LinkedIn', 'https://linkedin.com/in/toluwanimi-d-9272b3294'],
      ['GitHub', 'https://github.com/davistolu']
    ],
    p: [
      'Tolu leads the team at Korè, shaping the product, driving the business, and occasionally asking, “What if we just built it ourselves?”',
      'As a software engineer with a strong understanding of how trade works in Nigeria, he’s passionate about using technology to solve real problems for farmers, traders and everyone in between. He enjoys turning messy ideas into simple products, complicated problems into working systems, and the occasional wild idea into something surprisingly useful.',
      'His goal is simple: build Korè into Africa’s most trusted digital marketplace, where buying and selling is easier, fairer and more rewarding for everyone.'
    ],
    q: 'I grew up watching brilliant Nigerian entrepreneurs run incredible businesses from physical stalls with no digital tools, no trust infrastructure, and no way to scale. Korè exists to change that, permanently.',
    d: [
      'Overall company direction and vision',
      'Investor outreach and pre-seed fundraising',
      'Brand, marketing and public representation',
      'Strategic partnerships and merchant relations',
      'Legal and regulatory compliance oversight'
    ]
  },
  {
    c: 'mint',
    i: 'samuel.webp',
    n: 'Samuel Ayomide',
    r: 'Co-founder and Chief Technology Officer',
    w: 'Everywhere',
    l: [
      ['Email', 'mailto:samuel@kore.ng'],
      ['LinkedIn', 'https://linkedin.com/in/samuelayo0507'],
      ['GitHub', 'https://github.com/sam-uel-ayo']
    ],
    p: [
      'Samuel is the engineer behind Korè’s platform: architecture, backend, infrastructure, all of it. Most of Nigeria’s agricultural trade still runs on trust and phone calls. His job is to build the layer underneath that makes it work at scale without losing that trust.',
      'He thinks in systems: how a farmer in a low-connectivity area, a trader in Lagos, and a buyer with a spreadsheet all need the same platform to feel effortless. He cares less about shipping features fast than shipping things that don’t fall over when someone needs them most.'
    ],
    q: 'I own everything that makes Korè actually run. My focus isn’t features, it’s the foundation those features stand on: does it hold up on a bad connection, does it stay secure, does it earn trust the first time someone uses it.',
    d: [
      'Platform architecture and technical direction',
      'Backend and frontend development',
      'Infrastructure and systems reliability',
      'Secure payment integrations',
      'Data security and regulatory compliance (NDPA 2023)',
      'Turning “it should just work” into engineering decisions that hold up under real conditions'
    ]
  },
  {
    i: 'opeyemi.webp',
    n: 'Opeyemi Adebayo Ososanya',
    r: 'Head of Creatives and Design',
    t: 'Creatives and Design',
    w: 'Abuja, Nigeria',
    l: [
      ['Email', 'mailto:opeyemiadebayosk@gmail.com'],
      ['LinkedIn', 'https://linkedin.com/in/opeyemi-ososanya-9088a01a6/'],
      ['Behance', 'https://www.behance.net/opeyemiososanya']
    ],
    p: [
      'As Korè’s Head of Creatives and Design, Opeyemi built the brand’s identity from the ground up, from the original logo and typography to promotional flyers and the brand guidelines that define the company’s voice today.',
      'He leads UI and UX design across Korè’s digital products, from the landing page to the desktop and mobile apps. His focus is turning complex agricultural trade into clean, accessible and empowering interfaces for farmers, traders and partners.'
    ],
    q: 'Good design is the bridge between a powerful idea and the people who need it most. My goal is to make Korè feel immediately trustworthy, intuitive, and built for growth.',
    d: [
      'UI and UX architecture for mobile and desktop apps',
      'Brand identity and design system management',
      'Landing page and website interface design',
      'Marketing collateral and visual assets',
      'User flow mapping and experience optimisation'
    ]
  }
]

const FOUNDERS = FOLK.filter((f) => !f.t)
const STAFF = FOLK.filter((f) => f.t)
const idOf = (f) => f.i.replace('.webp', '')

const Links = ({ f }) => (
  <p className="links">
    {f.l.map(([t, u]) => (
      <a key={t} href={u}>
        {t}
      </a>
    ))}
  </p>
)

const Bio = ({ f, h: H }) => (
  <div className="bio">
    {f.p.map((x) => (
      <p key={x}>{x}</p>
    ))}
    <blockquote>{f.q}</blockquote>
    <H>What {f.n.split(' ')[0]} does</H>
    <ul>
      {f.d.map((x) => (
        <li key={x}>
          <Accent />
          {x}
        </li>
      ))}
    </ul>
  </div>
)

function Staff({ f }) {
  const box = useRef(null)
  const { trackCTA } = useAnalytics()
  const id = idOf(f)
  const show = () => {
    trackCTA({ button_name: `View profile: ${f.n}`, section: 'team_staff' })
    box.current.showModal()
  }
  return (
    <li id={id} className="mate">
      <div className="face">
        <img src={img(f.i)} alt={f.n} width="900" height="674" loading="lazy" />
      </div>
      <p className="dept">{f.t}</p>
      <h3>{f.n}</h3>
      <p>{f.r}</p>
      <button type="button" aria-haspopup="dialog" onClick={show}>
        View profile
        <Accent />
      </button>
      {/* A click on the dialog itself, not its content, is a click outside the card. */}
      <dialog
        ref={box}
        aria-labelledby={`${id}-name`}
        onClick={(e) => e.target === box.current && box.current.close()}
      >
        <div className="sheet">
          <div className="shut">
            <button type="button" onClick={() => box.current.close()}>
              Close
            </button>
          </div>
          <div className="who">
            <img
              src={img(f.i)}
              alt=""
              width="900"
              height="674"
              loading="lazy"
            />
            <div>
              <h2 id={`${id}-name`}>{f.n}</h2>
              <p className="role">{f.r}</p>
              <dl>
                <dt>Department</dt>
                <dd>{f.t}</dd>
                <dt>Location</dt>
                <dd>{f.w}</dd>
              </dl>
              <Links f={f} />
            </div>
          </div>
          <Bio f={f} h="h3" />
        </div>
      </dialog>
    </li>
  )
}

export function People() {
  return (
    <>
      <section className="open green">
        <div className="in two">
          <div>
            <h1>Two founders. One mission.</h1>
            <p className="lead">
              Korè was built by two Nigerian engineers who saw a broken market
              and decided to fix it, not from a Silicon Valley office, but from
              Lagos, where the problem lives.
            </p>
          </div>
          <Crop name="pineapple" />
        </div>
      </section>
      <section className="group white">
        <div className="in">
          <h2>The co-founders.</h2>
        </div>
      </section>
      {FOUNDERS.map((f) => (
        <article key={f.n} id={idOf(f)} className={`person ${f.c}`}>
          <div className="in two">
            <div>
              <div className="cut">
                <img src={img(f.i)} alt={f.n} width="900" height="674" />
              </div>
              <h3>{f.n}</h3>
              <p className="role">{f.r}</p>
              <p>{f.w}</p>
              <Links f={f} />
            </div>
            <Bio f={f} h="h4" />
          </div>
        </article>
      ))}
      <section id="staff" className="staff cream">
        <div className="in">
          <h2>The team.</h2>
          <ul>
            {STAFF.map((f) => (
              <Staff key={f.n} f={f} />
            ))}
          </ul>
        </div>
      </section>
      <section id="careers" className="next green">
        <div className="in">
          <h2>Want to build with us?</h2>
          <p className="lead">
            Korè is a pre-seed startup building something that matters. We’re
            looking for engineers, designers and operations leads who believe
            the Nigerian market deserves world-class infrastructure.
          </p>
          <div className="row">
            <a className="btn" href="mailto:careers@kore.ng">
              careers@kore.ng
            </a>
            <a className="btn line" href={CONFIG.social.LinkedIn}>
              Follow on LinkedIn
            </a>
            <A className="btn line" to="story">
              Read our story
            </A>
          </div>
        </div>
      </section>
    </>
  )
}

/* ---------- Legal. The wording lives in src/content and must match what your lawyer approved. ---------- */

const Lead = ({ t }) => {
  const m = /^([A-Z][^:.;]{2,60}:)( .+)$/.exec(t)
  return m ? (
    <>
      <b>{m[1]}</b>
      {m[2]}
    </>
  ) : (
    t
  )
}
function Block({ b: [k, v] }) {
  if (k === 'h') return <h3>{v}</h3>
  if (k === 'ul')
    return (
      <ul>
        {v.map((x) => (
          <li key={x}>
            <Accent />
            <span>
              <Lead t={x} />
            </span>
          </li>
        ))}
      </ul>
    )
  if (k === 'addr')
    return (
      <address>
        {v.map((x) => (
          <span key={x}>{x}</span>
        ))}
      </address>
    )
  if (k === 'table')
    return (
      <div className="wrap">
        <table>
          <thead>
            <tr>
              {v[0].map((x) => (
                <th key={x} scope="col">
                  {x}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {v.slice(1).map((r) => (
              <tr key={r[0]}>
                <th scope="row">{r[0]}</th>
                <td>{r[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  return <p>{v}</p>
}
export function Legal({ kind }) {
  const d = kind === 'terms' ? terms : privacy
  return (
    <>
      <section className="open short green">
        <div className="in">
          <h1>{d.title}</h1>
          <p className="meta">
            {d.meta.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </p>
        </div>
      </section>
      <section className="legal white">
        <div className="in">
          <nav aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              {d.outline.map((t, i) => (
                <li key={t}>
                  <A to={`#${kind}-${i + 1}`}>{t}</A>
                </li>
              ))}
            </ol>
          </nav>
          <div className="text">
            <p className="intro">{d.intro}</p>
            {d.sections.map((s, i) => (
              <section key={s.t} id={`${kind}-${i + 1}`}>
                <h2>
                  {i + 1}. {s.t}
                </h2>
                {s.b.map((b, j) => (
                  <Block key={j} b={b} />
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
