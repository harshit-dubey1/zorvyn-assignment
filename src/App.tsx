import { BalanceTrendChart } from "./components/BalanceTrendChart";
import { Header } from "./components/Header";
import { InsightsPanel } from "./components/InsightsPanel";
import { SpendingBreakdownChart } from "./components/SpendingBreakdownChart";
import { SummaryCards } from "./components/SummaryCards";
import { TransactionsPanel } from "./components/TransactionsPanel";
import { useFinanceStore } from "./store/useFinanceStore";

export default function App() {
  const transactions = useFinanceStore((s) => s.transactions);

  return (
    <div className="app-shell relative min-h-screen overflow-x-hidden">
      <div
        className="pointer-events-none absolute inset-0 app-grid-pattern opacity-[0.45] dark:opacity-[0.35]"
        aria-hidden
      />
      <div className="relative z-10">
        <Header />
        <main className="mx-auto max-w-6xl space-y-10 px-4 pb-12 pt-6 sm:px-6">
          <SummaryCards transactions={transactions} />

          <div className="grid gap-8 lg:grid-cols-2">
            <BalanceTrendChart transactions={transactions} />
            <SpendingBreakdownChart transactions={transactions} />
          </div>

          <InsightsPanel transactions={transactions} />

          <TransactionsPanel allTransactions={transactions} />

          <footer className="border-t border-indigo-200/30 pt-8 text-center text-xs text-slate-500 dark:border-indigo-500/20 dark:text-slate-500">
            Demo data. Use the role switcher to compare viewer and admin.
          </footer>
        </main>
      </div>
    </div>
  );
}
