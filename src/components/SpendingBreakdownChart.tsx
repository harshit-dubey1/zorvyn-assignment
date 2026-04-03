import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { spendingByCategory } from "../store/useFinanceStore";
import type { Transaction } from "../types";

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#f43f5e", "#a855f7", "#ec4899", "#14b8a6"];

export function SpendingBreakdownChart({
  transactions,
}: {
  transactions: Transaction[];
}) {
  const data = spendingByCategory(transactions);

  if (data.length === 0) {
    return (
      <div className="panel flex h-72 items-center justify-center">
        <div className="panel-inner text-center">
          <p className="text-4xl opacity-40">🥧</p>
          <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-400">
            Add expenses to see category breakdown.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="panel overflow-hidden">
      <div className="border-b border-indigo-200/30 bg-gradient-to-r from-violet-500/5 to-fuchsia-500/5 px-5 py-4 dark:border-indigo-500/15">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-violet-500 shadow-sm shadow-violet-500/50" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Spending mix</h2>
        </div>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Expenses by category</p>
      </div>
      <div className="h-56 px-2 pt-2">
        <ResponsiveContainer width="100%" height={224}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={48}
              outerRadius={82}
              paddingAngle={3}
              stroke="none"
            >
              {data.map((d, i) => (
                <Cell key={d.name} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid rgb(199 210 254)",
                boxShadow: "0 10px 40px rgb(99 102 241 / 0.12)",
              }}
              formatter={(value: number) =>
                value.toLocaleString(undefined, { style: "currency", currency: "USD" })
              }
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <ul className="flex flex-wrap gap-x-4 gap-y-2 border-t border-indigo-200/20 px-5 py-4 text-xs font-medium text-slate-600 dark:border-indigo-500/10 dark:text-slate-400">
        {data.map((d, i) => (
          <li key={d.name} className="inline-flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-sm shadow-sm"
              style={{ backgroundColor: COLORS[i % COLORS.length] }}
            />
            {d.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
