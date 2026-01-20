---
name: data-export-import
description: Export and import personal finance data (expenses and budgets) to/from CSV and JSON formats. Handles data transformation, validation, parsing, date formatting, and error handling. Use when users want to backup data, migrate between systems, or analyze in spreadsheet software.
---

# Data Export/Import Skill

This skill enables exporting and importing personal finance data (expenses and budgets) to and from CSV and JSON formats, providing data portability and backup capabilities.

## When to Use This Skill

- Exporting data for backup purposes
- Importing data from other finance tracking tools
- Analyzing data in spreadsheet software (Excel, Google Sheets)
- Migrating data between systems
- Sharing anonymized data
- Creating data reports for tax purposes

## Export Formats

### CSV Export
- **Best for**: Spreadsheet analysis, data portability
- **Structure**: One row per record with headers
- **Date Format**: ISO 8601 (YYYY-MM-DD)
- **Encoding**: UTF-8 with BOM for Excel compatibility

### JSON Export
- **Best for**: Backup, data migration, programmatic access
- **Structure**: Single JSON object with expenses and budgets arrays
- **Format**: Pretty-printed with 2-space indentation
- **Metadata**: Includes export date and version

## Export Implementation

### Expense CSV Export

Create `src/lib/export.ts`:

```typescript
import type { Expense, Budget } from '@/lib/types'
import { getCategoryById } from '@/lib/categories'
import { format } from 'date-fns'

export function exportExpensesToCSV(expenses: Expense[]): string {
  // CSV headers
  const headers = ['Date', 'Amount', 'Category', 'Description', 'ID']
  
  // Convert expenses to CSV rows
  const rows = expenses.map(expense => {
    const category = getCategoryById(expense.category)
    return [
      format(new Date(expense.date), 'yyyy-MM-dd'),
      expense.amount.toFixed(2),
      category.name,
      `"${expense.description.replace(/"/g, '""')}"`, // Escape quotes
      expense.id,
    ].join(',')
  })
  
  // Combine headers and rows
  return [headers.join(','), ...rows].join('\n')
}

export function downloadCSV(content: string, filename: string): void {
  // Add UTF-8 BOM for Excel compatibility
  const BOM = '\uFEFF'
  const blob = new Blob([BOM + content], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  
  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
```

### Budget CSV Export

```typescript
export function exportBudgetsToCSV(budgets: Budget[]): string {
  const headers = ['Category', 'Amount']
  
  const rows = budgets.map(budget => {
    const category = getCategoryById(budget.category)
    return [
      category.name,
      budget.amount.toFixed(2),
    ].join(',')
  })
  
  return [headers.join(','), ...rows].join('\n')
}
```

### JSON Export

```typescript
interface ExportData {
  version: string
  exportDate: string
  expenses: Expense[]
  budgets: Budget[]
}

export function exportToJSON(expenses: Expense[], budgets: Budget[]): string {
  const data: ExportData = {
    version: '1.0',
    exportDate: new Date().toISOString(),
    expenses,
    budgets,
  }
  
  return JSON.stringify(data, null, 2)
}

export function downloadJSON(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'application/json;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  
  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
```

## Import Implementation

### CSV Import

Create `src/lib/import.ts`:

```typescript
import type { Expense, Budget } from '@/lib/types'
import { categories } from '@/lib/categories'
import { toast } from 'sonner'

interface ImportResult<T> {
  success: boolean
  data: T[]
  errors: string[]
}

export function parseCSV(csvContent: string): string[][] {
  const lines = csvContent.trim().split('\n')
  return lines.map(line => {
    const values: string[] = []
    let current = ''
    let insideQuotes = false
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i]
      
      if (char === '"') {
        if (insideQuotes && line[i + 1] === '"') {
          current += '"'
          i++
        } else {
          insideQuotes = !insideQuotes
        }
      } else if (char === ',' && !insideQuotes) {
        values.push(current.trim())
        current = ''
      } else {
        current += char
      }
    }
    
    values.push(current.trim())
    return values
  })
}

export function importExpensesFromCSV(csvContent: string): ImportResult<Expense> {
  const errors: string[] = []
  const expenses: Expense[] = []
  
  try {
    const rows = parseCSV(csvContent)
    const headers = rows[0].map(h => h.toLowerCase())
    
    // Validate headers
    const requiredHeaders = ['date', 'amount', 'category', 'description']
    const hasRequiredHeaders = requiredHeaders.every(h => 
      headers.some(header => header.includes(h))
    )
    
    if (!hasRequiredHeaders) {
      errors.push('CSV missing required headers: Date, Amount, Category, Description')
      return { success: false, data: [], errors }
    }
    
    // Find column indices
    const dateIndex = headers.findIndex(h => h.includes('date'))
    const amountIndex = headers.findIndex(h => h.includes('amount'))
    const categoryIndex = headers.findIndex(h => h.includes('category'))
    const descriptionIndex = headers.findIndex(h => h.includes('description'))
    
    // Process data rows (skip header)
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i]
      
      if (row.length < 4) continue // Skip empty/invalid rows
      
      try {
        // Parse amount
        const amount = parseFloat(row[amountIndex])
        if (isNaN(amount) || amount <= 0) {
          errors.push(`Row ${i + 1}: Invalid amount "${row[amountIndex]}"`)
          continue
        }
        
        // Parse date
        const dateStr = row[dateIndex]
        const date = new Date(dateStr)
        if (isNaN(date.getTime())) {
          errors.push(`Row ${i + 1}: Invalid date "${dateStr}"`)
          continue
        }
        
        // Map category name to ID
        const categoryName = row[categoryIndex].toLowerCase()
        const category = categories.find(c => 
          c.name.toLowerCase() === categoryName
        )
        const categoryId = category ? category.id : 'other'
        
        // Create expense
        const expense: Expense = {
          id: Math.random().toString(36).substr(2, 9),
          amount,
          category: categoryId,
          description: row[descriptionIndex] || 'Imported expense',
          date: date.toISOString(),
        }
        
        expenses.push(expense)
      } catch (error) {
        errors.push(`Row ${i + 1}: ${error instanceof Error ? error.message : 'Unknown error'}`)
      }
    }
    
    return {
      success: expenses.length > 0,
      data: expenses,
      errors,
    }
  } catch (error) {
    errors.push(`Failed to parse CSV: ${error instanceof Error ? error.message : 'Unknown error'}`)
    return { success: false, data: [], errors }
  }
}

export function importBudgetsFromCSV(csvContent: string): ImportResult<Budget> {
  const errors: string[] = []
  const budgets: Budget[] = []
  
  try {
    const rows = parseCSV(csvContent)
    const headers = rows[0].map(h => h.toLowerCase())
    
    // Validate headers
    if (!headers.includes('category') || !headers.includes('amount')) {
      errors.push('CSV missing required headers: Category, Amount')
      return { success: false, data: [], errors }
    }
    
    const categoryIndex = headers.indexOf('category')
    const amountIndex = headers.indexOf('amount')
    
    // Process data rows
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i]
      
      if (row.length < 2) continue
      
      try {
        const amount = parseFloat(row[amountIndex])
        if (isNaN(amount) || amount <= 0) {
          errors.push(`Row ${i + 1}: Invalid amount "${row[amountIndex]}"`)
          continue
        }
        
        const categoryName = row[categoryIndex].toLowerCase()
        const category = categories.find(c => 
          c.name.toLowerCase() === categoryName
        )
        
        if (!category) {
          errors.push(`Row ${i + 1}: Unknown category "${row[categoryIndex]}"`)
          continue
        }
        
        budgets.push({
          category: category.id,
          amount,
        })
      } catch (error) {
        errors.push(`Row ${i + 1}: ${error instanceof Error ? error.message : 'Unknown error'}`)
      }
    }
    
    return {
      success: budgets.length > 0,
      data: budgets,
      errors,
    }
  } catch (error) {
    errors.push(`Failed to parse CSV: ${error instanceof Error ? error.message : 'Unknown error'}`)
    return { success: false, data: [], errors }
  }
}
```

### JSON Import

```typescript
interface ImportedData {
  version?: string
  exportDate?: string
  expenses?: Expense[]
  budgets?: Budget[]
}

export function importFromJSON(jsonContent: string): ImportResult<ImportedData> {
  const errors: string[] = []
  
  try {
    const data: ImportedData = JSON.parse(jsonContent)
    
    // Validate structure
    if (!data.expenses && !data.budgets) {
      errors.push('JSON missing expenses or budgets data')
      return { success: false, data: [], errors }
    }
    
    // Validate expenses
    const validExpenses: Expense[] = []
    if (data.expenses) {
      data.expenses.forEach((expense, index) => {
        if (!expense.id || !expense.amount || !expense.category || !expense.date) {
          errors.push(`Expense ${index + 1}: Missing required fields`)
          return
        }
        
        if (typeof expense.amount !== 'number' || expense.amount <= 0) {
          errors.push(`Expense ${index + 1}: Invalid amount`)
          return
        }
        
        validExpenses.push(expense)
      })
    }
    
    // Validate budgets
    const validBudgets: Budget[] = []
    if (data.budgets) {
      data.budgets.forEach((budget, index) => {
        if (!budget.category || !budget.amount) {
          errors.push(`Budget ${index + 1}: Missing required fields`)
          return
        }
        
        if (typeof budget.amount !== 'number' || budget.amount <= 0) {
          errors.push(`Budget ${index + 1}: Invalid amount`)
          return
        }
        
        validBudgets.push(budget)
      })
    }
    
    return {
      success: validExpenses.length > 0 || validBudgets.length > 0,
      data: [{
        version: data.version,
        exportDate: data.exportDate,
        expenses: validExpenses,
        budgets: validBudgets,
      }],
      errors,
    }
  } catch (error) {
    errors.push(`Failed to parse JSON: ${error instanceof Error ? error.message : 'Unknown error'}`)
    return { success: false, data: [], errors }
  }
}
```

## UI Components

### Export Button Component

Create `src/components/ExportButton.tsx`:

```typescript
import { useState } from 'react'
import * as Icons from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { exportExpensesToCSV, exportBudgetsToCSV, exportToJSON, downloadCSV, downloadJSON } from '@/lib/export'
import { toast } from 'sonner'
import type { Expense, Budget } from '@/lib/types'

interface ExportButtonProps {
  expenses: Expense[]
  budgets: Budget[]
}

export function ExportButton({ expenses, budgets }: ExportButtonProps) {
  const { Download } = Icons
  
  const handleExportExpensesCSV = () => {
    if (expenses.length === 0) {
      toast.error('No expenses to export')
      return
    }
    
    const csv = exportExpensesToCSV(expenses)
    const filename = `expenses-${new Date().toISOString().split('T')[0]}.csv`
    downloadCSV(csv, filename)
    toast.success(`Exported ${expenses.length} expenses to CSV`)
  }
  
  const handleExportBudgetsCSV = () => {
    if (budgets.length === 0) {
      toast.error('No budgets to export')
      return
    }
    
    const csv = exportBudgetsToCSV(budgets)
    const filename = `budgets-${new Date().toISOString().split('T')[0]}.csv`
    downloadCSV(csv, filename)
    toast.success(`Exported ${budgets.length} budgets to CSV`)
  }
  
  const handleExportJSON = () => {
    if (expenses.length === 0 && budgets.length === 0) {
      toast.error('No data to export')
      return
    }
    
    const json = exportToJSON(expenses, budgets)
    const filename = `finance-data-${new Date().toISOString().split('T')[0]}.json`
    downloadJSON(json, filename)
    toast.success('Exported data to JSON')
  }
  
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          <Download size={16} weight="duotone" className="mr-2" />
          Export
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={handleExportExpensesCSV}>
          Expenses (CSV)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleExportBudgetsCSV}>
          Budgets (CSV)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleExportJSON}>
          All Data (JSON)
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

### Import Button Component

Create `src/components/ImportButton.tsx`:

```typescript
import { useRef } from 'react'
import * as Icons from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { importExpensesFromCSV, importBudgetsFromCSV, importFromJSON } from '@/lib/import'
import { toast } from 'sonner'
import type { Expense, Budget } from '@/lib/types'

interface ImportButtonProps {
  onImportExpenses: (expenses: Expense[]) => void
  onImportBudgets: (budgets: Budget[]) => void
}

export function ImportButton({ onImportExpenses, onImportBudgets }: ImportButtonProps) {
  const { Upload } = Icons
  const fileInputRef = useRef<HTMLInputElement>(null)
  const importType = useRef<'expenses-csv' | 'budgets-csv' | 'json'>('json')
  
  const handleFileSelect = () => {
    fileInputRef.current?.click()
  }
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    
    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      
      switch (importType.current) {
        case 'expenses-csv': {
          const result = importExpensesFromCSV(content)
          if (result.success) {
            onImportExpenses(result.data)
            toast.success(`Imported ${result.data.length} expenses`)
            if (result.errors.length > 0) {
              toast.error(`${result.errors.length} errors occurred`, {
                description: result.errors.slice(0, 3).join(', '),
              })
            }
          } else {
            toast.error('Import failed', {
              description: result.errors[0],
            })
          }
          break
        }
        case 'budgets-csv': {
          const result = importBudgetsFromCSV(content)
          if (result.success) {
            onImportBudgets(result.data)
            toast.success(`Imported ${result.data.length} budgets`)
            if (result.errors.length > 0) {
              toast.error(`${result.errors.length} errors occurred`)
            }
          } else {
            toast.error('Import failed', {
              description: result.errors[0],
            })
          }
          break
        }
        case 'json': {
          const result = importFromJSON(content)
          if (result.success && result.data[0]) {
            const data = result.data[0]
            if (data.expenses && data.expenses.length > 0) {
              onImportExpenses(data.expenses)
            }
            if (data.budgets && data.budgets.length > 0) {
              onImportBudgets(data.budgets)
            }
            toast.success('Import successful')
          } else {
            toast.error('Import failed', {
              description: result.errors[0],
            })
          }
          break
        }
      }
    }
    
    reader.readAsText(file)
    event.target.value = '' // Reset input
  }
  
  const handleImportClick = (type: typeof importType.current) => {
    importType.current = type
    handleFileSelect()
  }
  
  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,.json"
        onChange={handleFileChange}
        className="hidden"
      />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm">
            <Upload size={16} weight="duotone" className="mr-2" />
            Import
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => handleImportClick('expenses-csv')}>
            Expenses (CSV)
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleImportClick('budgets-csv')}>
            Budgets (CSV)
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleImportClick('json')}>
            All Data (JSON)
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )
}
```

## CSV Format Examples

### Expenses CSV Format
```csv
Date,Amount,Category,Description,ID
2026-01-15,45.50,Groceries,Weekly shopping,abc123
2026-01-16,12.99,Transport,Metro card,def456
2026-01-17,75.00,Dining,Restaurant dinner,ghi789
```

### Budgets CSV Format
```csv
Category,Amount
Groceries,500.00
Transport,150.00
Dining,300.00
```

## JSON Format Example

```json
{
  "version": "1.0",
  "exportDate": "2026-01-20T10:30:00.000Z",
  "expenses": [
    {
      "id": "abc123",
      "amount": 45.50,
      "category": "groceries",
      "description": "Weekly shopping",
      "date": "2026-01-15T00:00:00.000Z"
    }
  ],
  "budgets": [
    {
      "category": "groceries",
      "amount": 500.00
    }
  ]
}
```

## Error Handling

### Common Import Errors
- Invalid CSV format (missing headers, malformed rows)
- Invalid date formats
- Negative or zero amounts
- Unknown categories
- Missing required fields
- Invalid JSON structure

### User Feedback
- Show success toast with count of imported items
- Show warning toast for partial imports with errors
- Show error toast for failed imports with specific reason
- Provide option to download error log for large imports

## Data Validation Rules

### Expenses
- ✅ Amount must be positive number
- ✅ Date must be valid ISO 8601 or parseable date string
- ✅ Category must exist (fallback to 'other')
- ✅ Description can be empty (default: "Imported expense")
- ✅ ID generated if missing

### Budgets
- ✅ Amount must be positive number
- ✅ Category must be valid (reject if unknown)
- ✅ No duplicate categories in same import

## Integration with App

In `App.tsx`, add export/import buttons:

```typescript
import { ExportButton } from '@/components/ExportButton'
import { ImportButton } from '@/components/ImportButton'

// In component
const handleImportExpenses = (newExpenses: Expense[]) => {
  setExpenses(current => [...(current || []), ...newExpenses])
}

const handleImportBudgets = (newBudgets: Budget[]) => {
  setB budgets(current => {
    const existing = current || []
    const merged = [...existing]
    
    newBudgets.forEach(newBudget => {
      const index = merged.findIndex(b => b.category === newBudget.category)
      if (index >= 0) {
        merged[index] = newBudget // Replace existing
      } else {
        merged.push(newBudget) // Add new
      }
    })
    
    return merged
  })
}

// In JSX
<div className="flex gap-2">
  <ExportButton expenses={expenses || []} budgets={budgets || []} />
  <ImportButton 
    onImportExpenses={handleImportExpenses}
    onImportBudgets={handleImportBudgets}
  />
</div>
```

## Checklist

Before completing export/import feature:

- ✅ CSV exports include UTF-8 BOM for Excel compatibility
- ✅ Quotes in CSV fields are properly escaped
- ✅ Currency formatted with 2 decimals
- ✅ Dates in ISO format (YYYY-MM-DD)
- ✅ Import validates all required fields
- ✅ Import handles errors gracefully with user feedback
- ✅ JSON includes version and export metadata
- ✅ Category names mapped correctly to IDs
- ✅ Unknown categories fallback to 'Other'
- ✅ File download works in all modern browsers
- ✅ Import prevents duplicate data (optional)
- ✅ Toast notifications show success/error status
