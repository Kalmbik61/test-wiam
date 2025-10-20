# Quickstart Guide: Loan Application Forms

**Feature**: Multi-Step Loan Application Form
**Date**: 2025-10-20
**Purpose**: Setup instructions, development workflow, and running the application

---

## Prerequisites

Ensure you have the following installed:

- **Node.js**: v18.0.0 or higher (LTS recommended)
- **npm**: v9.0.0 or higher (comes with Node.js)
- **Git**: v2.0.0 or higher
- **Code Editor**: VS Code recommended with extensions:
  - ESLint
  - Prettier
  - TypeScript and JavaScript Language Features

**Check versions**:
```bash
node --version  # Should be v18+
npm --version   # Should be v9+
```

---

## Project Initialization

### 1. Create Vite React TypeScript Project

```bash
# Navigate to project directory
cd test-wiam

# Create Vite project (if not already created)
npm create vite@latest . -- --template react-ts

# Or create in new directory
npm create vite@latest loan-application-forms -- --template react-ts
cd loan-application-forms
```

---

### 2. Install Dependencies

```bash
# Install core dependencies
npm install react-router-dom

# Install state management (Zustand with persist)
npm install zustand

# Install toast notifications
npm install sonner

# Install phone masking library
npm install react-input-mask
npm install --save-dev @types/react-input-mask

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Install SASS/SCSS support
npm install -D sass
```

**Complete package.json dependencies** (updated with Zustand & sonner):
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "react-input-mask": "^2.0.4",
    "zustand": "^4.4.0",
    "sonner": "^1.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@types/react-input-mask": "^3.0.0",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "sass": "^1.69.0",
    "tailwindcss": "^3.3.0",
    "typescript": "^5.3.0",
    "vite": "^5.0.0"
  }
}
```

---

## Configuration

### 1. TypeScript Configuration (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting - STRICT MODE ENFORCED */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "strictBindCallApply": true,
    "strictPropertyInitialization": true,
    "noImplicitThis": true,
    "alwaysStrict": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

---

### 2. Tailwind Configuration (`tailwind.config.js`)

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3b82f6',
          dark: '#2563eb',
          light: '#60a5fa',
        },
        secondary: {
          DEFAULT: '#10b981',
          dark: '#059669',
          light: '#34d399',
        },
        danger: {
          DEFAULT: '#ef4444',
          dark: '#dc2626',
          light: '#f87171',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
      }
    },
  },
  plugins: [],
}
```

---

### 3. PostCSS Configuration (`postcss.config.js`)

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

---

### 4. Vite Configuration (`vite.config.ts`)

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "./src/styles/variables.scss";`
      }
    }
  },
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})
```

---

## Project Structure Setup

### Create Directory Structure

```bash
# From project root (test-wiam/)
mkdir -p src/components/forms
mkdir -p src/components/inputs
mkdir -p src/components/modals
mkdir -p src/components/layout
mkdir -p src/components/common
mkdir -p src/store
mkdir -p src/types
mkdir -p src/services
mkdir -p src/hooks
mkdir -p src/utils
mkdir -p src/styles
mkdir -p public
```

---

### Create Initial Style Files

**src/styles/variables.scss**:
```scss
// Colors
$primary-color: #3b82f6;
$secondary-color: #10b981;
$danger-color: #ef4444;
$gray-light: #f3f4f6;
$gray-dark: #374151;
$text-color: #1f2937;

// Spacing
$spacing-xs: 0.25rem;
$spacing-sm: 0.5rem;
$spacing-md: 1rem;
$spacing-lg: 1.5rem;
$spacing-xl: 2rem;

// Typography
$font-size-sm: 0.875rem;
$font-size-base: 1rem;
$font-size-lg: 1.125rem;
$font-size-xl: 1.25rem;

// Border
$border-radius: 0.375rem;
$border-color: #d1d5db;

// Transitions
$transition-fast: 150ms ease-in-out;
$transition-normal: 300ms ease-in-out;
```

**src/styles/globals.scss**:
```scss
@import './variables.scss';
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body, #root {
    height: 100%;
    width: 100%;
  }

  body {
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    color: $text-color;
    background-color: $gray-light;
    line-height: 1.6;
  }
}

@layer components {
  .btn {
    @apply px-4 py-2 rounded font-medium transition-colors;

    &-primary {
      @apply bg-primary text-white hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed;
    }

    &-secondary {
      @apply bg-gray-200 text-gray-700 hover:bg-gray-300;
    }
  }

  .form-input {
    @apply w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent;

    &.error {
      @apply border-danger focus:ring-danger;
    }
  }

  .error-message {
    @apply text-danger text-sm mt-1;
  }
}
```

---

### Update main.tsx

**src/main.tsx** (updated with sonner Toaster):
```typescript
import React from 'react'
import ReactDOM from 'react-dom/client'
import { Toaster } from 'sonner'
import App from './App.tsx'
import './styles/globals.scss'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    <Toaster position="top-right" richColors expand={false} />
  </React.StrictMode>,
)
```

**Important**: Add `<Toaster />` component for sonner toast notifications to work.

---

## Development Workflow

### 1. Start Development Server

```bash
npm run dev
```

Application will open at: `http://localhost:3000`

**Features**:
- Hot Module Replacement (HMR) - instant updates on file save
- Fast refresh - preserves React state during development
- TypeScript error checking in terminal

---

### 2. Build for Production

```bash
npm run build
```

**Output**: `dist/` directory with optimized static files

**Verify build**:
```bash
npm run preview
```

This starts a local server serving the built files.

---

### 3. Type Checking

```bash
# Check types without building
npx tsc --noEmit
```

**Tip**: Add to `package.json` scripts:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit"
  }
}
```

---

## Development Guidelines

### Code Style

1. **TypeScript**: Always use explicit types, no `any`
2. **Naming Conventions**:
   - Components: PascalCase (`PersonalInfoForm.tsx`)
   - Hooks: camelCase with `use` prefix (`useFormValidation.ts`)
   - Types: PascalCase (`PersonalData`, `ValidationErrors`)
   - Constants: UPPER_SNAKE_CASE (`LOAN_CONSTRAINTS`)

3. **File Organization**:
   - One component per file
   - Co-locate types with components if component-specific
   - Export types from `src/types/` for shared interfaces

4. **Comments**:
   - Document library choices with justifications
   - Add JSDoc for public hooks and utilities
   - Explain complex validation logic

---

### Git Workflow (If Using Git)

```bash
# Create feature branch
git checkout -b 001-loan-application-forms

# Stage changes
git add .

# Commit with descriptive message
git commit -m "feat: implement personal info form with phone masking"

# Push to remote
git push origin 001-loan-application-forms
```

---

## Testing

### Manual Testing Checklist

**Form 1 - Personal Info**:
- [ ] Phone masking works (0XXX XXX XXX format)
- [ ] Required field validation displays errors
- [ ] "Next" button navigates to Form 2 only when valid
- [ ] Data persists when navigating back

**Form 2 - Employment**:
- [ ] Categories load from API
- [ ] Categories cached (no duplicate network requests)
- [ ] Address input accepts text
- [ ] "Back" and "Next" buttons work correctly
- [ ] Error handling displays if API fails

**Form 3 - Loan Parameters**:
- [ ] Amount slider (200-1000, step 100) functions correctly
- [ ] Duration slider (10-30, step 1) functions correctly
- [ ] Current values display clearly
- [ ] "Submit Application" button triggers submission
- [ ] Success modal displays with correct data

**Cross-Form**:
- [ ] Data persists across all navigation paths
- [ ] No TypeScript errors in console
- [ ] No React warnings in console
- [ ] Responsive design works on mobile/tablet/desktop

---

### Browser Testing

Test in:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## Troubleshooting

### Common Issues

**Issue**: `Cannot find module 'react-input-mask'` or `'zustand'` or `'sonner'`
**Solution**:
```bash
npm install react-input-mask @types/react-input-mask zustand sonner
```

**Issue**: Zustand persist not saving to localStorage
**Solution**:
1. Verify `name` property in persist config is set
2. Check browser localStorage in DevTools (Application tab)
3. Ensure `partialize` function returns data correctly

**Issue**: Tailwind styles not applying
**Solution**:
1. Verify `tailwind.config.js` content paths include `src/**/*.{js,ts,jsx,tsx}`
2. Ensure `@tailwind` directives in `globals.scss`
3. Restart dev server

**Issue**: SCSS variables not available in components
**Solution**: Check `vite.config.ts` includes `additionalData` for SCSS preprocessing

**Issue**: TypeScript errors for `sessionStorage`
**Solution**: Add `"lib": ["DOM", "DOM.Iterable"]` to `tsconfig.json`

**Issue**: CORS error when fetching categories
**Solution**: dummyjson.com allows CORS - verify network connection and URL is correct

---

## Performance Optimization

### Production Build Optimization

1. **Code Splitting**: Vite automatically splits vendor bundles
2. **Tree Shaking**: Remove unused code
3. **Minification**: JavaScript and CSS minified
4. **Asset Optimization**: Images and fonts optimized

### Runtime Performance

1. **Memoization**: Use `useMemo` for expensive computations
2. **Caching**: Categories API response cached in sessionStorage
3. **Debouncing**: Optional for real-time validation

---

## Deployment

### Static Hosting (Vercel, Netlify, GitHub Pages)

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy `dist/` folder to hosting provider

**Vercel**:
```bash
npm i -g vercel
vercel --prod
```

**Netlify**:
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

**GitHub Pages**:
- Set `base: '/repo-name/'` in `vite.config.ts`
- Use GitHub Actions for automated deployment

---

## Time Tracking

**Requirement**: Document time spent on implementation in README.

**Suggested Format**:
```markdown
## Development Time

| Phase | Task | Time Spent |
|-------|------|------------|
| Setup | Project initialization, configuration | X hours |
| Phase 1 | Form 1 implementation | X hours |
| Phase 2 | Form 2 + API integration | X hours |
| Phase 3 | Form 3 + submission | X hours |
| Phase 4 | Success modal + polish | X hours |
| Testing | Manual testing, bug fixes | X hours |
| **Total** | | **X hours** |
```

---

## Next Steps

1. ✅ Complete project setup and configuration
2. ⬜ Implement type definitions (`src/types/`)
3. ⬜ Create Zustand store with persist middleware (`src/store/useFormStore.ts`)
4. ⬜ Build reusable input components (`src/components/inputs/`)
5. ⬜ Implement Form 1 (Personal Info) with hybrid validation
6. ⬜ Implement Form 2 (Employment) with API integration + caching
7. ⬜ Implement Form 3 (Loan Parameters) with submission
8. ⬜ Create Success Modal with toast on close
9. ⬜ Add routing and navigation
10. ⬜ Test thoroughly (including localStorage persistence)
11. ⬜ Document time spent in README
12. ⬜ Build and deploy

---

## Additional Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Router v6 Docs](https://reactrouter.com/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Zustand Documentation](https://docs.pmnd.rs/zustand/)
- [Zustand Persist Middleware](https://docs.pmnd.rs/zustand/integrations/persisting-store-data)
- [sonner Documentation](https://sonner.emilkowal.ski/)
- [React Input Mask](https://github.com/sanniassin/react-input-mask)
- [DummyJSON API Docs](https://dummyjson.com/docs)

---

## Support

For issues or questions related to this feature:
1. Review [spec.md](./spec.md) for requirements
2. Check [plan.md](./plan.md) for architecture decisions
3. Consult [data-model.md](./data-model.md) for type definitions
4. Review [research.md](./research.md) for technology rationale
