import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { type ReactNode } from 'react'

import { ROUTES } from '@/constants/routes'

type ProtectedRouteProps = {
  children?: ReactNode
  isAllowed?: boolean
  redirectTo?: string
}

export function ProtectedRoute({
  children,
  isAllowed = true,
  redirectTo = ROUTES.home,
}: ProtectedRouteProps) {
  const location = useLocation()

  if (!isAllowed) {
    return <Navigate to={redirectTo} replace state={{ from: location }} />
  }

  return children ?? <Outlet />
}
