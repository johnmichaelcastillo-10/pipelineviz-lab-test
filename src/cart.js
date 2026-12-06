/**
 * Shopping-cart maths. Prices are integer cents so totals never drift.
 * The Real GitHub Labs ask you to break and fix these on purpose.
 */

/** @param {{ price: number, qty: number }[]} items */
export function subtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0)
}

/** Percentage discount, rounded to the nearest cent. 0–100 only. */
export function applyDiscount(cents, percent) {
  if (percent < 0 || percent > 100) throw new RangeError('discount must be between 0 and 100')
  return Math.round(cents * (1 - percent / 100))
}

/** Subtotal, then discount, then shipping (free from 50.00). */
export function total(items, { discount = 0, shipping = 499 } = {}) {
  const afterDiscount = applyDiscount(subtotal(items), discount)
  const ship = afterDiscount >= 5000 || afterDiscount === 0 ? 0 : shipping
  return afterDiscount + ship
}
