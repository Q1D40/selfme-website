// VitePress empties its output before a production build. Add only public site
// assets to that directory, so the preview and Pages serve the same files.
import { copyFile, mkdir, writeFile, readFile, readdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chapters } from '../docs/.vitepress/navigation.mjs'

const base = process.env.DOCS_BASE || '/'
const root = fileURLToPath(new URL('../', import.meta.url))
const out = join(root, 'docs/.vitepress/dist')
const files = [
  'index.html',
  'en/index.html',
  'styles/main.css',
  'styles/player.css',
  'styles/awaken.css',
  'scripts/awaken.js',
  'scripts/main.js',
  'scripts/player.js',
  'scripts/downloads.js',
  'scripts/release.js',
  'scripts/release-model.js',
  'LICENSE',
  'TRADEMARK.md',
  'THIRD_PARTY.md',
  'PRIVACY.md',
  'robots.txt',
  '.nojekyll'
]
if (base === '/') files.push('CNAME')
for (const file of files) {
  await mkdir(dirname(join(out, file)), { recursive: true })
  await copyFile(join(root, file), join(out, file))
}
// Asset sources, prompts and hidden files have no place in the public output.
for (const folder of ['assets', 'assets/landing', 'assets/landing/tools']) {
  await mkdir(join(out, folder), { recursive: true })
  const entries = await readdir(join(root, folder), { withFileTypes: true })
  for (const { name } of entries.filter((entry) => entry.isFile())) {
    if (!/^[a-z0-9-]+\.(?:webp|svg|ico|png|mp4|webm|vtt)$/.test(name) || name.includes('-source.')) continue
    await copyFile(join(root, folder, name), join(out, folder, name))
  }
}

const pages = ['', 'en/'].flatMap((prefix) => [
  prefix,
  ...chapters.flatMap(([, , ...articles]) =>
    articles.map(([name]) => prefix + 'docs/' + (name === 'index' ? '' : name + '.html'))
  )
])
const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map((page) => '  <url><loc>https://selfme.ai/' + page + '</loc></url>'),
  '</urlset>',
  ''
]
await writeFile(join(out, 'sitemap.xml'), xml.join('\n'))
const missing = await readFile(join(root, '404.html'), 'utf8')
await writeFile(join(out, '404.html'), missing.replaceAll('href="/', 'href="' + base))
