import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { CONFIG } from './config.js'
import { TITLES } from './route.jsx'
import { SITE, head } from './seo.js'

export { CONFIG, SITE, TITLES, head }
export const render = (page) => renderToString(<App page={page} />)
