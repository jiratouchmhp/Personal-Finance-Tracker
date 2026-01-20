---
name: generate-test-suite
description: Generate comprehensive test suite for components, utilities, or features using Vitest and React Testing Library
---

# Generate Test Suite

This prompt helps you create comprehensive test suites following the project's testing standards with Vitest and React Testing Library.

## Quick Start

When generating tests, specify:
1. **Target**: Component, utility function, or feature to test
2. **Coverage goals**: Unit tests, integration tests, or both
3. **Edge cases**: Specific scenarios to cover

## Test File Structure

```typescript
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MyComponent } from './MyComponent'
import { createMockExpense } from '@/test/fixtures'

describe('MyComponent', () => {
  beforeEach(() => {
    // Reset mocks, clear storage, etc.
  })
  
  describe('Rendering', () => {
    it('renders without crashing', () => {
      render(<MyComponent />)
      expect(screen.getByText(/expected text/i)).toBeInTheDocument()
    })
  })
  
  describe('User Interactions', () => {
    it('handles click events', async () => {
      const user = userEvent.setup()
      const onClick = vi.fn()
      
      render(<MyComponent onClick={onClick} />)
      await user.click(screen.getByRole('button'))
      
      expect(onClick).toHaveBeenCalledTimes(1)
    })
  })
  
  describe('Edge Cases', () => {
    it('handles empty state', () => {
      render(<MyComponent items={[]} />)
      expect(screen.getByText(/no items/i)).toBeInTheDocument()
    })
  })
})
```

## Common Test Patterns

### Form Testing
```typescript
describe('ExpenseForm', () => {
  it('submits valid data', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    
    render(<ExpenseForm open={true} onOpenChange={() => {}} onSubmit={onSubmit} />)
    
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
    await user.click(screen.getByRole('button', { name: /add/i }))
    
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
})
```

### Card Component Testing
```typescript
describe('ExpenseCard', () => {
  const mockExpense = createMockExpense({
    amount: 45.50,
    description: 'Groceries',
    category: 'groceries',
  })
  
  it('displays expense details', () => {
    render(<ExpenseCard expense={mockExpense} onEdit={() => {}} onDelete={() => {}} />)
    
    expect(screen.getByText('$45.50')).toBeInTheDocument()
    expect(screen.getByText('Groceries')).toBeInTheDocument()
  })
  
  it('calls onEdit when edit button clicked', async () => {
    const user = userEvent.setup()
    const onEdit = vi.fn()
    
    render(<ExpenseCard expense={mockExpense} onEdit={onEdit} onDelete={() => {}} />)
    await user.click(screen.getByRole('button', { name: /edit/i }))
    
    expect(onEdit).toHaveBeenCalledTimes(1)
  })
  
  it('formats currency correctly', () => {
    const expense = createMockExpense({ amount: 1234.56 })
    render(<ExpenseCard expense={expense} onEdit={() => {}} onDelete={() => {}} />)
    
    expect(screen.getByText('$1234.56')).toBeInTheDocument()
  })
})
```

### Utility Function Testing
```typescript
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
  
  it('calculates budget percentage', () => {
    const budget = 500
    const spent = 400
    const percentage = (spent / budget) * 100
    
    expect(percentage).toBe(80)
  })
  
  it('handles budget exceeded', () => {
    const budget = 300
    const spent = 350
    const percentage = (spent / budget) * 100
    
    expect(percentage).toBeGreaterThan(100)
  })
})
```

### Data Filtering Testing
```typescript
describe('Expense Filtering', () => {
  const expenses = [
    createMockExpense({ date: '2026-01-15', category: 'groceries' }),
    createMockExpense({ date: '2026-01-20', category: 'dining' }),
    createMockExpense({ date: '2025-12-25', category: 'groceries' }),
  ]
  
  it('filters by category', () => {
    const filtered = expenses.filter(e => e.category === 'groceries')
    expect(filtered).toHaveLength(2)
  })
  
  it('filters by date range', () => {
    const startDate = new Date('2026-01-01')
    const endDate = new Date('2026-01-31')
    
    const filtered = expenses.filter(e => {
      const expenseDate = new Date(e.date)
      return expenseDate >= startDate && expenseDate <= endDate
    })
    
    expect(filtered).toHaveLength(2)
  })
  
  it('sorts by date descending', () => {
    const sorted = [...expenses].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    )
    
    expect(sorted[0].date).toBe('2026-01-20')
  })
})
```

## Mock Setup

### Mock useKV
```typescript
import { vi } from 'vitest'

const mockUseKV = <T,>(initialValue: T) => {
  const state = { current: initialValue }
  const setState = vi.fn((updater: T | ((prev: T) => T)) => {
    state.current = typeof updater === 'function'
      ? (updater as (prev: T) => T)(state.current)
      : updater
  })
  return [state.current, setState] as const
}

vi.mock('@github/spark', () => ({
  useKV: mockUseKV,
}))
```

### Mock Toast
```typescript
const mockToast = {
  success: vi.fn(),
  error: vi.fn(),
}

vi.mock('sonner', () => ({
  toast: mockToast,
  Toaster: () => null,
}))
```

## Test Data Fixtures

Create `src/test/fixtures.ts`:
```typescript
import type { Expense, Budget } from '@/lib/types'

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
```

## Edge Cases to Test

### Empty States
```typescript
it('shows empty state when no expenses', () => {
  render(<ExpenseList expenses={[]} />)
  expect(screen.getByText(/start tracking/i)).toBeInTheDocument()
})
```

### Invalid Input
```typescript
it('rejects invalid amounts', async () => {
  const user = userEvent.setup()
  render(<ExpenseForm />)
  
  await user.type(screen.getByLabelText(/amount/i), 'abc')
  await user.click(screen.getByRole('button', { name: /submit/i }))
  
  expect(screen.getByText(/invalid amount/i)).toBeInTheDocument()
})
```

### Boundary Values
```typescript
it('handles zero budget', () => {
  const budget = { category: 'other', amount: 0 }
  const spent = 10
  
  const percentage = budget.amount === 0 ? 100 : (spent / budget.amount) * 100
  expect(percentage).toBe(100)
})
```

### Category Fallback
```typescript
it('falls back to Other for deleted categories', () => {
  const category = getCategoryById('non-existent')
  expect(category.id).toBe('other')
})
```

## Running Tests

```bash
# Run all tests
npm test

# Run specific file
npm test ExpenseForm.test.tsx

# Run with coverage
npm run test:coverage

# Run in UI mode
npm run test:ui
```

## Coverage Goals

Aim for:
- **Components**: 80%+ coverage
- **Utilities**: 90%+ coverage
- **Business Logic**: 95%+ coverage
- **Critical Paths**: 100% coverage

## Test Organization

Place tests adjacent to source:
```
src/
  components/
    ExpenseForm.tsx
    ExpenseForm.test.tsx
  lib/
    utils.ts
    utils.test.ts
```

## Checklist

Before completing test suite:
- [ ] All happy paths tested
- [ ] Validation tested
- [ ] Edge cases covered
- [ ] User interactions tested
- [ ] Empty states handled
- [ ] Error scenarios tested
- [ ] Mock data uses fixtures
- [ ] Tests are independent
- [ ] Descriptive test names
- [ ] No `console.log` left in tests
- [ ] All assertions meaningful

## Common Queries

### "Test this component"
Generate unit tests for component rendering, props, and interactions

### "Test this feature end-to-end"
Generate integration tests covering full user flows

### "Add edge case tests"
Generate tests for boundary conditions, empty states, errors

### "Test form validation"
Generate tests for all validation rules and error messages

### "Test budget calculations"
Generate tests for financial logic accuracy
