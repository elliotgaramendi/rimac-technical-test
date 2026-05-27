import type { PersonType } from '@/types/insurance.types'

const OTHER_PERSON_DISCOUNT_PERCENTAGE = 5

export type DiscountResult = {
  discount: number
  finalPrice: number
}

function roundToCurrency(value: number) {
  return Math.round(value * 100) / 100
}

export function calculateDiscount(
  price: number,
  personType: PersonType,
): DiscountResult {
  const discount = personType === 'other' ? OTHER_PERSON_DISCOUNT_PERCENTAGE : 0
  const discountAmount = price * (discount / 100)

  return {
    discount,
    finalPrice: roundToCurrency(price - discountAmount),
  }
}
