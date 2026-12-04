#!/usr/bin/env node
/**
 * Locks the team downloads page (team/<hidden folder>/index.html) with a password.
 *
 *   node tools/lock-downloads.mjs
 *
 * Asks for the team password (typed hidden, twice) and, for each download, its name, version, the link to the file
 * (e.g. a OneDrive "anyone with the link" share) and optionally the file on this PC (for its size and SHA-256).
 * Then writes them into the page ENCRYPTED: PBKDF2-SHA256 (600,000 rounds) → AES-256-GCM. The page and the site
 * repo never hold the link or the password in readable form. Run it again to change the password or the files.
 */
import { createHash, pbkdf2Sync, randomBytes, createCipheriv } from 'node:crypto'
import { createReadStream, readFileSync, readdirSync, statSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, join, basename } from 'node:path'
import { fileURLToPath } from 'node:url'
import readline from 'node:readline'

const SITE = join(dirname(fileURLToPath(import.meta.url)), '..')
const ITER = 600_000

// The page: the one folder under team/ with a lock:data block.
const teamDir = join(SITE, 'team')
const page = existsSync(teamDir)
  ? readdirSync(teamDir).map((d) => join(teamDir, d, 'index.html')).find((f) => existsSync(f) && readFileSync(f, 'utf8').includes('<!-- lock:data -->'))
  : null
if (!page) {
  console.error('No team downloads page found (team/<folder>/index.html with a lock:data block).')
  process.exit(1)
}

// ---------- questions (hidden for passwords when typed at a console; plain lines when piped, for tests) ----------
const tty = process.stdin.isTTY
const piped = tty ? null : readFileSync(0, 'utf8').split(/\r?\n/)
let pipedAt = 0
const rl = tty ? readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true }) : null
function ask(q, { hidden = false, def = '' } = {}) {
  if (!tty) {
    const v = piped[pipedAt++] ?? ''
    return Promise.resolve(v.trim() || def)
  }
  return new Promise((resolve) => {
    const prompt = `${q}${def ? ` [${def}]` : ''}: `
    if (!hidden) return rl.question(prompt, (a) => resolve(a.trim() || def))
    // Hide what is typed: print the prompt, then swallow the echo.
    const write = rl._writeToOutput
    rl._writeToOutput = (s) => (s.startsWith(prompt) ? write.call(rl, prompt) : write.call(rl, ''))
    rl.question(prompt, (a) => {
      rl._writeToOutput = write
      process.stdout.write('\n')
      resolve(a)
    })
  })
}
const sha256Of = (file) =>
  new Promise((resolve, reject) => {
    const h = createHash('sha256')
    createReadStream(file).on('data', (d) => h.update(d)).on('end', () => resolve(h.digest('hex'))).on('error', reject)
  })
const mb = (n) => `${Math.round(n / 1024 / 1024)} MB`

console.log(`\nTeam downloads page: ${page.slice(SITE.length + 1)}\n`)
const password = await ask('Team password (12+ characters)', { hidden: true })
if (password.length < 12) {
  console.error('Use at least 12 characters: anyone can copy the page and try passwords on their own computer.')
  process.exit(1)
}
if ((await ask('Type it again', { hidden: true })) !== password) {
  console.error('The two passwords are different. Nothing was changed.')
  process.exit(1)
}

const items = []
do {
  console.log(`\nDownload ${items.length + 1}`)
  const name = await ask('Name', { def: items.length ? '' : 'Atrium' })
  const about = await ask('One line about it', { def: items.length ? '' : 'The CraftedSoft back office: sales, licences, renewals, support and money.' })
  let url = await ask('Link to the file (https://…)')
  // A Google Drive share link (…/file/d/<id>/view): the direct download, so the button downloads instead of opening a preview.
  const drive = url.match(/^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)/i)
  if (drive) {
    url = `https://drive.google.com/uc?export=download&id=${drive[1]}`
    console.log(`Google Drive link: the button will download directly (${url}).`)
  }
  if (!/^https:\/\//i.test(url)) {
    console.error('The link must start with https://. Nothing was changed.')
    process.exit(1)
  }
  const local = await ask('The same file on this PC, for its size and checksum (optional)')
  const version = await ask('Version (optional)')
  const it = { name, about, url, version }
  if (local) {
    if (!existsSync(local)) {
      console.error(`Not found: ${local}. Nothing was changed.`)
      process.exit(1)
    }
    const st = statSync(local)
    it.file = basename(local)
    it.size = mb(st.size)
    it.date = st.mtime.toISOString().slice(0, 10)
    process.stdout.write('Working out the checksum… ')
    it.sha256 = await sha256Of(local)
    console.log('done')
  }
  items.push(it)
} while ((await ask('Add another download? (y/N)', { def: 'n' })).toLowerCase().startsWith('y'))
rl?.close()

// ---------- encrypt and write into the page ----------
const salt = randomBytes(16)
const iv = randomBytes(12)
const key = pbkdf2Sync(password, salt, ITER, 32, 'sha256')
const cipher = createCipheriv('aes-256-gcm', key, iv)
const data = Buffer.concat([cipher.update(JSON.stringify({ items }), 'utf8'), cipher.final(), cipher.getAuthTag()])
const blob = { v: 1, iter: ITER, salt: salt.toString('base64'), iv: iv.toString('base64'), data: data.toString('base64') }
const html = readFileSync(page, 'utf8').replace(
  /<!-- lock:data -->[\s\S]*?<!-- \/lock:data -->/,
  `<!-- lock:data -->\n  <script type="application/json" id="td-data">${JSON.stringify(blob)}</script>\n  <!-- /lock:data -->`
)
writeFileSync(page, html)
console.log(`\nLocked ${items.length} download${items.length === 1 ? '' : 's'} into ${page.slice(SITE.length + 1)}.`)
console.log('Publish the site as usual. Share the page address and the password with the team separately.')
