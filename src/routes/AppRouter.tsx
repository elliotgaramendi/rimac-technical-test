import { Route, Routes } from 'react-router-dom'

import { ROUTES } from '@/constants/routes'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { PlansPage } from '@/pages/PlansPage'
import { SummaryPage } from '@/pages/SummaryPage'
import { ProtectedRoute } from '@/routes/ProtectedRoute'
import { ScrollToTop } from '@/routes/ScrollToTop'
import {
  hasApplicantData,
  hasSelectedPlan,
  useInsuranceStore,
} from '@/store/insurance.store'

export function AppRouter() {
  const canViewPlans = useInsuranceStore(hasApplicantData)
  const canViewSummary = useInsuranceStore(hasSelectedPlan)

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route element={<ProtectedRoute isAllowed={canViewPlans} />}>
          <Route path={ROUTES.plans} element={<PlansPage />} />
        </Route>
        <Route element={<ProtectedRoute isAllowed={canViewSummary} />}>
          <Route path={ROUTES.summary} element={<SummaryPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
