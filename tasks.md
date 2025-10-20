# Tasks: Multi-Step Loan Application Form

**Input**: Design documents from project root
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Tests are OPTIONAL - not included in this task list as not explicitly requested in spec

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story

## Format: `[ID] [P?] [Story] Description`
- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions
- Single project structure: `src/` at repository root
- All documentation in project root

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Initialize Vite React TypeScript project with template react-ts
- [ ] T002 Install React Router dependency (react-router-dom)
- [ ] T003 [P] Install Zustand state management library
- [ ] T004 [P] Install sonner toast notification library
- [ ] T005 [P] Install react-input-mask and @types/react-input-mask for phone masking
- [ ] T006 [P] Install Tailwind CSS, PostCSS, and autoprefixer as dev dependencies
- [ ] T007 [P] Install SASS/SCSS as dev dependency
- [ ] T008 Initialize Tailwind configuration with npx tailwindcss init -p
- [ ] T009 [P] Configure TypeScript strict mode in tsconfig.json
- [ ] T010 [P] Configure Vite for SCSS preprocessing in vite.config.ts
- [ ] T011 [P] Configure Tailwind content paths and theme in tailwind.config.js
- [ ] T012 [P] Configure PostCSS with Tailwind and autoprefixer in postcss.config.js
- [ ] T013 Create project directory structure (components, store, types, services, hooks, utils, styles)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T014 Create TypeScript interfaces in src/types/formData.ts (PersonalData, EmploymentData, LoanParameters, ApplicationData)
- [ ] T015 [P] Create API type interfaces in src/types/api.ts (CategoriesResponse, SubmissionRequest, SubmissionResponse)
- [ ] T016 [P] Create validation type interfaces in src/types/validation.ts (ValidationErrors, ValidationResult, FieldError)
- [ ] T017 [P] Create component props interfaces in src/types/components.ts (TextInputProps, SelectInputProps, RangeSliderProps, SuccessModalProps)
- [ ] T018 Create Zustand store with persist middleware in src/store/useFormStore.ts
- [ ] T019 Create loan constraints in src/utils/constants.ts (LOAN_CONSTRAINTS with min/max/step/default)
- [ ] T020 [P] Create SCSS variables file in src/styles/variables.scss (colors, spacing, typography)
- [ ] T021 [P] Create global SCSS styles in src/styles/globals.scss with Tailwind directives
- [ ] T022 [P] Create SCSS mixins in src/styles/mixins.scss (optional utility mixins)
- [ ] T023 Update src/main.tsx to import globals.scss and add sonner Toaster component
- [ ] T024 Create validation utility functions in src/utils/validation.ts with hybrid timing support (onBlur→onChange)
- [ ] T025 Create API client with timeout utility in src/services/api.ts (fetchWithTimeout function with 10s timeout)
- [ ] T026 [P] Create useFormValidation custom hook in src/hooks/useFormValidation.ts for hybrid validation
- [ ] T027 [P] Create useCategories custom hook in src/hooks/useCategories.ts with caching logic

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Complete Personal Information (Priority: P1) 🎯 MVP

**Goal**: Collect and validate personal data (phone, name, surname, gender) with navigation to Form 2

**Independent Test**: Navigate to app, fill Form 1 with valid data, verify phone masking works (0XXX XXX XXX), attempt to proceed with invalid/empty fields (should block), successfully navigate to Form 2, navigate back and verify data persistence

### Implementation for User Story 1

- [ ] T028 [P] [US1] Create PhoneInput component in src/components/inputs/PhoneInput.tsx with react-input-mask integration
- [ ] T029 [P] [US1] Create TextInput component in src/components/inputs/TextInput.tsx with validation error display
- [ ] T030 [P] [US1] Create SelectInput component in src/components/inputs/SelectInput.tsx for gender selection
- [ ] T031 [US1] Create PersonalInfoForm component in src/components/forms/PersonalInfoForm.tsx
- [ ] T032 [US1] Implement form validation logic in PersonalInfoForm (phone mask, required fields, hybrid onBlur→onChange timing)
- [ ] T033 [US1] Add gender options (Male/Female) to PersonalInfoForm select
- [ ] T034 [US1] Integrate Zustand store actions in PersonalInfoForm (setPersonalData)
- [ ] T035 [US1] Implement "Next" button with validation check and navigation to /step-2
- [ ] T036 [US1] Add toast notifications for validation errors in PersonalInfoForm
- [ ] T037 [US1] Add localStorage persistence trigger on successful validation (via Zustand persist)

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently (can navigate to Form 1, fill fields, proceed to Form 2 with validation)

---

## Phase 4: User Story 2 - Provide Address and Employment Information (Priority: P2)

**Goal**: Collect workplace (from API categories) and address with bidirectional navigation

**Independent Test**: Starting from Form 2 (with mocked US1 data in Zustand), verify categories load from API and cache, select workplace, enter address, navigate back to Form 1 (data persists), navigate forward to Form 3

### Implementation for User Story 2

- [ ] T038 [P] [US2] Implement fetchCategories function in src/services/api.ts with 10s timeout and caching
- [ ] T039 [P] [US2] Create categories caching logic in src/services/categoriesCache.ts (sessionStorage with timestamp)
- [ ] T040 [US2] Integrate useCategories hook with EmploymentForm loading/error states
- [ ] T041 [US2] Create EmploymentForm component in src/components/forms/EmploymentForm.tsx
- [ ] T042 [US2] Add workplace SelectInput populated from API categories in EmploymentForm
- [ ] T043 [US2] Add address TextInput with validation in EmploymentForm
- [ ] T044 [US2] Implement form validation logic in EmploymentForm (required fields, hybrid timing)
- [ ] T045 [US2] Integrate Zustand store actions in EmploymentForm (setEmploymentData)
- [ ] T046 [US2] Implement "Back" button navigation to /step-1 in EmploymentForm
- [ ] T047 [US2] Implement "Next" button with validation check and navigation to /step-3 in EmploymentForm
- [ ] T048 [US2] Add error handling with retry option for categories API failure
- [ ] T049 [US2] Add toast notifications for API errors and validation errors
- [ ] T050 [US2] Add LoadingSpinner component in src/components/common/LoadingSpinner.tsx for API loading state
- [ ] T051 [US2] Add ErrorMessage component in src/components/common/ErrorMessage.tsx with retry button

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently (Form 1 → Form 2 with API categories, bidirectional navigation, data persistence)

---

## Phase 5: User Story 3 - Configure Loan Parameters and Submit (Priority: P3)

**Goal**: Select loan amount/duration via sliders, submit application, show success modal with toast on close

**Independent Test**: Starting from Form 3 (with mocked US1/US2 data), adjust amount slider (200-1000), adjust duration slider (10-30), submit application, verify API call, see success modal with correct data, close modal, verify form resets and toast shows

### Implementation for User Story 3

- [ ] T052 [P] [US3] Create RangeSlider component in src/components/inputs/RangeSlider.tsx with value display
- [ ] T053 [US3] Create LoanParametersForm component in src/components/forms/LoanParametersForm.tsx
- [ ] T054 [US3] Add amount RangeSlider in LoanParametersForm (min: 200, max: 1000, step: 100, default: 200)
- [ ] T055 [US3] Add duration RangeSlider in LoanParametersForm (min: 10, max: 30, step: 1, default: 10)
- [ ] T056 [US3] Display current slider values with units ($, days) in LoanParametersForm
- [ ] T057 [US3] Integrate Zustand store actions in LoanParametersForm (setLoanParameters)
- [ ] T058 [US3] Implement "Back" button navigation to /step-2 in LoanParametersForm
- [ ] T059 [US3] Implement submitLoanApplication function in src/services/api.ts (POST with 10s timeout)
- [ ] T060 [US3] Implement "Submit Application" button with loading state in LoanParametersForm
- [ ] T061 [US3] Integrate Zustand submitApplication action with API call
- [ ] T062 [US3] Create SuccessModal component in src/components/modals/SuccessModal.tsx
- [ ] T063 [US3] Display success modal with message template "Congratulations, <Surname> <Name>. You have been approved for <amount> for <duration> days."
- [ ] T064 [US3] Implement modal close handler: reset Zustand store, navigate to /step-1, show success toast
- [ ] T065 [US3] Add error handling for submission API failure with toast notification
- [ ] T066 [US3] Add loading toast during submission ("Submitting application...")
- [ ] T067 [US3] Prevent double submission (disable button during isSubmitting)

**Checkpoint**: All user stories should now be independently functional (complete 3-form flow with API integration, validation, persistence, toasts)

---

## Phase 6: Routing & Integration

**Purpose**: Connect all forms with React Router and ensure seamless navigation

- [ ] T068 Create App.tsx with React Router configuration
- [ ] T069 Define routes in App.tsx: / (redirect to /step-1), /step-1 (PersonalInfoForm), /step-2 (EmploymentForm), /step-3 (LoanParametersForm)
- [ ] T070 Wrap routes with BrowserRouter in App.tsx
- [ ] T071 Add sonner Toaster component to App.tsx (position: top-right, richColors)
- [ ] T072 [P] Create FormLayout wrapper component in src/components/layout/FormLayout.tsx for consistent form styling
- [ ] T073 [P] Create Navigation component in src/components/layout/Navigation.tsx for Back/Next buttons (optional, can be inline)
- [ ] T074 Test navigation flow: / → /step-1 → /step-2 → /step-3 → submission → /step-1
- [ ] T075 Verify data persistence across all navigation paths (forward, backward, refresh)

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and final quality assurance

- [ ] T076 [P] Add JSDoc comments to all custom hooks (useFormValidation, useCategories, useFormStore)
- [ ] T077 [P] Add code comments justifying library choices (react-input-mask, Zustand, sonner) per constitution requirement VII
- [ ] T078 [P] Implement responsive design with Tailwind breakpoints for mobile/tablet/desktop
- [ ] T079 [P] Add SCSS component-specific styles for forms, buttons, modals (complementing Tailwind)
- [ ] T080 [P] Create custom styled range slider thumb and track in SCSS
- [ ] T081 Add ErrorBoundary component in src/components/common/ErrorBoundary.tsx for crash prevention
- [ ] T082 Wrap App routes with ErrorBoundary in App.tsx
- [ ] T083 Test all edge cases from spec.md (refresh, URL manipulation, Cyrillic input, paste events, API failures)
- [ ] T084 Verify hybrid validation timing works correctly (onBlur shows first error, onChange updates after touched)
- [ ] T085 Verify toast notifications display for all key actions (submission success, API errors, form reset)
- [ ] T086 Verify Zustand persist saves only validated data after successful navigation
- [ ] T087 Verify categories API caching works (only 1 network request per session)
- [ ] T088 Verify 10-second API timeout triggers with appropriate error message
- [ ] T089 Run TypeScript type checking (npx tsc --noEmit) and fix all errors
- [ ] T090 Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] T091 Create README.md with setup instructions, run commands, and project description
- [ ] T092 Document total development time spent in README.md per test assignment requirement
- [ ] T093 Verify all Quality Gates from constitution are satisfied
- [ ] T094 Run production build (npm run build) and verify no errors
- [ ] T095 Test production build with npm run preview

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Routing & Integration (Phase 6)**: Depends on all 3 user stories being complete
- **Polish (Phase 7)**: Depends on Routing & Integration completion

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Independent of US1, but flows naturally after US1 in sequence
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Independent of US1/US2, but completes the flow

### Within Each User Story

- Input components ([P] tasks) can be built in parallel
- Form component depends on input components being available
- Validation logic integrates with form component
- Navigation buttons depend on validation being implemented
- API integration can happen in parallel with UI development

### Parallel Opportunities

**Phase 1 (Setup)**:
- T003-T007 (library installations) can all run in parallel
- T009-T012 (configuration files) can all run in parallel

**Phase 2 (Foundational)**:
- T014-T017 (type interfaces) can all run in parallel
- T020-T022 (SCSS files) can all run in parallel
- T026-T027 (hooks) can run in parallel after T024-T025

**Phase 3 (User Story 1)**:
- T028-T030 (input components) can all run in parallel

**Phase 4 (User Story 2)**:
- T038-T039 (API services) can run in parallel
- T050-T051 (common components) can run in parallel

**Phase 5 (User Story 3)**:
- T052 (RangeSlider) can start early if needed

**Phase 6 (Routing)**:
- T072-T073 (layout components) can run in parallel

**Phase 7 (Polish)**:
- T076-T080 (documentation, styling, responsive) can all run in parallel
- T083-T088 (testing tasks) can run in parallel after implementation complete

---

## Parallel Example: User Story 1

```bash
# Launch all input components for User Story 1 together:
Task T028: "Create PhoneInput component"
Task T029: "Create TextInput component"
Task T030: "Create SelectInput component"
```

Once T028-T030 complete, proceed with T031 (PersonalInfoForm).

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T013)
2. Complete Phase 2: Foundational (T014-T027) - CRITICAL BLOCKING PHASE
3. Complete Phase 3: User Story 1 (T028-T037)
4. Add minimal routing in App.tsx to test Form 1
5. **STOP and VALIDATE**: Test User Story 1 independently
6. Demo/review if ready, then continue to US2

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → MVP Ready!
3. Add User Story 2 → Test independently → 2-form flow working
4. Add User Story 3 → Test independently → Complete flow with submission
5. Phase 6: Connect with full routing
6. Phase 7: Polish and final QA
7. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together (T001-T027)
2. Once Foundational is done:
   - Developer A: User Story 1 (T028-T037)
   - Developer B: User Story 2 (T038-T051) - can start input components while A works
   - Developer C: User Story 3 (T052-T067) - can start RangeSlider early
3. Stories complete and integrate independently
4. Final integration in Phase 6-7

---

## Task Count Summary

**Total Tasks**: 95 tasks

**By Phase**:
- Phase 1 (Setup): 13 tasks
- Phase 2 (Foundational): 14 tasks (CRITICAL - blocks everything)
- Phase 3 (US1 - Personal Info): 10 tasks
- Phase 4 (US2 - Employment): 14 tasks
- Phase 5 (US3 - Loan Parameters): 16 tasks
- Phase 6 (Routing & Integration): 8 tasks
- Phase 7 (Polish & QA): 20 tasks

**Parallel Tasks**: 35 tasks marked [P] can run concurrently (36% of total)

**User Story Breakdown**:
- US1: 10 tasks (Form 1 with validation and phone masking)
- US2: 14 tasks (Form 2 with API integration and caching)
- US3: 16 tasks (Form 3 with sliders, submission, modal, toasts)

---

## Critical Path

**Shortest path to working MVP (User Story 1 only)**:

1. Phase 1 Setup: ~13 tasks (some parallel) ≈ 2-3 hours
2. Phase 2 Foundational: ~14 tasks (some parallel) ≈ 3-4 hours
3. Phase 3 US1: ~10 tasks (some parallel) ≈ 2-3 hours
4. Minimal routing: ~1 task ≈ 30 minutes

**Total MVP estimate**: ~8-10 hours of focused development

**Full feature completion**: ~15-20 hours including all user stories, routing, and polish

---

## Notes

- [P] tasks = different files, no dependencies, can run in parallel
- [US#] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- Tests are OPTIONAL (not included) - can be added if TDD requested
- Commit after each task or logical group of parallel tasks
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- Constitution compliance verified: All tasks align with SOLID, KISS, YAGNI, DRY principles

---

## Execution Commands

**Start development**:
```bash
npm create vite@latest . -- --template react-ts
npm install
# Install all dependencies from Phase 1
npm run dev
```

**Check types**:
```bash
npx tsc --noEmit
```

**Build**:
```bash
npm run build
npm run preview
```

**Recommended workflow**: Complete tasks in phase order, test at each checkpoint, commit frequently with meaningful messages.
