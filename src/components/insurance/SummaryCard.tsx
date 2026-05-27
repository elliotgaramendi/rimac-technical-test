import { Users } from 'lucide-react'

import type {
  InsuranceFormData,
  PersonType,
  SelectedPlan,
  User,
} from '@/types/insurance.types'
import { formatPrice } from '@/utils/format-price'

type SummaryCardProps = {
  formData: InsuranceFormData
  personType: PersonType
  selectedPlan: SelectedPlan
  user: User
}

const PERSON_TYPE_LABEL: Record<PersonType, string> = {
  other: 'Para alguien más',
  self: 'Para mí',
}

export function SummaryCard({
  formData,
  personType,
  selectedPlan,
  user,
}: SummaryCardProps) {
  const fullName = `${user.name} ${user.lastName}`
  const hasDiscount = selectedPlan.discount > 0

  return (
    <article className="flex flex-col gap-8 rounded-3xl bg-white-rimac p-8 shadow-sm md:p-10">
      <header className="flex flex-col gap-4">
        <p className="text-sm font-black uppercase tracking-widest text-primary-text">
          Precios calculados para:
        </p>
        <div className="flex items-center gap-4">
          <Users
            aria-hidden="true"
            className="size-8 shrink-0 fill-primary-text text-primary-text"
          />
          <h2 className="text-3xl font-black leading-tight text-primary-text md:text-2xl">
            {fullName}
          </h2>
        </div>
      </header>

      <hr className="border-progress-track" />

      <section className="flex flex-col gap-3 text-primary-text">
        <h3 className="text-2xl font-black md:text-lg">
          Responsable de pago
        </h3>
        <p className="text-xl md:text-base">
          {formData.documentType}: {formData.documentNumber}
        </p>
        <p className="text-xl md:text-base">Celular: {formData.phone}</p>
      </section>

      <section className="flex flex-col gap-3 text-primary-text">
        <h3 className="text-2xl font-black md:text-lg">Plan elegido</h3>
        <p className="text-xl md:text-base">{selectedPlan.name}</p>
        <p className="text-xl md:text-base">
          Tipo de cotización: {PERSON_TYPE_LABEL[personType]}
        </p>
        {hasDiscount ? (
          <p className="text-xl md:text-base">
            Descuento aplicado: {selectedPlan.discount}%
          </p>
        ) : null}
        <p className="text-xl md:text-base">
          Costo del Plan: {formatPrice(selectedPlan.finalPrice)} al mes
        </p>
      </section>
    </article>
  )
}
