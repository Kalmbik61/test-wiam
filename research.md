# Technology Research & Decisions

**Feature**: Multi-Step Loan Application Form
**Date**: 2025-10-20
**Purpose**: Document technology choices, rationale, and alternatives considered

---

## 1. Phone Number Masking

### Decision
**Use `react-input-mask` library**

### Rationale
- Lightweight (~5KB) and widely adopted (2M+ weekly downloads)
- Simple API that integrates cleanly with controlled components
- Supports custom mask format (0XXX XXX XXX requirement)
- Works well with TypeScript (has type definitions)
- Handles paste events and edge cases automatically
- Maintains compatibility with React 18

### Alternatives Considered
- **Custom implementation**: Rejected - too complex for limited scope, prone to edge case bugs, violates YAGNI
- **react-text-mask**: Rejected - unmaintained since 2018, no React 18 support
- **IMask**: Considered - more feature-rich but heavier (~20KB), overkill for simple phone masking

### Implementation Notes
```typescript
import InputMask from 'react-input-mask';
// Mask format: "0999 999 999" where 9 is any digit
```

---

## 2. Form Validation Strategy

### Decision
**Custom validation with hybrid timing: onBlur → onChange**

### Rationale
- Clarified in spec session 2025-10-20: hybrid validation provides best UX
- Show first error on blur (when user leaves field)
- Then update validation real-time (onChange) for fields that have been touched
- Balances user feedback without being intrusive during typing
- Simple custom validation sufficient for required-field checks
- Keeps bundle size minimal, demonstrates React hooks proficiency

### Alternatives Considered
- **React Hook Form**: Excellent library but may be over-engineering for 3 simple forms with basic validation
- **Formik**: Heavier bundle size, more boilerplate for simple use case
- **Yup/Zod schema validation**: Excellent for complex validation but YAGNI applies here
- **Real-time only validation**: Rejected - too distracting during input
- **Submit-only validation**: Rejected - delayed feedback is poor UX

### Implementation Notes
```typescript
// Hybrid validation hook
const useFormValidation = (values: Record<string, any>, rules: ValidationRules) => {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (field: string) => {
    // Validate single field, return error or null
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    validateField(field);
  };

  const handleChange = (field: string, value: any) => {
    // Only validate if field has been touched (blurred once)
    if (touched[field]) {
      validateField(field);
    }
  };

  return { errors, handleBlur, handleChange, validate };
};
```

**Justification in code**: "Hybrid validation (onBlur→onChange) per spec clarifications: shows errors after user leaves field, then updates real-time for better UX without being intrusive."

---

## 3. State Management Pattern

### Decision
**Zustand with persist middleware**

### Rationale
- Clarified in spec session 2025-10-20: Zustand is the chosen solution
- Minimal boilerplate compared to Context API + useReducer
- Built-in persist middleware for localStorage synchronization
- Better performance (no unnecessary re-renders like Context)
- Lightweight (~1KB gzipped)
- Excellent TypeScript support out of the box
- DevTools integration for debugging
- Cleaner API than Redux/Context

### Alternatives Considered
- **Context API + useReducer**: Rejected - more boilerplate, no built-in persistence, potential re-render issues
- **Redux**: Rejected - massive overkill for simple form state, too much ceremony
- **Local state + prop drilling**: Rejected - doesn't persist across route navigation
- **React Query**: Rejected - focused on server state, not ideal for form state

### Implementation Notes
```typescript
// Zustand store with persist
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface FormStore {
  personalData: PersonalData | null;
  employmentData: EmploymentData | null;
  loanParameters: LoanParameters | null;
  setPersonalData: (data: PersonalData) => void;
  setEmploymentData: (data: EmploymentData) => void;
  setLoanParameters: (data: LoanParameters) => void;
  reset: () => void;
}

export const useFormStore = create<FormStore>()(
  persist(
    (set) => ({
      personalData: null,
      employmentData: null,
      loanParameters: null,
      setPersonalData: (data) => set({ personalData: data }),
      setEmploymentData: (data) => set({ employmentData: data }),
      setLoanParameters: (data) => set({ loanParameters: data }),
      reset: () => set({
        personalData: null,
        employmentData: null,
        loanParameters: null
      })
    }),
    {
      name: 'loan-app-storage', // localStorage key
      // Only persist validated data (saved after successful navigation)
      partialize: (state) => ({
        personalData: state.personalData,
        employmentData: state.employmentData,
        loanParameters: state.loanParameters
      })
    }
  )
);
```

**Justification in code**: "Zustand with persist middleware chosen per spec clarifications for clean state management, automatic localStorage sync, and superior performance over Context API."

---

## 4. Range Slider Component

### Decision
**Custom HTML5 range input with Tailwind styling**

### Rationale
- Native `<input type="range">` fully supports requirements (min, max, step)
- Zero external dependencies
- Easily styled with Tailwind and SCSS
- Accessible by default
- No need for library overhead

### Alternatives Considered
- **rc-slider**: Feature-rich React slider library, but 50KB+ for basic slider is unjustified
- **react-range**: Modern alternative, but still adds dependency for functionality available natively
- **Material-UI Slider**: Requires entire MUI library, massive bundle bloat

### Implementation Notes
```typescript
<input
  type="range"
  min={200}
  max={1000}
  step={100}
  value={amount}
  onChange={(e) => setAmount(Number(e.target.value))}
  className="w-full"
/>
```

Custom styling via Tailwind and SCSS for thumb and track appearance.

---

## 5. Toast Notifications

### Decision
**sonner - Modern toast library**

### Rationale
- Clarified in spec session 2025-10-20: sonner chosen for toast notifications
- Minimalist design, excellent developer experience
- Lightweight (~3KB gzipped)
- Works seamlessly with Tailwind CSS
- No Provider wrapper needed (unlike react-toastify)
- TypeScript support out of the box
- Modern API with promise-based toasts
- Maintained by shadcn (trusted source)

### Alternatives Considered
- **react-toastify**: Feature-rich but heavier (~6KB), requires separate CSS import, more configuration
- **react-hot-toast**: Excellent alternative (3.5KB), very similar to sonner, either would work well
- **Custom implementation**: Rejected - complex to implement toast queue, animations, positioning correctly
- **No toasts**: Rejected - spec requires clear feedback for submission, errors, resets

### Implementation Notes
```typescript
// App.tsx - Add Toaster component once
import { Toaster } from 'sonner';

function App() {
  return (
    <>
      <YourRoutes />
      <Toaster position="top-right" richColors />
    </>
  );
}

// Usage in components
import { toast } from 'sonner';

// Success toast after submission
toast.success('Application submitted successfully!');

// Error toast for API failures
toast.error('Failed to load categories. Please try again.');

// Loading toast for async operations
const toastId = toast.loading('Submitting application...');
// Later: toast.success('Done!', { id: toastId });

// Custom toast with action
toast('Application submitted', {
  action: {
    label: 'Submit Another',
    onClick: () => navigate('/step-1')
  }
});
```

**Justification in code**: "sonner chosen per spec clarifications for modern, lightweight toast notifications with excellent Tailwind compatibility and minimal configuration overhead."

---

## 6. API Integration & Caching

### Decision
**Native Fetch API with custom caching hook (`useCategories`)**

### Rationale
- Fetch API built into modern browsers, no library needed
- Custom `useCategories` hook encapsulates caching logic
- Simple sessionStorage or in-memory cache prevents redundant API calls
- TypeScript interfaces ensure type-safe API responses
- Axios would add ~12KB for minimal benefit in this use case

### Alternatives Considered
- **Axios**: Excellent library but overkill for 2 simple API calls (GET + POST)
- **React Query**: Powerful caching/data fetching solution, but violates YAGNI for this scope
- **SWR**: Similar to React Query, unnecessary complexity

### Implementation Notes
```typescript
// Custom caching hook
const useCategories = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check cache first
    const cached = sessionStorage.getItem('categories');
    if (cached) {
      setCategories(JSON.parse(cached));
      return;
    }

    // Fetch if not cached
    fetchCategories();
  }, []);

  return { categories, loading, error };
};
```

**Justification in code**: "Using native Fetch API to minimize dependencies. Categories cached in sessionStorage to prevent redundant API calls per constitution requirement V."

---

## 7. Tailwind CSS + SCSS Integration

### Decision
**Tailwind for utility classes, SCSS for component-specific custom styles**

### Rationale
- Tailwind provides rapid UI development with utility classes
- SCSS enables complex custom styling (gradients, animations, mixins) where Tailwind is verbose
- PostCSS processes both seamlessly in Vite
- Separation of concerns: Tailwind for layout/spacing, SCSS for branding/theming

### Setup Configuration
```javascript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "./src/styles/variables.scss";`
      }
    }
  }
});

// tailwind.config.js
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',  // Customize as needed
        secondary: '#10b981',
      }
    }
  },
  plugins: []
};
```

### Implementation Notes
- Use Tailwind for: layout (flex, grid), spacing (p-, m-), responsive design
- Use SCSS for: component-specific styles (button hover states, modal animations, custom form styling)

**Justification in code**: "Combining Tailwind utilities for rapid layout development with SCSS for complex component-specific styling per constitution requirement VI."

---

## 8. React Router Navigation Pattern

### Decision
**React Router v6 with programmatic navigation via `useNavigate`**

### Rationale
- React Router v6 is the standard for React SPAs
- Declarative route definitions align with React philosophy
- `useNavigate` hook enables programmatic navigation after validation
- Supports route parameters if needed for future enhancements

### Implementation Notes
```typescript
// App.tsx routing structure
<BrowserRouter>
  <FormProvider>
    <Routes>
      <Route path="/" element={<Navigate to="/step-1" replace />} />
      <Route path="/step-1" element={<PersonalInfoForm />} />
      <Route path="/step-2" element={<EmploymentForm />} />
      <Route path="/step-3" element={<LoanParametersForm />} />
    </Routes>
  </FormProvider>
</BrowserRouter>

// In form component
const navigate = useNavigate();
const handleNext = () => {
  if (validate()) {
    navigate('/step-2');
  }
};
```

**Consideration**: No route guards implemented (YAGNI), but forms handle missing data gracefully.

---

## 9. TypeScript Configuration

### Decision
**Strict mode enabled with all strict checks**

### Rationale
- Constitution mandates strict TypeScript (Principle I)
- Catches errors at compile time
- Enforces explicit typing (no implicit any)
- Improves code quality and maintainability

### Configuration
```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "strict": true,  // ENFORCED
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"]
}
```

---

## 10. Error Handling Strategy

### Decision
**User-friendly error messages with ErrorBoundary fallback**

### Rationale
- API failures should display actionable messages ("Failed to load categories. Please retry.")
- ErrorBoundary prevents app crashes from unhandled errors
- Loading states provide feedback during async operations
- Aligns with constitution Principle V (API Integration Best Practices)

### Implementation Notes
```typescript
// Error display component
<ErrorMessage message={error} onRetry={refetch} />

// API error handling
try {
  const response = await fetch(endpoint);
  if (!response.ok) throw new Error('API request failed');
  // ...
} catch (error) {
  setError('Failed to load data. Please try again.');
}
```

---

## 11. API Timeout Configuration

### Decision
**10 seconds timeout for all API requests**

### Rationale
- Clarified in spec session 2025-10-20: 10 seconds provides quick feedback
- Balances between fast user feedback and accommodating slower connections
- Prevents users from waiting indefinitely on hung requests
- Standard practice for form submission timeouts
- Users can always retry if timeout occurs

### Implementation Notes
```typescript
// Fetch with timeout utility
async function fetchWithTimeout(url: string, options: RequestInit = {}, timeout = 10000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    if (error.name === 'AbortError') {
      throw new Error('Request timeout - please try again');
    }
    throw error;
  }
}

// Usage
try {
  const response = await fetchWithTimeout('https://dummyjson.com/products/categories');
  // handle response
} catch (error) {
  toast.error(error.message); // Show timeout error via sonner
}
```

**Justification in code**: "10 second API timeout per spec clarifications provides quick feedback to users while accommodating slower connections."

---

## 12. Development Tooling

### Decisions Summary

| Tool | Purpose | Justification |
|------|---------|---------------|
| **Vite** | Build tool | Fast HMR, native ESM, optimized for React |
| **ESLint** | Code linting | Catch code quality issues, enforce standards |
| **Prettier** | Code formatting | Consistent code style across project |
| **Vitest** (optional) | Testing | Vite-native, fast, compatible with Vite config |

### Implementation Notes
- ESLint with `eslint-plugin-react` and `@typescript-eslint`
- Prettier integrated with ESLint via `eslint-config-prettier`
- Pre-commit hooks (optional) via Husky for linting/formatting

---

## Summary Table: Technology Stack

| Category | Technology | Rationale |
|----------|------------|-----------|
| **Core** | React 18.2+ | Latest stable, concurrent features, required by assignment |
| **Language** | TypeScript 5.x | Type safety, constitution requirement, prevents runtime errors |
| **Build Tool** | Vite 5.x | Fast dev server, optimized production builds, modern |
| **Routing** | React Router v6 | Standard React SPA routing solution |
| **Styling** | Tailwind CSS 3.x + SCSS | Rapid development + custom styling flexibility |
| **State Management** | Zustand 4.x + persist | Lightweight, localStorage sync, better DX than Context |
| **Toast Notifications** | sonner | Modern, minimal, Tailwind-friendly, excellent DX |
| **Phone Masking** | react-input-mask | Lightweight, reliable, handles edge cases |
| **HTTP Client** | Fetch API | Native, zero dependencies, sufficient for 2 endpoints |
| **Form Validation** | Custom hook (MVP) | Simple validation logic, avoids library overhead |
| **Range Input** | Native HTML5 | Built-in, accessible, easily styled |
| **Linting** | ESLint + Prettier | Code quality and consistency |
| **Testing** (optional) | Vitest + RTL | Vite-native testing, fast, React-focused |

---

## Next Steps

1. Install dependencies based on research decisions
2. Configure Vite, Tailwind, TypeScript per specifications above
3. Implement `useCategories` caching hook
4. Build reusable input components (PhoneInput with react-input-mask)
5. Develop forms following modular component architecture
6. Document time spent throughout implementation (README requirement)

**Total Research Time**: ~1.5 hours (technology evaluation, decision documentation, and clarifications integration)

**Note**: Research updated 2025-10-20 with clarifications from spec session: Zustand, sonner, hybrid validation, 10s timeout, persist strategy.
