// Check the actual static files, including navigation and raw HTML links.
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chapters } from '../docs/.vitepress/navigation.mjs'

const out = fileURLToPath(new URL('../docs/.vitepress/dist/', import.meta.url))
const site = new URL(process.env.DOCS_BASE || '/', 'https://example.org')
const html = new Map()
const articles = chapters.flatMap(([, , ...items]) => items)
let references = 0

for (const [slug] of articles) {
  for (const prefix of ['docs/', 'en/docs/']) {
    const route = prefix + (slug === 'index' ? '' : slug + '.html')
    const raw = readFileSync(join(out, prefix, slug + '.html'), 'utf8')
    const lang = prefix.startsWith('en/') ? 'en' : 'zh-Hans'
    assert.ok(raw.includes('<html lang="' + lang + '"'), route)
    const siteTitle = lang === 'en' ? 'SelfMe Docs' : 'SelfMe 文档'
    assert.ok(raw.includes(' | ' + siteTitle + '</title>'), route + ' document title')
    const footer = raw.match(/<footer\b[^>]*class="VPDocFooter"[^>]*>([\s\S]*?)<\/footer>/)?.[1] || ''
    const edits = [...footer.matchAll(/<a\b[^>]*\bhref="([^"]+\/edit\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
    assert.equal(edits.length, 1, route + ' should have one edit link')
    assert.equal(edits[0][1], 'https://github.com/Q1D40/selfme-website/edit/main/docs/pages/' + prefix + slug + '.md', route)
    assert.equal(edits[0][2].replace(/<[^>]+>/g, '').trim(), lang === 'en' ? 'Edit on GitHub' : '在 GitHub 上编辑此页', route)
    assert.equal([...raw.matchAll(/<h1\b/g)].length, 1, route + ' article title')
    // A static visit must show the correct screenshots even before hydration.
    const source = readFileSync(join(out, '../../pages', prefix, slug + '.md'), 'utf8')
    const screenshots = [...source.matchAll(/<GuideShot image="([^"]+)"/g)].map(([, id]) =>
      new URL('guide-images/' + id + (lang === 'en' ? '-en' : '-zh') + '-light.webp', site).pathname
    )
    const rendered = [...raw.matchAll(/<img\b[^>]*\bsrc="([^"]+\.webp)"/g)].map(([, src]) => src)
    assert.deepEqual(rendered, screenshots, route + ' missing, misplaced or repeated screenshots')
    for (const language of ['zh-Hans', 'en']) {
      const target = (language === 'en' ? 'en/' : '') + route.replace(/^en\//, '')
      assert.ok(raw.includes('hreflang="' + language + '" href="https://selfme.ai/' + target + '"'), route)
    }
    html.set(route, { raw, ids: new Set([...raw.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])) })
  }
}

// The feature index is also a no-JavaScript route to every article and section.
for (const prefix of ['docs/', 'en/docs/']) {
  const { raw } = html.get(prefix)
  const index = raw.match(/<nav class="guide-index"[\s\S]*?<\/nav>/)?.[0]
  assert.ok(index, prefix + ' missing feature index')
  const actual = [...index.matchAll(/<a href="([^"]+)"/g)].map(([, href]) => href)
  const expected = []
  for (const [slug] of articles) {
    if (slug === 'index') continue
    const route = prefix + slug + '.html'
    const link = new URL(route, site).pathname
    expected.push(link)
    for (const [, id] of html.get(route).raw.matchAll(/<h[23] id="([^"]+)"/g)) {
      expected.push(link + '#' + id)
    }
  }
  assert.deepEqual(actual, expected, prefix + ' incomplete feature index')
}

for (const [route, { raw }] of html) {
  for (const [, href] of raw.matchAll(/\s(?:src|href)="([^"]+)"/g)) {
    const target = new URL(href, new URL(route, site))
    if (target.origin !== site.origin) continue
    const message = route + ' → ' + href
    assert.ok(target.pathname.startsWith(site.pathname), message)
    const relative = decodeURIComponent(target.pathname.slice(site.pathname.length))
    const file = !relative || relative.endsWith('/') ? relative + 'index.html' : relative
    assert.ok(statSync(join(out, file), { throwIfNoEntry: false })?.isFile(), message)
    if (target.hash) {
      const anchor = decodeURIComponent(target.hash.slice(1))
      if (relative === '' || relative === 'en/') {
        assert.ok(readFileSync(join(out, file), 'utf8').includes('id="' + anchor + '"'), message)
      } else {
        assert.ok(html.get(relative)?.ids.has(anchor), message)
      }
    }
    references++
  }
}
const notices = readFileSync(join(out, 'guide-notices.txt'), 'utf8')
for (const item of ['MIT License', 'Q1D40', 'vitepress', 'minisearch', '@vue/runtime-dom']) {
  assert.ok(notices.includes(item), 'Missing attribution for ' + item)
}
console.log('Verified ' + html.size + ' pages and ' + references + ' local references.')
