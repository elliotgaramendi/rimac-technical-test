import { ArrowLeft } from 'lucide-react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

import { AppLayout } from '@/components/layout/AppLayout'
import { ROUTES } from '@/constants/routes'

export function NotFoundPage() {
  return (
    <AppLayout className="bg-surface-plans">
      <Helmet>
        <title>Página no encontrada | RIMAC Seguros</title>
        <meta
          name="description"
          content="No encontramos la página que buscas. Vuelve al inicio para cotizar tu seguro de salud con RIMAC."
        />
      </Helmet>

      <article className="min-h-dvh flex items-center py-16 md:py-24">
        <div className="container px-6 mx-auto">
          <section
            aria-labelledby="not-found-title"
            className="mx-auto flex max-w-2xl flex-col items-start gap-6 rounded-3xl bg-white-rimac p-8 shadow-sm md:p-10"
          >
            <p className="text-sm font-black uppercase tracking-widest text-progress">
              Error 404
            </p>
            <div className="flex flex-col gap-3">
              <h1
                className="text-4xl font-black leading-tight text-primary-text md:text-5xl"
                id="not-found-title"
              >
                No encontramos la página que buscas.
              </h1>
              <p className="text-lg leading-7 text-primary-text">
                Puedes volver al inicio y continuar con tu cotización.
              </p>
            </div>

            <Link
              className="inline-flex items-center gap-2 rounded-full bg-black-rimac px-8 py-4 text-base font-black text-white-rimac transition-colors hover:bg-primary-text/90"
              to={ROUTES.home}
            >
              <ArrowLeft aria-hidden="true" className="size-5" />
              Volver al inicio
            </Link>
          </section>
        </div>
      </article>
    </AppLayout>
  )
}
