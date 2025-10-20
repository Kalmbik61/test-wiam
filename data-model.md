# Data Model & TypeScript Interfaces

**Feature**: Multi-Step Loan Application Form
**Date**: 2025-10-20
**Purpose**: Define all TypeScript interfaces, types, and data structures

---

## Form Data Structures

### 1. Personal Data (Form 1)

```typescript
/**
 * Personal information collected in Form 1
 */
export interface PersonalData {
  /** Phone number in format 0XXX XXX XXX */
  phone: string;
  /** User's first name */
  firstName: string;
  /** User's last name */
  lastName: string;
  /** User's gender */
  gender: Gender;
}

/**
 * Gender options for personal data
 */
export enum Gender {
  Male = 'male',
  Female = 'female'
}

/**
 * Alternative type definition if enum not preferred
 */
export type GenderType = 'male' | 'female';
```

**Validation Rules**:
- `phone`: Required, must match pattern `0\d{3} \d{3} \d{3}`
- `firstName`: Required, min length 2, max length 50
- `lastName`: Required, min length 2, max length 50
- `gender`: Required, must be one of enum values

---

### 2. Employment Data (Form 2)

```typescript
/**
 * Employment and address information collected in Form 2
 */
export interface EmploymentData {
  /** Workplace category selected from API options */
  workplace: string;
  /** Residential address */
  address: string;
}
```

**Validation Rules**:
- `workplace`: Required, must be non-empty string from categories API
- `address`: Required, min length 10, max length 200

---

### 3. Loan Parameters (Form 3)

```typescript
/**
 * Loan amount and duration parameters collected in Form 3
 */
export interface LoanParameters {
  /** Loan amount in USD */
  amount: number;
  /** Loan duration in days */
  duration: number;
}

/**
 * Loan parameter constraints
 */
export const LOAN_CONSTRAINTS = {
  amount: {
    min: 200,
    max: 1000,
    step: 100,
    default: 200
  },
  duration: {
    min: 10,
    max: 30,
    step: 1,
    default: 10
  }
} as const;
```

**Validation Rules**:
- `amount`: Required, must be between 200-1000, step of 100
- `duration`: Required, must be between 10-30, step of 1

---

### 4. Complete Application Data

```typescript
/**
 * Complete loan application data combining all form steps
 */
export interface ApplicationData {
  personalData: PersonalData | null;
  employmentData: EmploymentData | null;
  loanParameters: LoanParameters | null;
}

/**
 * Initialized empty application state
 */
export const initialApplicationData: ApplicationData = {
  personalData: null,
  employmentData: null,
  loanParameters: null
};

/**
 * Type guard to check if application is complete
 */
export function isApplicationComplete(data: ApplicationData): boolean {
  return (
    data.personalData !== null &&
    data.employmentData !== null &&
    data.loanParameters !== null
  );
}

/**
 * Type guard with assertion for complete application
 */
export interface CompleteApplicationData {
  personalData: PersonalData;
  employmentData: EmploymentData;
  loanParameters: LoanParameters;
}

export function assertApplicationComplete(
  data: ApplicationData
): asserts data is CompleteApplicationData {
  if (!isApplicationComplete(data)) {
    throw new Error('Application data is incomplete');
  }
}
```

---

## API Data Structures

### 1. Categories API Response

```typescript
/**
 * Response from GET https://dummyjson.com/products/categories
 * Array of category strings
 */
export type CategoriesResponse = string[];

/**
 * API response wrapper with metadata
 */
export interface CategoriesApiResponse {
  data: string[];
  timestamp: number;  // For cache validation
}

/**
 * Example response:
 * [
 *   "beauty",
 *   "fragrances",
 *   "furniture",
 *   "groceries",
 *   ...
 * ]
 */
```

---

### 2. Submission API Request/Response

```typescript
/**
 * Request payload for POST https://dummyjson.com/products/add
 */
export interface SubmissionRequest {
  /** Full name in format "firstName lastName" */
  title: string;
}

/**
 * Response from submission API
 * Note: dummyjson returns mock data with id
 */
export interface SubmissionResponse {
  id: number;
  title: string;
  [key: string]: any;  // API may return additional fields
}

/**
 * Normalized submission result for application use
 */
export interface SubmissionResult {
  success: boolean;
  data?: SubmissionResponse;
  error?: string;
}
```

**Example Request**:
```json
{
  "title": "Иванов Иван"
}
```

**Example Response**:
```json
{
  "id": 101,
  "title": "Иванов Иван"
}
```

---

## Validation Structures

### 1. Validation Errors

```typescript
/**
 * Field-specific validation error
 */
export interface FieldError {
  /** Name of the field with error */
  field: string;
  /** User-friendly error message */
  message: string;
}

/**
 * Map of field names to error messages
 */
export type ValidationErrors = Record<string, string>;

/**
 * Validation result
 */
export interface ValidationResult {
  /** Whether validation passed */
  isValid: boolean;
  /** Map of field errors */
  errors: ValidationErrors;
}
```

**Example Usage**:
```typescript
const errors: ValidationErrors = {
  phone: 'Телефон обязателен для заполнения',
  firstName: 'Имя должно содержать минимум 2 символа'
};
```

---

### 2. Validation Rules

```typescript
/**
 * Validation rule function type
 */
export type ValidationRule<T = any> = (value: T) => string | null;

/**
 * Field validation configuration
 */
export interface FieldValidation<T = any> {
  /** Validation rules for this field */
  rules: ValidationRule<T>[];
  /** Whether field is required */
  required?: boolean;
}

/**
 * Form validation schema
 */
export type ValidationSchema<T> = {
  [K in keyof T]?: FieldValidation<T[K]>;
};

/**
 * Example: Personal data validation schema
 */
export const personalDataSchema: ValidationSchema<PersonalData> = {
  phone: {
    required: true,
    rules: [
      (value) => !value ? 'Телефон обязателен' : null,
      (value) => !/^0\d{3} \d{3} \d{3}$/.test(value) ? 'Неверный формат телефона' : null
    ]
  },
  firstName: {
    required: true,
    rules: [
      (value) => !value ? 'Имя обязательно' : null,
      (value) => value.length < 2 ? 'Имя должно содержать минимум 2 символа' : null
    ]
  },
  lastName: {
    required: true,
    rules: [
      (value) => !value ? 'Фамилия обязательна' : null,
      (value) => value.length < 2 ? 'Фамилия должна содержать минимум 2 символа' : null
    ]
  },
  gender: {
    required: true,
    rules: [
      (value) => !value ? 'Пол обязателен для выбора' : null
    ]
  }
};
```

---

## State Management Types (Zustand Store)

### 1. Zustand Store Interface

```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Global form state managed by Zustand store
 * Updated per spec clarifications 2025-10-20
 */
export interface FormStore {
  // Form data state
  /** Personal data from Form 1 */
  personalData: PersonalData | null;
  /** Employment data from Form 2 */
  employmentData: EmploymentData | null;
  /** Loan parameters from Form 3 */
  loanParameters: LoanParameters | null;

  // UI state
  /** Currently active step (1-3) */
  currentStep: number;
  /** Whether submission is in progress */
  isSubmitting: boolean;
  /** Submission error if any */
  submissionError: string | null;

  // Actions (setters)
  /** Update personal data (Form 1) */
  setPersonalData: (data: PersonalData) => void;
  /** Update employment data (Form 2) */
  setEmploymentData: (data: EmploymentData) => void;
  /** Update loan parameters (Form 3) */
  setLoanParameters: (data: LoanParameters) => void;
  /** Update current step */
  setCurrentStep: (step: number) => void;
  /** Start submission process */
  startSubmission: () => void;
  /** Mark submission as successful */
  submitSuccess: () => void;
  /** Mark submission as failed with error */
  submitError: (error: string) => void;
  /** Reset entire form to initial state */
  reset: () => void;

  // Async actions
  /** Submit application to API */
  submitApplication: () => Promise<void>;
}
```

---

### 2. Zustand Store Implementation

```typescript
/**
 * Zustand store with persist middleware
 * Persists only validated data to localStorage
 */
export const useFormStore = create<FormStore>()(
  persist(
    (set, get) => ({
      // Initial state
      personalData: null,
      employmentData: null,
      loanParameters: null,
      currentStep: 1,
      isSubmitting: false,
      submissionError: null,

      // Setters
      setPersonalData: (data) => set({ personalData: data }),
      setEmploymentData: (data) => set({ employmentData: data }),
      setLoanParameters: (data) => set({ loanParameters: data }),
      setCurrentStep: (step) => set({ currentStep: step }),
      startSubmission: () => set({ isSubmitting: true, submissionError: null }),
      submitSuccess: () => set({ isSubmitting: false, submissionError: null }),
      submitError: (error) => set({ isSubmitting: false, submissionError: error }),

      reset: () => set({
        personalData: null,
        employmentData: null,
        loanParameters: null,
        currentStep: 1,
        isSubmitting: false,
        submissionError: null
      }),

      // Async actions
      submitApplication: async () => {
        const state = get();
        if (!isApplicationComplete(state)) {
          throw new Error('Application data is incomplete');
        }

        set({ isSubmitting: true, submissionError: null });

        try {
          const response = await fetch('https://dummyjson.com/products/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              title: `${state.personalData!.firstName} ${state.personalData!.lastName}`
            }),
            signal: AbortSignal.timeout(10000) // 10s timeout per spec
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          await response.json();
          set({ isSubmitting: false });
          // Success handled by component (shows modal + toast)
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Submission failed';
          set({ isSubmitting: false, submissionError: message });
          throw error;
        }
      }
    }),
    {
      name: 'loan-app-storage', // localStorage key
      // Persist only validated form data (not UI state)
      partialize: (state) => ({
        personalData: state.personalData,
        employmentData: state.employmentData,
        loanParameters: state.loanParameters
      })
    }
  )
);
```

---

### 3. Store Usage Patterns

```typescript
// In components - read state
const personalData = useFormStore(state => state.personalData);
const isSubmitting = useFormStore(state => state.isSubmitting);

// In components - call actions
const setPersonalData = useFormStore(state => state.setPersonalData);
const submitApplication = useFormStore(state => state.submitApplication);

// In components - multiple values
const { personalData, employmentData, setPersonalData } = useFormStore();

// Selector for performance (only re-render when specific data changes)
const fullName = useFormStore(state =>
  state.personalData
    ? `${state.personalData.firstName} ${state.personalData.lastName}`
    : ''
);
```

**Note**: Zustand automatically handles immutability via Immer internally when using `set()`.

---

### 4. Type Helpers for Store

```typescript
/**
 * Type guard to check if store has complete application data
 */
export function isApplicationComplete(state: Pick<FormStore, 'personalData' | 'employmentData' | 'loanParameters'>): boolean {
  return (
    state.personalData !== null &&
    state.employmentData !== null &&
    state.loanParameters !== null
  );
}

/**
 * Extract complete application data from store
 */
export function getCompleteApplicationData(state: FormStore): CompleteApplicationData | null {
  if (!isApplicationComplete(state)) {
    return null;
  }
  return {
    personalData: state.personalData!,
    employmentData: state.employmentData!,
    loanParameters: state.loanParameters!
  };
}
```

---

## Component Props Types

### 1. Input Component Props

```typescript
/**
 * Reusable text input props
 */
export interface TextInputProps {
  /** Input label */
  label: string;
  /** Input value */
  value: string;
  /** Change handler */
  onChange: (value: string) => void;
  /** Input placeholder */
  placeholder?: string;
  /** Error message */
  error?: string;
  /** Whether field is required */
  required?: boolean;
  /** Input type */
  type?: 'text' | 'email' | 'tel';
  /** HTML name attribute */
  name?: string;
}

/**
 * Select input props
 */
export interface SelectInputProps {
  /** Select label */
  label: string;
  /** Selected value */
  value: string;
  /** Change handler */
  onChange: (value: string) => void;
  /** Select options */
  options: SelectOption[];
  /** Error message */
  error?: string;
  /** Whether field is required */
  required?: boolean;
  /** Placeholder option */
  placeholder?: string;
}

/**
 * Select option structure
 */
export interface SelectOption {
  /** Option value */
  value: string;
  /** Option display label */
  label: string;
}

/**
 * Range slider props
 */
export interface RangeSliderProps {
  /** Slider label */
  label: string;
  /** Current value */
  value: number;
  /** Change handler */
  onChange: (value: number) => void;
  /** Minimum value */
  min: number;
  /** Maximum value */
  max: number;
  /** Step increment */
  step: number;
  /** Value display unit (e.g., "$", "days") */
  unit?: string;
  /** Error message */
  error?: string;
}
```

---

### 2. Modal Component Props

```typescript
/**
 * Success modal props
 */
export interface SuccessModalProps {
  /** Whether modal is open */
  isOpen: boolean;
  /** Modal close handler */
  onClose: () => void;
  /** User's full name */
  fullName: string;
  /** Approved loan amount */
  amount: number;
  /** Approved loan duration in days */
  duration: number;
}
```

---

## Utility Types

```typescript
/**
 * Make all properties optional (utility)
 */
export type PartialApplicationData = Partial<ApplicationData>;

/**
 * Extract form step type
 */
export type FormStep = 1 | 2 | 3;

/**
 * Async operation state
 */
export interface AsyncState<T = any> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * Categories hook return type
 */
export type UseCategoriesReturn = AsyncState<string[]> & {
  refetch: () => Promise<void>;
};
```

---

## Type Exports Summary

All types should be exported from centralized type files:

- `src/types/formData.ts`: PersonalData, EmploymentData, LoanParameters, ApplicationData
- `src/types/api.ts`: API request/response types
- `src/types/validation.ts`: Validation error types and schemas
- `src/store/useFormStore.ts`: Zustand store definition with persist middleware
- `src/types/store.ts`: FormStore interface and type helpers
- `src/types/components.ts`: All component props interfaces

---

---

## Toast Notification Types

```typescript
/**
 * Toast notification helper types for sonner
 */
import { toast } from 'sonner';

/**
 * Toast notification patterns used in the app
 */
export const AppToasts = {
  success: {
    submitted: () => toast.success('Application submitted successfully!'),
    dataLoaded: () => toast.success('Data loaded'),
  },
  error: {
    submitFailed: () => toast.error('Failed to submit application. Please try again.'),
    categoriesFailed: () => toast.error('Failed to load categories. Please try again.'),
    timeout: () => toast.error('Request timeout. Please check your connection.'),
  },
  loading: {
    submitting: () => toast.loading('Submitting application...'),
    loading: (message: string) => toast.loading(message),
  }
} as const;
```

---

## Next Steps

1. Create type files in `src/types/` directory
2. Create Zustand store in `src/store/useFormStore.ts` with persist middleware
3. Implement validation schemas in `src/utils/validation.ts` with hybrid timing (onBlur→onChange)
4. Use interfaces in component implementations
5. Ensure strict TypeScript compliance (no `any` types except API responses)
6. Configure sonner Toaster component in App.tsx

**Updated**: 2025-10-20 with Zustand store types per spec clarifications (replacing Context API)
