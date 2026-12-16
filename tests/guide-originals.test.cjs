const test = require('node:test')
const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const { readdirSync, readFileSync } = require('node:fs')
const { join, resolve } = require('node:path')

const root = join(__dirname, '..')
const pages = join(root, 'docs/pages')
const files = (dir, pattern) => readdirSync(dir, { recursive: true })
  .filter(path => pattern.test(path)).map(path => join(dir, path))
const raster = /\.(?:webp|png|jpe?g|gif|avif)$/i
const sources = [
  {
    name: 'Website',
    articles: [join(root, 'index.html'), join(root, 'en/index.html'), ...files(join(root, 'assets'), /\.html$/)],
    images: files(join(root, 'assets'), raster)
  },
  {
    name: 'Handbook',
    articles: files(pages, /\.md$/),
    images: files(join(pages, 'public'), raster)
  }
]

// A standalone website checkout should never need access to another repository.
if (process.env.SELFME_APP_DIR) {
  const app = resolve(process.env.SELFME_APP_DIR)
  sources.push({
    name: 'App README',
    articles: ['README.md', 'README.zh-CN.md'].map(file => join(app, file)),
    images: files(join(app, '.github/images'), raster)
  })
}

test('独立配图 · ' + sources.map(s => s.name).join(' / '), () => {
  const seen = new Map()
  for (const { name, images } of sources) {
    for (const file of images) {
      const hash = createHash('sha256').update(readFileSync(file)).digest('hex')
      const other = seen.get(hash)
      if (other && (other.name !== name || name === 'Handbook')) {
        assert.fail('Repeated image in ' + other.file + ' and ' + file)
      }
      seen.set(hash, { name, file })
    }
  }
})

// Catch copied prose even when typography, links or line breaks change.
// The choice of examples and visually similar compositions still need editorial review.
test('独立正文 · ' + sources.map(s => s.name).join(' / '), () => {
  const seen = new Map()
  for (const { name, articles } of sources) {
    for (const file of articles) {
      const text = readFileSync(file, 'utf8')
        .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
        .replace(/\balt="([^"]+)"/g, '>$1<')
        .replace(/<[^>]+>/g, '')
        .replace(/\]\([^)]+\)/g, ']')
        .normalize('NFKC').toLowerCase().replace(/[^\p{Letter}\p{Number}]/gu, '')
      for (let i = 0; i + 32 <= text.length; i++) {
        const length = /\p{Script=Han}/u.test(text[i]) ? 32 : 90
        const excerpt = text.slice(i, i + length)
        if (excerpt.length < length) continue
        const other = seen.get(excerpt)
        if (other && other.name !== name) {
          assert.fail('Repeated passage in ' + other.file + ' and ' + file + '\n' + excerpt)
        }
        seen.set(excerpt, { name, file })
      }
    }
  }
})
