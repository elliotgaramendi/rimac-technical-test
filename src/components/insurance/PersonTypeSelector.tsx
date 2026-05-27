import { Check, CirclePlus, Shield, User, Users } from 'lucide-react'

import { cn } from '@/lib/utils'
import type { PersonType } from '@/types/insurance.types'

type PersonTypeOption = {
  description: string
  icon: 'self' | 'other'
  title: string
  value: PersonType
}

const PERSON_TYPE_OPTIONS: PersonTypeOption[] = [
  {
    description: 'Cotiza tu seguro de salud y agrega familiares si así lo deseas.',
    icon: 'self',
    title: 'Para mí',
    value: 'self',
  },
  {
    description: 'Realiza una cotización para uno de tus familiares o cualquier persona.',
    icon: 'other',
    title: 'Para alguien más',
    value: 'other',
  },
]

type PersonTypeSelectorProps = {
  selectedPersonType: PersonType | null
  onSelect: (personType: PersonType) => void
}

function PersonTypeIcon({ type }: { type: PersonTypeOption['icon'] }) {
  if (type === 'self') {
    return (
      <span className="relative inline-flex size-11 items-center justify-center text-primary-text">
        <Shield aria-hidden="true" className="size-11" strokeWidth={2.4} />
        <User
          aria-hidden="true"
          className="absolute bottom-0 size-6 fill-primary-rimac text-primary-rimac"
        />
      </span>
    )
  }

  return (
    <span className="relative inline-flex size-11 items-center justify-center text-primary-text">
      <Shield aria-hidden="true" className="size-11" strokeWidth={2.4} />
      <Users aria-hidden="true" className="absolute size-5" strokeWidth={2.4} />
      <CirclePlus
        aria-hidden="true"
        className="absolute -bottom-1 right-0 size-5 fill-primary-rimac text-white-rimac"
      />
    </span>
  )
}

export function PersonTypeSelector({
  selectedPersonType,
  onSelect,
}: PersonTypeSelectorProps) {
  return (
    <section
      aria-label="Selecciona para quién deseas cotizar"
      className="grid gap-6 md:grid-cols-2"
    >
      {PERSON_TYPE_OPTIONS.map((option) => {
        const isSelected = selectedPersonType === option.value

        return (
          <button
            aria-pressed={isSelected}
            className={cn(
              'relative flex min-h-40 items-center gap-5 rounded-3xl border bg-white-rimac p-6 text-left shadow-sm transition md:min-h-52 md:flex-col md:items-start md:justify-center',
              isSelected
                ? 'border-2 border-primary-text'
                : 'border-transparent hover:border-progress-track',
            )}
            key={option.value}
            type="button"
            onClick={() => onSelect(option.value)}
          >
            <span
              className={cn(
                'absolute right-6 top-6 grid size-7 place-items-center rounded-full border',
                isSelected
                  ? 'border-success bg-success text-white-rimac'
                  : 'border-indigo-300 bg-white-rimac text-transparent',
              )}
            >
              <Check aria-hidden="true" className="size-5" strokeWidth={3} />
            </span>

            <PersonTypeIcon type={option.icon} />

            <span className="flex flex-col gap-2 pr-8">
              <span className="text-2xl font-black text-primary-text">
                {option.title}
              </span>
              <span className="text-base leading-6 text-primary-text">
                {option.description}
              </span>
            </span>
          </button>
        )
      })}
    </section>
  )
}
