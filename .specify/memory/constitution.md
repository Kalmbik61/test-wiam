<!--
SYNC IMPACT REPORT
==================
Version Change: 1.0.0 → 1.1.0
Modified Principles: N/A
Added Sections:
  - Core Principle VIII: Design & Code Quality Principles (SOLID, KISS, YAGNI, DRY)
Removed Sections: N/A
Templates Status:
  ✅ plan-template.md - Compatible (web app structure)
  ✅ spec-template.md - Compatible (user story format matches multi-form flow)
  ✅ tasks-template.md - Compatible (phase-based approach fits form development)
Follow-up TODOs: None
Amendment Reason: MINOR bump - Added new principle section for software design fundamentals
==================
-->

# React Loan Application Constitution

## Core Principles

### I. TypeScript-First Development

All code MUST be written in TypeScript with strict type checking enabled. Type safety is NON-NEGOTIABLE.

- No `any` types except when interfacing with untyped third-party libraries (must be justified in comments)
- All component props MUST have explicit interface definitions
- All API responses MUST have typed interfaces
- All form data structures MUST have explicit type definitions
- Function return types MUST be explicitly declared

**Rationale**: TypeScript prevents runtime errors, improves code maintainability, and provides better developer experience through autocomplete and refactoring support. This is a core requirement of the test assignment.

### II. Component Modularity & Reusability

Components MUST be designed as standalone, reusable units following single responsibility principle.

- Each form MUST be a separate component
- Form controls (inputs, selects, sliders) MUST be extracted as reusable components
- Modal components MUST be generic and configurable
- Components MUST accept props for customization rather than hard-coding values
- Components MUST NOT directly access global state unless absolutely necessary

**Rationale**: Modular components are easier to test, maintain, and reuse. This approach demonstrates professional React development practices expected in a production environment.

### III. Form Validation & User Feedback (NON-NEGOTIABLE)

All form fields MUST implement validation with clear, immediate user feedback. This is a mandatory requirement.

- Required field validation MUST be implemented for all mandatory fields
- Validation errors MUST be displayed to users in real-time or on submission attempt
- Phone number input MUST enforce 0XXX XXX XXX mask format
- Users MUST NOT be able to proceed to next form with invalid/incomplete data
- Success states MUST be clearly communicated to users

**Rationale**: The test assignment explicitly requires validation for all fields and error display when attempting to proceed with incomplete forms. This is a critical user experience requirement.

### IV. State Management Clarity

Application state MUST be managed using React Context API or similar solution with clear data flow.

- Form data from all steps MUST persist across navigation (forward and backward)
- State MUST be accessible to all form components
- State updates MUST be immutable
- Side effects (API calls) MUST be clearly separated from state management
- Navigation state MUST preserve all previously entered data

**Rationale**: The test assignment requires data persistence across forms and the ability to navigate back without losing data. Clear state management ensures this requirement is met reliably.

### V. API Integration Best Practices

External API calls MUST follow defensive programming practices with proper error handling.

- API responses MUST be cached/memoized to prevent redundant calls (specifically for categories endpoint)
- Loading states MUST be shown during API operations
- Error states MUST be handled gracefully with user-friendly messages
- API call results MUST be typed with interfaces
- Network failures MUST NOT crash the application

**Rationale**: The test assignment requires fetching product categories and submitting application data. Professional API integration ensures reliability and good user experience.

### VI. Styling Consistency

UI styling MUST use a consistent approach combining Tailwind CSS and SCSS as specified in project requirements.

- Tailwind utility classes for layout and common patterns
- SCSS modules for component-specific custom styles
- Global styles in SCSS for theme variables and resets
- Responsive design principles for all components
- Consistent spacing, typography, and color scheme

**Rationale**: The project specifically requires React + Vite + Tailwind + SCSS stack. Consistent styling approach ensures maintainable and professional UI.

### VII. Code Documentation

All non-obvious code MUST be documented with clear explanations and justifications.

- Third-party library choices MUST be justified in comments (test assignment requirement)
- Complex validation logic MUST have explanatory comments
- API integration points MUST document endpoint purpose and data format
- Custom hooks MUST include JSDoc comments
- Edge cases MUST be documented

**Rationale**: The test assignment explicitly requires justification for library choices. Comprehensive documentation demonstrates professional development practices and makes code review easier.

### VIII. Design & Code Quality Principles (NON-NEGOTIABLE)

All code MUST adhere to fundamental software design principles: SOLID, KISS, YAGNI, and DRY.

**SOLID Principles:**
- **S**ingle Responsibility: Each component/function has one clear purpose
- **O**pen/Closed: Components open for extension, closed for modification
- **L**iskov Substitution: Component variations must be interchangeable
- **I**nterface Segregation: Props interfaces should be minimal and focused
- **D**ependency Inversion: Depend on abstractions (props/interfaces), not implementations

**KISS (Keep It Simple, Stupid):**
- Prefer simple, straightforward solutions over clever/complex ones
- Avoid over-engineering for hypothetical future requirements
- Code clarity takes precedence over brevity

**YAGNI (You Aren't Gonna Need It):**
- Implement only what is required by the current specification
- Do not add features "just in case" they might be needed
- Test assignment requirements define the scope - nothing more

**DRY (Don't Repeat Yourself):**
- Extract reusable components, hooks, and utilities
- Shared validation logic MUST be centralized
- Repeated patterns MUST be abstracted into reusable units
- Configuration values MUST be defined once (constants/config files)

**Rationale**: These principles are industry-standard best practices that ensure maintainable, scalable, and professional code. They demonstrate software engineering maturity and are expected in any production-grade application.

## Technical Standards

### Required Technology Stack

- **Framework**: React 18+ with Vite build tool (MANDATORY)
- **Language**: TypeScript with strict mode enabled (MANDATORY)
- **Routing**: React Router v6 for form navigation (MANDATORY)
- **Styling**: Tailwind CSS + SCSS/SASS (MANDATORY)
- **Form Libraries**: Optional but choices must be justified (react-hook-form, formik, etc.)
- **Phone Masking**: Must implement or use library for 0XXX XXX XXX format
- **HTTP Client**: Fetch API or axios for API calls

### Project Structure Requirements

```
src/
├── components/         # Reusable UI components
│   ├── forms/         # Form components (Form1, Form2, Form3)
│   ├── inputs/        # Input components (PhoneInput, RangeSlider, etc.)
│   └── modals/        # Modal components (SuccessModal)
├── context/           # State management (FormContext)
├── types/             # TypeScript interfaces and types
├── services/          # API service functions
├── hooks/             # Custom React hooks
├── styles/            # Global SCSS styles
└── App.tsx            # Main app with routing

tests/                 # Test files (optional but encouraged)
```

### API Integration Requirements

1. **Categories Endpoint**: GET https://dummyjson.com/products/categories
   - MUST cache result to avoid redundant calls
   - MUST handle loading and error states
   - MUST populate workplace select options

2. **Submit Endpoint**: POST https://dummyjson.com/products/add
   - Payload: `{"title": firstName + ' ' + lastName}`
   - MUST handle success/error responses
   - Success triggers modal with approval message

### Form Flow Requirements

1. **Form 1** → Personal data collection → Navigate to Form 2
2. **Form 2** → Address & workplace → Navigate to Form 1 (back) or Form 3 (next)
3. **Form 3** → Loan parameters → Navigate to Form 2 (back) or submit application
4. **Success Modal** → Display approval message with user data

## Quality Gates

### Pre-Implementation Checklist

- [ ] All component interfaces designed and documented
- [ ] State management strategy defined
- [ ] API integration points identified
- [ ] Validation rules documented for each form field
- [ ] Routing structure mapped

### Implementation Standards

- [ ] All components have explicit TypeScript interfaces
- [ ] All forms implement required field validation
- [ ] Phone input has correct mask format (0XXX XXX XXX)
- [ ] Navigation preserves form data in both directions
- [ ] API calls implement error handling
- [ ] Categories endpoint result is cached/reused
- [ ] Success modal displays correct user data
- [ ] All third-party library choices are justified in code comments
- [ ] Code follows SOLID principles (single responsibility, clear abstractions)
- [ ] No unnecessary complexity or premature optimization (KISS, YAGNI)
- [ ] Repeated code patterns are properly abstracted (DRY)

### Pre-Delivery Checklist

- [ ] Application builds without TypeScript errors
- [ ] All three forms are functional and navigable
- [ ] Form validation works correctly (blocks invalid progression)
- [ ] Data persists when navigating back
- [ ] API integration works (categories load, submission succeeds)
- [ ] Success modal displays with correct data
- [ ] README includes setup and run instructions
- [ ] Time spent on assignment is documented in README

## Governance

This constitution represents the technical and quality standards for the React Loan Application project based on the test assignment requirements.

### Amendment Process

1. Constitution changes MUST be documented in the sync impact report
2. Version bumping follows semantic versioning:
   - MAJOR: Removal of core principles or stack requirements
   - MINOR: Addition of new principles or significant guideline expansions
   - PATCH: Clarifications, typo fixes, wording improvements
3. All template files MUST be checked for consistency after amendments

### Compliance

- All code reviews MUST verify compliance with Core Principles
- TypeScript-First Development, Form Validation, and Design Quality principles are NON-NEGOTIABLE
- Quality Gates MUST be satisfied before considering implementation complete
- Complexity or deviations MUST be justified in code comments or plan.md
- SOLID, KISS, YAGNI, DRY principles MUST be applied throughout implementation

### Runtime Development

- Use `.specify/templates/spec-template.md` for feature specification
- Use `.specify/templates/plan-template.md` for implementation planning
- Use `.specify/templates/tasks-template.md` for task breakdown
- Follow the web application structure (frontend/) from plan template

**Version**: 1.1.0 | **Ratified**: 2025-10-20 | **Last Amended**: 2025-10-20
