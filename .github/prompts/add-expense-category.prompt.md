---
name: add-expense-category
description: Add a new expense category to the personal finance tracker with proper icon, color, and integration
---

# Add Expense Category

This prompt helps you add a new expense category to the application with proper icon selection, OKLCH color, and integration across all components.

## Instructions

When adding a new expense category, follow these steps:

### 1. Choose Category Details
- **Name**: Clear, concise category name (e.g., "Healthcare", "Education", "Subscriptions")
- **Icon**: Select appropriate Phosphor icon from https://phosphoricons.com
  - Use duotone style for consistency
  - Choose icons that clearly represent the category
  - Example: `FirstAidKit` for Healthcare, `GraduationCap` for Education
- **Color**: Choose OKLCH color that:
  - Doesn't conflict with existing categories
  - Has good contrast for text readability
  - Fits the app's color scheme
  - Format: `oklch(L C H)` where L=lightness (0-1), C=chroma (0-0.4), H=hue (0-360)

### 2. Update Categories File

Edit `src/lib/categories.ts`:

```typescript
export const categories: Category[] = [
  // ... existing categories
  {
    id: 'healthcare',  // lowercase, no spaces
    name: 'Healthcare',
    icon: 'FirstAidKit',  // Phosphor icon name
    color: 'oklch(0.60 0.15 25)',  // OKLCH color
  },
]
```

### 3. Test Integration

Verify the category works in:
- **Expense Form**: Category appears in dropdown
- **Budget Form**: Category available for budget creation
- **Expense Card**: Icon displays correctly with proper color
- **Budget Card**: Displays with correct styling
- **Charts**: Shows up in pie chart with assigned color
- **Category Fallback**: Test with getCategoryById() - should not fallback to 'other'

### 4. Color Guidelines

Choose OKLCH values carefully:
- **Lightness (L)**: 0.45-0.70 for good contrast
- **Chroma (C)**: 0.10-0.20 for vibrant but professional
- **Hue (H)**:
  - Red: 0-30 (urgent, alerts)
  - Orange: 30-60 (dining, entertainment)
  - Yellow: 60-90 (utilities, bills)
  - Green: 90-150 (health, groceries, eco)
  - Cyan: 150-210 (transport, travel)
  - Blue: 210-270 (finance, savings)
  - Purple: 270-330 (shopping, gifts)

### 5. Avoid Conflicts

Check existing categories to avoid:
- Similar icon choices (e.g., don't use two shopping bag icons)
- Too-similar colors (maintain visual distinction)
- Overlapping category purposes (e.g., "Food" vs "Dining")

## Example Usage

### Adding "Subscriptions" Category

```typescript
{
  id: 'subscriptions',
  name: 'Subscriptions',
  icon: 'CreditCard',
  color: 'oklch(0.55 0.14 260)',  // Purple-blue
}
```

### Adding "Pets" Category

```typescript
{
  id: 'pets',
  name: 'Pets',
  icon: 'PawPrint',
  color: 'oklch(0.65 0.13 45)',  // Warm orange
}
```

## Validation Checklist

Before completing:
- [ ] Category ID is unique and lowercase
- [ ] Icon name exists in Phosphor Icons (duotone style)
- [ ] OKLCH color is valid format
- [ ] Color has sufficient contrast
- [ ] Category doesn't duplicate existing ones
- [ ] Test in expense form dropdown
- [ ] Test in budget creation
- [ ] Verify icon displays correctly
- [ ] Check color appears in charts

## Common Icons for Categories

- **Food/Dining**: `ForkKnife`, `Coffee`, `Wine`, `Hamburger`
- **Transport**: `Car`, `Bus`, `Bicycle`, `Airplane`, `Train`
- **Shopping**: `ShoppingCart`, `ShoppingBag`, `Bag`, `TShirt`
- **Entertainment**: `FilmSlate`, `GameController`, `MusicNote`, `Ticket`
- **Health**: `FirstAidKit`, `HeartPulse`, `Pill`, `Syringe`
- **Education**: `GraduationCap`, `BookOpen`, `Student`, `PencilSimple`
- **Home**: `House`, `Lightbulb`, `Drop`, `Flame`, `Wrench`
- **Finance**: `Bank`, `CreditCard`, `Money`, `Wallet`, `ChartLine`
- **Gifts**: `Gift`, `Heart`, `Flower`, `Balloon`
- **Pets**: `PawPrint`, `Dog`, `Cat`
- **Tech**: `Laptop`, `DeviceMobile`, `Wifi`, `CloudCheck`

## Notes

- Categories are defined at compile time, not runtime (no user-created categories yet)
- The 'other' category serves as fallback and should always exist
- Icons must be imported through Spark proxy (`import * as Icons`)
- Colors use OKLCH for better perceptual uniformity vs hex/RGB
