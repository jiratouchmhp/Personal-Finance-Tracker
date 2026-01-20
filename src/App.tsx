import { useState } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Plus, Wallet, Target, ChartPie } from '@phosphor-icons/react'
import { ExpenseForm } from '@/components/ExpenseForm'
import { ExpenseCard } from '@/components/ExpenseCard'
import { BudgetCard, EmptyBudgetCard } from '@/components/BudgetCard'
import { BudgetForm } from '@/components/BudgetForm'
import { SpendingCharts } from '@/components/SpendingCharts'
import { ExportButton } from '@/components/ExportButton'
import { Expense, Budget } from '@/lib/types'
import { categories } from '@/lib/categories'
import { toast } from 'sonner'
import { motion, AnimatePresence } from 'framer-motion'

function App() {
  const [expenses, setExpenses] = useLocalStorage<Expense[]>('expenses', [])
  const [budgets, setBudgets] = useLocalStorage<Budget[]>('budgets', [])
  const [expenseFormOpen, setExpenseFormOpen] = useState(false)
  const [budgetFormOpen, setBudgetFormOpen] = useState(false)
  const [editingExpense, setEditingExpense] = useState<Expense | undefined>()
  const [editingBudgetCategory, setEditingBudgetCategory] = useState<string>('')
  const [activeTab, setActiveTab] = useState('expenses')

  const handleAddExpense = (expenseData: Omit<Expense, 'id'>) => {
    if (editingExpense) {
      setExpenses((current) =>
        (current || []).map(e => e.id === editingExpense.id ? { ...expenseData, id: e.id } : e)
      )
      toast.success('Expense updated successfully')
      setEditingExpense(undefined)
    } else {
      const newExpense: Expense = {
        ...expenseData,
        id: Date.now().toString()
      }
      setExpenses((current) => [newExpense, ...(current || [])])
      toast.success('Expense added successfully')
    }
  }

  const handleDeleteExpense = (id: string) => {
    setExpenses((current) => (current || []).filter(e => e.id !== id))
    toast.success('Expense deleted')
  }

  const handleSetBudget = (category: string, amount: number) => {
    setBudgets((current) => {
      const currentBudgets = current || []
      const existing = currentBudgets.find(b => b.category === category)
      if (existing) {
        return currentBudgets.map(b => b.category === category ? { ...b, amount } : b)
      }
      return [...currentBudgets, { category, amount }]
    })
    toast.success('Budget updated successfully')
  }

  const getCategorySpent = (category: string) => {
    return (expenses || [])
      .filter(e => e.category === category)
      .reduce((sum, e) => sum + e.amount, 0)
  }

  const totalSpent = (expenses || []).reduce((sum, e) => sum + e.amount, 0)
  const totalBudget = (budgets || []).reduce((sum, b) => sum + b.amount, 0)

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <header className="mb-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-2">
                Finance Tracker
              </h1>
              <p className="text-muted-foreground">
                Track your spending, set budgets, and visualize your financial habits
              </p>
            </div>
            <ExportButton expenses={expenses || []} budgets={budgets || []} />
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-card rounded-xl p-5 border shadow-sm">
            <p className="text-sm text-muted-foreground mb-1">Total Spent</p>
            <p className="text-3xl font-mono font-bold text-foreground">${totalSpent.toFixed(2)}</p>
          </div>
          <div className="bg-card rounded-xl p-5 border shadow-sm">
            <p className="text-sm text-muted-foreground mb-1">Total Budget</p>
            <p className="text-3xl font-mono font-bold text-foreground">${totalBudget.toFixed(2)}</p>
          </div>
          <div className="bg-card rounded-xl p-5 border shadow-sm">
            <p className="text-sm text-muted-foreground mb-1">Remaining</p>
            <p className={`text-3xl font-mono font-bold ${totalBudget - totalSpent >= 0 ? 'text-[--success]' : 'text-[--danger]'}`}>
              ${(totalBudget - totalSpent).toFixed(2)}
            </p>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex items-center justify-between mb-6">
            <TabsList className="grid w-full max-w-md grid-cols-3">
              <TabsTrigger value="expenses" className="flex items-center gap-2">
                <Wallet className="h-4 w-4" />
                <span className="hidden sm:inline">Expenses</span>
              </TabsTrigger>
              <TabsTrigger value="budgets" className="flex items-center gap-2">
                <Target className="h-4 w-4" />
                <span className="hidden sm:inline">Budgets</span>
              </TabsTrigger>
              <TabsTrigger value="trends" className="flex items-center gap-2">
                <ChartPie className="h-4 w-4" />
                <span className="hidden sm:inline">Trends</span>
              </TabsTrigger>
            </TabsList>
            {activeTab === 'expenses' && (
              <Button
                onClick={() => {
                  setEditingExpense(undefined)
                  setExpenseFormOpen(true)
                }}
                className="bg-primary hover:bg-primary/90 hover:-translate-y-0.5 transition-transform"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add Expense
              </Button>
            )}
          </div>

          <TabsContent value="expenses" className="mt-0">
            {(expenses || []).length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="bg-primary/10 rounded-full p-6 mb-4">
                  <Wallet className="h-12 w-12 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No expenses yet</h3>
                <p className="text-muted-foreground mb-6 max-w-md">
                  Start tracking your finances by adding your first expense
                </p>
                <Button
                  onClick={() => setExpenseFormOpen(true)}
                  className="bg-primary hover:bg-primary/90"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Add Your First Expense
                </Button>
              </div>
            ) : (
              <ScrollArea className="h-[600px] pr-4">
                <div className="space-y-3">
                  <AnimatePresence>
                    {(expenses || []).map(expense => (
                      <ExpenseCard
                        key={expense.id}
                        expense={expense}
                        onEdit={() => {
                          setEditingExpense(expense)
                          setExpenseFormOpen(true)
                        }}
                        onDelete={() => handleDeleteExpense(expense.id)}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </ScrollArea>
            )}
          </TabsContent>

          <TabsContent value="budgets" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {categories.map(cat => {
                const budget = (budgets || []).find(b => b.category === cat.id)
                const spent = getCategorySpent(cat.id)
                
                return budget ? (
                  <BudgetCard
                    key={cat.id}
                    category={cat.id}
                    budgetAmount={budget.amount}
                    spent={spent}
                    onEdit={() => {
                      setEditingBudgetCategory(cat.id)
                      setBudgetFormOpen(true)
                    }}
                  />
                ) : (
                  <EmptyBudgetCard
                    key={cat.id}
                    category={cat.id}
                    onSet={() => {
                      setEditingBudgetCategory(cat.id)
                      setBudgetFormOpen(true)
                    }}
                  />
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="trends" className="mt-0">
            <SpendingCharts expenses={expenses || []} />
          </TabsContent>
        </Tabs>
      </div>

      <ExpenseForm
        open={expenseFormOpen}
        onOpenChange={(open) => {
          setExpenseFormOpen(open)
          if (!open) setEditingExpense(undefined)
        }}
        onSubmit={handleAddExpense}
        expense={editingExpense}
      />

      <BudgetForm
        open={budgetFormOpen}
        onOpenChange={setBudgetFormOpen}
        onSubmit={handleSetBudget}
        category={editingBudgetCategory}
        currentAmount={(budgets || []).find(b => b.category === editingBudgetCategory)?.amount}
      />
    </div>
  )
}

export default App