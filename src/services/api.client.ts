import axios, { AxiosError } from 'axios'

import { BACKEND_API_URL } from '@/constants/api'

const API_TIMEOUT_MS = 10_000

export const apiClient = axios.create({
  baseURL: BACKEND_API_URL,
  timeout: API_TIMEOUT_MS,
  headers: {
    Accept: 'application/json',
  },
})

export class ApiRequestError extends Error {
  constructor(message = 'No pudimos obtener la información solicitada.') {
    super(message)
    this.name = 'ApiRequestError'
  }
}

export function normalizeApiError(error: unknown): ApiRequestError {
  if (error instanceof ApiRequestError) {
    return error
  }

  if (error instanceof AxiosError) {
    return new ApiRequestError()
  }

  return new ApiRequestError()
}
