import { createServer } from 'node:http'
import { total } from './cart.js'

export const VERSION = process.env.APP_VERSION ?? 'dev'

const DEMO_CART = [
  { sku: 'mug', price: 1299, qty: 2 },
  { sku: 'sticker', price: 250, qty: 4 },
]

export const server = createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'content-type': 'application/json' })
    res.end(JSON.stringify({ status: 'ok', version: VERSION }))
    return
  }
  if (req.url === '/cart') {
    res.writeHead(200, { 'content-type': 'application/json' })
    res.end(JSON.stringify({ items: DEMO_CART, totalCents: total(DEMO_CART) }))
    return
  }
  res.writeHead(404, { 'content-type': 'application/json' })
  res.end(JSON.stringify({ error: 'not found' }))
})
