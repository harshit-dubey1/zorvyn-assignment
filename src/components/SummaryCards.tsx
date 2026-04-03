import { computeSummary } from "../store/useFinanceStore";
import type { Transaction } from "../types";

function formatMoney(n: number) {
  return n.toLocaleString(undefined, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });
}

export function SummaryCards({ transactions }: { transactions: Transaction[] }) {
  const { balance, income, expenses } = computeSummary(transactions);

  const cards = [
    {
      label: "Total balance",
      value: formatMoney(balance),
      hint: "Income minus expenses",
      border: "border-indigo-500",
      icon: "◆",
      glow: "shadow-indigo-500/10",
    },
    {
      label: "Income",
      value: formatMoney(income),
      hint: "All incoming",
      border: "border-emerald-500",
      icon: "↑",
      glow: "shadow-emerald-500/10",
    },
    {
      label: "Expenses",
      value: formatMoney(expenses),
      hint: "All outgoing",
      border: "border-rose-500",
      icon: "↓",
      glow: "shadow-rose-500/10",
    },
  ];

  return (
    <section className="grid gap-5 sm:grid-cols-3">
      {cards.map((c) => (
        <article
          key={c.label}
          className={`panel relative overflow-hidden border-l-4 ${c.border} ${c.glow}`}
        >
          <div className="panel-inner">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {c.label}
                </p>
                <p className="mt-2 font-mono text-2xl font-semibold tabular-nums tracking-tight text-slate-900 dark:text-white">
                  {c.value}
                </p>
              </div>
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-lg text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                aria-hidden
              >
                {c.icon}
              </span>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-500">{c.hint}</p>
          </div>
          <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-white/40 to-transparent opacity-50 dark:from-white/5" />
        </article>
      ))}
    </section>
  );
}
