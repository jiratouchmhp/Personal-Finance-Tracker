---
name: component-generation
description: Generate new React components following the project's architecture patterns, including proper TypeScript typing, Tailwind CSS styling with OKLCH colors, shadcn/ui integration, Framer Motion animations, and correct Phosphor icon imports through Spark's proxy. Use when creating new UI components, forms, cards, or charts.
---

# Component Generation Skill

This skill helps you generate new React components that follow the established patterns in this personal finance tracker project built with React 19, TypeScript, Vite, and the GitHub Spark framework.

## When to Use This Skill

- Creating new form components for data entry
- Building card components for displaying data
- Adding new chart visualizations
- Generating UI components that match the project's design system
- Adding new features that require new React components

## Critical Patterns to Follow

### 1. Icon Import Pattern (CRITICAL)

**ALWAYS use this pattern for Phosphor icons:**

```typescript
import * as Icons from '@phosphor-icons/react'

// For dynamic icon access
const Icon = Icons[iconName as keyof typeof Icons]

// For static icons
const { Wallet, TrendUp, Receipt } = Icons
```

❌ **NEVER import directly like this:**
```typescript
import { Wallet } from '@phosphor-icons/react'  // WRONG - bypasses Spark proxy
```

**Why**: The project uses Spark's Vite proxy plugin configured in `vite.config.ts` with `createIconImportProxy()`. Direct imports will break the build.

### 2. State Management with useKV

Use Spark's `useKV` hook for persistent state:

```typescript
import { useKV } from '@github/spark'

const [data, setData] = useKV<DataType[]>('storageKey', [])

// Always check for null/undefined
const items = data || []

// Use updater functions for modifications
setData(current => [...(current || []), newItem])
```

### 3. TypeScript Typing

Import types from `src/lib/types.ts`:

```typescript
import type { Expense, Budget, Category } from '@/lib/types'
```

Always properly type:
- Props interfaces: `interface ComponentProps { ... }`
- State variables
- Function parameters and return types
- Event handlers

### 4. Styling Conventions

**OKLCH Color System:**
```typescript
// Use CSS variables from the design system
className="bg-primary text-primary-foreground"
className="text-[--success] bg-[--success]/10"
className="text-muted-foreground"

// Custom OKLCH colors (from PRD.md)
style={{ color: 'oklch(0.45 0.12 155)' }}  // Primary green
style={{ color: 'oklch(0.70 0.15 75)' }}   // Accent amber
```

**Typography:**
- Headers: Use default (Space Grotesk via font-sans)
- Body: Default Inter
- Numbers/Currency: `font-mono` class for alignment

**Responsive Design:**
```typescript
// Mobile-first approach
className="grid-cols-1 sm:grid-cols-3"
className="text-sm sm:text-base"
<span className="hidden sm:inline">Desktop Text</span>
```

### 5. Form Component Pattern

Follow the pattern from `ExpenseForm.tsx` and `BudgetForm.tsx`:

```typescript
interface FormProps {
  onSubmit: (data: Omit<DataType, 'id'>) => void
  data?: DataType  // For edit mode
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MyForm({ onSubmit, data, open, onOpenChange }: FormProps) {
  // Local state for form fields
  const [field, setField] = useState(data?.field || '')
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    if (!field.trim()) return
    
    onSubmit({ field })
    
    // Reset and close
    setField('')
    onOpenChange(false)
  }
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{data ? 'Edit' : 'Add'} Item</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          {/* Form fields */}
          <Button type="submit">Submit</Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
```

### 6. Card Component Pattern

Follow the pattern from `ExpenseCard.tsx` and `BudgetCard.tsx`:

```typescript
import { motion } from 'framer-motion'
import * as Icons from '@phosphor-icons/react'
import { Card, CardContent } from '@/components/ui/card'

interface CardProps {
  item: DataType
  onEdit: () => void
  onDelete: () => void
}

export function MyCard({ item, onEdit, onDelete }: CardProps) {
  const Icon = Icons[item.iconName as keyof typeof Icons]
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <Card>
        <CardContent className="p-4">
          {Icon && <Icon size={24} weight="duotone" />}
          {/* Card content */}
        </CardContent>
      </Card>
    </motion.div>
  )
}
```

### 7. Animation Pattern

Use Framer Motion with spring physics for list animations:

```typescript
import { motion, AnimatePresence } from 'framer-motion'

<AnimatePresence>
  {items.map(item => (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      {/* Item content */}
    </motion.div>
  ))}
</AnimatePresence>
```

**Spring physics values:**
- Add items: `y: 20` (drop in from above)
- Remove items: `x: -100` (slide out left)
- Spring: `stiffness: 300, damping: 25` (subtle bounce)

### 8. Category System Integration

Always use category helpers:

```typescript
import { categories, getCategoryById } from '@/lib/categories'

// Get category with fallback
const category = getCategoryById(categoryId)

// Access category properties
const Icon = Icons[category.icon as keyof typeof Icons]
const color = category.color  // OKLCH string
```

### 9. Toast Notifications

Use Sonner for user feedback:

```typescript
import { toast } from 'sonner'

// Success
toast.success('Item added successfully!')

// Error
toast.error('Failed to add item')

// With description
toast.success('Budget created', {
  description: `Set ${categoryName} budget to $${amount}`
})
```

### 10. shadcn/ui Component Usage

Import from `@/components/ui/`:

```typescript
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
```

## Component Structure Template

```typescript
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from '@phosphor-icons/react'
import { toast } from 'sonner'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { DataType } from '@/lib/types'

interface MyComponentProps {
  // Define props
}

export function MyComponent({ }: MyComponentProps) {
  // State management
  const [localState, setLocalState] = useState('')
  
  // Event handlers
  const handleAction = () => {
    // Implementation
    toast.success('Action completed!')
  }
  
  // Render
  return (
    <div className="space-y-4">
      {/* Component JSX */}
    </div>
  )
}
```

## Validation Patterns

### Input Validation
```typescript
// Number validation
const numAmount = parseFloat(amount)
if (isNaN(numAmount) || numAmount <= 0) {
  toast.error('Please enter a valid amount')
  return
}

// Required fields
if (!field.trim()) {
  toast.error('Field is required')
  return
}
```

### Currency Formatting
```typescript
// Always format currency with 2 decimals
const formatted = `$${amount.toFixed(2)}`

// For displays
<span className="font-mono">${amount.toFixed(2)}</span>
```

### Date Handling
```typescript
import { format } from 'date-fns'

// Format dates
const formatted = format(new Date(date), 'MMM d, yyyy')

// Store as ISO string
const dateString = new Date().toISOString()
```

## Chart Component Pattern

For Recharts visualizations (see `SpendingCharts.tsx`):

```typescript
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Use category colors
const COLORS = data.map(d => getCategoryById(d.category).color)

// Empty state
if (!data.length) {
  return <div className="text-muted-foreground">No data to display</div>
}
```

## File Placement

- **Components**: Place in `src/components/`
- **UI Components**: Place in `src/components/ui/` (shadcn/ui components)
- **Forms**: Place in `src/components/` with `*Form.tsx` naming
- **Cards**: Place in `src/components/` with `*Card.tsx` naming
- **Types**: Add to `src/lib/types.ts`
- **Utilities**: Add to `src/lib/utils.ts`

## Path Aliasing

Always use the `@/` alias for imports:
```typescript
import { Button } from '@/components/ui/button'
import { categories } from '@/lib/categories'
import type { Expense } from '@/lib/types'
```

## Design Principles

When creating components, follow these experience qualities from PRD.md:

1. **Confident**: Clear visualizations, no ambiguity in UI states
2. **Effortless**: Minimal clicks, quick interactions, clear affordances  
3. **Insightful**: Show data that reveals patterns and actionable insights

Use subtle spring animations to convey "depositing value" when adding items. Keep transitions smooth and purposeful.

## Examples

Refer to these existing components as templates:
- [src/components/ExpenseForm.tsx](../../src/components/ExpenseForm.tsx) - Dialog-based form pattern
- [src/components/ExpenseCard.tsx](../../src/components/ExpenseCard.tsx) - Card with animations and actions
- [src/components/BudgetCard.tsx](../../src/components/BudgetCard.tsx) - Card with progress visualization
- [src/components/SpendingCharts.tsx](../../src/components/SpendingCharts.tsx) - Chart component with Recharts

## Checklist for New Components

Before completing a component, verify:

- ✅ Icons imported via `import * as Icons from '@phosphor-icons/react'`
- ✅ TypeScript types properly defined and imported from `@/lib/types`
- ✅ OKLCH colors used for consistency
- ✅ Responsive classes applied (mobile-first)
- ✅ Framer Motion animations with spring physics
- ✅ Toast notifications for user feedback
- ✅ Input validation with helpful error messages
- ✅ Font-mono class for currency/numbers
- ✅ Path aliases (@/) used for imports
- ✅ Component follows established patterns from similar existing components
