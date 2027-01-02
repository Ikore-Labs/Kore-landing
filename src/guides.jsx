import { Accent, Crop } from './art.jsx'
import { JOIN, LAUNCHED } from './launch.jsx'
import { A } from './route.jsx'

// Pages for people who arrive from a search: how it works, selling, buying and questions.
export const GUIDES = {
  'how-it-works': {
    h: 'How Korè works.',
    p: 'Order fresh food from Nigerian farms in five steps: pick, mix, pay, watch and check.',
    crop: 'tomato'
  },
  sell: {
    h: 'Sell your farm produce online.',
    p: 'Korè connects farmers, wholesalers and traders in Nigeria with the homes, restaurants and shops that want fresh food.',
    crop: 'pineapple',
    facts: [
      'What to know before you sell.',
      [
        [
          'What it costs',
          'Joining is free. You pay a small commission, and only on completed orders.'
        ],
        [
          'Your price',
          'You choose the price and the smallest order you will accept.'
        ],
        [
          'Freshness labels',
          'Mark every listing Fresh, Normal, Urgent or Clearance, so buyers know what to expect.'
        ],
        [
          'Small or bulk',
          'Sell to households in small amounts, to businesses in bulk, or to both.'
        ],
        [
          'Verification',
          'We may ask for a valid ID, your business registration and any product licences before your listings go public.'
        ]
      ]
    ]
  },
  buy: {
    h: 'Buy fresh food straight from the farm.',
    p: 'For homes, restaurants, hotels and shops in Nigeria. Fill one cart from several farms and follow it to your gate.',
    crop: 'tomato',
    facts: [
      'What to know before you buy.',
      [
        [
          'What it costs',
          'Browsing is free. You see the food price, delivery fee and platform fee before you pay.'
        ],
        [
          'Any quantity',
          'Buy a little for your home, or switch to Bulk for your business.'
        ],
        [
          'How fresh it is',
          'Every listing carries a label from the supplier: Fresh, Normal, Urgent or Clearance.'
        ],
        ['How you pay', 'Pay online through Paystack.'],
        ['Where we start', 'Lagos and Ogun. More areas will follow.']
      ]
    ]
  },
  areas: {
    h: 'Fresh farm food in Lagos and Ogun.',
    p: LAUNCHED
      ? 'Korè delivers in Lagos and Ogun. More areas will follow.'
      : 'Korè opens in Lagos and Ogun first. More areas will follow.',
    crop: 'pineapple',
    facts: [
      'What to know about delivery.',
      [
        ['Where we start', 'Lagos and Ogun.'],
        [
          'Somewhere else?',
          LAUNCHED
            ? 'More areas will follow. Message us on WhatsApp and tell us where you are.'
            : 'Join the waitlist with your town or area. We will tell you the moment Korè opens there.'
        ],
        ['How long it takes', 'Get your food within 24 to 48 hours.'],
        [
          'What delivery costs',
          'You see the delivery fee and platform fee before you pay.'
        ],
        [
          'Where your order is',
          'Follow it live on the map, from the farm road to your gate.'
        ]
      ]
    ]
  },
  faq: {
    h: 'Questions about Korè.',
    p: 'Straight answers on buying, selling, prices and delivery.',
    crop: 'pineapple'
  }
}

export const Intro = ({ page, join }) => (
  <section className="open green">
    <div className="in two">
      <div>
        <h1>{GUIDES[page].h}</h1>
        <p className="lead">{GUIDES[page].p}</p>
        {join && (
          <div className="row">
            <A className="btn" to={JOIN.to} onClick={join}>
              {JOIN.text}
            </A>
          </div>
        )}
      </div>
      <Crop name={GUIDES[page].crop} />
    </div>
  </section>
)

export function Facts({ page }) {
  const [title, list] = GUIDES[page].facts
  return (
    <section className="why white">
      <div className="in two">
        <div>
          <h2>{title}</h2>
          <A className="btn dark more" to="faq">
            More questions
          </A>
        </div>
        <dl>
          {list.map(([t, p]) => (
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
  )
}

export const Missing = () => (
  <section className="open green">
    <div className="in two">
      <div>
        <h1>This page is not here.</h1>
        <p className="lead">
          The link may be old or mistyped. The food is still fresh, though.
        </p>
        <div className="row">
          <A className="btn" to="">
            Go to the home page
          </A>
          <A className="btn line" to="faq">
            Read the questions
          </A>
        </div>
      </div>
      <Crop name="tomato" />
    </div>
  </section>
)
