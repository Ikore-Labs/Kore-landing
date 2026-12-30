import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { TITLES } from './route.jsx'
import { SITE, head } from './seo.js'

export { SITE, TITLES, head }
export const render = (page) => renderToString(<App page={page} />)
