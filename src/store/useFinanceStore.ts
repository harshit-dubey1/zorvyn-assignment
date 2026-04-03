import { create } from "zustand";
import { persist } from "zustand/middleware";
import { initialTransactions } from "../data/mockData";
import type { Transaction, TransactionFilters, UserRole } from "../types";

function syncDarkClass(darkMode: boolean) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", darkMode);
}

const defaultFilters: TransactionFilters = {
  search: "",
  category: "all",
  typeFilter: "all",
  sortField: "date",
  sortDirection: "desc",
};

interface FinanceState {
  transactions: Transaction[];
  role: UserRole;
  filters: TransactionFilters;
  darkMode: boolean;
  setRole: (role: UserRole) => void;
  setFilters: (partial: Partial<TransactionFilters>) => void;
  resetFilters: () => void;
  addTransaction: (t: Omit<Transaction, "id">) => void;
  updateTransaction: (id: string, patch: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  toggleDarkMode: () => void;
}

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      transactions: initialTransactions,
      role: "admin",
      filters: defaultFilters,
      darkMode: false,

      setRole: (role) => set({ role }),

      setFilters: (partial) =>
        set((s) => ({
          filters: { ...s.filters, ...partial },
        })),

      resetFilters: () => set({ filters: defaultFilters }),

      addTransaction: (t) =>
        set((s) => ({
          transactions: [
            {
              ...t,
              id: `t-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
            },
            ...s.transactions,
          ],
        })),

      updateTransaction: (id, patch) =>
        set((s) => ({
          transactions: s.transactions.map((x) =>
            x.id === id ? { ...x, ...patch, id: x.id } : x,
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((x) => x.id !== id),
        })),

      toggleDarkMode: () =>
        set((s) => {
          const next = !s.darkMode;
          syncDarkClass(next);
          return { darkMode: next };
        }),
    }),
    {
      name: "finance-dashboard",
      partialize: (s) => ({
        transactions: s.transactions,
        darkMode: s.darkMode,
        role: s.role,
      }),
    },
  ),
);

if (typeof window !== "undefined") {
  useFinanceStore.persist.onFinishHydration(() => {
    syncDarkClass(useFinanceStore.getState().darkMode);
  });
}

export function selectFilteredTransactions(state: FinanceState): Transaction[] {
  const { transactions, filters } = state;
  let list = [...transactions];

  if (filters.search.trim()) {
    const q = filters.search.toLowerCase();
    list = list.filter(
      (t) =>
        t.note.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.amount.toString().includes(q),
    );
  }

  if (filters.category !== "all") {
    list = list.filter((t) => t.category === filters.category);
  }

  if (filters.typeFilter !== "all") {
    list = list.filter((t) => t.type === filters.typeFilter);
  }

  const dir = filters.sortDirection === "asc" ? 1 : -1;
  list.sort((a, b) => {
    if (filters.sortField === "amount") {
      return (a.amount - b.amount) * dir;
    }
    if (filters.sortField === "category") {
      return a.category.localeCompare(b.category) * dir;
    }
    return (new Date(a.date).getTime() - new Date(b.date).getTime()) * dir;
  });

  return list;
}

export function computeSummary(transactions: Transaction[]) {
  let income = 0;
  let expenses = 0;
  for (const t of transactions) {
    if (t.type === "income") income += t.amount;
    else expenses += t.amount;
  }
  const balance = income - expenses;
  return { income, expenses, balance };
}

export function spendingByCategory(
  transactions: Transaction[],
): { name: string; value: number }[] {
  const map = new Map<string, number>();
  for (const t of transactions) {
    if (t.type !== "expense") continue;
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
  }
  return [...map.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function monthlyTotals(
  transactions: Transaction[],
  year: number,
  monthIndex: number,
) {
  let income = 0;
  let expense = 0;
  for (const t of transactions) {
    const d = new Date(t.date);
    if (d.getFullYear() !== year || d.getMonth() !== monthIndex) continue;
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  }
  return { income, expense, net: income - expense };
}

export const CATEGORIES = [
  "Salary",
  "Food",
  "Transport",
  "Bills",
  "Shopping",
  "Entertainment",
  "Other",
] as const;

export function exportTransactionsJson(transactions: Transaction[]): string {
  return JSON.stringify(transactions, null, 2);
}

export function exportTransactionsCsv(transactions: Transaction[]): string {
  const header = "id,date,amount,category,type,note";
  const rows = transactions.map(
    (t) =>
      `${t.id},${t.date},${t.amount},${escapeCsv(t.category)},${t.type},${escapeCsv(t.note)}`,
  );
  return [header, ...rows].join("\n");
}

function escapeCsv(s: string): string {
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}
