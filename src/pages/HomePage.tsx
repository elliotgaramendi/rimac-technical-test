import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useNavigate } from 'react-router-dom'

import { UserForm } from '@/components/insurance/UserForm'
import { AppLayout } from '@/components/layout/AppLayout'
import { ERROR_MESSAGES } from '@/constants/messages'
import { ROUTES } from '@/constants/routes'
import type { InsuranceFormSchema } from '@/schemas/insurance.schema'
import { getUser } from '@/services/user.service'
import { useInsuranceStore } from '@/store/insurance.store'

export function HomePage() {
  const navigate = useNavigate()
  const setApplicant = useInsuranceStore((state) => state.setApplicant)
  const [apiError, setApiError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(formData: InsuranceFormSchema) {
    setApiError(null)
    setIsSubmitting(true)

    try {
      const user = await getUser()
      setApplicant(user, formData)
      navigate(ROUTES.plans)
    } catch {
      setApiError(ERROR_MESSAGES.userFetch)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AppLayout>
      <Helmet>
        <title>Compra tu seguro de salud y empieza a ahorrar | RIMAC Seguros</title>
        <meta name="description" content="Ahorra en tu Seguro de Salud y aprovecha los beneficios de atención médica en clínicas y muchos otros más. Conoce más aquí." />
      </Helmet>

      <article className="min-h-dvh flex py-6 md:py-8">
        <div className="container px-6 mx-auto grid items-center gap-8 md:grid-cols-2 md:gap-24">
          <figure className="hidden md:block md:justify-self-end">
            <img
              src="/assets/home-hero-family.jpg"
              alt="Familia sonriendo en casa"
              width={480}
              height={560}
              className="rounded-3xl object-cover"
              loading="lazy"
            />
          </figure>

          <section
            aria-labelledby="home-title"
            className="flex flex-col gap-6 max-w-96 mx-auto md:mx-0"
          >
            <div className="flex gap-3">
              <div className="flex flex-col items-start justify-center gap-2 md:gap-3">
                <p className="rounded px-2 py-1 text-xs font-black text-black-rimac [background:var(--gradient-badge)] md:text-sm">
                  Seguro Salud Flexible
                </p>
                <h1
                  className="text-3xl font-black tracking-normal text-primary-text md:text-4xl"
                  id="home-title"
                >
                  Creado para ti y tu familia
                </h1>
              </div>

              <img
                src="/assets/home-hero-family.jpg"
                alt="Familia sonriendo en casa"
                width={136}
                height={160}
                className="rounded-3xl object-cover md:hidden"
                loading="lazy"
              />
            </div>

            <hr className="border-slate-300 md:hidden" />

            <p className="text-sm font-bold leading-6 text-primary-text md:text-base md:leading-7">
              Tú eliges cuánto pagar. Ingresa tus datos, cotiza y recibe nuestra asesoría. 100% online.
            </p>

            <UserForm
              apiError={apiError}
              isSubmitting={isSubmitting}
              onSubmit={handleSubmit}
            />
          </section>
        </div>
      </article>
    </AppLayout>
  )
}
