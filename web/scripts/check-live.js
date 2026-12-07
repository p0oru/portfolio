import assert from 'node:assert/strict'
import { setTimeout } from 'node:timers/promises'

const site = 'https://puru.live'
const commit = process.env.EXPECTED_COMMIT

const request = (path, method = 'GET') => fetch(site + path, {
  signal: AbortSignal.timeout(10000),
  redirect: 'manual',
  method,
})

if (commit) {
  let deployed = false
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await request('/release.txt?commit=' + commit)
      deployed = response.ok && (await response.text()).trim() === commit
    } catch {
      deployed = false
    }
    if (deployed) break
    await setTimeout(10000)
  }
  assert(deployed, 'Cloudflare Pages has not deployed the expected commit')
}

await Promise.all([
  ['/', 'Puru Singh'],
  ['/resume/', 'https://puru.live/downloads/resume.pdf'],
  ['/projects/offline-convert/', 'https://puru.live/downloads/offline-convert.exe'],
  ['/sitemap.xml', 'https://puru.live/'],
].map(async ([path, expected]) => {
  const response = await request(path)
  assert.equal(response.status, 200, path)
  assert((await response.text()).includes(expected), `${path}: missing ${expected}`)
}))

await Promise.all([
  ['/downloads/resume.pdf', 'application/pdf'],
  ['/downloads/offline-convert.exe', 'application/octet-stream'],
].map(async ([path, contentType]) => {
  const response = await request(path, 'HEAD')
  assert.equal(response.status, 200, path)
  assert.equal(response.headers.get('content-type'), contentType, path)
  assert.match(response.headers.get('content-disposition') ?? '', /^attachment\b/i, path)
  assert(Number(response.headers.get('content-length')) > 0, path)
}))

console.log('Live portfolio pages and both direct downloads passed.')
