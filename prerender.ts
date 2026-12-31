// Runs inside `vite build`. Writes every page's finished text and search details into its own HTML file,
// so Google, WhatsApp previews and slow phones see content before React loads.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, type Plugin, type ResolvedConfig } from 'vite'

type Site = {
  CONFIG: { launched: boolean; apps: Record<string, Record<string, string>> }
  SITE: string
  TITLES: Record<string, unknown>
  head: (page: string) => string
  render: (page: string) => string
}

const HEAD = /<!--head-->[\s\S]*<!--\/head-->/

// Stops a launch build if any app link is missing, so no one lands on a dead button.
const checkLinks = ({ launched, apps }: Site['CONFIG']) => {
  if (!launched) return
  const gaps = Object.entries(apps).flatMap(([app, ways]) =>
    Object.entries(ways)
      .filter(([, url]) => !/^https:\/\//.test(url))
      .map(([way]) => `apps.${app}.${way}`)
  )
  if (gaps.length)
    throw new Error(
      `Not ready to launch. Add these links in src/config.js: ${gaps.join(', ')}`
    )
}

export function prerender(): Plugin {
  let config: ResolvedConfig
  let failed = false
  return {
    name: 'kore-prerender',
    apply: 'build',
    configResolved(resolved) {
      config = resolved
    },
    buildEnd(error) {
      failed = Boolean(error)
    },
    async closeBundle() {
      // The second build below loads this plugin too, so it stops here for that one.
      if (failed || config.build.ssr) return
      const out = path.resolve(config.root, config.build.outDir)
      const temp = path.resolve(config.root, '.ssr')
      try {
        await build({
          root: config.root,
          mode: config.mode,
          logLevel: 'warn',
          build: {
            ssr: 'src/entry-server.jsx',
            outDir: temp,
            copyPublicDir: false
          }
        })
        const site: Site = await import(
          pathToFileURL(path.join(temp, 'entry-server.js')).href
        )
        checkLinks(site.CONFIG)

        const html = fs.readFileSync(path.join(out, 'index.html'), 'utf8')
        if (!html.includes('<!--app-->') || !HEAD.test(html))
          throw new Error('Placeholder missing in index.html')
        const write = (page: string, file: string) => {
          const target = path.join(out, file)
          fs.mkdirSync(path.dirname(target), { recursive: true })
          fs.writeFileSync(
            target,
            html
              .replace(HEAD, () => site.head(page))
              .replace('<!--app-->', () => site.render(page))
          )
        }

        const pages = Object.keys(site.TITLES)
        for (const page of pages) write(page, path.join(page, 'index.html'))
        // Vercel sends this, with a real "not found" status, for any address that does not exist.
        write('missing', '404.html')

        const urls = pages
          .map((page) => `<url><loc>${site.SITE}/${page}</loc></url>`)
          .join('\n')
        fs.writeFileSync(
          path.join(out, 'sitemap.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
        )
        console.log(`Wrote ${pages.length} pages, a 404 page and a sitemap`)
      } finally {
        fs.rmSync(temp, { recursive: true, force: true })
      }
    }
  }
}
