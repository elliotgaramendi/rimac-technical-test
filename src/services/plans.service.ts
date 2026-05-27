import { API_ENDPOINTS } from '@/constants/api'
import { apiClient, normalizeApiError } from '@/services/api.client'
import { adaptPlansResponse } from '@/services/insurance.adapter'
import type { PlansResponse } from '@/types/insurance.types'

export async function getPlans(): Promise<PlansResponse> {
  try {
    const { data } = await apiClient.get<unknown>(API_ENDPOINTS.plans)

    return adaptPlansResponse(data)
  } catch (error) {
    throw normalizeApiError(error)
  }
}
