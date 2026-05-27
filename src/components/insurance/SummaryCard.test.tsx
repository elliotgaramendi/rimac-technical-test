import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { SummaryCard } from '@/components/insurance/SummaryCard'
import type {
  InsuranceFormData,
  SelectedPlan,
  User,
} from '@/types/insurance.types'

const user: User = {
  birthDay: '02-04-1990',
  lastName: 'Miranda Díaz',
  name: 'Rocío',
}

const formData: InsuranceFormData = {
  acceptsCommunications: true,
  acceptsPrivacy: true,
  documentNumber: '87654321',
  documentType: 'DNI',
  phone: '987654321',
}

const selectedPlan: SelectedPlan = {
  age: 70,
  basePrice: 99,
  description: ['Consultas en clínica para cualquier especialidad.'],
  discount: 5,
  finalPrice: 94.05,
  name: 'Plan en Casa y Clínica',
  personType: 'other',
  price: 99,
}

describe('SummaryCard', () => {
  it('renders user, payment and selected plan information', () => {
    render(
      <SummaryCard
        formData={formData}
        personType="other"
        selectedPlan={selectedPlan}
        user={user}
      />,
    )

    expect(screen.getByText('Rocío Miranda Díaz')).toBeInTheDocument()
    expect(screen.getByText('DNI: 87654321')).toBeInTheDocument()
    expect(screen.getByText('Celular: 987654321')).toBeInTheDocument()
    expect(screen.getByText('Plan en Casa y Clínica')).toBeInTheDocument()
    expect(screen.getByText('Tipo de cotización: Para alguien más')).toBeInTheDocument()
    expect(screen.getByText('Descuento aplicado: 5%')).toBeInTheDocument()
    expect(screen.getByText('Costo del Plan: S/ 94.05 al mes')).toBeInTheDocument()
  })
})
