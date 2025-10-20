# Feature Specification: Multi-Step Loan Application Form

**Feature Branch**: `001-loan-application-forms`
**Created**: 2025-10-20
**Status**: Draft
**Input**: Test assignment requirement for React frontend developer position

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Complete Personal Information (Priority: P1)

User needs to provide basic personal details to start the loan application process.

**Why this priority**: This is the entry point for the entire application. Without collecting personal information, no loan application can proceed. This is the foundation for the MVP.

**Independent Test**: Can be fully tested by navigating to the application, filling out personal details (phone, name, surname, gender), and successfully proceeding to step 2. Delivers value by capturing essential applicant information.

**Acceptance Scenarios**:

1. **Given** user opens the application, **When** user views Form 1, **Then** form displays fields for phone (masked 0XXX XXX XXX), name, surname, and gender select
2. **Given** user fills all required fields correctly, **When** user clicks "Next", **Then** application navigates to Form 2 with data preserved and saved to localStorage
3. **Given** user leaves any required field empty, **When** user clicks "Next", **Then** validation error message displays and navigation is blocked
4. **Given** user enters invalid phone format, **When** user attempts to proceed, **Then** phone validation error displays
5. **Given** user navigates to Form 2 then returns, **When** user views Form 1, **Then** previously entered data is still populated

---

### User Story 2 - Provide Address and Employment Information (Priority: P2)

User needs to specify workplace and residential address to continue the loan application.

**Why this priority**: After basic personal info, employment and address details are critical for loan approval assessment. This builds on P1 and can be tested independently once P1 is complete.

**Independent Test**: Starting from Form 2 (with mocked P1 data), user can select workplace from API-populated dropdown, enter address, navigate back to verify data persistence, and proceed to Form 3.

**Acceptance Scenarios**:

1. **Given** user is on Form 2, **When** form loads, **Then** workplace select displays categories fetched from dummyjson.com API
2. **Given** user selects workplace and enters address, **When** user clicks "Next", **Then** application navigates to Form 3 with data preserved
3. **Given** user clicks "Back" button, **When** navigation occurs, **Then** application returns to Form 1 with all data intact
4. **Given** API call fails to load categories, **When** Form 2 loads, **Then** error message displays and retry option is available
5. **Given** user leaves address empty, **When** user clicks "Next", **Then** validation error displays and navigation is blocked
6. **Given** user has already loaded categories once, **When** user navigates away and returns to Form 2, **Then** categories are loaded from cache without new API call

---

### User Story 3 - Configure Loan Parameters and Submit (Priority: P3)

User needs to select desired loan amount and duration, then submit the application for approval.

**Why this priority**: This completes the loan application flow. It depends on P1 and P2 data but can be tested independently with mocked previous form data.

**Independent Test**: Starting from Form 3 (with mocked P1/P2 data), user can adjust amount slider ($200-$1000), adjust duration slider (10-30 days), submit application, and see success modal with correct applicant data.

**Acceptance Scenarios**:

1. **Given** user is on Form 3, **When** form loads, **Then** sliders display with default values (amount slider: $200-$1000 step 100, duration slider: 10-30 days step 1)
2. **Given** user adjusts sliders, **When** values change, **Then** current selected values display clearly
3. **Given** user clicks "Back" button, **When** navigation occurs, **Then** application returns to Form 2 with all data intact
4. **Given** user clicks "Submit Application", **When** API call succeeds, **Then** POST request sends {"title": "Surname Name"} to dummyjson.com
5. **Given** API submission succeeds, **When** response received, **Then** success modal displays "Congratulations, <Surname> <Name>. You have been approved for <amount> for <duration> days."
6. **Given** API submission fails, **When** error occurs, **Then** error message displays with retry option
7. **Given** sliders are at default positions and user doesn't interact, **When** user clicks "Submit", **Then** application proceeds with default values (no validation block)
8. **Given** user closes success modal, **When** modal closes, **Then** all form data clears, application navigates to Form 1, and toast notification displays "Application submitted successfully"

---

### Edge Cases

- What happens when user refreshes browser mid-application? *(Zustand persist middleware automatically saves validated form data to localStorage, data restores on refresh)*
- How does system handle slow network during category API call? *(Loading state displays, timeout after 10 seconds with error message and retry option)*
- What if dummyjson API returns unexpected data format? *(Type guards validate response, fallback error handling)*
- Can user navigate directly to Form 2 or Form 3 via URL manipulation? *(React Router should allow it, but forms should handle missing data gracefully - could implement navigation guards as enhancement)*
- What happens if user enters Cyrillic/special characters in name fields? *(Accept all unicode input, validate on backend if needed)*
- How does phone masking handle paste events? *(Mask library should parse and format pasted content)*

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide three sequential forms accessible via React Router (Form 1: Personal Data, Form 2: Address & Employment, Form 3: Loan Parameters)
- **FR-002**: System MUST validate all required fields before allowing navigation to next form
- **FR-003**: System MUST implement phone number input with mask format 0XXX XXX XXX on Form 1
- **FR-004**: System MUST collect name, surname, and gender (select: Male/Female) on Form 1
- **FR-005**: System MUST fetch workplace categories from GET https://dummyjson.com/products/categories on Form 2
- **FR-006**: System MUST cache/memoize categories API response to prevent redundant calls
- **FR-007**: System MUST collect address (text input) on Form 2
- **FR-008**: System MUST provide range slider for loan amount ($200-$1000, step $100) on Form 3
- **FR-009**: System MUST provide range slider for loan duration (10-30 days, step 1 day) on Form 3
- **FR-010**: System MUST preserve all form data when navigating backward and forward between forms
- **FR-010a**: System MUST persist only validated form data to localStorage via Zustand persist middleware (data saved only after successful navigation to next step)
- **FR-011**: System MUST submit application via POST https://dummyjson.com/products/add with payload {"title": "firstName lastName"}
- **FR-012**: System MUST display success modal after submission with message "Congratulations, <Surname> <Name>. You have been approved for <amount> for <duration> days."
- **FR-013**: System MUST display validation errors when user attempts to proceed with incomplete/invalid data
- **FR-013a**: System MUST use hybrid validation timing: show first error on blur (when user leaves field), then update validation real-time (onChange) for fields that have been touched
- **FR-014**: System MUST provide "Next" button on Forms 1 and 2, "Back" button on Forms 2 and 3, and "Submit Application" button on Form 3
- **FR-015**: System MUST be built using TypeScript with React 18+, Vite, React Router v6, Tailwind CSS, SCSS, Zustand for state management, and sonner for toast notifications
- **FR-016**: System MUST display loading states during API operations
- **FR-016a**: System MUST timeout API requests after 10 seconds and display error message with retry option
- **FR-017**: System MUST handle API errors gracefully with user-friendly messages
- **FR-018**: System MUST display toast notifications for key actions: successful submission, API errors, and form resets
- **FR-019**: System MUST clear all form data and navigate to Form 1 after user closes success modal

### Key Entities

- **ApplicationData**: Complete application state managed by Zustand store, containing PersonalData, EmploymentData, and LoanParameters
- **PersonalData**: Phone (string, masked format), First Name (string), Last Name (string), Gender (enum: Male/Female)
- **EmploymentData**: Workplace (string from API categories), Address (string)
- **LoanParameters**: Amount (number, $200-$1000), Duration (number, 10-30 days)
- **WorkplaceCategory**: String value fetched from external API
- **ValidationError**: Field name and error message for form validation

## Clarifications

### Session 2025-10-20

- Q: What should happen after closing success modal (after successful submission)? → A: Clear all form data and return to Form 1 for new application, with toast notification confirming successful submission
- Q: When should field validation trigger (show errors)? → A: Hybrid approach - on blur for initial error detection, then real-time (onChange) validation for subsequent updates
- Q: What state management solution should be used? → A: Zustand with persist middleware for global state management and localStorage synchronization
- Q: What data should be persisted in localStorage via Zustand persist? → A: Only validated form data (data from forms that successfully passed validation and allowed navigation to next step)
- Q: Which library should be used for toast notifications? → A: sonner - modern, minimal toast library with excellent DX and Tailwind compatibility
- Q: What timeout should be set for API requests? → A: 10 seconds for both categories fetch and submission API calls

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can complete the entire 3-form application flow from start to success modal in under 3 minutes
- **SC-002**: All form data persists correctly when navigating backward (100% data retention tested)
- **SC-003**: Phone masking enforces correct format (0XXX XXX XXX) preventing invalid entries
- **SC-004**: Categories API call executes only once per session (verified via network tab)
- **SC-005**: Validation prevents progression with empty required fields (0% false positives)
- **SC-006**: Application builds without TypeScript errors (tsc --noEmit passes)
- **SC-007**: Success modal displays correct user-entered data (name, surname, amount, duration)
- **SC-008**: Application handles API failures without crashing (error boundaries catch errors)
- **SC-009**: All third-party library choices are documented with justifications in code comments
- **SC-010**: README includes setup instructions, run commands, and development time spent
