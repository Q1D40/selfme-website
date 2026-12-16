const assert = require('node:assert/strict')
const test = require('node:test')
const { createHash, generateKeyPairSync, sign } = require('node:crypto')
const { mkdtemp, mkdir, readFile, rm, writeFile } = require('node:fs/promises')
const { tmpdir } = require('node:os')
const { join } = require('node:path')
const vm = require('node:vm')
const sync = import('../scripts/sync-release.mjs')
const pages = import('../scripts/pages-release.mjs')

const revision = 'a'.repeat(40)
const repo = 'https://github.com/Q1D40/selfme'
const digest = (data) => 'sha256:' + createHash('sha256').update(data).digest('hex')
function stable(version = '1.9.9') {
  const base = repo + '/releases/download/v' + version + '/'
  const names = ['macOS-arm64.dmg', 'macOS-x64.dmg', 'Windows-arm64.exe', 'Windows-x64.exe']
  const assets = names.map((target, i) => {
    const name = 'SelfMe-' + version + '-' + target
    return {
      name,
      state: 'uploaded',
      size: 100000000 + i,
      digest: digest(name),
      browser_download_url: base + name
    }
  })
  const sums = assets.map((a) => a.digest.slice(7) + '  ' + a.name + '\n').join('')
  assets.push({
    name: 'SHA256SUMS',
    state: 'uploaded',
    size: sums.length,
    digest: digest(sums),
    browser_download_url: base + 'SHA256SUMS'
  })
  return {
    assets: assets.reverse(),
    tag_name: 'v' + version,
    draft: false,
    prerelease: false,
    published_at: '2026-01-01T00:00:00Z'
  }
}

function server(opts = {}) {
  const release = opts.release === undefined ? stable() : opts.release
  const api = 'https://api.github.com/repos/Q1D40/selfme/releases'
  const tag = 'https://raw.githubusercontent.com/Q1D40/selfme/refs/tags/' + release?.tag_name + '/'
  const seen = []
  const waits = []
  return {
    seen,
    waits,
    wait: async (ms) => waits.push(ms),
    get: async (url, init) => {
      assert.equal(init.redirect, 'error')
      const isApi = new URL(url).origin === 'https://api.github.com'
      assert.equal(init.headers.Authorization, isApi && opts.expectedToken ? 'Bearer ' + opts.expectedToken : undefined)
      seen.push(url)
      if (url === api + '/latest') {
        if (seen.filter((u) => u === url).length <= opts.failures) return new Response(null, { status: 503 })
        return release ? Response.json(release) : new Response(null, { status: 404 })
      }
      if (url === api + '?per_page=1') return Response.json(opts.list ?? [], { status: opts.listStatus ?? 200 })
      if (url === tag + 'package.json')
        return Response.json({ version: opts.version ?? release.tag_name.slice(1) })
      if (url === tag + 'release.json')
        return Response.json({
          repository: opts.repo ?? repo,
          updateKey: opts.updateKey,
          minimumSystem: opts.minimum ?? { macos: '14.0', windows: '11' }
        })
      if (url === 'https://api.github.com/repos/Q1D40/selfme-website/git/ref/heads/main')
        return Response.json({ object: { sha: opts.head ?? revision } })
      if (url.startsWith('https://selfme.ai/release-state.json?check='))
        return opts.previous
          ? Response.json(opts.previous)
          : new Response(null, { status: opts.receiptStatus ?? 404 })
      throw Error('Unexpected URL: ' + url)
    }
  }
}

test('发布任务只向 GitHub API 发送临时凭据，官网、标签文件与发布记录不含凭据', async () => {
  const { plan } = await pages
  const apiToken = 'fixture-temporary-token'
  const client = server({ expectedToken: apiToken })
  const candidate = await plan(revision, true, { ...client, apiToken })
  assert.ok(client.seen.some((url) => url.startsWith('https://selfme.ai/')))
  assert.ok(client.seen.some((url) => url.startsWith('https://raw.githubusercontent.com/')))
  assert.equal(JSON.stringify(candidate).includes(apiToken), false)
})

test('首次迁移须显式确认，草稿或预发行版不开放下载，访问失败不能当作未发布', async () => {
  const { plan } = await pages
  for (const list of [[], [{ prerelease: true }], [{ draft: true }]]) {
    const remote = server({ release: null, list })
    await assert.rejects(plan(revision, false, remote), /first migration/)
    const empty = await plan(revision, true, remote)
    assert.equal(empty.receipt.version, null)
    const context = { window: {} }
    vm.runInNewContext(empty.script, context)
    for (const platform of Object.values(context.window.SelfMeRelease.platforms))
      assert.equal(platform.packages.length, 0)
    assert.equal(await plan(revision, false, server({ release: null, previous: empty.receipt })), null)
    assert.ok((await plan(revision, false, server({ previous: empty.receipt }))).receipt.version)
  }
  await assert.rejects(plan(revision, true, server({ release: null, listStatus: 404 })), /HTTP 404/)
  await assert.rejects(plan(revision, true, server({ receiptStatus: 500 })), /HTTP 500/)
  await assert.rejects(plan(revision, true, server({ previous: {} })), /Invalid published/)
})

test('只接受同一正式标签的应用版本、来源、系统条件和完整附件', async () => {
  const { latestConfig } = await sync
  const good = await latestConfig(server())
  assert.equal(good.platforms.windows.minimumSystem, 'Windows 11+')
  assert.equal(good.platforms.macos.minimumSystem, 'macOS 14.0+')
  const newer = await latestConfig(server({ minimum: { macos: '15.1', windows: '11' } }))
  assert.equal(newer.platforms.macos.minimumSystem, 'macOS 15.1+')
  assert.equal(newer.platforms.windows.minimumSystem, 'Windows 11+')
  assert.equal(good.platforms.windows.packages[0].architecture, 'x64')
  assert.equal(good.platforms.windows.packages[0].bytes, 100000003)
  for (const patch of [
    { version: '1.9.8' },
    { repo: 'https://github.com/example/repo' },
    { minimum: { macos: '14' } },
    { minimum: { macos: '14', windows: null } },
    { minimum: { macos: '14', windows: '11+' } },
    { minimum: { macos: '14', windows: 11 } }
  ])
    await assert.rejects(latestConfig(server(patch)))
  for (const change of [
    (r) => {
      r.prerelease = true
    },
    (r) => {
      r.draft = true
    },
    (r) => {
      r.tag_name = 'v01.9.9'
    },
    (r) => {
      r.tag_name = 'v1.9.9-rc1'
    },
    (r) => {
      r.published_at = 'later'
    },
    (r) => r.assets.pop(),
    (r) => r.assets.shift(),
    (r) => r.assets.push(r.assets[2]),
    (r) => {
      r.assets[3] = r.assets[1]
    },
    (r) => {
      r.assets[2].digest = digest('wrong')
    },
    (r) => {
      r.assets[0].digest = digest('wrong')
    },
    (r) => {
      r.assets[0].size++
    },
    (r) => {
      r.assets[0].browser_download_url = 'https://example.org/SHA256SUMS'
    },
    (r) => {
      r.assets[2].size = -1
    },
    (r) => {
      r.assets[1].state = 'new'
    }
  ]) {
    const release = stable()
    change(release)
    await assert.rejects(latestConfig(server({ release })), String(change))
  }
})

test('临时错误有限重试，持续失败保留前版，下次重跑仍可部署', async () => {
  const { plan } = await pages
  const client = server({ failures: 2 })
  const { receipt: previous } = await plan(revision, true, client)
  assert.deepEqual(client.waits, [1000, 2000])
  const failure = server({ previous, failures: 10 })
  await assert.rejects(plan(revision, false, failure), /HTTP 503/)
  assert.equal(failure.waits.length, 2)
  const release = stable('1.10.0')
  const first = await plan(revision, false, server({ previous, release }))
  // If Pages fails, the live receipt is still the old one.
  assert.deepEqual(await plan(revision, false, server({ previous, release })), first)
  assert.equal(await plan(revision, false, server({ previous: first.receipt, release })), null)
})

test('过期分支、降级、撤包或同版本变更不得覆盖，官网独立更新可部署', async () => {
  const { plan } = await pages
  const { receipt: previous } = await plan(revision, true, server())
  const head = 'b'.repeat(40)
  assert.ok(await plan(head, false, server({ head, previous })))
  await assert.rejects(plan(revision, false, server({ head, previous })), /main has changed/)
  await assert.rejects(plan(revision, true, server({ previous, release: stable('1.8.10') })), /roll back/)
  await assert.rejects(plan(revision, false, server({ previous, release: null })), /remove/)
  const changed = stable()
  changed.assets[1].size++
  await assert.rejects(plan(revision, false, server({ previous, release: changed })), /version bump/)
  await assert.rejects(
    plan(revision, false, server({ previous, minimum: { macos: '15', windows: '11' } })),
    /version bump/
  )
})

test('构建中变更时放弃本次部署，两种语言使用同一份可缓存的下载数据', async (t) => {
  const { plan, stage, checkCandidate } = await pages
  const out = await mkdtemp(join(tmpdir(), 'selfme-site-'))
  t.after(() => rm(out, { recursive: true, force: true }))
  await mkdir(join(out, 'en'))
  await mkdir(join(out, 'scripts'))
  for (const file of ['index.html', 'en/index.html'])
    await writeFile(join(out, file), await readFile(join(__dirname, '..', file)))
  const next = await plan(revision, true, server())
  const expected = next.deploymentKey
  const { update } = next.receipt
  assert.equal(update.tag_name, 'v' + next.receipt.version)
  assert.equal(update.assets.length, 5)
  assert.equal(update.assets.filter((a) => a.name === 'SHA256SUMS').length, 1)
  const legacy = { ...next.receipt }
  delete legacy.update
  assert.deepEqual((await plan(revision, false, server({ previous: legacy }))).receipt, next.receipt)
  const release = { ...stable(), body: '## English\\n\\nNew build', author: { name: 'not-published' } }
  release.assets[0].uploader = 'not-published'
  const modified = await plan(revision, false, server({ previous: next.receipt, release }))
  assert.equal(modified.receipt.update.body, release.body)
  assert.throws(() => checkCandidate(modified, expected), /changed during/)
  assert.equal(JSON.stringify(modified.receipt).includes('not-published'), false)
  const later = await plan(revision, true, server({ release: stable('2.0.0') }))
  await assert.rejects(stage(out, later, expected), /changed during/)
  assert.throws(() => checkCandidate(null, expected), /changed during/)
  assert.throws(() => checkCandidate(later, expected), /changed during/)
  assert.throws(() => checkCandidate(next, undefined), /changed during/)
  await assert.rejects(readFile(join(out, 'release-state.json')), /ENOENT/)
  await stage(out, next, expected)
  assert.equal(await readFile(join(out, 'scripts/release.js'), 'utf8'), next.script)
  assert.deepEqual(JSON.parse(await readFile(join(out, 'release-state.json'))), next.receipt)
  for (const file of ['index.html', 'en/index.html'])
    assert.ok(
      (await readFile(join(out, file), 'utf8')).includes('scripts/release.js?v=' + next.receipt.fingerprint)
    )
})

test('带公钥的发行版须验证双语说明和四份安装包，原样向应用提供签名', async () => {
  const { latestPublication } = await sync
  const { publicKey, privateKey } = generateKeyPairSync('ed25519')
  const updateKey = publicKey.export({ type: 'spki', format: 'der' }).toString('base64')
  const release = stable()
  const files = release.assets.toReversed().slice(0, 4).map(({ name, size, digest }) => [name, size, digest.slice(7)])
  const notes = '## 简体中文\n\n下载更新。\n\n## English\n\nDownload updates.'
  const payload = Buffer.from(JSON.stringify(['selfme-update-v1', 'q1d40/selfme', release.tag_name.slice(1), files, notes]))
  const signature = sign(null, payload, privateKey).toString('base64')
  const load = (value) => latestPublication(server({ release: value, updateKey }))
  await assert.rejects(load(release), /signature/)
  release.body = ('<!-- selfme-update-v1:' + signature + ' -->\n\n' + notes + '\n').replaceAll('\n', '\r\n')
  assert.equal((await load(release)).update.body, release.body)
  await assert.rejects(load({ ...release, body: release.body + 'edited' }), /signature/)
  await assert.rejects(latestPublication(server({ release })), /key/)
  release.assets[1].size++
  await assert.rejects(load(release), /signature/)
})
