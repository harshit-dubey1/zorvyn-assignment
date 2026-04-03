import { monthlyTotals, spendingByCategory } from "../store/useFinanceStore";
import type { Transaction } from "../types";

function formatMoney(n: number) {
  return n.toLocaleString(undefined, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });
}

export function InsightsPanel({ transactions }: { transactions: Transaction[] }) {
  const now = new Date();
  const thisY = now.getFullYear();
  const thisM = now.getMonth();
  const prev = new Date(thisY, thisM - 1, 1);
  const cur = monthlyTotals(transactions, thisY, thisM);
  const prevMonth = monthlyTotals(transactions, prev.getFullYear(), prev.getMonth());

  const spend = spendingByCategory(transactions);
  const top = spend[0];

  const expenseDelta =
    prevMonth.expense > 0
      ? ((cur.expense - prevMonth.expense) / prevMonth.expense) * 100
      : cur.expense > 0
        ? 100
        : 0;

  const insights: { title: string; body: string; emoji: string }[] = [];

  if (top) {
    insights.push({
      emoji: "🏷️",
      title: "Top category",
      body: `${top.name} is your biggest spend at ${formatMoney(top.value)}.`,
    });
  }

  insights.push({
    emoji: "📅",
    title: "Month vs last",
    body:
      prevMonth.expense === 0 && cur.expense === 0
        ? "No expenses in this window yet."
        : `This month ${formatMoney(cur.expense)} · Last ${formatMoney(prevMonth.expense)} · ${expenseDelta >= 0 ? "Up" : "Down"} ${Math.abs(Math.round(expenseDelta))}%`,
  });

  const expenseCount = transactions.filter((t) => t.type === "expense").length;
  const avgExpense =
    expenseCount > 0
      ? transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0) /
        expenseCount
      : 0;

  if (avgExpense > 0) {
    insights.push({
      emoji: "✳️",
      title: "Avg expense",
      body: `Typical expense line is about ${formatMoney(avgExpense)}.`,
    });
  }

  if (insights.length === 0) {
    return (
      <div className="panel">
        <div className="panel-inner text-center">
          <p className="text-3xl">💡</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Add data to unlock insights.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="panel">
      <div className="border-b border-indigo-200/30 px-5 py-4 dark:border-indigo-500/15">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Insights</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">Quick signals from your numbers</p>
      </div>
      <ul className="grid gap-4 p-5 sm:grid-cols-3">
        {insights.map((item) => (
          <li
            key={item.title}
            className="rounded-xl border border-indigo-200/40 bg-gradient-to-br from-white to-indigo-50/50 p-4 dark:border-indigo-500/15 dark:from-slate-800/50 dark:to-indigo-950/30"
          >
            <p className="text-2xl">{item.emoji}</p>
            <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">{item.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {item.body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
