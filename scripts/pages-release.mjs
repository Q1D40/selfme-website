// Publish only from the current website main branch. The last successful site
// carries its own receipt, so a failed upload never advances the release state.
import { appendFile, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { hash, latestPublication, readJSON, releaseScript, versionParts } from './sync-release.mjs'

const site = 'https://selfme.ai/'
const main = 'https://api.github.com/repos/Q1D40/selfme-website/git/ref/heads/main'
const revisionPattern = /^[a-f0-9]{40}$/

export function publication(config, revision, previous, initialize = false, update = null) {
  if (!revisionPattern.test(revision)) throw Error('Invalid website revision.')
  const version = config.platforms.macos.version ?? null
  const script = releaseScript(config)
  const fingerprint = hash(JSON.stringify(config))
  const receipt = { revision, version, fingerprint, update }
  if (previous === undefined) {
    if (!initialize) throw Error('No published site receipt. Only the first migration may initialize it.')
  } else {
    if (!revisionPattern.test(previous?.revision) || !/^[a-f0-9]{64}$/.test(previous.fingerprint))
      throw Error('Invalid published site receipt.')
    if (previous.version !== null) {
      if (!version) throw Error('Refusing to remove a published release.')
      const before = versionParts(previous.version)
      const after = versionParts(version)
      const i = before.findIndex((part, index) => part !== after[index])
      if (i !== -1 && after[i] < before[i]) throw Error('Refusing to roll back a published release.')
    }
    if (previous.version === version) {
      if (previous.fingerprint !== fingerprint) throw Error('Release data changed without a version bump.')
      if (previous.revision === revision && JSON.stringify(previous.update ?? null) === JSON.stringify(update)) return null
    }
  }
  // Keep the asset fingerprint stable for the existing receipt format. The
  // workflow also binds the exact release notes to the staged deployment.
  return { receipt, script, deploymentKey: hash(JSON.stringify(receipt)) }
}

export async function plan(revision, initialize, client = {}) {
  const head = await readJSON(main, client)
  if (head.object?.sha !== revision)
    throw Error('Website main has changed. Run the workflow on the current commit.')
  const [previous, { config, update }] = await Promise.all([
    readJSON(site + 'release-state.json?check=' + Date.now(), { ...client, optional: true }),
    latestPublication(client)
  ])
  return publication(config, revision, previous, initialize, update)
}

export function checkCandidate(candidate, expected) {
  if (!candidate || candidate.deploymentKey !== expected)
    throw Error('Release changed during publication. Run the workflow again on the latest main.')
}

export async function stage(out, candidate, expected) {
  checkCandidate(candidate, expected)
  const { receipt, script } = candidate
  for (const file of ['index.html', 'en/index.html']) {
    const path = join(out, file)
    const html = await readFile(path, 'utf8')
    const src = 'src="' + (file.startsWith('en/') ? '../' : '') + 'scripts/release.js'
    if (html.split(src + '"').length !== 2) throw Error('Missing or duplicate release script in ' + file)
    await writeFile(path, html.replace(src + '"', src + '?v=' + receipt.fingerprint + '"'))
  }
  await writeFile(join(out, 'scripts/release.js'), script)
  await writeFile(join(out, 'release-state.json'), JSON.stringify(receipt) + '\n')
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { GITHUB_SHA, GITHUB_OUTPUT, INITIALIZE, EXPECTED_RELEASE } = process.env
  const candidate = await plan(GITHUB_SHA, INITIALIZE === 'true', {
    apiToken: process.env.PAGES_RELEASE_TOKEN
  })
  if (process.argv[2] === 'plan') {
    if (candidate) await appendFile(GITHUB_OUTPUT, 'fingerprint=' + candidate.deploymentKey + '\n')
    await appendFile(GITHUB_OUTPUT, 'deploy=' + Boolean(candidate) + '\n')
    console.log(
      candidate ? 'Preparing ' + (candidate.receipt.version || 'the pre-release site') : 'Already published.'
    )
  } else if (process.argv[2] === 'stage') {
    const out = fileURLToPath(new URL('../docs/.vitepress/dist/', import.meta.url))
    await stage(out, candidate, EXPECTED_RELEASE)
    console.log('Verified both homepages against the same desktop release.')
  } else if (process.argv[2] === 'verify') {
    // A failed deployment can be retried without rerunning the build job.
    checkCandidate(candidate, EXPECTED_RELEASE)
  } else throw Error('Expected plan, stage or verify.')
}
