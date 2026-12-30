import test from 'node:test'
import assert from 'node:assert/strict'
import { checkBytes, fingerprint, publicKey, verifyIdentity } from './check-identity.mjs'

test('the Mondium public export has the approved identity and two valid self-signatures', () => {
  assert.equal(verifyIdentity(publicKey), '4AA6152590EE70035861CB1C1FD3BFC8B48E0844')
  assert.equal(fingerprint.length, 40)
})

test('even a line ending change or a second block cannot be published', () => {
  for (const sample of [publicKey.subarray(0, -1), Buffer.concat([publicKey, publicKey]),
    Buffer.from(publicKey.toString().replaceAll('\n', '\r\n'))]) {
    assert.throws(() => checkBytes(sample), /public key changed/)
  }
})

test('the primary fingerprint also matches both reading guides', async () => {
  const { readFile } = await import('node:fs/promises')
  for (const file of ['README.md', 'keys/README.md']) {
    const guide = await readFile(file, 'utf8')
    assert.ok(guide.includes(fingerprint.match(/.{4}/g).join(' ')))
    assert.ok(guide.includes('https://mondium.ai/pgp'))
  }
})
