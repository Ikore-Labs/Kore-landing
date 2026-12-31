import { LAUNCHED } from './route.jsx'

// Shown on /faq only. Helps people, and search engines, who type the name without the accent.
export const ABOUT = [
  [
    'What is Korè?',
    'Korè is a Nigerian online marketplace for fresh farm produce. It connects farmers, wholesalers and traders with households, restaurants and shops.'
  ],
  [
    'Is it Korè or Kore?',
    'Both will get you here. Our name is Korè, many people type Kore, and our website is kore.ng.'
  ],
  [
    'Who runs Korè?',
    'IKORE LABS LTD, a company registered in Nigeria (RC 9614851). It was founded by Toluwanimi Davis Timothy and Samuel Ayomide.'
  ]
]

export const FAQ = [
  [
    'When can I use Korè?',
    LAUNCHED
      ? 'Now, in Lagos and Ogun. More areas will follow.'
      : 'The app is built. We start in Lagos and Ogun. Join the waitlist and we will tell you the moment your area opens.'
  ],
  ...(LAUNCHED
    ? [
        [
          'Do I have to download the app?',
          'No. You can buy and sell in your browser, on a phone or a computer. Download the app if you want Korè on your home screen.'
        ]
      ]
    : []),
  [
    'What does it cost?',
    'Joining and browsing is free. Buyers see the food price, delivery fee and platform fee before they pay. Sellers pay a small commission, and only on completed orders.'
  ],
  [
    'How do I know the food is fresh?',
    'Every listing carries a freshness label from the supplier: Fresh, Normal, Urgent or Clearance. And you check the food yourself before you share your delivery code.'
  ],
  [
    'Can I buy small quantities?',
    'Yes. Households buy in small amounts and businesses buy in bulk, in the same app. Sellers can serve both.'
  ],
  [
    'What if there is a problem?',
    'Do not share your code. Report it in the app with photos and our team will handle it. The seller cannot withdraw the money while it is being sorted out, and a disputed order can be refunded.'
  ],
  [
    'When do sellers get paid?',
    'You see each payment straight away. You can withdraw it to your bank account once the buyer has checked the food and confirmed delivery.'
  ]
]
