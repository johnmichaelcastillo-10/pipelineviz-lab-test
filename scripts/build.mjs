// "Build": copy the service into dist/ and stamp the version, like a real bundler step would.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'

rmSync('dist', { recursive: true, force: true })
mkdirSync('dist', { recursive: true })
cpSync('src', 'dist', { recursive: true })
const version = process.env.APP_VERSION ?? process.env.GITHUB_SHA?.slice(0, 7) ?? 'dev'
writeFileSync('dist/build-info.json', JSON.stringify({ version, builtAt: new Date().toISOString() }, null, 2))
console.log(`built dist/ (version ${version})`)
