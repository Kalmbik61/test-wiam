export interface PersonalData {
  phone: string;
  firstName: string;
  lastName: string;
  gender: 'male' | 'female' | '';
}

export interface WorkData {
  workplace: string;
  address: string;
}

export interface LoanData {
  amount: number;
  term: number;
}

export interface FormStore {
  personalData: PersonalData;
  workData: WorkData;
  loanData: LoanData;
  categories: string[];

  setPersonalData: (data: Partial<PersonalData>) => void;
  setWorkData: (data: Partial<WorkData>) => void;
  setLoanData: (data: Partial<LoanData>) => void;
  setCategories: (categories: string[]) => void;
  reset: () => void;
}

export interface ValidationErrors {
  phone?: string;
  firstName?: string;
  lastName?: string;
  gender?: string;
  workplace?: string;
  address?: string;
}
