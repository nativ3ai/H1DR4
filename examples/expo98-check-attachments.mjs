import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { createH1dr4McpClient } from '../index.js'

const caseId = 'dossier-eda3ada0-effb-4816-8e26-3d3b7aab8f19'
const tipId = '818'
const evidenceStore = 'https://ahtgtkqykrwekcdhevcs.supabase.co/storage/v1/object/public/h1dr4-investigation-evidence/evidence/'
const originalGifUrl = 'https://arquivo.pt/noFrame/replay/19961104102151id_/http://www.expo98.pt:80/en/participantes/flags/Zaire.gif'
const fetchWithTimeout = (url, options) =>
  fetch(url, { ...options, signal: AbortSignal.timeout(20000) })

async function downloadImage(url, mediaType) {
  const response = await fetchWithTimeout(url, { redirect: 'error' })
  assert.ok(response.ok, `HTTP ${response.status} for ${url}`)
  assert.equal(response.headers.get('content-type')?.split(';')[0], mediaType)
  return Buffer.from(await response.arrayBuffer())
}

const client = createH1dr4McpClient({ fetchFn: fetchWithTimeout })
await client.initialize()
const dossier = await client.getCase(caseId)
const update = dossier.tips.find(tip => String(tip.id) === tipId)
assert.ok(update, `Missing public evidence update ${tipId}`)

const attachments = update.raw?.presentation?.artifacts ?? []
const expected = [
  { suffix: '-expo98-archive-evidence.png', mediaType: 'image/png' },
  { suffix: '-expo98-zaire-original.gif', mediaType: 'image/gif' }
]

for (const { suffix, mediaType } of expected) {
  const attachment = attachments.find(({ url }) => url.startsWith(evidenceStore) && url.endsWith(suffix))
  assert.ok(attachment, `Missing expected H1DR4 attachment ${suffix}`)
  const image = await downloadImage(attachment.url, mediaType)
  const digest = createHash('sha256').update(image).digest('hex')
  assert.equal(digest, attachment.sha256, `SHA-256 mismatch for ${attachment.name}`)
  console.log(`SHA-256 matched: ${attachment.name} · ${digest}`)

  if (mediaType === 'image/gif') {
    const archivedGif = await downloadImage(originalGifUrl, mediaType)
    assert.ok(image.equals(archivedGif), 'The H1DR4 GIF differs from the original capture')
    console.log('GIF bytes match the original Arquivo.pt file')
  }
}
