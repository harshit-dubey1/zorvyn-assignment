import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { monthlyNetSeries } from "../lib/financeMath";
import type { Transaction } from "../types";

export function BalanceTrendChart({ transactions }: { transactions: Transaction[] }) {
  const data = monthlyNetSeries(transactions);

  if (data.length === 0) {
    return (
      <div className="panel flex h-72 items-center justify-center">
        <div className="panel-inner text-center">
          <p className="text-4xl opacity-40">📈</p>
          <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-400">
            Add transactions to see your balance trend.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="panel overflow-hidden">
      <div className="border-b border-indigo-200/30 bg-gradient-to-r from-indigo-500/5 to-cyan-500/5 px-5 py-4 dark:border-indigo-500/15 dark:from-indigo-500/10 dark:to-cyan-500/5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-indigo-500 shadow-sm shadow-indigo-500/50" />
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Balance trend</h2>
        </div>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Running net balance by month
        </p>
      </div>
      <div className="h-64 px-2 pb-4 pt-2">
        <ResponsiveContainer width="100%" height={256}>
          <AreaChart data={data} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="fillBalanceV2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.25} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} />
            <YAxis
              tick={{ fontSize: 11, fill: "#64748b" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) =>
                typeof v === "number"
                  ? v.toLocaleString(undefined, { notation: "compact", maximumFractionDigits: 1 })
                  : String(v)
              }
            />
            <Tooltip
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid rgb(199 210 254)",
                fontSize: "13px",
                boxShadow: "0 10px 40px rgb(99 102 241 / 0.15)",
              }}
              formatter={(value: number) => [
                value.toLocaleString(undefined, { style: "currency", currency: "USD" }),
                "Balance",
              ]}
            />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#4f46e5"
              strokeWidth={2.5}
              fill="url(#fillBalanceV2)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
