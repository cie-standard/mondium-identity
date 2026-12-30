// The official identity export is separate from correspondence and release-signing configuration.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

export const fingerprint = '4AA6152590EE70035861CB1C1FD3BFC8B48E0844'
export const keyDigest = 'e8727a8cee44c2a4b20bee83ae4825f7455b8c9223967f5461e03941c972c80e'
export function checkBytes(bytes) {
  if (createHash('sha256').update(bytes).digest('hex') !== keyDigest) {
    throw Error('Mondium public key changed, including possible armor or line ending changes')
  }
  return bytes
}

export function verifyIdentity(bytes) {
  // Reject unexpected bytes before passing anything to GnuPG.
  checkBytes(bytes)
  const home = mkdtempSync(join(tmpdir(), 'mondium-public-check-'))
  const run = (args, input) => execFileSync('gpg', [
    '--no-options', '--homedir', home, '--batch', '--no-tty', '--no-autostart',
    '--disable-dirmngr', '--no-auto-key-retrieve', '--no-auto-key-locate', ...args
  ], { input, stdio: 'pipe', encoding: 'utf8', timeout: 15000 })
  try {
    run(['--import'], bytes)
    const records = run(['--with-colons', '--with-fingerprint', '--check-sigs', fingerprint])
      .trim().split('\n').map(line => line.split(':')).filter(row => row[0] !== 'tru')
    const [primary, fp, uid, certification, encryption, subfp, binding] = records
    if (records.map(r => r[0]).join() !== 'pub,fpr,uid,sig,sub,fpr,sig' ||
        primary[4] !== fingerprint.slice(-16) || fp[9] !== fingerprint ||
        primary[16] !== 'ed25519' || primary[5] !== '1798666240' || primary[6] !== '1861738240' ||
        uid[9] !== 'Mondium' || encryption[16] !== 'cv25519' || !encryption[11].includes('e') ||
        subfp[9] !== '971B7BEDCF4B626D1892B5880F418547F4D9A45F' ||
        !certification[10].startsWith('13') || !binding[10].startsWith('18') ||
        [certification, binding].some(row => row[1] !== '!' || row[12] !== fingerprint)) {
      throw Error('Unexpected Mondium primary identity, subkey or self-signature')
    }
    return fingerprint
  } finally {
    rmSync(home, { recursive: true, force: true })
  }
}

export const publicKey = checkBytes(readFileSync(new URL('../keys/mondium.asc', import.meta.url)))
