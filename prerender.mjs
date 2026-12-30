// Writes every page's finished text and search details into its own HTML file at build time,
// so Google, WhatsApp previews and slow phones see content before React loads.
import fs from 'node:fs'

const { render, head, SITE, TITLES } = await import('./.ssr/entry-server.js')
const html = fs.readFileSync('dist/index.html', 'utf8')
const HEAD = /<!--head-->[\s\S]*<!--\/head-->/
if (!html.includes('<!--app-->') || !HEAD.test(html))
  throw new Error('Placeholder missing in index.html')

const write = (page, file) =>
  fs.writeFileSync(
    file,
    html
      .replace(HEAD, () => head(page))
      .replace('<!--app-->', () => render(page))
  )

const pages = Object.keys(TITLES)
for (const page of pages) {
  if (page) fs.mkdirSync(`dist/${page}`, { recursive: true })
  write(page, page ? `dist/${page}/index.html` : 'dist/index.html')
}
// Vercel sends this, with a real "not found" status, for any address that does not exist.
write('missing', 'dist/404.html')

const urls = pages.map((p) => `<url><loc>${SITE}/${p}</loc></url>`).join('\n')
fs.writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
)
fs.rmSync('.ssr', { recursive: true, force: true })
console.log('Wrote', pages.length, 'pages, a 404 page and a sitemap')
