import { test } from 'node:test'
import assert from 'node:assert/strict'
import { applyDiscount, subtotal, total } from '../src/cart.js'

const cart = [
  { price: 1299, qty: 2 },
  { price: 250, qty: 4 },
]

test('subtotal multiplies price by quantity', () => {
  assert.equal(subtotal(cart), 3598)
  assert.equal(subtotal([]), 0)
})

test('discount rounds to the nearest cent', () => {
  assert.equal(applyDiscount(3598, 10), 3238)
  assert.equal(applyDiscount(999, 0), 999)
  assert.throws(() => applyDiscount(100, 120), RangeError)
})

test('shipping is free from 50.00', () => {
  assert.equal(total(cart), 3598 + 499)
  assert.equal(total([{ price: 5000, qty: 1 }]), 5000)
  assert.equal(total([]), 0)
})
