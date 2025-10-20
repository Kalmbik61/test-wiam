# Submission API Contract

**Endpoint**: `POST https://dummyjson.com/products/add`
**Purpose**: Submit loan application data to server (mock API for testing)
**Usage**: Form 3 (Loan Parameters Form) - "Submit Application" button

---

## Request

### Method
```
POST
```

### URL
```
https://dummyjson.com/products/add
```

### Headers
```
Content-Type: application/json
```

### Request Body

**Structure**:
```json
{
  "title": "string"
}
```

**Field Descriptions**:
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | Yes | Full name in format "firstName lastName" |

**Example Request**:
```json
{
  "title": "Иванов Иван"
}
```

**TypeScript Interface**:
```typescript
export interface SubmissionRequest {
  title: string;  // Format: "firstName lastName"
}
```

**Construction Logic**:
```typescript
const requestBody: SubmissionRequest = {
  title: `${applicationData.personalData.firstName} ${applicationData.personalData.lastName}`
};
```

---

## Response

### Success Response (200 OK / 201 Created)

**Response Type**: `application/json`

**Body Structure**:
```json
{
  "id": 101,
  "title": "Иванов Иван"
}
```

**Note**: dummyjson.com is a mock API and will always return success with an auto-incremented `id`. The `title` field will echo back the sent value.

**TypeScript Interface**:
```typescript
export interface SubmissionResponse {
  id: number;
  title: string;
  // API may return additional fields - use index signature
  [key: string]: any;
}
```

**Example Response**:
```json
{
  "id": 101,
  "title": "Петров Петр"
}
```

---

### Error Responses

#### 400 Bad Request
```json
{
  "message": "Invalid request body"
}
```

**Cause**: Malformed JSON or missing required field

#### 500 Internal Server Error
```json
{
  "message": "Internal server error"
}
```

**Cause**: Server-side error

#### Network Error
```
Failed to fetch (CORS error, timeout, or network failure)
```

**Cause**: Network connectivity issue or CORS policy violation

---

## Implementation Notes

### Pre-Submission Validation

**Checklist** (verify before API call):
1. All form data complete (personalData, employmentData, loanParameters not null)
2. All fields passed validation
3. User explicitly clicked "Submit Application" button

**Code Example**:
```typescript
function canSubmit(data: ApplicationData): boolean {
  return (
    data.personalData !== null &&
    data.employmentData !== null &&
    data.loanParameters !== null
  );
}

if (!canSubmit(applicationData)) {
  throw new Error('Application data incomplete');
}
```

---

### Submission Flow

1. **Start Submission**: Set loading state (`isSubmitting: true`)
2. **Construct Request**: Build request body with full name
3. **Send Request**: POST to API endpoint
4. **Handle Response**:
   - **Success**: Show success modal with approval message
   - **Error**: Display error message with retry option
5. **End Submission**: Clear loading state (`isSubmitting: false`)

**Code Example**:
```typescript
async function submitApplication(data: ApplicationData): Promise<void> {
  if (!canSubmit(data)) {
    throw new Error('Cannot submit incomplete application');
  }

  dispatch({ type: FormActionType.START_SUBMISSION });

  try {
    const requestBody: SubmissionRequest = {
      title: `${data.personalData!.firstName} ${data.personalData!.lastName}`
    };

    const response = await fetch('https://dummyjson.com/products/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const result: SubmissionResponse = await response.json();

    dispatch({ type: FormActionType.SUBMISSION_SUCCESS });

    // Show success modal
    showSuccessModal(data);

  } catch (error) {
    const message = error instanceof Error
      ? error.message
      : 'Не удалось отправить заявку';
    dispatch({ type: FormActionType.SUBMISSION_ERROR, payload: message });
  }
}
```

---

### Success Modal Display

**After successful submission**, display modal with message:

**Template**:
```
Поздравляем, <Фамилия> <Имя>. Вам одобрена <сумма> на <срок> дней.
```

**Example**:
```
Поздравляем, Иванов Иван. Вам одобрена $500 на 15 дней.
```

**Data Mapping**:
- `<Фамилия>`: `applicationData.personalData.lastName`
- `<Имя>`: `applicationData.personalData.firstName`
- `<сумма>`: `$${applicationData.loanParameters.amount}`
- `<срок>`: `applicationData.loanParameters.duration`

**Code Example**:
```typescript
function getSuccessMessage(data: CompleteApplicationData): string {
  return `Поздравляем, ${data.personalData.lastName} ${data.personalData.firstName}. ` +
         `Вам одобрена $${data.loanParameters.amount} на ${data.loanParameters.duration} дней.`;
}
```

---

### Error Handling

**User-Friendly Messages**:
- **Network Error**: "Не удалось отправить заявку. Проверьте подключение к интернету."
- **Server Error (4xx/5xx)**: "Ошибка сервера. Попробуйте еще раз позже."
- **Timeout Error**: "Запрос занял слишком много времени. Попробуйте снова."
- **Validation Error**: "Проверьте правильность заполнения всех полей."

**Retry Strategy**:
- Display error message with "Retry" button
- Allow user to resubmit without losing data
- Prevent duplicate submissions (disable button during loading)

**Code Example**:
```typescript
{error && (
  <ErrorMessage
    message={error}
    onRetry={() => submitApplication(applicationData)}
  />
)}

<button
  onClick={handleSubmit}
  disabled={isSubmitting}
  className="btn-primary"
>
  {isSubmitting ? 'Отправка...' : 'Подать заявку'}
</button>
```

---

### Loading States

**During Submission**:
- Disable "Submit Application" button
- Show loading spinner or change button text to "Submitting..."
- Prevent navigation away from Form 3
- Display loading overlay if desired

**Code Example**:
```typescript
{isSubmitting && (
  <div className="loading-overlay">
    <LoadingSpinner />
    <p>Отправка заявки...</p>
  </div>
)}
```

---

## Testing Scenarios

### Manual Testing

1. **Successful Submission**:
   - Fill all forms completely
   - Click "Submit Application"
   - Verify success modal appears with correct data
   - Verify network request in DevTools (status 200/201)

2. **Network Failure**:
   - Fill all forms
   - Block network in DevTools
   - Click "Submit Application"
   - Verify error message displays
   - Unblock network, click retry
   - Verify success

3. **Incomplete Data**:
   - Navigate directly to Form 3 with missing data
   - Attempt submission
   - Verify error handling (should not reach API)

4. **Double Submission Prevention**:
   - Submit application
   - Click button multiple times quickly
   - Verify only one request sent

5. **Modal Close Behavior**:
   - Submit successfully
   - Close success modal
   - Verify appropriate post-submission state (e.g., reset form or navigate to home)

---

## Security & Privacy

- **Data Transmission**: All data sent over HTTPS
- **Sensitive Data**: Personal information (name, phone, address) transmitted - ensure user consent
- **Mock API**: dummyjson.com does NOT persist data (testing only)
- **CORS**: API allows cross-origin requests
- **Rate Limiting**: No rate limiting on mock API, but implement client-side debouncing
- **CSRF Protection**: Not applicable for mock API, but consider for production

---

## Performance Metrics

- **Target Response Time**: <1 second
- **Timeout**: 15 seconds
- **Retry Limit**: Allow unlimited manual retries (user-initiated)
- **Network Throttling**: Test on slow 3G to ensure acceptable UX

---

## Integration Points

**Component**: `src/components/forms/LoanParametersForm.tsx`
**Context**: `src/context/FormContext.tsx` (`submitApplication` function)
**Service**: `src/services/api.ts` (`submitLoanApplication` function)
**Modal**: `src/components/modals/SuccessModal.tsx`

---

## Post-Submission Behavior

### Options (Choose One Based on Requirements):

1. **Reset Form**: Clear all data and return to Form 1
2. **Keep Data**: Allow user to view/edit and resubmit
3. **Navigate Away**: Redirect to home page or thank-you page
4. **Lock Form**: Display read-only summary with "Submit Another" button

**Recommended** (for this test assignment): Display success modal, then provide option to "Submit Another Application" which resets the form.

---

## Related Documentation

- [data-model.md](../data-model.md) - `SubmissionRequest`, `SubmissionResponse` interfaces
- [spec.md](../spec.md) - User Story 3 acceptance criteria
- [Constitution](../.specify/memory/constitution.md) - Principle V (API Integration Best Practices)
