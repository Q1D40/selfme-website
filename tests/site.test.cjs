const test = require('node:test')
const assert = require('node:assert/strict')
const { readdirSync, readFileSync, statSync } = require('node:fs')
const { join } = require('node:path')
const { Script } = require('node:vm')

const root = join(__dirname, '..')

test('首页与演示的本地链接、资源和页内定位在仓库子路径下可用', () => {
  const base = new URL('https://example.org/site/')
  // Follow only pages linked by the site, leaving unrelated local HTML alone.
  const pages = new Set(['index.html', 'en/index.html'])
  for (const page of pages) {
    const url = new URL(page, base)
    const html = readFileSync(join(root, page), 'utf8')
    const ids = new Set([...html.matchAll(/\sid=["']([^"']+)["']/gi)].map((match) => match[1]))
    for (const [, value] of html.matchAll(/\s(?:src|srcset|href)=["']([^"']+)["']/gi)) {
      const target = new URL(value, url)
      if (target.origin !== base.origin) continue
      const context = page + ' → ' + value
      assert.ok(target.pathname.startsWith(base.pathname), context)
      const relative = decodeURIComponent(target.pathname.slice(base.pathname.length))
      if (/^(en\/)?docs\//.test(relative)) {
        const source = relative.replace(/\/$/, '/index').replace(/\.html$/, '')
        assert.ok(statSync(join(root, 'docs/pages', source + '.md'), { throwIfNoEntry: false })?.isFile(), context)
        continue
      }
      const file = !relative || relative.endsWith('/') ? relative + 'index.html' : relative
      assert.ok(!file.split(/[\\/]/).includes('..'), context)
      assert.ok(statSync(join(root, file), { throwIfNoEntry: false })?.isFile(), context)
      if (file.endsWith('.html')) pages.add(file)
      if (target.pathname === url.pathname && target.hash) {
        assert.ok(ids.has(decodeURIComponent(target.hash.slice(1))), context)
      }
    }
  }
})

test('官网脚本可解析，无需运行下载或访问第三方服务', () => {
  for (const name of readdirSync(join(root, 'scripts'))) {
    if (!name.endsWith('.js')) continue
    const file = join(root, 'scripts', name)
    new Script(readFileSync(file, 'utf8'), { filename: name })
  }
})

const read = (page) => readFileSync(join(root, page), 'utf8')
const home = [read('index.html'), read('en/index.html')]

test('双语首页的独立地址、分享卡片和隐私说明', () => {
  const langs = ['zh-Hans', 'en']
  const base = 'https://selfme.ai/'
  for (const [i, page] of home.entries()) {
    const locale = langs[i]
    const url = base + (i ? 'en/' : '')
    assert.ok(page.includes('lang="' + locale + '"'))
    assert.equal(page.match(/<h1\b/g)?.length, 1)
    assert.match(page, /<title>SelfMe/)
    assert.ok(page.includes('rel="canonical" href="' + url + '"'))
    assert.ok(page.includes('property="og:url" content="' + url + '"'))
    assert.ok(page.includes('hreflang="en" href="' + base + 'en/"'))
    assert.ok(page.includes('hreflang="zh-Hans" href="' + base + '"'))
    const social = page.match(/property="og:image" content="([^"]+)"/)[1]
    assert.ok(social.endsWith('/share-' + (i ? 'en' : 'zh') + '.png'))
    assert.ok(page.includes('name="twitter:image" content="' + social + '"'))
    const png = readFileSync(join(root, new URL(social).pathname))
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630])
    assert.ok(read('PRIVACY.md').includes(i ? 'sample data' : '演示数据'))
    assert.ok(page.includes('© 2026 SelfMe'))
    assert.ok(page.includes('https://github.com/Q1D40/selfme/releases'))
    assert.ok(page.includes('https://github.com/Q1D40/selfme-website'))
    assert.ok(!page.includes('iframe'))
    assert.doesNotMatch(page, /<(?:script|img|source)\b[^>]*\bsrc(?:set)?="https?:/i)
  }
})
test('语言选择可直接访问两种语言，当前语言有明确标记', () => {
  for (const [i, page] of home.entries()) {
    const menu = page.match(/<details class="language">([\s\S]*?)<\/details>/)[1]
    assert.match(menu, /<summary aria-label="[^"]+">/)
    const options = [...menu.matchAll(/<a\s+href="([^"]+)"\s+hreflang="([^"]+)"([^>]*)>/g)]
    assert.deepEqual(
      options.map((option) => option[2]),
      ['zh-Hans', 'en']
    )
    assert.equal(options[i][1], './')
    assert.match(options[i][3], /aria-current="page"/)
    assert.equal(options[1 - i][1], i ? '../' : 'en/')
    assert.doesNotMatch(options[1 - i][3], /aria-current/)
  }
})
const attributes = (page, name) => Array.from(page.matchAll(new RegExp('\\s' + name + '="([^"]*)"', 'g')), (m) => m[1])
test('跨语言控件、功能入口和本地媒体一一对应', () => {
  for (const attr of ['id', 'aria-controls', 'data-detail', 'src', 'srcset']) {
    const normalize = (page) => attributes(page, attr).map((v) => v.replace(/^\.\.\//, '').replace(/-(en|zh)\./g, '-LANG.'))
    assert.deepEqual(normalize(home[0]), normalize(home[1]))
  }
  for (const page of home) {
    const ids = attributes(page, 'id')
    assert.equal(ids.length, new Set(ids).size)
    for (const attr of ['aria-controls', 'aria-labelledby', 'aria-describedby']) {
      for (const id of attributes(page, attr)) assert.ok(ids.includes(id), id)
    }
    assert.equal(attributes(page, 'srcset').filter((a) => a.includes('landing/view-')).length, 1)
    assert.deepEqual(attributes(page, 'data-detail'), ['outline', 'context', 'decisions', 'collaboration'])
    assert.equal(attributes(page, 'src').filter((a) => a.includes('landing/tools/')).length, 8)
    for (const href of attributes(page, 'href').filter((v) => v.includes('icons.svg#'))) {
      assert.ok(read('assets/icons.svg').includes('id="' + href.split('#')[1] + '"'), href)
    }
  }
})

test('首页素材都有用途，桌面特写与手机首图尺寸和文件相符', () => {
  const text = [...home, read('styles/main.css')].join('\n')
  for (const asset of readdirSync(join(root, 'assets/landing'), { recursive: true })) {
    if (!/\.(?:png|svg|webp|ico|mp4|webm|vtt)$/i.test(asset)) continue
    assert.ok(text.includes('assets/landing/' + asset.replaceAll('\\', '/')), asset)
  }
  for (const [i, page] of home.entries()) {
    const language = i ? 'en' : 'zh'
    const captures = [...page.matchAll(/<a\s+class="capture [^"]+"([^>]+)>([\s\S]*?)<\/a>/g)]
    assert.equal(captures.length, 7)
    assert.equal(new Set(captures.map(([, link]) => attributes(link, 'href')[0])).size, 7)
    for (const [, link, body] of captures) {
      const file = body.match(/<img\b[^>]+src="([^"]+)"/)?.[1]
      assert.ok(file && link.includes('href="' + file + '"'), file)
      assert.match(body, /alt="[^"]+"/)
      for (const [tag, asset] of body.matchAll(/<(?:img|source)\b[^>]+?(assets\/landing\/[\w-]+\.webp)"[^>]*>/g)) {
        assert.ok(asset.endsWith('-' + language + '.webp'), asset)
        const bytes = readFileSync(join(root, asset))
        // VP8L stores width and height minus one as two 14-bit integers.
        assert.equal(bytes.toString('ascii', 12, 16), 'VP8L', asset)
        const bits = bytes.readUInt32LE(21)
        assert.equal(Number(tag.match(/width="(\d+)"/)[1]), (bits & 0x3fff) + 1, asset)
        assert.equal(Number(tag.match(/height="(\d+)"/)[1]), ((bits >>> 14) & 0x3fff) + 1, asset)
      }
    }
  }
})

test('检查、持续改进、工作台和觉醒在正文中沿用桌面应用的图标与名称', () => {
  for (const [i, page] of home.entries()) {
    const labels = [...page.matchAll(/<strong class="feature-name">([\s\S]*?)<\/strong>/g)]
    assert.deepEqual(
      labels.map(([, html]) => [attributes(html, 'href')[0].split('#')[1], html.replace(/<[^>]*>/g, '').trim()]),
      [
        ['sparkles', i ? 'Review deliverable' : '体验并检查'],
        ['refresh', i ? 'Continuous improvement' : '持续改进'],
        ['workbench', i ? 'Workbenches' : '专业工作台'],
        ['awaken', i ? 'Awaken Beta' : '觉醒 Beta']
      ]
    )
  }
})

test('两种语言的首图、演示、复验记录和视频失败时的备选都使用同一示例项目', () => {
  for (const [i, page] of home.entries()) {
    const project = i ? /retail/i : /连锁门店/
    const film = page.match(/<h2 id="film-title"[^>]*>([^<]+)<\/h2>/)[1]
    const captions = read('assets/landing/tour-' + (i ? 'en' : 'zh') + '.vtt').split(/\n\n/)
    const hero = page.match(/<figure id="demo">([\s\S]*?)<\/figure>/)[1]
    const fallback = page.match(/<div class="film-fallback"[^>]*>([\s\S]*?)<\/div>/)[1]
    const descriptions = attributes(page, 'alt').join(' ')
    assert.match(film, project)
    assert.match(attributes(hero, 'alt')[0], project)
    assert.match(captions[1], project)
    assert.match(attributes(fallback, 'alt')[0], project)

    // Keep the request, earlier decisions, outcome and open question in sync.
    const narration = captions.join(' ')
    const topics = i
      ? [/cross-store/i, /support/i, /both cards/i, /franchise/i]
      : [/跨店退货/, /客服/, /礼品卡/, /加盟店/]
    assert.match(descriptions, /¥1,360/)
    assert.match(descriptions, /¥200/)
    assert.match(descriptions, /¥480/)
    assert.match(descriptions, /¥680/)
    assert.match(captions[8], i ? /two refunds/i : /退了两次钱/)
    assert.match(captions[13], i ? /no second refund/i : /没多退一笔/)
    for (const topic of topics) {
      assert.match(narration, topic)
      assert.match(descriptions, topic)
    }
  }
})

test('演示按需播放，两种语言的旁白都有对应字幕和直达链接', () => {
  const timelines = []
  for (const [i, page] of home.entries()) {
    const stem = 'assets/landing/tour-' + (i ? 'en' : 'zh')
    const player = page.match(/<dialog class="cinema"[^>]*>[\s\S]*?(<video\b[^>]*>[\s\S]*?<\/video>)/)[1]
    assert.match(player, /\bcontrols\b/)
    assert.match(player, /preload="none"/)
    assert.doesNotMatch(player, /\b(?:autoplay|muted)\b/)
    const hero = page.match(/<figure id="demo">([\s\S]*?)<\/figure>/)[1]
    assert.match(hero, /class="capture\b/)
    assert.doesNotMatch(hero, /figcaption|class="watch"/)
    const links = page.match(/<div class="primary-actions">([\s\S]*?)<span class="edition">/)[1]
    assert.equal(page.match(/class="watch"/g)?.length, 1)
    assert.match(links, /0:48/)
    assert.match(player, new RegExp('tour-' + (i ? 'en' : 'zh') + '\\.vtt"[^>]*default'))
    assert.equal(player.match(/\bdefault\b/g)?.length, 1)
    assert.ok(links.match(/<a\s+class="watch"\s+href="([^"]+)"/)[1].endsWith(stem + '.mp4'))
    assert.equal(player.match(/<track\b/g).length, 1)
    assert.deepEqual(attributes(player, 'srclang'), [i ? 'en' : 'zh-Hans'])
    assert.match(page, /<\/video>\s*<div class="film-caption" aria-hidden="true" hidden>/)
    const vtt = read(stem + '.vtt')
    assert.match(vtt, /^WEBVTT\s+00:00:00\.000 --> /)
    const cues = [...vtt.matchAll(/^00:00:([\d.]+) --> 00:00:([\d.]+)/gm)]
    let end = 0
    for (const [, from, to] of cues) {
      assert.ok(+from >= end && +to > +from && +to <= 48)
      end = +to
    }
    assert.ok(end >= 47)
    timelines.push(cues.map(([, from, to]) => [+from, +to]))
    for (const format of ['mp4', 'webm']) {
      const filename = stem + '.' + format
      assert.ok(player.includes(filename + '" type="video/' + format + '"'))
      const bytes = readFileSync(join(root, filename))
      assert.ok(bytes.length < 6 * 1024 * 1024, filename)
      if (format === 'mp4') {
        assert.equal(bytes.toString('ascii', 4, 8), 'ftyp')
        assert.ok(bytes.includes('soun') && bytes.includes('mp4a'), filename)
        assert.ok(bytes.indexOf('moov') > 0 && bytes.indexOf('moov') < bytes.indexOf('mdat'))
      } else {
        assert.equal(bytes.readUInt32BE(0), 0x1a45dfa3)
        assert.ok(bytes.includes('A_OPUS') && bytes.includes('OpusHead'), filename)
      }
    }
  }
  // Narrators pause at different times, but each pair of captions must cover the same shot.
  const [zh, en] = timelines
  assert.equal(zh.length, 14)
  assert.equal(zh.length, en.length)
  for (const [index, [from, to]] of zh.entries()) {
    const [start, end] = en[index]
    assert.ok(Math.max(from, start) < Math.min(to, end), `字幕第 ${index + 1} 句与另一语言的画面不对应`)
  }
})

test('中英文演示均提供精简的播放控制、单击字幕开关与重试入口', () => {
  for (const [i, page] of home.entries()) {
    const player = page.match(/<dialog class="cinema"[^>]*>([\s\S]*?)<\/dialog>/)[1]
    assert.match(page, /<link rel="stylesheet" href="(?:\.\.\/)?styles\/player\.css"/)
    assert.match(page, /<script defer src="(?:\.\.\/)?scripts\/player\.js"/)
    const controls = player.slice(player.indexOf('class="film-controls"'), player.indexOf('class="film-fallback"'))
    const buttons = controls.match(/<button\b[^>]+>/g)
    assert.deepEqual(
      buttons.map((tag) => attributes(tag, 'class')[0]),
      ['film-toggle', 'film-mute', 'film-subtitles', 'film-fullscreen']
    )
    for (const button of buttons) assert.match(button, /aria-label="[^"]+"/)
    assert.match(buttons[2], /aria-pressed="true"/)
    assert.doesNotMatch(controls, /aria-expanded|aria-haspopup/)
    const sliders = player.match(/<input\b[^>]*type="range"[^>]*>/g)
    assert.equal(sliders.length, 2)
    for (const tag of sliders) assert.match(tag, /aria-label="[^"]+"/)
    const failure = player.slice(player.indexOf('class="film-fallback"'))
    assert.ok(failure.includes('assets/landing/workspace-' + (i ? 'en' : 'zh') + '.webp'))
    assert.match(failure, /<button class="film-retry"/)
  }
})

test('未发包时提供快速开始和安装指南，构建说明只出现在开源区', () => {
  for (const page of home) {
    const openSource = page.match(/<section class="open-source wrap"[\s\S]*?<\/section>/)[0]
    const builds = page.match(/href="[^"]+\/README(?:\.zh-CN)?\.md#(?:本地开发|development)"/g)
    assert.equal(builds.length, 1)
    assert.ok(openSource.includes(builds[0]))
    assert.match(page, /class="acquire compact" hidden><\/div>/)
    assert.match(page, /class="lead"[\s\S]*?class="button primary" href="docs\/"/)
    assert.match(page, /id="get"[\s\S]*?class="button" href="docs\/install\.html"/)
    assert.match(page, /<div class="intro" id="download">/)
    assert.match(page, /class="releases" href="https:\/\/github\.com\/Q1D40\/selfme\/releases"/)
    assert.doesNotMatch(page, /\/releases\/(?:latest\/)?download\//)
    const scripts = Array.from(page.matchAll(/<script defer src="(?:\.\.\/)?scripts\/([^"]+)"/g), (m) => m[1])
    assert.ok(scripts.indexOf('release.js') >= 0 && scripts.indexOf('release.js') < scripts.indexOf('downloads.js'))
    assert.ok(
      scripts.indexOf('release-model.js') >= 0 && scripts.indexOf('release-model.js') < scripts.indexOf('downloads.js')
    )
  }
})

test('关闭脚本时可查看功能、复验记录和每套工作台的完整阶段', () => {
  for (const page of home) {
    for (const id of [
      'read-outline',
      'read-context',
      'read-decisions',
      'read-collaboration',
      'inspection',
      'verification'
    ]) {
      assert.ok(page.includes('aria-controls="' + id + '"'), id)
      const element = page.match(new RegExp('<(?:figure|div) id="' + id + '"[^>]*>'))[0]
      assert.doesNotMatch(element, /hidden/)
    }
    const flows = [...page.matchAll(/<article class="flow" id="(flow-[^"]+)">([\s\S]*?)<\/article>/g)]
    assert.equal(flows.length, 3)
    assert.equal(flows[0][1], 'flow-agent')
    assert.deepEqual(
      Array.from(page.matchAll(/<button aria-controls="(flow-[^"]+)"/g), (m) => m[1]),
      flows.map((m) => m[1])
    )
    for (const [, id, body] of flows) {
      assert.ok(page.includes('aria-controls="' + id + '"'), id)
      assert.equal(body.match(/<details\b/g)?.length, id === 'flow-agent' ? 6 : 4)
      for (const [, step] of body.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details>/g)) {
        assert.match(step, /class="criteria"/)
        assert.equal(step.match(/<strong>/g)?.length, 2)
      }
      assert.equal(body.match(/<dd>/g)?.length, 2)
    }
  }
})

test('公开仓库的文档和源码入口与本地文件、章节对应', () => {
  const folders = { 'selfme-website': root, selfme: process.env.SELFME_APP_DIR }
  for (const page of home) {
    const paths = [...page.matchAll(/https:\/\/github\.com\/Q1D40\/selfme\/tree\/main\/([\w/-]+)"/g)]
    assert.equal(paths.length, 4)
    for (const [, folder] of paths) {
      assert.ok(page.includes('<code>' + folder + '</code>'), folder)
      if (folders.selfme) assert.ok(statSync(join(folders.selfme, folder)).isDirectory(), folder)
    }
    const documents = /https:\/\/github\.com\/Q1D40\/(selfme(?:-website)?)\/blob\/main\/([\w.-]+)(?:#([^"]+))?"/g
    for (const [, repo, file, anchor] of page.matchAll(documents)) {
      if (!folders[repo]) continue
      assert.match(file, /^[A-Za-z][\w.-]*$/)
      const content = readFileSync(join(folders[repo], file), 'utf8')
      if (anchor) {
        const sections = Array.from(content.matchAll(/^## (.+)$/gm), (m) => m[1].trim().toLowerCase().replaceAll(' ', '-'))
        assert.ok(sections.includes(decodeURIComponent(anchor)), repo + '/' + file + '#' + anchor)
      }
    }
  }
})

test('觉醒演示使用双语的本地静音录屏，窄屏提供独立画面，关闭动态效果仍可看清结果', () => {
  const demo = read('scripts/awaken.js')
  assert.doesNotMatch(demo, /getUserMedia|getDisplayMedia|mediaDevices|fetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|\.submit\(/)
  assert.match(demo, /prefers-reduced-motion/)
  assert.match(demo, /visibilitychange/)
  for (const [i, page] of home.entries()) {
    const part = page.match(/<section class="wake wrap"[^>]*>([\s\S]*?)<\/section>/)[1]
    assert.match(part, /href="docs\/awaken.html"/)
    assert.match(part, /OpenAI/)
    assert.match(part, i ? /full display/ : /整块屏幕/)
    assert.match(part, i ? /billed separately/ : /费用另计/)
    const request = part.match(/<p class="wake-example">([\s\S]*?)<\/p>/)[1]
    assert.match(request, i ? /speaker.*zoom.*point.*USB-C/ : /音箱.*背面.*放大.*指.*USB-C/)
    assert.doesNotMatch(part, /<form|<input|wake-window|wake-receipt|wake-report/)
    const video = part.match(/<video\b[^>]*>[\s\S]*?<\/video>/)[0]
    assert.match(video, /muted playsinline preload="none"/)
    assert.doesNotMatch(video, /\b(?:autoplay|loop)\b/)
    const description = part.match(/<img [^>]*alt="([^"]+)"/)[1]
    assert.match(description, /Online 3D Viewer.*USB-C/)
    assert.equal(attributes(video, 'aria-label')[0], description)
    assert.ok(video.indexOf('awaken-narrow-') < video.indexOf('awaken-' + (i ? 'en' : 'zh')))
    for (const mobile of [true, false]) {
      const stem = 'assets/landing/awaken-' + (mobile ? 'narrow-' : '') + (i ? 'en' : 'zh')
      assert.ok(part.includes(stem + '.webp"'))
      for (const format of ['mp4', 'webm']) {
        const file = stem + '.' + format
        assert.ok(video.includes(file + '" type="video/' + format + '"'), file)
        const bytes = readFileSync(join(root, file))
        assert.ok(bytes.length > 0 && bytes.length < 1024 * 1024, file)
        if (format === 'mp4') {
          assert.equal(bytes.toString('ascii', 4, 8), 'ftyp')
          assert.ok(bytes.includes('vide') && !bytes.includes('soun'), file)
        } else {
          assert.equal(bytes.readUInt32BE(0), 0x1a45dfa3)
          assert.ok(bytes.includes('V_VP9') && !bytes.includes('A_OPUS'), file)
        }
      }
    }
    for (const state of ['start', 'pause', 'resume', 'replay']) {
      assert.equal(attributes(part, 'data-' + state).length, 1)
    }
  }
})
