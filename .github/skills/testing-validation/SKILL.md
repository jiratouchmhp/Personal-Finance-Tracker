---
name: testing-validation
description: Generate comprehensive tests for React components, data logic, and edge cases using Vitest and React Testing Library. Includes test templates for forms, cards, state management, budget calculations, expense filtering, and validation logic. Use when adding tests or validating component behavior.
---

# Testing & Validation Skill

This skill helps you create comprehensive tests for the personal finance tracker application, covering React components, data transformations, edge cases, and validation logic.

## When to Use This Skill

- Writing tests for new components
- Adding test coverage for existing features
- Validating budget calculations and expense filtering
- Testing edge cases (empty states, invalid inputs, deleted categories)
- Ensuring form validation works correctly
- Testing animations and user interactions
- Verifying data persistence with useKV

## Testing Stack

- **Test Runner**: Vitest
- **Component Testing**: React Testing Library (@testing-library/react)
- **User Events**: @testing-library/user-event
- **Assertions**: Vitest expect matchers
- **Mocking**: Vitest vi utilities

## Setup Requirements

### Install Dependencies

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

### Vitest Configuration

Create or update `vitest.config.ts`:

```typescript
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

### Test Setup File

Create `src/test/setup.ts`:

```typescript
import { expect, afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import * as matchers from '@testing-library/jest-dom/matchers'

expect.extend(matchers)

afterEach(() => {
  cleanup()
})
```

### Mock Utilities

Create `src/test/mocks.ts`:

```typescript
import { vi } from 'vitest'
import type { Expense, Budget, Category } from '@/lib/types'

// Mock useKV hook
export const mockUseKV = <T,>(initialValue: T) => {
  const state = { current: initialValue }
  const setState = vi.fn((updater: T | ((prev: T) => T)) => {
    state.current = typeof updater === 'function' 
      ? (updater as (prev: T) => T)(state.current)
      : updater
  })
  return [state.current, setState] as const
}

// Mock toast
export const mockToast = {
  success: vi.fn(),
  error: vi.fn(),
}

vi.mock('sonner', () => ({
  toast: mockToast,
  Toaster: () => null,
}))

// Mock Spark
vi.mock('@github/spark', () => ({
  useKV: mockUseKV,
}))
```

### Test Data Generators

Create `src/test/fixtures.ts`:

```typescript
import type { Expense, Budget, Category } from '@/lib/types'

export const createMockExpense = (overrides?: Partial<Expense>): Expense => ({
  id: Math.random().toString(36).substr(2, 9),
  amount: 50.00,
  category: 'groceries',
  description: 'Weekly groceries',
  date: new Date().toISOString(),
  ...overrides,
})

export const createMockBudget = (overrides?: Partial<Budget>): Budget => ({
  category: 'groceries',
  amount: 500.00,
  ...overrides,
})

export const mockExpenses: Expense[] = [
  createMockExpense({ amount: 45.50, category: 'groceries', description: 'Whole Foods' }),
  createMockExpense({ amount: 12.99, category: 'transport', description: 'Metro card' }),
  createMockExpense({ amount: 75.00, category: 'dining', description: 'Restaurant' }),
]

export const mockBudgets: Budget[] = [
  createMockBudget({ category: 'groceries', amount: 500 }),
  createMockBudget({ category: 'transport', amount: 150 }),
  createMockBudget({ category: 'dining', amount: 300 }),
]
```

## Test Patterns

### 1. Component Rendering Tests

```typescript
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MyComponent } from './MyComponent'

describe('MyComponent', () => {
  it('renders without crashing', () => {
    render(<MyComponent />)
    expect(screen.getByText(/expected text/i)).toBeInTheDocument()
  })
  
  it('displays props correctly', () => {
    render(<MyComponent title="Test Title" />)
    expect(screen.getByText('Test Title')).toBeInTheDocument()
  })
})
```

### 2. Form Component Tests

```typescript
import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ExpenseForm } from './ExpenseForm'

describe('ExpenseForm', () => {
  it('submits valid expense data', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    
    render(
      <ExpenseForm 
        open={true} 
        onOpenChange={() => {}} 
        onSubmit={onSubmit} 
      />
    )
    
    // Fill form
    await user.type(screen.getByLabelText(/amount/i), '50.00')
    await user.selectOptions(screen.getByLabelText(/category/i), 'groceries')
    await user.type(screen.getByLabelText(/description/i), 'Weekly shopping')
    
    // Submit
    await user.click(screen.getByRole('button', { name: /add/i }))
    
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        amount: 50.00,
        category: 'groceries',
        description: 'Weekly shopping',
        date: expect.any(String),
      })
    })
  })
  
  it('validates required fields', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    
    render(<ExpenseForm open={true} onOpenChange={() => {}} onSubmit={onSubmit} />)
    
    // Try to submit empty form
    await user.click(screen.getByRole('button', { name: /add/i }))
    
    // Form should not submit
    expect(onSubmit).not.toHaveBeenCalled()
  })
  
  it('validates positive amounts', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    
    render(<ExpenseForm open={true} onOpenChange={() => {}} onSubmit={onSubmit} />)
    
    await user.type(screen.getByLabelText(/amount/i), '-10')
    await user.click(screen.getByRole('button', { name: /add/i }))
    
    expect(onSubmit).not.toHaveBeenCalled()
  })
  
  it('populates form in edit mode', () => {
    const expense = createMockExpense({ 
      amount: 75, 
      category: 'dining',
      description: 'Restaurant'
    })
    
    render(
      <ExpenseForm 
        open={true} 
        onOpenChange={() => {}} 
        onSubmit={() => {}}
        expense={expense}
      />
    )
    
    expect(screen.getByDisplayValue('75')).toBeInTheDocument()
    expect(screen.getByDisplayValue('Restaurant')).toBeInTheDocument()
  })
})
```

### 3. Card Component Tests

```typescript
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ExpenseCard } from './ExpenseCard'
import { createMockExpense } from '@/test/fixtures'

describe('ExpenseCard', () => {
  it('displays expense details', () => {
    const expense = createMockExpense({
      amount: 45.50,
      description: 'Groceries',
      category: 'groceries',
    })
    
    render(<ExpenseCard expense={expense} onEdit={() => {}} onDelete={() => {}} />)
    
    expect(screen.getByText('$45.50')).toBeInTheDocument()
    expect(screen.getByText('Groceries')).toBeInTheDocument()
  })
  
  it('calls onEdit when edit button is clicked', async () => {
    const user = userEvent.setup()
    const onEdit = vi.fn()
    const expense = createMockExpense()
    
    render(<ExpenseCard expense={expense} onEdit={onEdit} onDelete={() => {}} />)
    
    await user.click(screen.getByRole('button', { name: /edit/i }))
    expect(onEdit).toHaveBeenCalledTimes(1)
  })
  
  it('calls onDelete when delete button is clicked', async () => {
    const user = userEvent.setup()
    const onDelete = vi.fn()
    const expense = createMockExpense()
    
    render(<ExpenseCard expense={expense} onEdit={() => {}} onDelete={onDelete} />)
    
    await user.click(screen.getByRole('button', { name: /delete/i }))
    expect(onDelete).toHaveBeenCalledTimes(1)
  })
  
  it('formats currency correctly', () => {
    const expense = createMockExpense({ amount: 1234.56 })
    
    render(<ExpenseCard expense={expense} onEdit={() => {}} onDelete={() => {}} />)
    
    expect(screen.getByText('$1234.56')).toBeInTheDocument()
  })
})
```

### 4. Budget Calculation Tests

```typescript
import { describe, it, expect } from 'vitest'
import { calculateBudgetProgress } from '@/lib/utils'
import { createMockExpense, createMockBudget } from '@/test/fixtures'

describe('Budget Calculations', () => {
  it('calculates spent amount for category', () => {
    const expenses = [
      createMockExpense({ amount: 50, category: 'groceries' }),
      createMockExpense({ amount: 30, category: 'groceries' }),
      createMockExpense({ amount: 20, category: 'transport' }),
    ]
    
    const spent = expenses
      .filter(e => e.category === 'groceries')
      .reduce((sum, e) => sum + e.amount, 0)
    
    expect(spent).toBe(80)
  })
  
  it('calculates budget percentage correctly', () => {
    const budget = createMockBudget({ category: 'groceries', amount: 500 })
    const spent = 400
    
    const percentage = (spent / budget.amount) * 100
    
    expect(percentage).toBe(80)
  })
  
  it('handles budget exceeded scenario', () => {
    const budget = createMockBudget({ category: 'dining', amount: 300 })
    const spent = 350
    
    const percentage = (spent / budget.amount) * 100
    
    expect(percentage).toBeGreaterThan(100)
    expect(percentage).toBe(116.67)
  })
  
  it('handles zero budget edge case', () => {
    const budget = createMockBudget({ category: 'other', amount: 0 })
    const spent = 10
    
    const percentage = budget.amount === 0 ? 100 : (spent / budget.amount) * 100
    
    expect(percentage).toBe(100)
  })
})
```

### 5. Filtering and Sorting Tests

```typescript
import { describe, it, expect } from 'vitest'
import { createMockExpense } from '@/test/fixtures'

describe('Expense Filtering', () => {
  const expenses = [
    createMockExpense({ date: '2026-01-15', category: 'groceries' }),
    createMockExpense({ date: '2026-01-20', category: 'dining' }),
    createMockExpense({ date: '2025-12-25', category: 'groceries' }),
  ]
  
  it('filters expenses by category', () => {
    const filtered = expenses.filter(e => e.category === 'groceries')
    expect(filtered).toHaveLength(2)
  })
  
  it('filters expenses by date range', () => {
    const startDate = new Date('2026-01-01')
    const endDate = new Date('2026-01-31')
    
    const filtered = expenses.filter(e => {
      const expenseDate = new Date(e.date)
      return expenseDate >= startDate && expenseDate <= endDate
    })
    
    expect(filtered).toHaveLength(2)
  })
  
  it('sorts expenses by date descending', () => {
    const sorted = [...expenses].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    )
    
    expect(sorted[0].date).toBe('2026-01-20')
    expect(sorted[2].date).toBe('2025-12-25')
  })
})
```

### 6. Category System Tests

```typescript
import { describe, it, expect } from 'vitest'
import { getCategoryById, categories } from '@/lib/categories'

describe('Category System', () => {
  it('returns correct category by id', () => {
    const category = getCategoryById('groceries')
    
    expect(category.name).toBe('Groceries')
    expect(category.icon).toBeTruthy()
    expect(category.color).toMatch(/oklch/)
  })
  
  it('returns Other category for invalid id', () => {
    const category = getCategoryById('non-existent')
    
    expect(category.id).toBe('other')
    expect(category.name).toBe('Other')
  })
  
  it('returns Other category for deleted category', () => {
    const category = getCategoryById('deleted-category')
    
    expect(category.id).toBe('other')
  })
  
  it('all categories have valid OKLCH colors', () => {
    categories.forEach(category => {
      expect(category.color).toMatch(/oklch\(\d+(\.\d+)?\s+\d+(\.\d+)?\s+\d+(\.\d+)?\)/)
    })
  })
  
  it('all categories have icon names', () => {
    categories.forEach(category => {
      expect(category.icon).toBeTruthy()
      expect(typeof category.icon).toBe('string')
    })
  })
})
```

### 7. Empty State Tests

```typescript
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { App } from './App'

describe('Empty States', () => {
  it('shows empty state when no expenses', () => {
    render(<App />)
    
    // Should show encouraging message
    expect(screen.getByText(/start tracking/i)).toBeInTheDocument()
  })
  
  it('shows empty state when no budgets', () => {
    render(<App />)
    
    expect(screen.getByText(/set budget/i)).toBeInTheDocument()
  })
  
  it('shows no data message in charts when empty', () => {
    const { container } = render(<SpendingCharts expenses={[]} />)
    
    expect(screen.getByText(/no data/i)).toBeInTheDocument()
  })
})
```

### 8. Input Validation Tests

```typescript
import { describe, it, expect } from 'vitest'
import { validateAmount, validateDescription } from '@/lib/validation'

describe('Input Validation', () => {
  describe('Amount Validation', () => {
    it('accepts valid positive numbers', () => {
      expect(validateAmount('50.00')).toBe(true)
      expect(validateAmount('123.45')).toBe(true)
    })
    
    it('rejects negative numbers', () => {
      expect(validateAmount('-10')).toBe(false)
    })
    
    it('rejects zero', () => {
      expect(validateAmount('0')).toBe(false)
    })
    
    it('rejects non-numeric values', () => {
      expect(validateAmount('abc')).toBe(false)
      expect(validateAmount('')).toBe(false)
    })
  })
  
  describe('Description Validation', () => {
    it('accepts valid descriptions', () => {
      expect(validateDescription('Groceries')).toBe(true)
    })
    
    it('rejects empty strings', () => {
      expect(validateDescription('')).toBe(false)
      expect(validateDescription('   ')).toBe(false)
    })
  })
})
```

### 9. Chart Data Transformation Tests

```typescript
import { describe, it, expect } from 'vitest'
import { groupExpensesByMonth } from '@/lib/utils'
import { createMockExpense } from '@/test/fixtures'

describe('Chart Data Transformations', () => {
  it('groups expenses by month', () => {
    const expenses = [
      createMockExpense({ date: '2026-01-15', amount: 50 }),
      createMockExpense({ date: '2026-01-20', amount: 30 }),
      createMockExpense({ date: '2026-02-10', amount: 40 }),
    ]
    
    const grouped = groupExpensesByMonth(expenses)
    
    expect(grouped['2026-01']).toBe(80)
    expect(grouped['2026-02']).toBe(40)
  })
  
  it('handles expenses across multiple months', () => {
    const expenses = [
      createMockExpense({ date: '2025-11-15', amount: 100 }),
      createMockExpense({ date: '2025-12-20', amount: 200 }),
      createMockExpense({ date: '2026-01-10', amount: 150 }),
    ]
    
    const grouped = groupExpensesByMonth(expenses)
    
    expect(Object.keys(grouped)).toHaveLength(3)
  })
})
```

## Edge Cases to Test (from PRD.md)

### 1. Empty States
- No expenses added yet
- No budgets set
- No data for charts
- Category with no expenses

### 2. Budget Scenarios
- Budget exactly met (100%)
- Budget slightly exceeded (101%)
- Budget far exceeded (200%+)
- Zero budget set
- No expenses in budget category

### 3. Date Handling
- Future dates
- Past dates (multiple years ago)
- Same-day expenses
- Month boundaries

### 4. Category Handling
- Deleted category (should fallback to Other)
- Invalid category ID
- Category with special characters

### 5. Input Edge Cases
- Very large amounts (999999.99)
- Very small amounts (0.01)
- Long descriptions (100+ characters)
- Special characters in descriptions

## Test Organization

Place tests adjacent to source files:
```
src/
  components/
    ExpenseForm.tsx
    ExpenseForm.test.tsx
    ExpenseCard.tsx
    ExpenseCard.test.tsx
  lib/
    utils.ts
    utils.test.ts
    categories.ts
    categories.test.ts
```

## Running Tests

Add to `package.json`:
```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
```

Commands:
- `npm test` - Run tests in watch mode
- `npm run test:ui` - Open Vitest UI
- `npm run test:coverage` - Generate coverage report

## Coverage Goals

Aim for:
- **Components**: 80%+ coverage
- **Utilities**: 90%+ coverage  
- **Business Logic**: 95%+ coverage
- **Critical Paths**: 100% coverage (form submission, budget calculations)

## Checklist for New Tests

Before completing tests, verify:

- ✅ Component renders without errors
- ✅ Props are correctly passed and displayed
- ✅ User interactions trigger expected callbacks
- ✅ Form validation prevents invalid submissions
- ✅ Edge cases are covered (empty states, invalid data)
- ✅ Budget calculations are accurate
- ✅ Currency formatting is correct
- ✅ Date handling works across boundaries
- ✅ Category fallback to 'Other' works
- ✅ Toast notifications are triggered appropriately
- ✅ Test data uses fixtures for consistency
