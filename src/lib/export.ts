import type { Expense, Budget } from '@/lib/types'
import { getCategoryById } from '@/lib/categories'
import { format } from 'date-fns'

export interface ExportData {
  version: string
  exportDate: string
  expenses: Expense[]
  budgets: Budget[]
}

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

export function exportToJSON(expenses: Expense[], budgets: Budget[]): string {
  const data: ExportData = {
    version: '1.0',
    exportDate: new Date().toISOString(),
    expenses,
    budgets,
  }
  
  return JSON.stringify(data, null, 2)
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
