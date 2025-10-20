# Categories API Contract

**Endpoint**: `GET https://dummyjson.com/products/categories`
**Purpose**: Fetch list of product categories to populate workplace select options
**Usage**: Form 2 (Employment Form)

---

## Request

### Method
```
GET
```

### URL
```
https://dummyjson.com/products/categories
```

### Headers
```
Content-Type: application/json
```

### Query Parameters
None

### Request Body
None (GET request)

---

## Response

### Success Response (200 OK)

**Response Type**: `application/json`

**Body Structure**: Array of strings

```json
[
  "beauty",
  "fragrances",
  "furniture",
  "groceries",
  "home-decoration",
  "kitchen-accessories",
  "laptops",
  "mens-shirts",
  "mens-shoes",
  "mens-watches",
  "mobile-accessories",
  "motorcycle",
  "skin-care",
  "smartphones",
  "sports-accessories",
  "sunglasses",
  "tablets",
  "tops",
  "vehicle",
  "womens-bags",
  "womens-dresses",
  "womens-jewellery",
  "womens-shoes",
  "womens-watches"
]
```

**TypeScript Interface**:
```typescript
export type CategoriesResponse = string[];
```

---

### Error Responses

#### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

#### 500 Internal Server Error
```json
{
  "message": "Internal server error"
}
```

#### Network Error
```
Failed to fetch (CORS error, timeout, or network failure)
```

---

## Implementation Notes

### Caching Strategy

**Requirement**: Categories must be cached to prevent redundant API calls (Constitution Principle V).

**Implementation**:
1. **First Load**: Fetch categories from API on Form 2 mount
2. **Cache Storage**: Store in sessionStorage or in-memory cache
3. **Subsequent Loads**: Return cached data without new API call
4. **Cache Key**: `'loan-app-categories'`
5. **Cache Duration**: Session lifetime (clear on browser close)

**Code Example**:
```typescript
const CACHE_KEY = 'loan-app-categories';
const CACHE_DURATION = 1000 * 60 * 60; // 1 hour

async function fetchCategories(): Promise<string[]> {
  // Check cache first
  const cached = sessionStorage.getItem(CACHE_KEY);
  if (cached) {
    const { data, timestamp } = JSON.parse(cached);
    if (Date.now() - timestamp < CACHE_DURATION) {
      return data;
    }
  }

  // Fetch from API
  const response = await fetch('https://dummyjson.com/products/categories');
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  const data: string[] = await response.json();

  // Cache the result
  sessionStorage.setItem(CACHE_KEY, JSON.stringify({
    data,
    timestamp: Date.now()
  }));

  return data;
}
```

---

### Error Handling

**User-Friendly Messages**:
- **Network Error**: "Не удалось загрузить категории. Проверьте подключение к интернету."
- **Server Error**: "Ошибка сервера. Попробуйте еще раз позже."
- **Timeout Error**: "Запрос занял слишком много времени. Попробуйте снова."

**Retry Strategy**:
- Display error message with "Retry" button
- Allow user to manually trigger refetch
- Optional: Implement exponential backoff for automatic retries

**Code Example**:
```typescript
try {
  const categories = await fetchCategories();
  setCategories(categories);
  setError(null);
} catch (err) {
  const message = err instanceof Error
    ? err.message
    : 'Не удалось загрузить категории';
  setError(message);
  setCategories([]);
}
```

---

### Loading States

**Display**: Loading spinner or skeleton UI while fetching

**Code Example**:
```typescript
const [loading, setLoading] = useState(true);

useEffect(() => {
  setLoading(true);
  fetchCategories()
    .then(data => setCategories(data))
    .catch(err => setError(err.message))
    .finally(() => setLoading(false));
}, []);

if (loading) return <LoadingSpinner />;
if (error) return <ErrorMessage message={error} onRetry={refetch} />;
```

---

## Testing Scenarios

### Manual Testing

1. **Initial Load**: Navigate to Form 2, verify categories load
2. **Cache Verification**: Navigate away and return, verify no new network request (check Network tab)
3. **Error Handling**: Block network in DevTools, verify error message displays
4. **Retry Functionality**: Click retry button, verify categories load after re-enabling network
5. **Empty Response**: Mock empty array response, verify graceful handling

### Expected Behavior

- Categories populate select dropdown within 1 second
- No duplicate API calls during same session
- Clear error message if fetch fails
- Retry button allows recovery from errors
- Select remains functional even if categories empty (show message "No categories available")

---

## Integration Points

**Component**: `src/components/forms/EmploymentForm.tsx`
**Hook**: `src/hooks/useCategories.ts`
**Service**: `src/services/api.ts` (`fetchCategories` function)
**Cache**: `src/services/categoriesCache.ts`

---

## Security & Privacy

- **CORS**: dummyjson.com allows cross-origin requests (no proxy needed)
- **Data Sensitivity**: Public product categories (no sensitive data)
- **Rate Limiting**: Cache prevents excessive requests
- **HTTPS**: API uses secure HTTPS connection

---

## Performance Metrics

- **Target Response Time**: <500ms
- **Cache Hit Rate**: >90% (after first load)
- **Timeout**: 10 seconds
- **Retry Limit**: 3 attempts with exponential backoff

---

## Related Documentation

- [data-model.md](../data-model.md) - `CategoriesResponse` type definition
- [research.md](../research.md) - Caching strategy rationale
- [Constitution](../.specify/memory/constitution.md) - Principle V (API Integration)
