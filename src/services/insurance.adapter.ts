import { ZodError } from 'zod'

import { plansApiSchema, userApiSchema } from '@/schemas/insurance.schema'
import type { PlansResponse, User } from '@/types/insurance.types'

export class InsuranceAdapterError extends Error {
  constructor(message = 'La información recibida no tiene el formato esperado.') {
    super(message)
    this.name = 'InsuranceAdapterError'
  }
}

function toAdapterError(error: unknown): InsuranceAdapterError {
  if (error instanceof InsuranceAdapterError) {
    return error
  }

  if (error instanceof ZodError) {
    return new InsuranceAdapterError()
  }

  return new InsuranceAdapterError()
}

export function adaptUserResponse(raw: unknown): User {
  try {
    const parsed = userApiSchema.parse(raw)
    const lastName = parsed.lastName ?? parsed.last_name
    const birthDay = parsed.birthDay ?? parsed.birth_day

    if (!lastName || !birthDay) {
      throw new InsuranceAdapterError()
    }

    return {
      name: parsed.name,
      lastName,
      birthDay,
    }
  } catch (error) {
    throw toAdapterError(error)
  }
}

export function adaptPlansResponse(raw: unknown): PlansResponse {
  try {
    const parsed = plansApiSchema.parse(raw)

    return {
      list: parsed.list.map((plan) => ({
        name: plan.name,
        price: plan.price,
        description: plan.description,
        age: plan.age,
      })),
    }
  } catch (error) {
    throw toAdapterError(error)
  }
}
