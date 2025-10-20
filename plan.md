# Implementation Plan: Multi-Step Loan Application Form

**Branch**: `001-loan-application-forms` | **Date**: 2025-10-20 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `spec.md`

## Summary

Develop a React TypeScript single-page application with three sequential forms for loan application data collection. The application implements strict validation, state persistence across navigation, external API integration for workplace categories, and concludes with a success modal displaying approval details. Technical approach emphasizes type safety, component modularity, SOLID principles, and professional error handling.

## Technical Context

**Language/Version**: TypeScript 5.x with strict mode enabled
**Primary Dependencies**: React 18+, Vite 5.x, React Router v6, Tailwind CSS 3.x, SCSS/SASS, Zustand 4.x, sonner
**Storage**: Zustand store with persist middleware for state management (validated data persisted to localStorage)
**Testing**: Vitest (Vite-native), React Testing Library (optional but encouraged)
**Target Platform**: Modern web browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
**Project Type**: Single-page web application (SPA) with client-side routing
**Performance Goals**: <100ms form validation response, <500ms API response handling, smooth 60fps UI interactions, 10s API timeout
**Constraints**: Phone mask 0XXX XXX XXX format, categories API cached, hybrid validation (onBlur→onChange), all fields mandatory
**Scale/Scope**: 3 forms, ~8-10 input fields total, 2 external API endpoints, 1 success modal, toast notifications

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Core Principles Compliance

**✓ I. TypeScript-First Development (NON-NEGOTIABLE)**
- All components will have explicit TypeScript interfaces
- Strict type checking enabled in tsconfig.json
- Form data, API responses, and props fully typed

**✓ II. Component Modularity & Reusability**
- Each form extracted as separate component (PersonalInfoForm, EmploymentForm, LoanParametersForm)
- Reusable input components (PhoneInput, RangeSlider, Select)
- Generic SuccessModal component

**✓ III. Form Validation & User Feedback (NON-NEGOTIABLE)**
- Required field validation on all inputs
- Real-time phone masking with validation
- Error messages displayed clearly
- Navigation blocked when validation fails

**✓ IV. State Management Clarity**
- Zustand store for global form state with persist middleware
- Immutable state updates
- Data persists across forward/backward navigation and browser refresh (validated data only)

**✓ V. API Integration Best Practices**
- Categories endpoint result cached/memoized
- Loading and error states for all API calls
- Typed interfaces for API responses
- Defensive error handling

**✓ VI. Styling Consistency**
- Tailwind utility classes for layout
- SCSS modules for custom component styles
- Consistent design system (spacing, colors, typography)

**✓ VII. Code Documentation**
- Third-party library choices justified in comments
- Complex validation logic documented
- API integration points documented

**✓ VIII. Design & Code Quality Principles (NON-NEGOTIABLE)**
- SOLID: Single responsibility per component, dependency inversion via props
- KISS: Simple form components without over-engineering
- YAGNI: Implement only test assignment requirements
- DRY: Extract reusable validation logic, input components, API utilities

### Technical Standards Compliance

**✓ Required Technology Stack**
- React 18+ with Vite ✓
- TypeScript with strict mode ✓
- React Router v6 ✓
- Tailwind CSS + SCSS ✓
- Zustand with persist middleware ✓
- sonner for toast notifications ✓

**✓ API Integration Requirements**
- GET https://dummyjson.com/products/categories (cached) ✓
- POST https://dummyjson.com/products/add ✓

**✓ Form Flow Requirements**
- 3 sequential forms with bidirectional navigation ✓
- Data persistence across navigation ✓
- Success modal after submission ✓

**GATE STATUS**: ✅ **PASS** - All constitution requirements satisfied by design

## Project Structure

### Documentation (this feature)

```
test-wiam/                   # Project root - all documentation here
├── plan.md                  # This file - Implementation plan
├── spec.md                  # Feature specification
├── research.md              # Technology decisions and best practices
├── data-model.md            # TypeScript interfaces and data structures
├── quickstart.md            # Setup and development guide
└── contracts/               # API contracts and schemas
    ├── categories-api.md
    └── submission-api.md
```

### Source Code (repository root)

```
test-wiam/
├── src/
│   ├── components/
│   │   ├── forms/
│   │   │   ├── PersonalInfoForm.tsx         # Form 1: Personal data
│   │   │   ├── EmploymentForm.tsx           # Form 2: Address & workplace
│   │   │   └── LoanParametersForm.tsx       # Form 3: Amount & duration
│   │   ├── inputs/
│   │   │   ├── PhoneInput.tsx               # Masked phone input component
│   │   │   ├── TextInput.tsx                # Reusable text input with validation
│   │   │   ├── SelectInput.tsx              # Reusable select dropdown
│   │   │   └── RangeSlider.tsx              # Reusable range slider
│   │   ├── modals/
│   │   │   └── SuccessModal.tsx             # Loan approval success modal
│   │   ├── layout/
│   │   │   ├── FormLayout.tsx               # Common form wrapper layout
│   │   │   └── Navigation.tsx               # Back/Next button component
│   │   └── common/
│   │       ├── LoadingSpinner.tsx           # Loading state component
│   │       ├── ErrorMessage.tsx             # Error display component
│   │       └── Toast.tsx                    # Toast notification wrapper (sonner)
│   ├── store/
│   │   ├── useFormStore.ts                  # Zustand store for form state
│   │   └── slices/                          # Store slices (optional organization)
│   │       ├── personalDataSlice.ts
│   │       ├── employmentDataSlice.ts
│   │       └── loanParametersSlice.ts
│   ├── types/
│   │   ├── formData.ts                      # Form data interfaces
│   │   ├── api.ts                           # API response interfaces
│   │   └── validation.ts                    # Validation error types
│   ├── services/
│   │   ├── api.ts                           # API client functions
│   │   └── categoriesCache.ts               # Categories caching logic
│   ├── hooks/
│   │   ├── useFormValidation.ts             # Form validation custom hook
│   │   ├── useCategories.ts                 # Categories fetching hook with cache
│   │   └── useFormNavigation.ts             # Navigation logic hook
│   ├── utils/
│   │   ├── validation.ts                    # Validation helper functions
│   │   └── constants.ts                     # App constants (loan min/max, etc.)
│   ├── styles/
│   │   ├── globals.scss                     # Global styles and resets
│   │   ├── variables.scss                   # SCSS variables (colors, spacing)
│   │   └── mixins.scss                      # SCSS mixins
│   ├── App.tsx                              # Main app component with routing
│   ├── main.tsx                             # App entry point
│   └── vite-env.d.ts                        # Vite type declarations
│
├── public/                                  # Static assets
├── tests/                                   # Test files (optional)
│   ├── unit/
│   └── integration/
│
├── index.html                               # HTML entry point
├── package.json                             # Dependencies
├── tsconfig.json                            # TypeScript configuration
├── tsconfig.node.json                       # TypeScript config for Vite
├── vite.config.ts                           # Vite configuration
├── tailwind.config.js                       # Tailwind CSS configuration
├── postcss.config.js                        # PostCSS configuration
└── README.md                                # Setup instructions and time tracking
```

**Structure Decision**: Single web application structure chosen as this is an SPA with no backend component. The `src/` directory is organized by technical concern (components, services, hooks) which aligns with React best practices for small-to-medium applications. Component subdirectories (`forms/`, `inputs/`, `modals/`) provide clear organization by component type.

## Complexity Tracking

*No constitutional violations - no complexity justifications needed.*

All design decisions align with constitution principles:
- Component modularity matches requirement for reusable, testable units
- API caching satisfies best practices principle
- TypeScript strict mode enforces type safety
- Three forms meet YAGNI (no over-engineering beyond requirements)

## Phase 0: Research

See `research.md` for:
- Phone masking library selection and justification (react-input-mask)
- Form validation approach (custom with hybrid timing: onBlur→onChange)
- State management pattern (Zustand with persist middleware)
- Toast notifications (sonner library)
- Slider component choice (native HTML5 range inputs)
- API caching strategy (Zustand store + 10s timeout)
- Tailwind + SCSS integration setup
- Best practices for React Router v6 form navigation

## Phase 1: Design

See design artifacts:
- `data-model.md`: TypeScript interfaces for all form data, API responses, validation errors
- `contracts/`: API endpoint documentation with request/response examples
- `quickstart.md`: Development environment setup, Vite configuration, running the app

## Implementation Notes

1. **Initialization**: Bootstrap Vite React TypeScript project, install dependencies (React Router, Tailwind, SCSS loader, react-input-mask, Zustand, sonner)

2. **Foundation**: Set up Zustand store with persist middleware, routing structure (3 routes + root), global styles, Tailwind configuration, sonner Toaster component

3. **Component Development Order**:
   - Phase 1: Reusable inputs (TextInput, PhoneInput, SelectInput, RangeSlider)
   - Phase 2: Form 1 (PersonalInfoForm) with validation
   - Phase 3: Form 2 (EmploymentForm) with API integration
   - Phase 4: Form 3 (LoanParametersForm) with sliders
   - Phase 5: SuccessModal
   - Phase 6: Navigation components and error handling

4. **Testing Strategy**: Manual testing via browser for MVP, optional unit tests for validation logic and hooks

5. **Deployment**: Static build via `npm run build`, output to `dist/`

## Next Steps

1. ✅ Complete `research.md` (Phase 0) - library choices documented
2. ✅ Generate `data-model.md` (Phase 1) - TypeScript interfaces defined
3. ✅ Document API contracts (Phase 1) - both endpoints documented
4. ✅ Create `quickstart.md` (Phase 1) - setup instructions complete
5. Start implementation following this plan and quickstart guide
