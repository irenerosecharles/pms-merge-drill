import test from "node:test"
import assert from "node:assert/strict"
import { quote } from "../src/pricing.mjs"

test("quote adds tax to the subtotal", () => {
  assert.equal(quote({ baseRateCents: 10000, taxPercent: 18, currency: "INR" }, 2), 23600)
})

test("loyalty discount applies before tax", () => {
  const rules = { basePriceCents: 10000, taxPercent: 18, loyaltyDiscountPercent: 10 }
  assert.equal(quote(rules, 3), 31860)
})

test("quote rounds up fractional cents", () => {
  assert.equal(quote({ baseRateCents: 1001, taxPercent: 10 }, 1), 1102)
})
