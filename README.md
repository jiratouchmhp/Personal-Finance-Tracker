# 💰 Personal Finance Tracker - Copilot Workshop Demo

A hands-on demonstration repository showcasing GitHub Copilot's full capabilities through a practical personal finance tracking application. This workshop guides you from basic code completion to advanced AI-driven development workflows.

## 🎯 Workshop Overview

This repository demonstrates:
- **Custom Copilot Agents** for domain-specific assistance
- **Agent Skills** for complex, reusable workflows  
- **Custom Instructions** for consistent code patterns
- **Prompt Files** for common development tasks
- **AI-driven development** from requirements to implementation
- **3rd party integrations** (optional Jira, GitHub Issues, Copilot workflow)

**Tech Stack**: React 19 + TypeScript + Vite + Tailwind CSS v4 + GitHub Spark Framework

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- VS Code with GitHub Copilot extension
- GitHub Copilot subscription (Individual, Business, or Enterprise)

### Installation & Running

```bash
# Clone the repository
git clone https://github.com/disornch1-org/personal-finance-tra.git
cd personal-finance-tra

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5000`

### Build for Production
```bash
npm run build      # Build to dist/
npm run preview    # Preview production build
```

---

## 🤖 Copilot Customization Guide

This repository includes comprehensive Copilot customizations in `.github/`:

### 📋 Custom Instructions
Located in `.github/instructions/`

**Purpose**: Automatically apply coding standards to specific file types

- **`react-components.instructions.md`** - Applies to `.tsx`/`.jsx` files
  - Enforces Phosphor icon import pattern through Spark proxy
  - OKLCH color system usage
  - Mobile-first responsive patterns
  - Framer Motion animation standards
  - Form validation patterns

- **`typescript-types.instructions.md`** - Applies to `.ts`/`.tsx` files
  - Strict type safety standards
  - Proper `import type` usage
  - Component props typing conventions
  - Type guards and utility types

**How it works**: Instructions automatically activate when you edit matching files - no manual activation needed!

---

### 🤖 Custom Agents
Located in `.github/agents/`

**Purpose**: Specialized AI assistants for domain-specific tasks

- **`finance-advisor.agent.md`** - Financial analysis assistant
  - Analyzes spending patterns from exported data
  - Identifies budget issues and overspending
  - Provides actionable financial recommendations
  - Calculates key metrics (utilization, savings rate)

**Usage**:
```
@finance-advisor How am I doing with my budget this month?
@finance-advisor Where can I save money?
```

---

### 🎯 Prompt Files
Located in `.github/prompts/`

**Purpose**: Reusable templates for common development tasks

- **`add-expense-category.prompt.md`** - Guide for adding new categories
  - Phosphor icon selection
  - OKLCH color selection with contrast checking
  - Category integration testing

- **`create-chart-visualization.prompt.md`** - Chart creation helper
  - Recharts component patterns
  - Data transformation examples
  - Styling with OKLCH colors

- **`generate-test-suite.prompt.md`** - Test generation assistant
  - Component test patterns
  - Mock setup
  - Edge case coverage

**Usage**:
```
/add-expense-category
/create-chart-visualization
/generate-test-suite
```

---

### 🛠️ Agent Skills
Located in `.github/skills/`

**Purpose**: Complex, multi-step workflows with detailed instructions

#### 1. **Component Generation** (`component-generation/SKILL.md`)
Generates React components following project patterns:
- Correct Phosphor icon imports through Spark proxy
- useLocalStorage state management
- OKLCH color system integration
- Framer Motion animations
- shadcn/ui component usage
- Form and Card component templates

**Triggers**: "create a new component", "scaffold a form component"

#### 2. **Testing & Validation** (`testing-validation/SKILL.md`)
Comprehensive testing setup and patterns:
- Vitest + React Testing Library configuration
- Component test templates
- Mock utilities and fixtures
- Edge case coverage from PRD
- Budget calculation tests

**Triggers**: "write tests for", "add test coverage"

#### 3. **Data Export/Import** (`data-export-import/SKILL.md`)
Data portability features:
- CSV export/import (Excel-compatible with UTF-8 BOM)
- JSON export/import for backups
- Category name to ID mapping
- Validation and error handling
- React component implementation

**Triggers**: "add export feature", "implement CSV import"

---

## 🎓 Workshop Modules

### Module 1: Basic Copilot Usage (Chat Mode)
**Scenario**: Fix a pain point - data not persisting on refresh

1. Open `src/App.tsx`
2. Open Copilot Chat (Cmd/Ctrl + I)
3. Type: "The expenses and budgets are lost on refresh. Help me make them persist in localStorage"
4. Review and accept the suggested solution
5. Test the fix

**Learning**: Basic chat interactions, problem-solving with context

---

### Module 2: Using Agent Skills
**Scenario**: Add export functionality using the data-export-import skill

1. Open Copilot Chat
2. Type: "Add an export button to download all data as JSON"
3. Copilot activates the `data-export-import` skill automatically
4. Review the generated components:
   - `src/lib/export.ts` - Export utilities
   - `src/components/ExportButton.tsx` - UI component
   - Updated `src/App.tsx` - Integration
5. Test the export feature

**Learning**: How skills provide complex, multi-file solutions following project patterns

---

### Module 3: Custom Agent Usage
**Scenario**: Analyze spending with the finance-advisor agent

1. Export your data (use the Export button from Module 2)
2. Open Copilot Chat
3. Type: `@finance-advisor` and attach the exported JSON file
4. Ask: "Analyze my spending and give me budget recommendations"
5. Review the insights provided

**Learning**: Domain-specific agents provide specialized expertise

---

### Module 4: Prompt Files for Consistency
**Scenario**: Add a new expense category

1. Open Copilot Chat
2. Type: `/add-expense-category`
3. Follow the guided workflow:
   - Choose appropriate icon
   - Select OKLCH color
   - Generate category object
   - Add to categories.ts
4. Test the new category in the app

**Learning**: Prompt files ensure consistent task execution

---

### Module 5: Advanced - GitHub Issues to Copilot (Optional: Jira Integration)
**Scenario**: Full development workflow from requirement to implementation

> **Note**: Jira is **not required** for this workflow. You can create GitHub Issues directly. The Jira integration is included to showcase VS Code Copilot's capability to integrate with 3rd party providers like Atlassian.

**Alternate Feature Ideas** (choose one instead of recurring expenses):
- **Search & Filter**: Add search bar and filter dropdowns to find expenses by date range, category, or amount
- **Budget Alert**: Add visual warnings and notifications when approaching or exceeding budget limits
- **Recurring Expenses**: Auto-generate expenses on schedule (monthly subscriptions, weekly groceries, etc.)

#### Step 1: Draft Requirements (Optional: Jira)
*Skip this step if you don't have Jira - create a GitHub issue directly instead.*

Create a Jira ticket with requirements (choose from examples in Step 2):
```text
Title: Add Recurring Expenses Feature
Description: 
- Users should be able to mark expenses as recurring
- Support weekly, monthly, quarterly frequencies
- Auto-add recurring expenses on schedule
- Show recurring badge in expense list
```

#### Step 2: Create GitHub Issue
**Option A - From Jira** (if using Jira integration):
Use Copilot Chat:
```text
Create a GitHub issue from this Jira requirement:
[paste Jira content]

Include:
- Clear acceptance criteria
- Technical considerations for our React + Spark stack
- Reference to existing expense form patterns
```

**Option B - Direct GitHub Issue** (recommended if no Jira):
Create a new GitHub issue with:

**Example 1: Recurring Expenses**
```text
Title: Add Recurring Expenses Feature

Description:
- Users should be able to mark expenses as recurring
- Support weekly, monthly, quarterly frequencies
- Auto-add recurring expenses on schedule
- Show recurring badge in expense list

Acceptance Criteria:
- [ ] New "recurring" field in expense form
- [ ] Frequency selector (weekly/monthly/quarterly)
- [ ] Visual indicator for recurring expenses
- [ ] Auto-generation logic for recurring expenses

Technical Notes:
- Follow existing ExpenseForm.tsx patterns
- Update Expense type in types.ts
- Use Framer Motion for recurring badge animation
```

**Example 2: Search & Filter**
```text
Title: Add Search and Filter Feature

Description:
- Add search bar to find expenses by description
- Filter expenses by date range (start/end date pickers)
- Filter by category (multi-select dropdown)
- Filter by amount range (min/max inputs)
- Show count of filtered results

Acceptance Criteria:
- [ ] Search input with debounced search
- [ ] Date range picker component
- [ ] Category multi-select filter
- [ ] Amount range filter (min/max)
- [ ] Clear all filters button
- [ ] Display "Showing X of Y expenses" count

Technical Notes:
- Use existing categories from categories.ts
- Add filtering logic to App.tsx
- Consider useMemo for performance
- Use shadcn/ui Popover for filter dropdowns
```

**Example 3: Budget Alert System**
```text
Title: Add Budget Limit Alerts

Description:
- Show visual warning when reaching 80% of budget
- Display notification when budget exceeded
- Add threshold settings (warning at 80%, danger at 100%)
- Option to set custom alert thresholds per category
- Toast notifications for budget milestones

Acceptance Criteria:
- [ ] Warning state at 80% budget utilization (amber color)
- [ ] Danger state at 100%+ budget utilization (red color)
- [ ] Toast notification when crossing thresholds
- [ ] Settings to customize alert percentages
- [ ] Persist alert preferences in localStorage

Technical Notes:
- Enhance BudgetCard.tsx with alert states
- Use Sonner toast for notifications
- Add threshold calculation logic
- Use existing OKLCH color system for states
```

#### Step 3: Plan Mode Development
1. Open the created GitHub issue
2. Open Copilot Chat in **Plan Mode** (Cmd/Ctrl + Shift + I)
3. Reference the issue (adjust based on your chosen feature):
   ```text
   @github Implement the [feature name] from issue #[number]
   Follow our component patterns and use the component-generation skill
   ```
4. Review the proposed implementation plan:
   - File changes
   - New components
   - Type definitions
   - Integration points
5. Accept the plan and let Copilot implement
6. Review and test the implementation

**Learning**: End-to-end AI-assisted development from requirements to code

---

## 📁 Repository Structure

```
.github/
├── agents/                    # Custom AI assistants
│   └── finance-advisor.agent.md
├── instructions/              # Auto-applied coding standards
│   ├── react-components.instructions.md
│   └── typescript-types.instructions.md
├── prompts/                   # Reusable task templates
│   ├── add-expense-category.prompt.md
│   ├── create-chart-visualization.prompt.md
│   └── generate-test-suite.prompt.md
└── skills/                    # Complex workflow guides
    ├── component-generation/
    ├── data-export-import/
    └── testing-validation/

src/
├── components/               # React components
│   ├── ui/                  # shadcn/ui primitives
│   ├── ExpenseForm.tsx
│   ├── BudgetForm.tsx
│   └── ExportButton.tsx
├── lib/
│   ├── types.ts             # TypeScript definitions
│   ├── categories.ts        # Expense categories
│   └── export.ts            # Export utilities
├── hooks/
│   └── useLocalStorage.ts   # Persistence hook
└── App.tsx                   # Main application
```

---

## 🎨 Design System

### Colors (OKLCH)
- **Primary**: `oklch(0.45 0.12 155)` - Deep forest green
- **Accent**: `oklch(0.70 0.15 75)` - Amber gold
- **Success**: `oklch(0.60 0.15 140)`
- **Danger**: `oklch(0.55 0.20 25)`

### Typography
- **Headers**: Space Grotesk
- **Body**: Inter
- **Numbers**: JetBrains Mono (monospaced for alignment)

### Icons
Uses **Phosphor Icons** - must import through Spark's Vite proxy:
```typescript
import * as Icons from '@phosphor-icons/react'
const Icon = Icons['CurrencyDollar']
```

---

## 🧪 Testing

Run tests (once implemented):
```bash
npm run test        # Run tests
npm run test:ui     # Vitest UI
npm run coverage    # Coverage report
```

---

## 📚 Learning Resources

- [GitHub Copilot Documentation](https://docs.github.com/en/copilot)
- [Agent Skills Reference](https://code.visualstudio.com/docs/copilot/customization/agent-skills)
- [Custom Instructions Guide](https://code.visualstudio.com/docs/copilot/customization/custom-instructions)
- [Awesome Copilot Examples](https://github.com/github/awesome-copilot)

---

## 🤝 Contributing

This is a workshop demo repository. Feel free to:
- Fork and experiment
- Add your own Copilot customizations
- Share improvements via issues/PRs
- Use as a template for your projects

---

## 📄 License

MIT License - See LICENSE file for details.

The Spark Template resources from GitHub are licensed under the MIT license, Copyright GitHub, Inc.

---

## 🙋 Workshop Support

Questions during the workshop?
1. Check `.github/instructions/` for coding patterns
2. Use `/` to explore available prompt files
3. Try `@finance-advisor` for financial analysis questions
4. Open an issue for bugs or improvements

**Happy Coding with Copilot! 🚀**
