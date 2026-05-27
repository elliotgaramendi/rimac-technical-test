import { describe, expect, it } from 'vitest'

import { calculateDiscount } from '@/utils/calculate-discount'

describe('calculateDiscount', () => {
  it('keeps the original price for self quotes', () => {
    expect(calculateDiscount(99, 'self')).toEqual({
      discount: 0,
      finalPrice: 99,
    })
  })

  it('applies a five percent discount for another person', () => {
    expect(calculateDiscount(99, 'other')).toEqual({
      discount: 5,
      finalPrice: 94.05,
    })
  })
})
