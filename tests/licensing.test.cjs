const test = require('node:test');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { readFileSync, readdirSync, statSync } = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = name => readFileSync(path.join(root, name), 'utf8');

test('官网单独检出后保留标准 MIT 条款，品牌与外部资源另列', () => {
  const [title, attribution, ...terms] = read('LICENSE').trim().split(/\r?\n\s*\r?\n/);
  assert.equal(title, 'MIT License');
  assert.match(attribution, /^Copyright \(c\) \d{4} .+/);
  const hash = createHash('sha256').update(terms.join(' ').replace(/\s+/g, ' ')).digest('hex');
  assert.equal(hash, 'fe2a9817987f862eaced948f0468c7f51d2fedfc48c5c505b246a49a3870e9a5');
  const readme = read('README.md');
  for (const file of ['LICENSE', 'TRADEMARK.md', 'THIRD_PARTY.md']) {
    assert.ok(readme.includes('](./' + file + ')'));
    assert.ok(read(file).trim());
  }
  assert.ok(read('TRADEMARK.md').includes('](./LICENSE)'));
  const notices = read('THIRD_PARTY.md');
  for (const file of readdirSync(path.join(root, 'assets'))) {
    if (/\.(?:png|ico|svg)$/.test(file)) assert.ok(notices.includes('assets/' + file), file);
  }
  for (const name of ['assets/icons.svg', 'GitHub', 'assets/landing/tools/', 'Lucide Icons', 'Cole Bemis']) {
    assert.ok(notices.includes(name), name);
  }
});

test('中英文官网在域名根目录及仓库子路径均指向同一许可文件', () => {
  assert.ok(statSync(path.join(root, '.nojekyll')).isFile());
  for (const page of ['index.html', 'en/index.html']) {
    const links = [...read(page).matchAll(/<link\b[^>]*rel="license"[^>]*>/g)];
    assert.equal(links.length, 1, page);
    const href = links[0][0].match(/\bhref="([^"]+)"/)?.[1];
    for (const base of ['https://example.org/', 'https://example.org/site/']) {
      assert.equal(new URL(href, base + page).href, base + 'LICENSE', page);
    }
  }
});
