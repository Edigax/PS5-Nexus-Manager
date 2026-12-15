import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const html = await readFile(new URL('../frontend/dist/index.html', import.meta.url), 'utf8')
assert.ok(html.includes('id="root"'), 'root mount element must survive the build')
assert.ok(!html.includes('https://cdn.jsdelivr.net/'), 'offline bundle must not reference external CDNs')
assert.ok(html.length < 1200000, 'frontend must remain compact')
console.log('Production bundle: offline bundle and compact HTML verified')
