import { describe, expect, it } from 'vitest'

import { calculateAge } from '@/utils/calculate-age'

describe('calculateAge', () => {
  it('calculates age from a dd-MM-yyyy birthday', () => {
    const currentDate = new Date('2026-05-27T00:00:00')

    expect(calculateAge('02-04-1990', currentDate)).toBe(36)
  })

  it('returns 0 for invalid dates', () => {
    expect(calculateAge('invalid-date')).toBe(0)
  })
})
