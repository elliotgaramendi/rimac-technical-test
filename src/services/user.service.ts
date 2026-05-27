import { API_ENDPOINTS } from '@/constants/api'
import { apiClient, normalizeApiError } from '@/services/api.client'
import { adaptUserResponse } from '@/services/insurance.adapter'
import type { User } from '@/types/insurance.types'

export async function getUser(): Promise<User> {
  try {
    const { data } = await apiClient.get<unknown>(API_ENDPOINTS.user)

    return adaptUserResponse(data)
  } catch (error) {
    throw normalizeApiError(error)
  }
}
