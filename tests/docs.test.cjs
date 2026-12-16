const test = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync, readdirSync } = require('node:fs')
const { join } = require('node:path')

const pages = join(__dirname, '../docs/pages')
const locales = ['docs', 'en/docs']
const read = (lang, slug) => readFileSync(join(pages, lang, slug + '.md'), 'utf8')

test('两种语言均可从目录访问每一篇文档，切换语言保留小节', async () => {
  const { chapters } = await import('../docs/.vitepress/navigation.mjs')
  const slugs = chapters.flatMap(([, , ...items]) => items.map(([slug]) => slug))
  assert.equal(new Set(slugs).size, slugs.length)
  for (const lang of locales) {
    const actual = readdirSync(join(pages, lang)).filter(file => file.endsWith('.md'))
    assert.deepEqual(actual.sort(), slugs.map(slug => slug + '.md').sort())
  }

  for (const slug of slugs) {
    const [zh, en] = locales.map(lang => {
      const article = read(lang, slug)
      assert.equal(article.match(/^# .+/gm)?.length, 1, lang + '/' + slug)
      assert.match(article, /^---\ndescription: ".+"\n(?:titleTemplate: false\n)?---/)
      if (lang === 'en/docs') assert.doesNotMatch(article, /\p{Script=Han}/u, slug)
      const sections = [...article.matchAll(/^##+ .+ \{#([a-z0-9-]+)\}$/gm)].map(m => m[1])
      assert.ok(sections.length > 0, slug)
      assert.equal(new Set(sections).size, article.match(/^##+ /gm)?.length, slug)
      return sections
    })
    assert.deepEqual(zh, en, slug)
  }
})

test('中英文步骤图一致，每个操作独立取图，主题资源完整且尺寸准确', () => {
  const images = new Set()
  const dir = join(pages, 'public/guide-images')
  for (const file of readdirSync(join(pages, 'docs')).filter(f => f.endsWith('.md'))) {
    const [zh, en] = locales.map(lang => {
      const article = read(lang, file.slice(0, -3))
      const shots = [...article.matchAll(/<GuideShot image="([a-z-]+)" alt="[^"]+" width="(\d+)" height="(\d+)"/g)]
      assert.equal(shots.length, (article.match(/<GuideShot\b/g) || []).length, file)
      const figures = [...article.matchAll(/<Guide(Shot|Route|Index)\b(?: image="([^"]+)")?/g)].map(m => m[2] || m[1])
      assert.ok(figures.length > 0, file)
      for (const [, name, width, height] of shots) {
        for (const theme of ['light', 'dark']) {
          const path = [name, lang === 'docs' ? 'zh' : 'en', theme].join('-') + '.webp'
          assert.ok(!images.has(path), 'Duplicate figure ' + path)
          images.add(path)
          const bytes = readFileSync(join(dir, path))
          // Lossless WebP stores width − 1 and height − 1 in consecutive 14-bit fields.
          assert.equal(bytes.toString('ascii', 12, 16), 'VP8L', path)
          const size = bytes.readUInt32LE(21)
          assert.equal(1 + (size & 0x3fff), Number(width), path)
          assert.equal(1 + ((size >>> 14) & 0x3fff), Number(height), path)
        }
      }
      return figures
    })
    assert.deepEqual(zh, en, file)
  }
  const available = readdirSync(dir).filter(f => f.endsWith('.webp'))
  assert.deepEqual(available.sort(), [...images].sort())
})

test('切换中英文后，正文里的手册入口和跨章引用仍指向相同的操作', () => {
  for (const file of readdirSync(join(pages, 'docs')).filter(f => f.endsWith('.md'))) {
    const [zh, en] = locales.map(lang => {
      const article = read(lang, file.slice(0, -3))
      const links = [...article.matchAll(/(?:\]\(|<a href=")((?:\.\/|#)[^")\s]+)/g)]
      return new Set(links.map(([, path]) => path))
    })
    assert.deepEqual(zh, en, file)
  }
})
