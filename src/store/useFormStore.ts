import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { FormStore, PersonalData, WorkData, LoanData } from './types';

const initialPersonalData: PersonalData = {
  phone: '',
  firstName: '',
  lastName: '',
  gender: '',
};

const initialWorkData: WorkData = {
  workplace: '',
  address: '',
};

const initialLoanData: LoanData = {
  amount: 600,
  term: 20,
};

/**
 * Zustand store с persist middleware
 *
 * Почему Zustand?
 * - Минимальный boilerplate по сравнению с Redux
 * - Отличная TypeScript поддержка из коробки
 * - Встроенный persist middleware для localStorage
 * - Легковесный (~1KB gzipped)
 * - Простой API без Provider-оберток
 */
export const useFormStore = create<FormStore>()(
  persist(
    (set) => ({
      personalData: initialPersonalData,
      workData: initialWorkData,
      loanData: initialLoanData,
      categories: [],

      setPersonalData: (data) =>
        set((state) => ({
          personalData: { ...state.personalData, ...data },
        })),

      setWorkData: (data) =>
        set((state) => ({
          workData: { ...state.workData, ...data },
        })),

      setLoanData: (data) =>
        set((state) => ({
          loanData: { ...state.loanData, ...data },
        })),

      setCategories: (categories) =>
        set({ categories }),

      reset: () =>
        set({
          personalData: initialPersonalData,
          workData: initialWorkData,
          loanData: initialLoanData,
        }),
    }),
    {
      name: 'loan-form-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        personalData: state.personalData,
        workData: state.workData,
        loanData: state.loanData,
      }),
    }
  )
);
