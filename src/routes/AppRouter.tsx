import { Navigate, Route, Routes } from 'react-router-dom'

import { ROUTES } from '@/constants/routes'
import { HomePage } from '@/pages/HomePage'
import { PlansPage } from '@/pages/PlansPage'
import { SummaryPage } from '@/pages/SummaryPage'
import { ProtectedRoute } from '@/routes/ProtectedRoute'

export function AppRouter() {
  return (
    <Routes>
      <Route path={ROUTES.home} element={<HomePage />} />
      <Route element={<ProtectedRoute />}>
        <Route path={ROUTES.plans} element={<PlansPage />} />
        <Route path={ROUTES.summary} element={<SummaryPage />} />
      </Route>
      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  )
}
