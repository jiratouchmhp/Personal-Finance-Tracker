import { Category } from './types'

export const categories: Category[] = [
  { id: 'food', name: 'Food & Dining', icon: 'Utensils', color: 'oklch(0.70 0.15 45)' },
  { id: 'shopping', name: 'Shopping', icon: 'ShoppingCart', color: 'oklch(0.65 0.20 310)' },
  { id: 'transportation', name: 'Transportation', icon: 'Car', color: 'oklch(0.60 0.18 240)' },
  { id: 'housing', name: 'Housing', icon: 'House', color: 'oklch(0.55 0.15 30)' },
  { id: 'healthcare', name: 'Healthcare', icon: 'Heart', color: 'oklch(0.65 0.22 15)' },
  { id: 'entertainment', name: 'Entertainment', icon: 'FilmSlate', color: 'oklch(0.70 0.18 280)' },
  { id: 'gaming', name: 'Gaming', icon: 'GameController', color: 'oklch(0.58 0.17 140)' },
  { id: 'utilities', name: 'Utilities', icon: 'Lightning', color: 'oklch(0.68 0.16 100)' },
  { id: 'other', name: 'Other', icon: 'Tote', color: 'oklch(0.60 0.08 200)' },
]

export const getCategoryById = (id: string) => categories.find(c => c.id === id) || categories[categories.length - 1]
