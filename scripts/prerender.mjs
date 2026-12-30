// Écrit dans dist/ les pages de chaque langue, après `vite build`.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { prerender } from '../node_modules/.prerender/prerender.js'

const files = prerender(readFileSync('dist/index.html', 'utf8'))
for (const [name, content] of Object.entries(files)) {
  const path = join('dist', name)
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, content)
}
console.log(`Pages écrites : ${Object.keys(files).join(', ')}`)
