---
name: create-chart-visualization
description: Create a new chart visualization for financial data using Recharts with proper styling, data transformation, and empty states
---

# Create Chart Visualization

This prompt guides you in creating new chart visualizations for expense and budget data using Recharts.

## Chart Types Available

### 1. Pie Chart
Best for: Category breakdown, budget allocation, spending composition
```typescript
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
```

### 2. Bar Chart
Best for: Monthly comparisons, category spending over time, budget vs actual
```typescript
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
```

### 3. Line Chart
Best for: Spending trends, balance over time, monthly progression
```typescript
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
```

### 4. Area Chart
Best for: Cumulative spending, savings rate, running totals
```typescript
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
```

## Data Transformation Patterns

### Group Expenses by Category
```typescript
function groupByCategory(expenses: Expense[]): Array<{ name: string; value: number; color: string }> {
  const groups = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount
    return acc
  }, {} as Record<string, number>)
  
  return Object.entries(groups).map(([categoryId, amount]) => {
    const category = getCategoryById(categoryId)
    return {
      name: category.name,
      value: amount,
      color: category.color,
    }
  })
}
```

### Group by Month
```typescript
import { format, parseISO } from 'date-fns'

function groupByMonth(expenses: Expense[]): Array<{ month: string; amount: number }> {
  const groups = expenses.reduce((acc, expense) => {
    const monthKey = format(parseISO(expense.date), 'yyyy-MM')
    acc[monthKey] = (acc[monthKey] || 0) + expense.amount
    return acc
  }, {} as Record<string, number>)
  
  return Object.entries(groups)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, amount]) => ({
      month: format(parseISO(`${month}-01`), 'MMM yyyy'),
      amount,
    }))
}
```

### Budget vs Actual
```typescript
function budgetComparison(
  budgets: Budget[],
  expenses: Expense[]
): Array<{ category: string; budget: number; actual: number }> {
  return budgets.map(budget => {
    const category = getCategoryById(budget.category)
    const actual = expenses
      .filter(e => e.category === budget.category)
      .reduce((sum, e) => sum + e.amount, 0)
    
    return {
      category: category.name,
      budget: budget.amount,
      actual,
    }
  })
}
```

## Component Template

```typescript
import { getCategoryById } from '@/lib/categories'
import type { Expense, Budget } from '@/lib/types'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

interface MyChartProps {
  expenses: Expense[]
  budgets: Budget[]
}

export function MyChart({ expenses, budgets }: MyChartProps) {
  // Data transformation
  const data = transformData(expenses)
  
  // Empty state
  if (!expenses.length) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        No data to display
      </div>
    )
  }
  
  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold mb-4">Chart Title</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={80}
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
```

## Styling Guidelines

### Colors
```typescript
// Use category colors from definitions
const COLORS = data.map(d => getCategoryById(d.category).color)

// Or define chart-specific colors
const CHART_COLORS = {
  budget: 'oklch(0.45 0.12 155)',  // Primary green
  actual: 'oklch(0.70 0.15 75)',   // Accent amber
  savings: 'oklch(0.55 0.14 260)', // Blue
}
```

### Responsive Container
```typescript
// Always wrap charts in ResponsiveContainer
<ResponsiveContainer width="100%" height={300}>
  {/* Chart */}
</ResponsiveContainer>

// For larger charts
<ResponsiveContainer width="100%" height={400} className="sm:height={500}">
  {/* Chart */}
</ResponsiveContainer>
```

## Custom Tooltip

```typescript
interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{ value: number; name: string; color: string }>
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload?.length) return null
  
  return (
    <div className="bg-background border border-border rounded-lg p-3 shadow-lg">
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-sm">
            {entry.name}: <span className="font-mono">${entry.value.toFixed(2)}</span>
          </span>
        </div>
      ))}
    </div>
  )
}

// Usage
<Tooltip content={<CustomTooltip />} />
```

## Common Chart Patterns

### Category Spending Pie Chart
```typescript
<PieChart>
  <Pie
    data={categoryData}
    dataKey="value"
    nameKey="name"
    cx="50%"
    cy="50%"
    outerRadius={100}
    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
  >
    {categoryData.map((entry, index) => (
      <Cell key={index} fill={entry.color} />
    ))}
  </Pie>
  <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
</PieChart>
```

### Monthly Spending Bar Chart
```typescript
<BarChart data={monthlyData}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="month" />
  <YAxis />
  <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
  <Legend />
  <Bar dataKey="amount" fill="oklch(0.45 0.12 155)" />
</BarChart>
```

### Budget vs Actual Comparison
```typescript
<BarChart data={comparisonData}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="category" />
  <YAxis />
  <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
  <Legend />
  <Bar dataKey="budget" fill="oklch(0.45 0.12 155)" name="Budget" />
  <Bar dataKey="actual" fill="oklch(0.70 0.15 75)" name="Actual" />
</BarChart>
```

## Empty States

Always handle empty data:
```typescript
if (!expenses.length || data.length === 0) {
  return (
    <div className="flex flex-col items-center justify-center h-64 space-y-4">
      <p className="text-muted-foreground">No data available yet</p>
      <p className="text-sm text-muted-foreground">
        Add some expenses to see your {chartName}
      </p>
    </div>
  )
}
```

## Performance Considerations

- Limit data points to recent months (e.g., last 6-12 months)
- Aggregate small categories into "Other" if too many
- Use memo for expensive data transformations:

```typescript
import { useMemo } from 'react'

const chartData = useMemo(() => {
  return transformExpenses(expenses)
}, [expenses])
```

## Accessibility

```typescript
<ResponsiveContainer width="100%" height={300} role="img" aria-label="Spending by category chart">
  {/* Chart */}
</ResponsiveContainer>
```

## File Placement

Create chart components in:
- `src/components/SpendingCharts.tsx` - For existing charts
- `src/components/BudgetCharts.tsx` - For budget-specific charts
- `src/components/charts/` - For individual chart components

## Testing Chart Data

```typescript
// Test with mock data
const mockExpenses: Expense[] = [
  { id: '1', amount: 50, category: 'groceries', description: 'Test', date: '2026-01-15' },
  { id: '2', amount: 30, category: 'dining', description: 'Test', date: '2026-01-16' },
]

// Verify transformation
const data = transformData(mockExpenses)
console.log(data)  // Should have proper structure
```

## Checklist

Before completing a chart:
- [ ] Data transformation handles empty arrays
- [ ] Empty state displays helpful message
- [ ] Colors use OKLCH from category definitions
- [ ] Currency formatted with 2 decimals
- [ ] Responsive container used
- [ ] Chart has descriptive title
- [ ] Tooltip shows formatted values
- [ ] Legend is clear and helpful
- [ ] Mobile-responsive (test on small screens)
- [ ] Performance optimized (memoized if needed)
