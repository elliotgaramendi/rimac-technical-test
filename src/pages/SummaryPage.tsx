import { ChevronLeft } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import { Navigate, useNavigate } from 'react-router-dom'

import { SummaryCard } from '@/components/insurance/SummaryCard'
import { AppLayout } from '@/components/layout/AppLayout'
import { StepProgress } from '@/components/layout/StepProgress'
import { ROUTES } from '@/constants/routes'
import { useInsuranceStore } from '@/store/insurance.store'

export function SummaryPage() {
  const navigate = useNavigate()
  const formData = useInsuranceStore((state) => state.formData)
  const selectedPersonType = useInsuranceStore(
    (state) => state.selectedPersonType,
  )
  const selectedPlan = useInsuranceStore((state) => state.selectedPlan)
  const user = useInsuranceStore((state) => state.user)
  const personType = selectedPersonType ?? selectedPlan?.personType

  function handleBack() {
    navigate(ROUTES.plans)
  }

  if (!formData || !personType || !selectedPlan || !user) {
    return <Navigate replace to={ROUTES.home} />
  }

  return (
    <AppLayout className="bg-surface-plans pt-14 md:pt-15">
      <Helmet>
        <title>Resumen del seguro | RIMAC Seguros</title>
        <meta
          name="description"
          content="Revisa el resumen de tu seguro de salud, datos del responsable de pago y plan elegido con RIMAC."
        />
      </Helmet>

      <StepProgress currentStep={2} onBack={handleBack} />

      <article className="py-8 md:py-12">
        <div className="container px-6 mx-auto flex flex-col gap-8">
          <button
            className="hidden w-fit items-center gap-2 text-lg font-bold text-progress md:flex"
            type="button"
            onClick={handleBack}
          >
            <span className="grid size-5 place-items-center rounded-full border border-progress">
              <ChevronLeft aria-hidden="true" className="size-4" />
            </span>
            Volver
          </button>

          <section
            aria-labelledby="summary-title"
            className="mx-auto flex w-full max-w-5xl flex-col gap-8"
          >
            <h1
              className="text-4xl font-black leading-tight text-primary-text md:text-5xl"
              id="summary-title"
            >
              Resumen del seguro
            </h1>

            <SummaryCard
              formData={formData}
              personType={personType}
              selectedPlan={selectedPlan}
              user={user}
            />
          </section>
        </div>
      </article>
    </AppLayout>
  )
}
