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
