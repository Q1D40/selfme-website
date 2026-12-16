// Only the publisher contacts GitHub. Visitors get a static, validated download list.
import { createHash, createPublicKey, verify } from 'node:crypto'
import { readFile, rename, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { parseArgs } from 'node:util'

const slug = 'Q1D40/selfme'
const repository = 'https://github.com/' + slug
const releases = 'https://api.github.com/repos/' + slug + '/releases'
// Match the desktop packager's SHA256SUMS order, regardless of API response order.
const targets = [
  ['macos', 'darwin', 'macOS', 'arm64', 'Apple silicon', 'dmg'],
  ['macos', 'darwin', 'macOS', 'x64', 'Intel', 'dmg'],
  ['windows', 'win32', 'Windows', 'arm64', 'ARM64', 'exe'],
  ['windows', 'win32', 'Windows', 'x64', 'x64', 'exe']
]

export const hash = (value) => createHash('sha256').update(value).digest('hex')

export function versionParts(version) {
  const parts = String(version).split('.').map(Number)
  if (parts.length !== 3 || parts.join('.') !== version || parts.some((v) => !Number.isSafeInteger(v) || v < 0))
    throw Error('Expected a numeric X.Y.Z version.')
  return parts
}

function stableVersion(release) {
  if (
    release?.draft !== false ||
    release.prerelease !== false ||
    typeof release.tag_name !== 'string' ||
    !release.tag_name.startsWith('v') ||
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/.test(release.published_at) ||
    !Number.isFinite(Date.parse(release.published_at))
  )
    throw Error('Expected a published stable SelfMe release.')
  const version = release.tag_name.slice(1)
  versionParts(version)
  return version
}

// The optional local index provides a second comparison against the original build.
export function downloadConfig(index, release, minimum) {
  const version = stableVersion(release)
  if (
    index &&
    (index.repository !== repository || index.version !== version || index.files?.length !== targets.length)
  )
    throw Error('The local manifest must match the latest stable SelfMe release.')
  if (!Array.isArray(release.assets) || release.assets.length !== targets.length + 1)
    throw Error('Expected exactly four installers and SHA256SUMS.')
  const base = repository + '/releases/download/v' + version + '/'
  function asset(name) {
    const file = release.assets.find((item) => item.name === name)
    if (
      file?.state !== 'uploaded' ||
      file.browser_download_url !== base + name ||
      !Number.isSafeInteger(file.size) ||
      file.size <= 0 ||
      typeof file.digest !== 'string' ||
      !/^sha256:[0-9a-f]{64}$/.test(file.digest)
    )
      throw Error('Missing or invalid release asset: ' + name)
    return file
  }
  const platforms = {}
  let sums = ''
  for (const [os, platform, system, architecture, label, ext] of targets) {
    const min = minimum?.[os]
    if (typeof min !== 'string' || !/^[1-9]\d{0,2}(?:\.(?:0|[1-9]\d{0,4})){0,2}$/.test(min))
      throw Error('Declare a numeric minimum OS version for ' + system + ' in release.json.')
    const name = ['SelfMe', version, system, architecture].join('-') + '.' + ext
    const file = asset(name)
    const sha256 = file.digest.slice(7)
    if (
      index &&
      !index.files.some(
        (f) =>
          f.platform === platform &&
          f.arch === architecture &&
          f.name === name &&
          f.bytes === file.size &&
          f.sha256 === sha256
      )
    )
      throw Error('Installer does not match local manifest: ' + name)
    sums += sha256 + '  ' + name + '\n'
    platforms[os] ??= { version, minimumSystem: system + ' ' + min + '+', packages: [] }
    platforms[os].packages.push({
      id: architecture,
      label,
      architecture,
      url: file.browser_download_url,
      bytes: file.size,
      size: (file.size / 1048576).toFixed(1) + ' MiB',
      sha256
    })
  }
  const checksum = asset('SHA256SUMS')
  if (checksum.size !== Buffer.byteLength(sums) || checksum.digest !== 'sha256:' + hash(sums))
    throw Error('SHA256SUMS does not match the four published installer digests.')
  // Present the most common Windows build first, independently of checksum order.
  platforms.windows.packages.reverse()
  return { repository, platforms }
}

// Verify the exact desktop signing format before changing either the website
// downloads or the update feed. Older tags did not declare an update key.
function checkUpdateProof(encoded, version, assets, body) {
  if (encoded === undefined && !body?.includes('selfme-update-v1:')) return
  const header = /^<!-- selfme-update-v1:([A-Za-z0-9+/]{86}==) -->\r?\n/.exec(body || '')
  if (!header || typeof encoded !== 'string') throw Error('Missing desktop update signature or key.')
  const key = createPublicKey({ key: Buffer.from(encoded, 'base64'), type: 'spki', format: 'der' })
  if (key.asymmetricKeyType !== 'ed25519' || key.export({ type: 'spki', format: 'der' }).toString('base64') !== encoded)
    throw Error('Invalid desktop update key.')
  const files = targets.map(([, , system, arch, , ext]) => {
    const name = ['SelfMe', version, system, arch].join('-') + '.' + ext
    const file = assets.find((asset) => asset.name === name)
    if (!file || file.size > 2 ** 31) throw Error('Invalid desktop update file.')
    return [name, file.size, file.digest.slice(7)]
  })
  const notes = body.slice(header[0].length).replace(/\r\n?/g, '\n').trim()
  const payload = Buffer.from(JSON.stringify(['selfme-update-v1', slug.toLowerCase(), version, files, notes]))
  if (!verify(null, payload, key, Buffer.from(header[1], 'base64')))
    throw Error('Invalid desktop update signature.')
}

export async function readJSON(url, { get = fetch, wait = delay, optional = false, apiToken } = {}) {
  const api = new URL(url).origin === 'https://api.github.com'
  for (let attempt = 0; ; attempt++) {
    let response
    try {
      response = await get(url, {
        redirect: 'error',
        signal: AbortSignal.timeout(15000),
        headers: {
          Accept: api ? 'application/vnd.github+json' : '*/*',
          ...(api && apiToken ? { Authorization: 'Bearer ' + apiToken } : {}),
          'Cache-Control': 'no-cache'
        }
      })
      if (optional && response.status === 404) return undefined
      if (response.ok) {
        const text = await response.text()
        if (text.length > 1024 * 1024) throw Error('Unexpected response size.')
        return JSON.parse(text)
      }
      throw Error('HTTP ' + response.status)
    } catch (error) {
      const retry = !response || response.status === 429 || response.status >= 500 || response.ok
      if (!retry || attempt >= 2) throw Error('Could not read ' + url + ': ' + error.message)
      await wait(1000 * 2 ** attempt)
    }
  }
}

export async function latestConfig(client = {}, local = undefined) {
  return (await latestPublication(client, local)).config
}

// One verified release supplies both the download buttons and the desktop
// checker. Do not mirror unrelated GitHub fields (authors, uploader, etc.).
export async function latestPublication(client = {}, local = undefined) {
  const release = await readJSON(releases + '/latest', { ...client, optional: true })
  if (release === undefined) {
    // A 404 alone can also mean that the repository is inaccessible.
    const listed = await readJSON(releases + '?per_page=1', client)
    if (local || !Array.isArray(listed) || listed.some((r) => r.prerelease !== true && r.draft !== true))
      throw Error('No confirmed latest stable release.')
    return { config: { repository, platforms: { macos: { packages: [] }, windows: { packages: [] } } }, update: null }
  }
  const version = stableVersion(release)
  const root = 'https://raw.githubusercontent.com/' + slug + '/refs/tags/v' + version + '/'
  const [pkg, metadata] = await Promise.all([
    readJSON(root + 'package.json', client),
    readJSON(root + 'release.json', client)
  ])
  if (pkg.version !== version || metadata.repository !== repository)
    throw Error('The tagged desktop sources do not match the published release.')
  if (local?.minimum && ['macos', 'windows'].some((os) => metadata.minimumSystem?.[os] !== local.minimum[os]))
    throw Error('Local minimum versions differ from the release tag.')
  const config = downloadConfig(local?.index, release, metadata.minimumSystem)
  const { tag_name, draft, prerelease, published_at, body = null } = release
  if (body !== null && (typeof body !== 'string' || body.length > 120000))
    throw Error('Invalid desktop release notes.')
  const assets = release.assets.map(({ name, state, size, digest, browser_download_url }) =>
    ({ name, state, size, digest, browser_download_url })
  ).sort((a, b) => a.name < b.name ? -1 : a.name > b.name ? 1 : 0)
  checkUpdateProof(metadata.updateKey, version, assets, body)
  return { config, update: { tag_name, draft, prerelease, published_at, body, assets } }
}

export function releaseScript(config) {
  return (
    '// Generated by scripts/sync-release.mjs from verified public assets.\n' +
    'window.SelfMeRelease = Object.freeze(' +
    JSON.stringify(config, null, 2) +
    ')\n'
  )
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({
    options: {
      index: { type: 'string' },
      macos: { type: 'string' },
      windows: { type: 'string' },
      write: { type: 'boolean' }
    }
  })
  if ((values.macos || values.windows) && !(values.index && values.macos && values.windows))
    throw Error('Use --index <release-index.json> [--macos <version> --windows <version>] [--write]')
  const local = values.index && {
    index: JSON.parse(await readFile(values.index, 'utf8')),
    minimum: values.macos && values
  }
  if (local && !local.index) throw Error('Invalid local release index.')
  const config = await latestConfig({}, local)
  const output = releaseScript(config)
  if (values.write) {
    if (!config.platforms.macos.version) throw Error('No public release to write.')
    const pending = new URL('./release.js.' + process.pid + '.tmp', import.meta.url)
    await writeFile(pending, output, { flag: 'wx' })
    try {
      await rename(pending, new URL('./release.js', import.meta.url))
    } finally {
      await rm(pending, { force: true })
    }
  } else process.stdout.write(output)
}
