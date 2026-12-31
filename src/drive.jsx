import { useState } from 'react'
import { CONFIG } from './config.js'
import { Accent } from './art.jsx'
import { A } from './route.jsx'
import { VEHICLES } from './vehicles.js'

export const Vehicle = ({ kind, className = '', label }) => (
  <svg
    className={`veh ${className}`}
    viewBox={`0 -5 ${VEHICLES[kind].w} 310`}
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
    dangerouslySetInnerHTML={{ __html: VEHICLES[kind].svg }}
  />
)

const RIDES = {
  bike: ['Bike', 'Small, urgent orders. Loads up to 30 kg.'],
  keke: ['Keke', 'Market runs and local drops around town.'],
  van: ['Van', 'Bulk orders for shops, restaurants and caterers.'],
  truck: ['Truck', 'Big harvests and longer roads.']
}
const TRIP = [
  ['Match', 'Korè matches the load to your vehicle.'],
  ['Collect', 'Pick up fresh produce from the seller.'],
  [
    'Drive',
    'The buyer follows you live on the map, so your phone stays quiet.'
  ],
  [
    'Hand over',
    'They check the food, then give you a code. Enter it and the trip is complete.'
  ]
]
export const ASK = [
  [
    'How much does a trip pay?',
    'Korè works out the price for you, from the distance of the route and the weight of the load.'
  ],
  [
    'Who pays for fuel, tolls and waiting time?',
    'You do. Keep it in mind when you choose the areas you want to cover.'
  ],
  [
    'What if the buyer rejects the food?',
    'You take it back to the seller. Korè bears the cost of the food, not you.'
  ],
  [
    'What papers do I need?',
    'A driver’s licence and your vehicle papers. Some states also ask commercial riders and drivers for a permit, so keep yours up to date.'
  ],
  ['Where do you start?', 'Lagos and Ogun.'],
  [
    'I own several vehicles. Can I join?',
    'Yes. Sign up with your main vehicle, then tell us how many you have when we contact you.'
  ]
]

// Home page teaser
export const DriveBand = () => (
  <section id="drivers" className="wheels">
    <div className="in">
      <div className="wheels-top">
        <h2>Got wheels? Carry fresh food.</h2>
        <div>
          <p className="lead">
            Bike, keke, van or truck. Join as a delivery partner in Lagos and
            Ogun.
          </p>
          <A className="btn dark" to="drive">
            Drive with Korè
          </A>
        </div>
      </div>
      <div className="convoy">
        {Object.keys(RIDES).map((k) => (
          <Vehicle key={k} kind={k} />
        ))}
      </div>
    </div>
  </section>
)

function SignUp({ ride, setRide }) {
  const [state, setState] = useState('')
  const [link, setLink] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    if (CONFIG.driverSignupUrl) {
      setState('wait')
      try {
        const r = await fetch(CONFIG.driverSignupUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            role: 'driver',
            vehicle: ride,
            name: d.name,
            phone: d.phone,
            location: d.location
          })
        })
        if (!r.ok) throw new Error(r.status)
        setState('ok')
      } catch {
        setState('bad')
      }
      return
    }
    const url = `${CONFIG.whatsapp}?text=${encodeURIComponent(`Hello Korè, I want to deliver with you.\nName: ${d.name}\nPhone: ${d.phone}\nVehicle: ${RIDES[ride][0]}\nArea: ${d.location}`)}`
    setLink(url)
    setState('chat')
    window.location.href = url
  }
  const msg = {
    wait: 'Sending your details.',
    ok: 'You are on the list. We will contact you soon.',
    bad: 'That did not send. Please try again, or send us a WhatsApp.'
  }[state]
  return (
    <form onSubmit={submit}>
      <fieldset>
        <legend>I drive a</legend>
        {Object.entries(RIDES).map(([k, [t]]) => (
          <label key={k} className="pill">
            <input
              type="radio"
              name="v"
              id={`v-${k}`}
              checked={ride === k}
              onChange={() => setRide(k)}
            />
            <span>{t}</span>
          </label>
        ))}
      </fieldset>
      <label htmlFor="d-name">
        Your name
        <input id="d-name" name="name" autoComplete="name" required />
      </label>
      <label htmlFor="d-phone">
        Phone number
        <input
          id="d-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+234 800 000 0000"
          required
        />
      </label>
      <label htmlFor="d-location">
        Area you cover
        <input
          id="d-location"
          name="location"
          placeholder="For example, Ikorodu"
          required
        />
      </label>
      <button className="btn dark" disabled={state === 'wait'}>
        {CONFIG.driverSignupUrl ? 'Sign up to drive' : 'Sign up on WhatsApp'}
      </button>
      <p role="status" className="msg">
        {state === 'chat' ? (
          <>
            WhatsApp should open with your details written. If it does not,{' '}
            <a href={link}>open the chat here</a>.
          </>
        ) : (
          msg
        )}
      </p>
    </form>
  )
}

export function Drive() {
  const [ride, setRide] = useState('van')
  return (
    <>
      <section className="ride green">
        <div className="in">
          <h1>What do you drive?</h1>
          <p className="lead" aria-live="polite">
            {RIDES[ride][1]}
          </p>
          <div className="picks" role="group" aria-label="Choose your vehicle">
            {Object.entries(RIDES).map(([k, [t]]) => (
              <button
                key={k}
                type="button"
                aria-pressed={ride === k}
                onClick={() => setRide(k)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div className="street">
          <Vehicle
            key={ride}
            kind={ride}
            className={ride}
            label={`A Korè ${RIDES[ride][0].toLowerCase()}`}
          />
          <div className="lane" aria-hidden="true">
            {Array.from({ length: 24 }, (_, i) => (
              <Accent key={i} />
            ))}
          </div>
        </div>
      </section>
      <section className="trip cream">
        <div className="in">
          <h2>How a trip works</h2>
          <ol>
            {TRIP.map(([t, p]) => (
              <li key={t}>
                <Accent />
                <h3>{t}</h3>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="pay gold">
        <div className="in">
          <h2>The price is worked out for you.</h2>
          <div className="sum">
            <p>
              <b>Distance</b>of the route
            </p>
            <i aria-hidden="true">+</i>
            <p>
              <b>Weight</b>of the load
            </p>
            <i aria-hidden="true">=</i>
            <p className="out">
              <b>Your trip</b>priced automatically
            </p>
          </div>
          <p className="lead">
            No bargaining at the roadside. You cover your own fuel, tolls and
            waiting time.
          </p>
        </div>
      </section>
      <section className="need green">
        <div className="in two">
          <div>
            <h2>If the buyer says no, it is not your loss.</h2>
            <p className="lead">
              You take the food back to the seller. Korè bears the cost.
            </p>
          </div>
          <div className="papers">
            <h3>Bring these</h3>
            <ul>
              <li>
                <Accent />
                Driver’s licence
              </li>
              <li>
                <Accent />
                Vehicle papers
              </li>
            </ul>
            <h3>Starting in</h3>
            <ul>
              <li>
                <Accent />
                Lagos
              </li>
              <li>
                <Accent />
                Ogun
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section id="signup" className="join gold">
        <div className="in two">
          <div>
            <h2>Bring your vehicle.</h2>
            <p className="lead">
              Send your details and we will contact you about your first trip.
            </p>
            <Vehicle kind={ride} className="mine" />
          </div>
          <SignUp ride={ride} setRide={setRide} />
        </div>
      </section>
      <section className="faq cream">
        <div className="in two">
          <div>
            <h2>Drivers ask.</h2>
            <p className="lead ask">Have another question?</p>
            <a className="btn dark" href={CONFIG.whatsapp}>
              Chat on WhatsApp
            </a>
          </div>
          <div>
            {ASK.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>
                  {q}
                  <Accent />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
