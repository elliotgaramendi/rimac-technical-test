export const ROUTES = {
  home: '/',
  plans: '/plans',
  summary: '/summary',
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]
