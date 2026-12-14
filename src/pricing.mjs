export function quote(rules, nights) {
  const rateCents = rules.baseRateCents ?? rules.basePriceCents
  const discountPercent = rules.loyaltyDiscountPercent ?? 0
  const subtotal = rateCents * nights
  const discount = Math.round((subtotal * discountPercent) / 100)
  const discountedRate = (subtotal - discount) / nights
  const nightlyTax = Math.ceil((discountedRate * rules.taxPercent) / 100)
  return Math.ceil(discountedRate * nights + nightlyTax * nights)
}
