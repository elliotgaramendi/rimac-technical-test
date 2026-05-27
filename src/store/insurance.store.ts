import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type {
  InsuranceFormData,
  PersonType,
  Plan,
  SelectedPlan,
  User,
} from '@/types/insurance.types'

type InsuranceState = {
  formData: InsuranceFormData | null
  user: User | null
  selectedPersonType: PersonType | null
  selectedPlan: SelectedPlan | null
}

type InsuranceActions = {
  setApplicant: (user: User, formData: InsuranceFormData) => void
  setPersonType: (personType: PersonType) => void
  selectPlan: (
    plan: Plan,
    pricing: Pick<SelectedPlan, 'discount' | 'finalPrice' | 'personType'>,
  ) => void
  clearPlanSelection: () => void
  reset: () => void
}

export type InsuranceStore = InsuranceState & InsuranceActions

const initialState: InsuranceState = {
  formData: null,
  user: null,
  selectedPersonType: null,
  selectedPlan: null,
}

export const useInsuranceStore = create<InsuranceStore>()(
  persist(
    (set) => ({
      ...initialState,
      setApplicant: (user, formData) =>
        set({
          ...initialState,
          user,
          formData,
        }),
      setPersonType: (personType) =>
        set((state) => ({
          selectedPersonType: personType,
          selectedPlan:
            state.selectedPersonType === personType ? state.selectedPlan : null,
        })),
      selectPlan: (plan, pricing) =>
        set({
          selectedPersonType: pricing.personType,
          selectedPlan: {
            ...plan,
            basePrice: plan.price,
            finalPrice: pricing.finalPrice,
            discount: pricing.discount,
            personType: pricing.personType,
          },
        }),
      clearPlanSelection: () =>
        set({
          selectedPlan: null,
        }),
      reset: () => set(initialState),
    }),
    {
      name: 'rimac-insurance-store',
      partialize: (state) => ({
        formData: state.formData,
        user: state.user,
        selectedPersonType: state.selectedPersonType,
        selectedPlan: state.selectedPlan,
      }),
    },
  ),
)

export const hasApplicantData = (state: InsuranceStore) =>
  Boolean(state.formData && state.user)

export const hasSelectedPlan = (state: InsuranceStore) =>
  Boolean(state.selectedPlan)
