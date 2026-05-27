export const BACKEND_API_URL =
  import.meta.env.VITE_BACKEND_API_URL ??
  'https://rimac-front-end-challenge.netlify.app/api'

export const API_ENDPOINTS = {
  user: `${BACKEND_API_URL}/user.json`,
  plans: `${BACKEND_API_URL}/plans.json`,
} as const
