import { describe, expect, it } from 'vitest'

import {
  insuranceFormDefaults,
  insuranceFormSchema,
} from '@/schemas/insurance.schema'

const validFormData = {
  ...insuranceFormDefaults,
  acceptsCommunications: true,
  acceptsPrivacy: true,
}

describe('insuranceFormSchema', () => {
  it('accepts valid form data', () => {
    expect(insuranceFormSchema.safeParse(validFormData).success).toBe(true)
  })

  it('rejects document numbers with a length different than eight digits', () => {
    const result = insuranceFormSchema.safeParse({
      ...validFormData,
      documentNumber: '1234567',
    })

    expect(result.success).toBe(false)
  })

  it('rejects phone numbers with a length different than nine digits', () => {
    const result = insuranceFormSchema.safeParse({
      ...validFormData,
      phone: '98765432',
    })

    expect(result.success).toBe(false)
  })

  it('requires privacy and commercial communications acceptance', () => {
    const result = insuranceFormSchema.safeParse({
      ...validFormData,
      acceptsCommunications: false,
      acceptsPrivacy: false,
    })

    expect(result.success).toBe(false)
  })
})
