import { CONFIG } from './config.js'
import { ABOUT, FAQ } from './faq.js'
import { ASK } from './drive.jsx'
import { FOLK } from './pages.jsx'
import { TITLES, titleOf } from './route.jsx'

// What search engines and link previews read. The build writes it into every page.
// kore.ng redirects to www.kore.ng, so www is the address search engines should keep.
export const SITE = 'https://www.kore.ng'
const NAMES = ['Kore', 'Korè Nigeria', 'Kore Nigeria', 'Kore Agric', 'kore.ng']
const ORG = `${SITE}/#organization`
const WEB = `${SITE}/#website`
const urlOf = (page) => `${SITE}/${page}`
const CRUMB = {
  'how-it-works': 'How it works',
  sell: 'Sell on Korè',
  buy: 'Buy on Korè',
  areas: 'Where we deliver',
  faq: 'Questions',
  drive: 'Drive with Korè',
  story: 'Our story',
  team: 'Team',
  privacy: 'Privacy policy',
  terms: 'Terms and conditions',
  get: 'Get the app'
}

const organization = () => ({
  '@type': 'Organization',
  '@id': ORG,
  name: 'Korè',
  alternateName: [...NAMES, 'IKORE LABS'],
  legalName: 'IKORE LABS LTD',
  url: `${SITE}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE}/android-chrome-512x512.png`,
    width: 512,
    height: 512
  },
  image: `${SITE}/og-image.jpg`,
  description:
    'Korè is a Nigerian online marketplace for fresh farm produce. It connects farmers, wholesalers and traders with households, restaurants and shops.',
  foundingDate: '2026',
  email: CONFIG.email,
  telephone: '+2349021204151',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '65, BQ Soweto UCH',
    addressLocality: 'Ibadan',
    addressRegion: 'Oyo State',
    addressCountry: 'NG'
  },
  identifier: {
    '@type': 'PropertyValue',
    propertyID: 'CAC RC Number',
    value: '9614851'
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: CONFIG.email,
    telephone: '+2349021204151',
    url: CONFIG.whatsapp,
    areaServed: 'NG'
  },
  areaServed: { '@type': 'Country', name: 'Nigeria' },
  founder: FOLK.filter((f) => f.r.startsWith('Co-founder')).map((f) => ({
    '@id': personId(f)
  })),
  sameAs: Object.values(CONFIG.social)
})

const personId = (f) => `${SITE}/team#${f.i.replace('.webp', '')}`
const people = () =>
  FOLK.map((f) => ({
    '@type': 'Person',
    '@id': personId(f),
    name: f.n,
    jobTitle: f.r,
    image: `${SITE}/img/${f.i}`,
    url: urlOf('team'),
    worksFor: { '@id': ORG },
    sameAs: f.l.map(([, u]) => u).filter((u) => u.startsWith('https://'))
  }))

const questions = (list) =>
  list.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a }
  }))
const QUESTIONS = { faq: [...ABOUT, ...FAQ], drive: ASK }
const KIND = { story: 'AboutPage', team: 'AboutPage' }

export function graph(page) {
  const [title, text] = TITLES[page]
  const url = urlOf(page)
  const list = QUESTIONS[page]
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization(),
      ...people(),
      {
        '@type': 'WebSite',
        '@id': WEB,
        url: `${SITE}/`,
        name: 'Korè',
        alternateName: NAMES,
        inLanguage: 'en-NG',
        publisher: { '@id': ORG }
      },
      {
        '@type': list ? ['WebPage', 'FAQPage'] : KIND[page] || 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description: text,
        inLanguage: 'en-NG',
        isPartOf: { '@id': WEB },
        about: { '@id': ORG },
        ...(list && { mainEntity: questions(list) }),
        ...(page && { breadcrumb: { '@id': `${url}#breadcrumb` } })
      },
      ...(page
        ? [
            {
              '@type': 'BreadcrumbList',
              '@id': `${url}#breadcrumb`,
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Korè',
                  item: `${SITE}/`
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: CRUMB[page],
                  item: url
                }
              ]
            }
          ]
        : [])
    ]
  }
}

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function head(page) {
  const [title, text] = titleOf(page)
  if (!(page in TITLES))
    return `<title>${esc(title)}</title>\n<meta name="robots" content="noindex">`
  const t = esc(title)
  const d = esc(text)
  const json = JSON.stringify(graph(page)).replace(/</g, '\\u003c')
  return `<title>${t}</title>
<meta name="description" content="${d}">
<link rel="canonical" href="${urlOf(page)}">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
<meta property="og:type" content="website">
<meta property="og:locale" content="en_NG">
<meta property="og:site_name" content="Korè">
<meta property="og:url" content="${urlOf(page)}">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:image" content="${SITE}/og-image.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Korè. A farmer in a green field at sunrise, using a tablet.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@koreagric">
<meta name="twitter:title" content="${t}">
<meta name="twitter:description" content="${d}">
<meta name="twitter:image" content="${SITE}/og-image.jpg">
<script type="application/ld+json">${json}</script>`
}
