import { Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

export function AppHeader() {
  return (
    <header className="fixed top-0 z-10 w-full bg-background">
      <nav className="py-3">
        <div className="container flex items-center justify-between px-6 mx-auto">
          <Link aria-label="RIMAC - Ir al inicio" to="/">
            <img
              alt="RIMAC"
              className="h-8 w-auto md:h-9"
              width={66}
              height={32}
              src="/assets/rimac-logo.png"
            />
          </Link>
          <div className="flex items-center gap-4 text-black-rimac">
            <span className="hidden text-xs font-semibold md:inline">
              ¡Compra por este medio!
            </span>
            <a
              aria-label="Llamar al (01) 411 6001"
              className="flex items-center gap-2 text-base font-bold tracking-wide md:text-xl"
              href="tel:+51014116001"
            >
              <Phone aria-hidden="true" className="size-4 fill-current" />
              <span>(01) 411 6001</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}
