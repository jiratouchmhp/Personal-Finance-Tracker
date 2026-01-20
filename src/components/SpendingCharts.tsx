import { Card } from '@/components/ui/card'
import { Expense } from '@/lib/types'
import { categories, getCategoryById } from '@/lib/categories'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

interface SpendingChartsProps {
  expenses: Expense[]
}

export function SpendingCharts({ expenses }: SpendingChartsProps) {
  const categoryTotals = categories.map(cat => {
    const total = expenses
      .filter(e => e.category === cat.id)
      .reduce((sum, e) => sum + e.amount, 0)
    return {
      name: cat.name,
      value: total,
      color: cat.color
    }
  }).filter(c => c.value > 0)

  const monthlyData = expenses.reduce((acc, expense) => {
    const date = new Date(expense.date)
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    const monthName = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    
    if (!acc[monthKey]) {
      acc[monthKey] = { month: monthName, total: 0, sortKey: monthKey }
    }
    acc[monthKey].total += expense.amount
    return acc
  }, {} as Record<string, { month: string; total: number; sortKey: string }>)

  const monthlyChartData = Object.values(monthlyData)
    .sort((a, b) => a.sortKey.localeCompare(b.sortKey))
    .slice(-6)

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0)

  if (expenses.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted-foreground">
        <p>No expense data to display yet</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">Spending by Category</h3>
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="w-full lg:w-1/2 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryTotals}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {categoryTotals.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => `$${value.toFixed(2)}`}
                  contentStyle={{
                    backgroundColor: 'oklch(1 0 0)',
                    border: '1px solid oklch(0.88 0.01 85)',
                    borderRadius: '0.5rem',
                    fontFamily: 'Inter'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex-1 w-full">
            <div className="space-y-3">
              {categoryTotals
                .sort((a, b) => b.value - a.value)
                .map((cat) => (
                  <div key={cat.name} className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: cat.color }} />
                      <span className="text-sm truncate">{cat.name}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-medium">${cat.value.toFixed(2)}</p>
                      <p className="text-xs text-muted-foreground">
                        {((cat.value / totalSpent) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </Card>

      {monthlyChartData.length > 1 && (
        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-4">Spending Trends</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.88 0.01 85)" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: 'oklch(0.55 0.01 265)', fontFamily: 'Inter', fontSize: 12 }}
                />
                <YAxis
                  tick={{ fill: 'oklch(0.55 0.01 265)', fontFamily: 'Inter', fontSize: 12 }}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip
                  formatter={(value: number) => [`$${value.toFixed(2)}`, 'Total Spent']}
                  contentStyle={{
                    backgroundColor: 'oklch(1 0 0)',
                    border: '1px solid oklch(0.88 0.01 85)',
                    borderRadius: '0.5rem',
                    fontFamily: 'Inter'
                  }}
                />
                <Bar dataKey="total" fill="oklch(0.45 0.12 155)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}
    </div>
  )
}
