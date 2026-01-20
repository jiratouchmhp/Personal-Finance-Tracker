---
name: react-components
description: Coding standards for React components in the personal finance tracker
patterns:
  - "**/*.tsx"
  - "**/*.jsx"
---

# React Component Guidelines

These instructions apply to all React components (.tsx/.jsx files) in this project.

## Critical Patterns

### Icon Imports (CRITICAL)
```typescript
// ✅ ALWAYS use this pattern
import * as Icons from '@phosphor-icons/react'

// For dynamic access
const Icon = Icons[iconName as keyof typeof Icons]

// For static icons
const { Wallet, TrendUp, Receipt } = Icons

// ❌ NEVER import directly
import { Wallet } from '@phosphor-icons/react'  // WRONG - bypasses Spark proxy
```

### State Management
```typescript
// Use Spark's useKV for persistent state
import { useKV } from '@github/spark'

const [data, setData] = useKV<DataType[]>('storageKey', [])

// Always check for null/undefined
const items = data || []

// Use updater functions
setData(current => [...(current || []), newItem])
```

## Component Structure

### File Organization
```typescript
// Imports in this order:
import { useState, useEffect } from 'react'           // React hooks
import { motion, AnimatePresence } from 'framer-motion'  // Animation
import * as Icons from '@phosphor-icons/react'        // Icons
import { toast } from 'sonner'                        // Toast
import { Button } from '@/components/ui/button'       // UI components
import type { Expense } from '@/lib/types'            // Types

// Props interface
interface MyComponentProps {
  data: DataType
  onAction: () => void
}

// Component
export function MyComponent({ data, onAction }: MyComponentProps) {
  // State
  const [localState, setLocalState] = useState('')
  
  // Effects
  useEffect(() => {
    // Side effects
  }, [])
  
  // Event handlers
  const handleAction = () => {
    // Logic
    toast.success('Success!')
  }
  
  // Render
  return (
    <div className="space-y-4">
      {/* JSX */}
    </div>
  )
}
```

## Styling

### OKLCH Colors
```typescript
// Use CSS variables from design system
className="bg-primary text-primary-foreground"
className="text-[--success] bg-[--success]/10"
className="text-muted-foreground"

// Custom OKLCH colors (from PRD.md)
style={{ color: 'oklch(0.45 0.12 155)' }}  // Primary green
style={{ color: 'oklch(0.70 0.15 75)' }}   // Accent amber
```

### Responsive Design (Mobile-First)
```typescript
// Always mobile-first with sm: breakpoint
className="grid grid-cols-1 sm:grid-cols-3"
className="text-sm sm:text-base"
className="p-4 sm:p-6"

// Hide on mobile, show on desktop
<span className="hidden sm:inline">Desktop Text</span>
```

### Typography
```typescript
// Headers: Use default (Space Grotesk)
<h1 className="text-2xl font-bold">Title</h1>

// Numbers/Currency: Use monospace for alignment
<span className="font-mono">${amount.toFixed(2)}</span>
```

## Animations

### Framer Motion Pattern
```typescript
import { motion, AnimatePresence } from 'framer-motion'

// List animations with spring physics
<AnimatePresence>
  {items.map(item => (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      {/* Content */}
    </motion.div>
  ))}
</AnimatePresence>
```

**Animation Guidelines:**
- Add items: `y: 20` (drop from above)
- Remove items: `x: -100` (slide left)
- Spring: `stiffness: 300, damping: 25` (subtle bounce)
- Keep transitions purposeful, not playful

## Form Components

### Pattern (from ExpenseForm.tsx)
```typescript
interface FormProps {
  onSubmit: (data: Omit<DataType, 'id'>) => void
  data?: DataType  // For edit mode
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MyForm({ onSubmit, data, open, onOpenChange }: FormProps) {
  const [field, setField] = useState(data?.field || '')
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validation
    if (!field.trim()) {
      toast.error('Field is required')
      return
    }
    
    onSubmit({ field })
    setField('')
    onOpenChange(false)
  }
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{data ? 'Edit' : 'Add'} Item</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Form fields */}
          <Button type="submit">Submit</Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
```

## Validation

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
// Always 2 decimals
const formatted = `$${amount.toFixed(2)}`
```

### Date Handling
```typescript
import { format } from 'date-fns'

// Format for display
const formatted = format(new Date(date), 'MMM d, yyyy')

// Store as ISO string
const dateString = new Date().toISOString()
```

## Category Integration

```typescript
import { categories, getCategoryById } from '@/lib/categories'

// Get category with fallback to 'other'
const category = getCategoryById(categoryId)

// Access properties
const Icon = Icons[category.icon as keyof typeof Icons]
const color = category.color  // OKLCH string
```

## Toast Notifications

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

## TypeScript

### Type Imports
```typescript
import type { Expense, Budget, Category } from '@/lib/types'
```

### Props Typing
```typescript
interface ComponentProps {
  // Required props
  data: DataType
  onAction: (id: string) => void
  
  // Optional props
  variant?: 'default' | 'outline'
  className?: string
  
  // Children
  children?: React.ReactNode
}
```

### Event Handlers
```typescript
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  // Logic
}

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault()
  // Logic
}

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setValue(e.target.value)
}
```

## Path Aliasing

Always use `@/` alias:
```typescript
import { Button } from '@/components/ui/button'
import { categories } from '@/lib/categories'
import type { Expense } from '@/lib/types'
```

## Design Principles

Follow these experience qualities:
1. **Confident**: Clear UI states, no ambiguity
2. **Effortless**: Minimal clicks, quick interactions
3. **Insightful**: Show actionable data

## Common Patterns

### Card Components
```typescript
<Card>
  <CardContent className="p-4">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        {Icon && <Icon size={24} weight="duotone" />}
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
      </div>
      <span className="font-mono text-lg">${amount.toFixed(2)}</span>
    </div>
  </CardContent>
</Card>
```

### Empty States
```typescript
{items.length === 0 ? (
  <div className="text-center py-12">
    <p className="text-muted-foreground mb-4">
      No items yet
    </p>
    <Button onClick={handleAdd}>Add First Item</Button>
  </div>
) : (
  // List items
)}
```

## Avoid

- ❌ Direct icon imports (use `import * as Icons`)
- ❌ Hex/RGB colors (use OKLCH or CSS variables)
- ❌ Desktop-first responsive (use mobile-first)
- ❌ Inline styles (use Tailwind classes)
- ❌ Unvalidated form submissions
- ❌ Magic numbers (use named constants)
- ❌ Missing error handling
- ❌ Forgot to handle null/undefined in `useKV` data
