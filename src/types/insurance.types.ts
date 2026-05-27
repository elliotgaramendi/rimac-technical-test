export type DocumentType = 'DNI'

export type PersonType = 'self' | 'other'

export interface InsuranceFormData {
  documentType: DocumentType
  documentNumber: string
  phone: string
  acceptsPrivacy: boolean
  acceptsCommunications: boolean
}

export interface User {
  name: string
  lastName: string
  birthDay: string
}

export interface Plan {
  name: string
  price: number
  description: string[]
  age: number
}

export interface PlansResponse {
  list: Plan[]
}

export interface SelectedPlan extends Plan {
  basePrice: number
  finalPrice: number
  discount: number
  personType: PersonType
}

export interface UserApiResponse extends User {
  [key: string]: unknown
}

export interface PlanApiResponse extends Plan {
  [key: string]: unknown
}

export interface PlansApiResponse {
  list: PlanApiResponse[]
  [key: string]: unknown
}

export interface UserApiResponseFallback {
  name: string
  last_name?: string
  birth_day?: string
  lastName?: string
  birthDay?: string
  [key: string]: unknown
}
