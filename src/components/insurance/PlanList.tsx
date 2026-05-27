import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import type { Swiper as SwiperInstance } from 'swiper'
import 'swiper/css'
import { Swiper, SwiperSlide } from 'swiper/react'

import { PlanCard } from '@/components/insurance/PlanCard'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { ERROR_MESSAGES } from '@/constants/messages'
import type { PersonType, Plan } from '@/types/insurance.types'
import { calculateDiscount } from '@/utils/calculate-discount'

type PlanListProps = {
  isError: boolean
  isLoading: boolean
  personType: PersonType
  plans: Plan[]
  onSelectPlan: (plan: Plan) => void
}

function PlanSkeletons() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {[0, 1, 2].map((item) => (
        <Skeleton className="h-96 rounded-3xl bg-white-rimac" key={item} />
      ))}
    </div>
  )
}

export function PlanList({
  isError,
  isLoading,
  personType,
  plans,
  onSelectPlan,
}: PlanListProps) {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const pricedPlans = plans.map((plan) => ({
    plan,
    pricing: calculateDiscount(plan.price, personType),
  }))

  if (isLoading) {
    return <PlanSkeletons />
  }

  if (isError) {
    return (
      <Alert className="bg-white-rimac" variant="destructive">
        <AlertDescription>
          {ERROR_MESSAGES.plansFetch}
        </AlertDescription>
      </Alert>
    )
  }

  if (pricedPlans.length === 0) {
    return (
      <Alert className="bg-white-rimac">
        <AlertDescription>
          No encontramos planes disponibles para la edad del usuario.
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <section className="flex flex-col gap-8" aria-label="Planes disponibles">
      <Swiper
        className="plans-swiper w-full"
        slidesPerView={1}
        spaceBetween={24}
        breakpoints={{
          768: {
            slidesPerView: 3,
            spaceBetween: 32,
          },
        }}
        onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
        onSwiper={setSwiper}
      >
        {pricedPlans.map(({ plan, pricing }) => (
          <SwiperSlide key={plan.name}>
            <PlanCard
              discount={pricing.discount}
              finalPrice={pricing.finalPrice}
              isRecommended={plan.name.toLowerCase().includes('clínica')}
              personType={personType}
              plan={plan}
              onSelect={() => onSelectPlan(plan)}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="flex items-center justify-center gap-5 md:hidden">
        <button
          aria-label="Plan anterior"
          className="grid size-10 place-items-center rounded-full border-2 border-progress text-progress transition-colors disabled:border-progress-track disabled:text-indigo-300 disabled:opacity-70"
          disabled={activeIndex === 0}
          type="button"
          onClick={() => swiper?.slidePrev()}
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <span className="text-lg text-primary-text">
          {activeIndex + 1} / {pricedPlans.length}
        </span>
        <button
          aria-label="Plan siguiente"
          className="grid size-10 place-items-center rounded-full border-2 border-progress text-progress transition-colors disabled:border-progress-track disabled:text-indigo-300 disabled:opacity-70"
          disabled={activeIndex === pricedPlans.length - 1}
          type="button"
          onClick={() => swiper?.slideNext()}
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </section>
  )
}
