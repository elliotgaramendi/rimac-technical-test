import type { ReactNode } from 'react'

import { AppHeader } from '@/components/layout/AppHeader'
import { cn } from '@/lib/utils'

type AppLayoutProps = {
  children: ReactNode
  className?: string
}

export function AppLayout({ children, className }: AppLayoutProps) {
  return (
    <>
      <AppHeader />
      <main className={cn('min-h-dvh bg-background', className)}>
        {children}
      </main>
    </>
  )
}
