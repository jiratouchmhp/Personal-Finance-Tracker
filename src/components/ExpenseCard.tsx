import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PencilSimple, Trash, Circle } from '@phosphor-icons/react'
import { Expense } from '@/lib/types'
import { getCategoryById } from '@/lib/categories'
import { format } from 'date-fns'
import * as Icons from '@phosphor-icons/react'
import { motion } from 'framer-motion'

interface ExpenseCardProps {
  expense: Expense
  onEdit: () => void
  onDelete: () => void
}

export function ExpenseCard({ expense, onEdit, onDelete }: ExpenseCardProps) {
  const category = getCategoryById(expense.category)
  const IconComponent = (Icons[category.icon as keyof typeof Icons] as any) || Circle

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      <Card className="p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className="mt-1" style={{ color: category.color }}>
              <IconComponent weight="fill" className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-2 mb-1">
                <h3 className="font-semibold text-foreground truncate">{category.name}</h3>
                <span className="font-mono font-medium text-lg whitespace-nowrap">
                  ${expense.amount.toFixed(2)}
                </span>
              </div>
              {expense.description && (
                <p className="text-sm text-muted-foreground mb-1 line-clamp-2">{expense.description}</p>
              )}
              <p className="text-xs text-muted-foreground">{format(new Date(expense.date), 'MMM d, yyyy')}</p>
            </div>
          </div>
          <div className="flex gap-1">
            <Button
              size="icon"
              variant="ghost"
              onClick={onEdit}
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
            >
              <PencilSimple className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={onDelete}
              className="h-8 w-8 text-muted-foreground hover:text-destructive"
            >
              <Trash className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
