# Finance Dashboard

A small frontend demo for tracking personal finance style data: summary cards, charts, a transactions table with filters, role based UI, and insights. Built with React, TypeScript, Vite, Tailwind CSS, Recharts, and Zustand.

## Design

Indigo and cyan gradient theme, **Plus Jakarta Sans** typography, frosted **glass** panels (`.panel`), full page **mesh gradient** plus subtle **grid** (see `src/index.css` and `app-shell` in `App.tsx`). Header includes a branded mark, gradient title, and pill controls. If the UI looks unchanged in the browser, do a hard refresh (Cmd+Shift+R) or restart `npm run dev` so Vite picks up CSS changes.

**Theme on load**: A short script in `index.html` reads saved `darkMode` from `localStorage` and sets the `dark` class on `<html>` before React runs so the first paint matches your preference.

## Requirements checklist

- **Dashboard overview**: Total balance, income, expenses; balance trend over time (area chart); spending by category (donut chart).
- **Transactions**: Date, amount, category, type; search, category and type filters, sorting by date, amount, or category.
- **Roles**: Switch between **Viewer** (read only, no add, edit, delete) and **Admin** (full edit) using the header dropdown.
- **Insights**: Highest spending category, month over month expense comparison, average expense size.
- **State**: Zustand store for transactions, filters, role, and dark mode. Persisted to `localStorage` under the key `finance-dashboard`.
- **UX**: Responsive layout, empty states for charts and filtered tables, optional dark mode toggle.

## Optional extras included

- Dark mode (class on `html`, persisted).
- Data persistence via Zustand `persist`.
- Export all transactions as JSON or CSV from the transactions panel.

## Setup

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Scripts

| Command       | Description           |
|---------------|-----------------------|
| `npm run dev` | Start dev server      |
| `npm run build` | Production build    |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint          |

## Project layout

- `src/store/useFinanceStore.ts` — transactions, filters, role, theme, selectors, export helpers.
- `src/components/` — UI sections (header, summary, charts, transactions, insights, modal).
- `src/data/mockData.ts` — seed transactions.
- `src/lib/financeMath.ts` — monthly net series for the balance trend chart.

## Approach notes

- **Balance trend**: Running net balance by calendar month from all transactions (income adds, expenses subtract within each month, then cumulative).
- **Spending breakdown**: Sums expenses only, grouped by category.
- **RBAC**: No backend; `role` in the store gates buttons and action columns.

## Browser support

Modern evergreen browsers (Chrome, Firefox, Safari, Edge).
