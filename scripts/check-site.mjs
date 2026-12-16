// Test the artifact as a static host would serve it, including directory URLs.
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chapters } from '../docs/.vitepress/navigation.mjs'

const out = fileURLToPath(new URL('../docs/.vitepress/dist/', import.meta.url))
const site = new URL(process.env.DOCS_BASE || '/', 'https://example.org')
const publicRoot = 'https://selfme.ai/'
const read = (file) => readFileSync(join(out, file), 'utf8')
const sitemap = new Set([...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]))
let count = 0

function check(from, href) {
  const target = new URL(href, new URL(from, site))
  if (target.origin !== site.origin) return
  const context = from + ' → ' + href
  assert.ok(target.pathname.startsWith(site.pathname), context)
  const path = decodeURIComponent(target.pathname.slice(site.pathname.length))
  const file = !path || path.endsWith('/') ? path + 'index.html' : path
  assert.ok(!file.split(/[\\/]/).includes('..'), context)
  assert.ok(statSync(join(out, file), { throwIfNoEntry: false })?.isFile(), context)
  if (target.hash) {
    const id = decodeURIComponent(target.hash.slice(1))
    assert.ok(read(file).includes('id="' + id + '"'), context)
  }
  count++
}

for (const file of ['index.html', 'en/index.html', '404.html']) {
  const html = read(file)
  if (file !== '404.html') {
    const locale = file.startsWith('en/') ? 'en/' : ''
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const target = new URL(href, new URL(file, site))
      if (target.origin !== site.origin) continue
      const path = target.pathname.slice(site.pathname.length)
      if (/^(en\/)?docs\//.test(path)) assert.ok(path.startsWith(locale + 'docs/'), file + ' → ' + href)
    }
  }
  for (const [, value] of html.matchAll(/\s(?:href|src|srcset)="([^"]+)"/g)) check(file, value)
  if (file === '404.html') continue
  const metadata = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1])
  const share = html.match(/property="og:image" content="([^"]+)"/)[1]
  for (const url of [share, metadata.screenshot]) {
    assert.ok(url.startsWith(publicRoot), url)
    check('', url.slice(publicRoot.length))
  }
}
for (const [, path] of read('styles/main.css').matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
  check('styles/main.css', path)
}

const articles = chapters.flatMap(([, , ...items]) => items)
for (const prefix of ['', 'en/']) {
  assert.ok(sitemap.has(publicRoot + prefix))
  const home = site.pathname + prefix
  for (const [slug] of articles) {
    const article = prefix + 'docs/' + (slug === 'index' ? '' : slug + '.html')
    assert.ok(sitemap.has(publicRoot + article), article)
    const html = read(prefix + 'docs/' + slug + '.html')
    for (const href of [home, home + '#download']) {
      assert.ok(html.includes('href="' + href + '" target="_self"'), article + ' → ' + href)
    }
  }
}
assert.equal(sitemap.size, (articles.length + 1) * 2)
console.log('Verified ' + count + ' site references and ' + sitemap.size + ' sitemap entries.')
