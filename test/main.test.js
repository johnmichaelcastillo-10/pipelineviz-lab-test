import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'

// The v1.1.0 incident: main.js listened on PORT + 1, and no unit test started it.
// This starts the real entry point on a free port and checks it answers there.
test('main.js serves /health on exactly the PORT it is given', async () => {
  const port = 3900 + Math.floor(Math.random() * 90)
  const child = spawn(process.execPath, ['src/main.js'], { env: { ...process.env, PORT: String(port) }, stdio: 'ignore' })
  try {
    let res
    for (let i = 0; i < 40 && !res; i++) {
      await new Promise((r) => setTimeout(r, 100))
      res = await fetch(`http://127.0.0.1:${port}/health`).catch(() => undefined)
    }
    assert.ok(res, `nothing answered on port ${port}`)
    assert.equal(res.status, 200)
  } finally {
    child.kill()
  }
})
