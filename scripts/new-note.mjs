#!/usr/bin/env node
// Scaffold a new note from templates/note-template.mdx.
//
// Usage: npm run new-note -- <track> <slug> "<Title>"
//   e.g. npm run new-note -- java collections "Collections Framework"

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const languages = {
  backend: 'txt',
  java: 'java',
  node: 'js',
  'system-design': 'txt',
}

const [track, slug, ...titleParts] = process.argv.slice(2)
const title = titleParts.join(' ').trim()

function fail(message) {
  console.error(`\n  ${message}\n`)
  console.error('  Usage: npm run new-note -- <track> <slug> "<Title>"')
  console.error(`  Tracks: ${Object.keys(languages).join(', ')}\n`)
  process.exit(1)
}

if (!track || !slug || !title) fail('Missing arguments.')
if (!(track in languages)) fail(`Unknown track "${track}".`)
if (!/^[a-z0-9]+(-[a-z0-9]+)*(\/[a-z0-9]+(-[a-z0-9]+)*)*$/.test(slug)) {
  fail(`Slug "${slug}" should be lowercase-with-dashes, e.g. "hash-map".`)
}

const file = join(root, 'src', 'app', track, ...slug.split('/'), 'page.mdx')
if (existsSync(file)) fail(`A note already exists at ${file}`)

const content = readFileSync(join(root, 'templates', 'note-template.mdx'), 'utf8')
  .replaceAll('__TITLE__', title.replaceAll("'", "\\'"))
  .replace(/^# .*$/m, `# ${title}`)
  .replaceAll('__LANG__', languages[track])

mkdirSync(dirname(file), { recursive: true })
writeFileSync(file, content)

const href = `/${track}/${slug}`
console.log(`\n  Created ${file}`)
console.log(`\n  Now add this to a "${track}" group in src/navigation.ts:\n`)
console.log(`    { title: '${title.replaceAll("'", "\\'")}', href: '${href}' },\n`)
