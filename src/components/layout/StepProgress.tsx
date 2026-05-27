import { ChevronLeft } from 'lucide-react'

import { cn } from '@/lib/utils'

type StepProgressProps = {
  currentStep: 1 | 2
  onBack?: () => void
}

export function StepProgress({ currentStep, onBack }: StepProgressProps) {
  const isSummaryStep = currentStep === 2

  return (
    <section className="border-b border-progress-track bg-progress-track/40 py-5 md:py-4">
      <div className="container px-6 mx-auto">
        <div className="flex items-center gap-4 md:hidden">
          <button
            aria-label="Volver al inicio"
            className="grid size-8 place-items-center rounded-full border-2 border-progress text-progress transition-colors disabled:border-progress-track disabled:text-indigo-300 disabled:opacity-70"
            disabled={!onBack}
            type="button"
            onClick={onBack}
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <p className="whitespace-nowrap text-xs font-black uppercase tracking-widest text-primary-text">
            Paso {currentStep} de 2
          </p>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-progress-track">
            <div
              className={cn(
                'h-full rounded-full bg-progress',
                isSummaryStep ? 'w-full' : 'w-1/3',
              )}
            />
          </div>
        </div>

        <div className="hidden items-center justify-center gap-4 md:flex">
          <div className="flex items-center gap-3">
            <span className="grid size-6 place-items-center rounded-full bg-progress text-sm font-bold text-white-rimac">
              1
            </span>
            <span className="font-bold text-primary-text">
              Planes y coberturas
            </span>
          </div>
          <span className="font-black tracking-widest text-progress">...</span>
          <div className="flex items-center gap-3">
            <span
              className={cn(
                'grid size-6 place-items-center rounded-full border text-sm font-bold',
                isSummaryStep
                ? 'border-progress bg-progress text-white-rimac'
                : 'border-indigo-400 text-indigo-400',
              )}
            >
              2
            </span>
            <span
              className={cn(
                'font-medium',
                isSummaryStep ? 'text-primary-text' : 'text-indigo-400',
              )}
            >
              Resumen
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
