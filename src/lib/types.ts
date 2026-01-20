export interface Expense {
  id: string
  amount: number
  category: string
  description: string
  date: string
}

export interface Budget {
  category: string
  amount: number
}

export interface Category {
  id: string
  name: string
  icon: string
  color: string
}
