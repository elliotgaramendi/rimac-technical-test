import { z } from 'zod'

export const DOCUMENT_TYPE = {
  dni: 'DNI',
} as const

export const insuranceFormDefaults = {
  documentType: DOCUMENT_TYPE.dni,
  documentNumber: '87654321',
  phone: '987654321',
  acceptsPrivacy: false,
  acceptsCommunications: false,
} as const

export const insuranceFormSchema = z.object({
  documentType: z.literal(DOCUMENT_TYPE.dni),
  documentNumber: z
    .string()
    .trim()
    .regex(/^\d{8}$/, 'Ingresa un DNI válido de 8 dígitos.'),
  phone: z
    .string()
    .trim()
    .regex(/^\d{9}$/, 'Ingresa un celular válido de 9 dígitos.'),
  acceptsPrivacy: z
    .boolean()
    .refine(Boolean, 'Debes aceptar la política de privacidad.'),
  acceptsCommunications: z
    .boolean()
    .refine(Boolean, 'Debes aceptar la política de comunicaciones comerciales.'),
})

export const userApiSchema = z
  .object({
    name: z.string().trim().min(1),
    lastName: z.string().trim().min(1).optional(),
    last_name: z.string().trim().min(1).optional(),
    birthDay: z.string().trim().min(1).optional(),
    birth_day: z.string().trim().min(1).optional(),
  })
  .loose()
  .refine((data) => data.lastName ?? data.last_name, {
    message: 'Missing user last name.',
  })
  .refine((data) => data.birthDay ?? data.birth_day, {
    message: 'Missing user birth day.',
  })

export const planApiSchema = z
  .object({
    name: z.string().trim().min(1),
    price: z.coerce.number().nonnegative(),
    description: z.array(z.string().trim().min(1)).min(1),
    age: z.coerce.number().int().nonnegative(),
  })
  .loose()

export const plansApiSchema = z
  .object({
    list: z.array(planApiSchema),
  })
  .loose()

export type InsuranceFormSchema = z.infer<typeof insuranceFormSchema>
