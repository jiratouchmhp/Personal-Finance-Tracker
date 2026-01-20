import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { PencilSimple, Plus, Circle } from '@phosphor-icons/react'
import { getCategoryById } from '@/lib/categories'
import * as Icons from '@phosphor-icons/react'

interface BudgetCardProps {
  category: string
  budgetAmount: number
  spent: number
  onEdit: () => void
}

export function BudgetCard({ category, budgetAmount, spent, onEdit }: BudgetCardProps) {
  const cat = getCategoryById(category)
  const IconComponent = (Icons[cat.icon as keyof typeof Icons] as any) || Circle
  const percentage = budgetAmount > 0 ? (spent / budgetAmount) * 100 : 0
  const remaining = budgetAmount - spent

  const getProgressColor = () => {
    if (percentage >= 100) return 'bg-[--danger]'
    if (percentage >= 80) return 'bg-[--warning]'
    return 'bg-[--success]'
  }

  return (
    <Card className="p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div style={{ color: cat.color }}>
            <IconComponent weight="fill" className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{cat.name}</h3>
            <p className="text-sm text-muted-foreground">
              ${spent.toFixed(2)} of ${budgetAmount.toFixed(2)}
            </p>
          </div>
        </div>
        <Button
          size="icon"
          variant="ghost"
          onClick={onEdit}
          className="h-8 w-8 text-muted-foreground hover:text-foreground"
        >
          <PencilSimple className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-2">
        <div className="relative h-3 bg-muted rounded-full overflow-hidden">
          <div
            className={`absolute inset-y-0 left-0 rounded-full transition-all duration-500 ${getProgressColor()}`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className={remaining >= 0 ? 'text-muted-foreground' : 'text-destructive font-medium'}>
            {remaining >= 0 ? `$${remaining.toFixed(2)} remaining` : `$${Math.abs(remaining).toFixed(2)} over budget`}
          </span>
          <span className="text-muted-foreground font-mono">{percentage.toFixed(0)}%</span>
        </div>
      </div>
    </Card>
  )
}

interface EmptyBudgetCardProps {
  category: string
  onSet: () => void
}

export function EmptyBudgetCard({ category, onSet }: EmptyBudgetCardProps) {
  const cat = getCategoryById(category)
  const IconComponent = (Icons[cat.icon as keyof typeof Icons] as any) || Circle

  return (
    <Card className="p-5 border-dashed hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer" onClick={onSet}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div style={{ color: cat.color }}>
            <IconComponent weight="regular" className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{cat.name}</h3>
            <p className="text-sm text-muted-foreground">No budget set</p>
          </div>
        </div>
        <Button size="icon" variant="ghost" className="h-8 w-8 text-primary">
          <Plus className="h-5 w-5" />
        </Button>
      </div>
    </Card>
  )
}
