import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { server } from '../src/server.js'

await new Promise((resolve) => server.listen(0, resolve))
const base = `http://127.0.0.1:${server.address().port}`
after(() => server.close())

test('GET /health answers ok', async () => {
  const res = await fetch(`${base}/health`)
  assert.equal(res.status, 200)
  assert.equal((await res.json()).status, 'ok')
})

test('GET /cart returns the demo total', async () => {
  const body = await (await fetch(`${base}/cart`)).json()
  assert.equal(body.totalCents, 4097)
})
