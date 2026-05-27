import { Building2, Home, Stethoscope } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { formatPrice } from '@/utils/format-price'
import type { PersonType, Plan } from '@/types/insurance.types'

type PlanCardProps = {
  discount: number
  finalPrice: number
  isRecommended?: boolean
  personType: PersonType
  plan: Plan
  onSelect: () => void
}

function PlanIcon({ planName }: { planName: string }) {
  if (planName.toLowerCase().includes('clínica')) {
    return (
      <Building2
        aria-hidden="true"
        className="size-12 text-primary-text"
        strokeWidth={2.2}
      />
    )
  }

  return (
    <Home
      aria-hidden="true"
      className="size-12 text-primary-text"
      strokeWidth={2.2}
    />
  )
}

export function PlanCard({
  discount,
  finalPrice,
  isRecommended = false,
  personType,
  plan,
  onSelect,
}: PlanCardProps) {
  const hasDiscount = personType === 'other' && discount > 0

  return (
    <article className="flex h-full w-full flex-col rounded-3xl bg-white-rimac p-8 shadow-sm">
      <header className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-3">
          {isRecommended ? (
            <span className="w-fit rounded-md bg-emerald-300 px-3 py-1 text-xs font-bold text-primary-text">
              Plan recomendado
            </span>
          ) : null}
          <h3 className="text-2xl font-black leading-tight text-primary-text">
            {plan.name}
          </h3>
        </div>
        <PlanIcon planName={plan.name} />
      </header>

      <section className="flex flex-col gap-1 pt-7">
        <p className="text-xs font-black uppercase tracking-wide text-indigo-400">
          Costo del plan
        </p>
        {hasDiscount ? (
          <p className="text-sm text-indigo-400 line-through">
            {formatPrice(plan.price)} antes
          </p>
        ) : null}
        <p className="text-xl font-black text-primary-text">
          {formatPrice(finalPrice)} al mes
        </p>
      </section>

      <hr className="my-7 border-progress-track" />

      <ul className="flex flex-1 flex-col gap-5 text-base leading-7 text-primary-text">
        {plan.description.map((item) => (
          <li className="flex gap-3" key={item}>
            <Stethoscope
              aria-hidden="true"
              className="mt-1 size-4 shrink-0 text-primary-text"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <Button
        className="mt-8 rounded-full bg-primary-rimac px-8 py-6 text-lg font-black text-white-rimac hover:bg-primary-rimac/90"
        type="button"
        onClick={onSelect}
      >
        Seleccionar plan
      </Button>
    </article>
  )
}
