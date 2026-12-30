// Writes every page's finished text into its own HTML file at build time,
// so Google, WhatsApp previews and slow phones see content before React loads.
import fs from 'node:fs';

const { render, TITLES } = await import('./.ssr/entry-server.js');
const html = fs.readFileSync('dist/index.html', 'utf8');
if (!html.includes('<!--app-->')) throw new Error('Placeholder missing in index.html');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

for (const [page, [title, text]] of Object.entries(TITLES)) {
  let out = html;
  if (page) {
    const swap = (re, v) => { if (!re.test(out)) throw new Error(`Tag missing: ${re}`); out = out.replace(re, (_, a) => a + v); };
    swap(/(<title>)[^<]*/, esc(title));
    swap(/(name="description" content=")[^"]*/, esc(text));
    swap(/(property="og:title" content=")[^"]*/, esc(title));
    swap(/(property="og:description" content=")[^"]*/, esc(text));
    swap(/(rel="canonical" href="https:\/\/kore\.ng\/)/, page);
    swap(/(property="og:url" content="https:\/\/kore\.ng\/)/, page);
    fs.mkdirSync(`dist/${page}`, { recursive: true });
  }
  out = out.replace('<!--app-->', () => render(page));
  fs.writeFileSync(page ? `dist/${page}/index.html` : 'dist/index.html', out);
}
const urls = Object.keys(TITLES).map((p) => `<url><loc>https://kore.ng/${p}</loc></url>`).join('');
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
fs.rmSync('.ssr', { recursive: true, force: true });
console.log('Wrote', Object.keys(TITLES).length, 'pages and a sitemap');
