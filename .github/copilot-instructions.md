# Copilot Instructions - Personal Finance Tracker

## Architecture Overview

This is a React 19 + TypeScript + Vite single-page application built with the GitHub Spark framework for personal finance tracking. The app uses a tab-based architecture (Expenses, Budgets, Trends) with client-side state management via Spark's `useKV` hook for persistent storage.

**Key architectural decisions:**
- **GitHub Spark framework** (`@github/spark`): Provides `useKV` hook for KV-based persistence instead of traditional state management
- **No backend**: All data persists client-side using Spark's built-in storage
- **Component-first**: Each major feature (Expense, Budget, Trends) is self-contained with its own form and display components

## Tech Stack & Dependencies

- **Framework**: React 19 with Vite + SWC for fast refresh
- **Styling**: Tailwind CSS v4 with custom OKLCH color system (see PRD.md for design tokens)
- **UI Library**: Radix UI primitives + shadcn/ui patterns (components in `src/components/ui/`)
- **Charts**: Recharts for pie and bar charts
- **Icons**: Phosphor Icons (NOTE: Must import through Spark's proxy - see Vite config)
- **Animations**: Framer Motion for list animations and spring physics
- **Forms**: React Hook Form with date-fns for date handling
- **Toast**: Sonner for success/error notifications

## Critical Developer Workflows

### Running the Project
```bash
npm install          # Install dependencies
npm run dev          # Start dev server (typically localhost:5173)
npm run build        # Production build
npm run preview      # Preview production build
```

### Icon Import Pattern
**CRITICAL**: Icons must be imported through Spark's Vite proxy plugin:
```typescript
import * as Icons from '@phosphor-icons/react'  // Correct way
const Icon = Icons[iconName]  // Dynamic access
```
This is configured in `vite.config.ts` with `createIconImportProxy()` - DO NOT bypass this.

## Data Model & Persistence

Core types in `src/lib/types.ts`:
- `Expense`: id, amount, category, description, date (ISO string)
- `Budget`: category, amount (no id, keyed by category)
- `Category`: id, name, icon (Phosphor name), color (OKLCH string)

**State Management Pattern** (see `App.tsx`):
```typescript
const [expenses, setExpenses] = useKV<Expense[]>('expenses', [])
const [budgets, setBudgets] = useKV<Budget[]>('budgets', [])
```

The `useKV` hook from Spark provides:
- Automatic persistence across sessions
- Returns `[value, setter]` tuple like useState
- Setter accepts updater functions: `setExpenses(current => [...current, newItem])`
- Always check for null/undefined: `(expenses || []).map(...)`

## Component Patterns

### Category System
Predefined categories in `src/lib/categories.ts` with:
- OKLCH colors (not hex or RGB) for consistency with design system
- Phosphor icon names as strings (dynamically resolved in components)
- Use `getCategoryById()` helper for fallback to 'Other' category

### Form Components Pattern
Both `ExpenseForm.tsx` and `BudgetForm.tsx` follow this structure:
- Dialog-based (modal) with shadcn/ui Dialog component
- Controlled inputs with local state
- `onSubmit` callback with omitted ID (parent generates)
- Edit mode via optional `expense`/`budget` prop
- Toast notifications for success feedback

### List Animations
Use Framer Motion's `AnimatePresence` for add/delete animations:
```typescript
<AnimatePresence>
  {items.map(item => (
    <motion.div key={item.id} initial={{...}} animate={{...}} exit={{...}}>
```

### Budget Progress Calculation
Pattern in `App.tsx` and `BudgetCard.tsx`:
```typescript
const spent = expenses.filter(e => e.category === category)
  .reduce((sum, e) => sum + e.amount, 0)
const percentage = (spent / budget.amount) * 100
```
Visual states: green (<80%), amber (80-100%), red (>100%)

## Styling Conventions

### OKLCH Color System
Custom colors defined in OKLCH space (see PRD.md):
- Primary: `oklch(0.45 0.12 155)` - Deep forest green
- Accent: `oklch(0.70 0.15 75)` - Amber gold
- Use CSS variables: `text-[--success]`, `bg-primary`, `text-muted-foreground`

### Typography
- Headers: Space Grotesk (via Tailwind font-sans)
- Body: Inter
- Numbers: JetBrains Mono with `font-mono` class for alignment
- Currency formatting: `$${amount.toFixed(2)}`

### Responsive Design
- Mobile-first with `sm:` breakpoint prefix
- Grid layouts: `grid-cols-1 sm:grid-cols-3`
- Hide text on mobile: `<span className="hidden sm:inline">Label</span>`

## Chart Implementation

`SpendingCharts.tsx` uses Recharts with:
- **Pie Chart**: Category breakdown with custom colors from category definitions
- **Bar Chart**: Monthly spending trends (last 6 months)
- Data transformation: Group expenses by `YYYY-MM` month key, sort chronologically
- Empty state: Show message when `expenses.length === 0`

## Testing & Validation

### Input Validation Pattern
```typescript
const numAmount = parseFloat(amount)
if (isNaN(numAmount) || numAmount <= 0) return  // Prevent invalid submission
```

### Edge Cases (from PRD.md)
- Empty states: Show inspiring prompts with quick-add actions
- Budget exceeded: Red progress bar, no blocking
- Future dates: Allowed for planned expenses (no special handling needed)
- Deleted categories: Falls back to 'Other' via `getCategoryById()`

## Path Aliasing
- `@/` maps to `src/` directory (configured in vite.config.ts)
- Always use: `import { Button } from '@/components/ui/button'`

## Design Principles (from PRD.md)
Experience qualities guide feature decisions:
1. **Confident**: Clear visualizations, actionable insights
2. **Effortless**: Quick expense entry, minimal friction
3. **Insightful**: Rich data visualization revealing patterns

Use spring physics animations (subtle bounce) for adding items to convey "depositing value". Keep transitions smooth and purposeful, not playful.
