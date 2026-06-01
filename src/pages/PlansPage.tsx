import { useQuery } from '@tanstack/react-query'
import { ChevronLeft } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'

import { PersonTypeSelector } from '@/components/insurance/PersonTypeSelector'
import { PlanList } from '@/components/insurance/PlanList'
import { AppLayout } from '@/components/layout/AppLayout'
import { StepProgress } from '@/components/layout/StepProgress'
import { ROUTES } from '@/constants/routes'
import { getPlans } from '@/services/plans.service'
import { useInsuranceStore } from '@/store/insurance.store'
import type { PersonType, Plan } from '@/types/insurance.types'
import { calculateAge } from '@/utils/calculate-age'
import { calculateDiscount } from '@/utils/calculate-discount'

export function PlansPage() {
  const navigate = useNavigate()
  const user = useInsuranceStore((state) => state.user)
  const selectedPersonType = useInsuranceStore(
    (state) => state.selectedPersonType,
  )
  const setPersonType = useInsuranceStore((state) => state.setPersonType)
  const selectPlan = useInsuranceStore((state) => state.selectPlan)
  const reset = useInsuranceStore((state) => state.reset)

  const plansQuery = useQuery({
    enabled: Boolean(user),
    queryFn: getPlans,
    queryKey: ['plans'],
  })

  const userAge = user ? calculateAge(user.birthDay) : 0
  const filteredPlans =
    plansQuery.data?.list.filter((plan) => userAge <= plan.age) ?? []

  function handleBack() {
    reset()
    navigate(ROUTES.home)
  }

  function handlePersonTypeSelect(personType: PersonType) {
    setPersonType(personType)
  }

  function handlePlanSelect(plan: Plan) {
    if (!selectedPersonType) {
      return
    }

    const pricing = calculateDiscount(plan.price, selectedPersonType)
    selectPlan(plan, {
      discount: pricing.discount,
      finalPrice: pricing.finalPrice,
      personType: selectedPersonType,
    })
    navigate(ROUTES.summary)
  }

  return (
    <AppLayout className="bg-surface-plans pt-14 md:pt-15">
      <Helmet>
        <title>Compra tu seguro de salud y empieza a ahorrar | RIMAC Seguros</title>
        <meta
          name="description"
          content="Ahorra en tu seguro de salud y accede a atención médica en clínicas, beneficios exclusivos y más con RIMAC."
        />
      </Helmet>

      <StepProgress currentStep={1} onBack={handleBack} />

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
            aria-labelledby="plans-title"
            className="mx-auto flex w-full max-w-3xl flex-col gap-8"
          >
            <div className="flex flex-col gap-3 md:text-center">
              <h1
                className="text-4xl font-black leading-tight text-primary-text md:text-5xl"
                id="plans-title"
              >
                {user?.name} ¿Para quién deseas cotizar?
              </h1>
              <p className="text-xl leading-8 text-primary-text md:text-base">
                Selecciona la opción que se ajuste más a tus necesidades.
              </p>
            </div>

            <PersonTypeSelector
              selectedPersonType={selectedPersonType}
              onSelect={handlePersonTypeSelect}
            />
          </section>

          {selectedPersonType ? (
            <PlanList
              isError={plansQuery.isError}
              isLoading={plansQuery.isLoading}
              personType={selectedPersonType}
              plans={filteredPlans}
              onSelectPlan={handlePlanSelect}
            />
          ) : null}
        </div>
      </article>
    </AppLayout>
  )
}
