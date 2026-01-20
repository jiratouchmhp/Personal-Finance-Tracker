# Planning Guide

A personal finance tracker that empowers users to log expenses, set category budgets, and visualize spending patterns to make informed financial decisions.

**Experience Qualities**: 
1. **Confident** - Clear visualizations and actionable insights that make users feel in control of their finances
2. **Effortless** - Quick expense entry and intuitive navigation that removes friction from financial tracking
3. **Insightful** - Rich data visualization that reveals spending patterns at a glance

**Complexity Level**: Light Application (multiple features with basic state)
This app handles expense logging, budget management, and basic trend visualization with persistent state, but doesn't require complex authentication flows or multi-view architecture beyond tab-based navigation.

## Essential Features

### Expense Logging
- **Functionality**: Add, edit, and delete expense entries with amount, category, description, and date
- **Purpose**: Core tracking mechanism for all financial activity
- **Trigger**: User clicks "Add Expense" button or quick-add icon
- **Progression**: Click add → Enter amount → Select category → Add description (optional) → Confirm → Expense appears in list with visual feedback
- **Success criteria**: Expenses persist between sessions, display immediately, and can be edited or removed

### Budget Setting
- **Functionality**: Set monthly spending limits per category with visual progress indicators
- **Purpose**: Helps users establish financial boundaries and goals
- **Trigger**: User navigates to budget tab or clicks "Set Budget" for a category
- **Progression**: Select category → Enter budget amount → Save → Budget card displays with progress bar showing current spending vs. limit
- **Success criteria**: Budget limits persist, update in real-time as expenses are added, and show visual warnings when approaching or exceeding limits

### Spending Trends Visualization
- **Functionality**: Display spending breakdown by category with charts and time-based trends
- **Purpose**: Reveal spending patterns and help identify areas for improvement
- **Trigger**: User navigates to analytics/trends view
- **Progression**: View dashboard → See category breakdown (pie/donut chart) → Review spending over time (bar chart) → Identify highest spending categories
- **Success criteria**: Charts update immediately when expenses change, show accurate calculations, and remain performant with 100+ expenses

### Category Management
- **Functionality**: Predefined categories with icons for quick expense categorization
- **Purpose**: Standardize expense tracking and enable meaningful aggregation
- **Trigger**: Category selector appears during expense entry
- **Progression**: Add expense → Click category dropdown → Select from visual icon grid → Category applied
- **Success criteria**: Categories are visually distinct, easy to scan, and consistently applied

## Edge Case Handling

- **No Expenses Yet**: Display inspiring empty state with sample expense suggestion and quick-add prompt
- **Budget Exceeded**: Show clear visual indicator (red progress bar, warning icon) without blocking functionality
- **Invalid Amounts**: Prevent negative numbers and non-numeric input with inline validation
- **Future Dates**: Allow future-dated expenses for planned spending but clearly distinguish them
- **Large Numbers**: Format currency properly with commas and handle amounts up to millions
- **Deleted Categories**: If a category with expenses is removed, preserve expense data with "Uncategorized" fallback

## Design Direction

The design should evoke financial confidence and clarity—think premium banking app meets personal dashboard. Users should feel sophisticated yet approachable, with data visualization that makes complex information instantly digestible. The aesthetic should balance professionalism with warmth, avoiding sterile corporate feeling while maintaining trustworthiness.

## Color Selection

A rich, confident palette anchored by deep forest green (financial growth and stability) with warm accent tones for approachability.

- **Primary Color**: Deep Forest Green (oklch(0.45 0.12 155)) - Represents financial growth, stability, and positive momentum. Used for primary actions and success states.
- **Secondary Colors**: 
  - Warm Cream (oklch(0.96 0.01 85)) - Soft, approachable background that reduces eye strain
  - Charcoal (oklch(0.25 0.01 265)) - Professional text and UI elements
  - Sage (oklch(0.75 0.06 145)) - Muted green for secondary elements and hover states
- **Accent Color**: Amber Gold (oklch(0.70 0.15 75)) - Warm, attention-grabbing highlight for CTAs, warnings, and important data points
- **Foreground/Background Pairings**: 
  - Primary (Deep Forest Green #3A6B4F): White text (oklch(0.98 0 0)) - Ratio 6.2:1 ✓
  - Accent (Amber Gold #C89A4A): Charcoal text (oklch(0.25 0.01 265)) - Ratio 5.8:1 ✓
  - Background (Warm Cream): Charcoal text - Ratio 12.8:1 ✓
  - Card backgrounds (White): Charcoal text - Ratio 14.5:1 ✓

## Font Selection

Typography should convey modern sophistication with excellent readability for financial data—combining a geometric sans-serif for headings with a humanist typeface for numbers and body text.

- **Typographic Hierarchy**: 
  - H1 (Page Titles): Space Grotesk Bold / 32px / -0.02em letter spacing / 1.2 line height
  - H2 (Section Headers): Space Grotesk Semibold / 24px / -0.01em / 1.3 line height
  - H3 (Card Titles): Space Grotesk Medium / 18px / normal / 1.4 line height
  - Body Text: Inter Regular / 15px / normal / 1.6 line height
  - Financial Figures: JetBrains Mono Medium / 16px / normal / 1.5 line height (monospace for number alignment)
  - Small Labels: Inter Medium / 13px / 0.01em / 1.4 line height
  - Button Text: Space Grotesk Semibold / 14px / 0.02em / 1

## Animations

Animations should reinforce financial confidence through smooth, purposeful transitions. Use subtle spring physics for adding expenses (gentle bounce suggesting value being "deposited"), smooth progress bar fills when budgets update, and gentle chart transitions. Micro-interactions on buttons should feel responsive but not playful—think premium banking app. Page transitions should be minimal to maintain focus on data.

## Component Selection

- **Components**: 
  - Dialog for expense add/edit forms (modal focus)
  - Card for expense items and budget summaries (elevated, shadow-light)
  - Tabs for navigation between Expenses/Budgets/Trends views
  - Progress bars for budget tracking (custom colors based on percentage)
  - Select dropdowns for category selection
  - Input fields with currency formatting
  - Calendar picker for expense dates (react-day-picker)
  - Badge for category labels with custom colors
  - Recharts for spending visualizations (pie chart for category breakdown, bar chart for time trends)
  - Separator for visual division between sections
  - ScrollArea for expense lists
  
- **Customizations**: 
  - Custom category icon grid selector (not standard shadcn)
  - Currency-formatted input with dollar sign prefix
  - Multi-color progress bars with threshold-based coloring (green < 80%, amber 80-100%, red > 100%)
  - Expense cards with swipe-to-delete gesture on mobile
  - Chart tooltips with formatted currency values
  
- **States**: 
  - Buttons: Solid primary with hover lift (translate -1px), active state slightly depressed, focus ring in accent color
  - Inputs: Subtle border on default, thicker primary border on focus, inline error state with red border and message
  - Cards: Hover state with subtle shadow increase, selected state with primary border
  - Progress bars: Smooth animated fill on value change
  
- **Icon Selection**: 
  - Phosphor icons throughout for consistency
  - Plus (add expense)
  - PencilSimple (edit)
  - Trash (delete)
  - ChartPie (analytics view)
  - Wallet (expenses view)
  - Target (budgets view)
  - TrendUp/TrendDown (spending trends)
  - Category icons: ShoppingCart, Utensils, Car, House, Heart (healthcare), FilmSlate (entertainment), Lightning (utilities), Tote (shopping)
  
- **Spacing**: 
  - Page padding: px-6 py-8
  - Card padding: p-6
  - Card gaps: gap-4 for vertical stacking, gap-6 between major sections
  - Form field spacing: space-y-4
  - Button padding: px-6 py-3 for primary, px-4 py-2 for secondary
  
- **Mobile**: 
  - Tabs convert to bottom navigation bar on mobile (<768px)
  - Expense cards stack vertically with full width
  - Charts scale to full container width with adjusted aspect ratio
  - Dialog forms become full-screen modals on mobile
  - Gesture support: swipe left on expense card to reveal delete action
  - Reduced padding: px-4 py-6 on mobile
  - Floating action button for quick expense add on mobile bottom-right
