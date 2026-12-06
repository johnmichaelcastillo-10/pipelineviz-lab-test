// Minimal lint: no console.log left in src/ except the server banner, no `debugger`, no TODO without an issue link.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const problems = []
for (const file of readdirSync('src')) {
  const path = join('src', file)
  readFileSync(path, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      if (/\bdebugger\b/.test(line)) problems.push(`${path}:${i + 1} remove debugger`)
      if (/TODO(?!\(#\d+\))/.test(line)) problems.push(`${path}:${i + 1} TODO needs an issue link, e.g. TODO(#12)`)
      if (/console\.log/.test(line) && !line.includes('cart service')) problems.push(`${path}:${i + 1} stray console.log`)
    })
}
if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
console.log('lint ok')
