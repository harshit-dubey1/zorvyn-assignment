import type { Transaction } from "../types";

const monthLabels = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function monthlyNetSeries(
  transactions: Transaction[],
): { month: string; balance: number; key: string }[] {
  const byMonth = new Map<string, number>();
  for (const t of transactions) {
    const key = t.date.slice(0, 7);
    const delta = t.type === "income" ? t.amount : -t.amount;
    byMonth.set(key, (byMonth.get(key) ?? 0) + delta);
  }
  const keys = [...byMonth.keys()].sort();
  let running = 0;
  const out: { month: string; balance: number; key: string }[] = [];
  for (const key of keys) {
    running += byMonth.get(key) ?? 0;
    const m = Number.parseInt(key.slice(5, 7), 10) - 1;
    const label = `${monthLabels[m] ?? key} ${key.slice(2, 4)}`;
    out.push({ month: label, balance: running, key });
  }
  return out;
}
