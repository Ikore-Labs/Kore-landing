import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { TITLES } from './route.jsx'

export { TITLES }
export const render = (page) => renderToString(<App page={page} />)
