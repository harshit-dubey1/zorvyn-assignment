import { useMemo, useState } from "react";
import {
  CATEGORIES,
  exportTransactionsCsv,
  exportTransactionsJson,
  selectFilteredTransactions,
  useFinanceStore,
} from "../store/useFinanceStore";
import type { SortField, Transaction } from "../types";
import { TransactionModal } from "./TransactionModal";

function formatMoney(n: number) {
  return n.toLocaleString(undefined, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  });
}

const inputClass =
  "rounded-xl border border-indigo-200/60 bg-white/90 px-3 py-2 text-sm font-medium text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 dark:border-indigo-500/25 dark:bg-slate-900/90 dark:text-slate-100";

export function TransactionsPanel({ allTransactions }: { allTransactions: Transaction[] }) {
  const role = useFinanceStore((s) => s.role);
  const setFilters = useFinanceStore((s) => s.setFilters);
  const resetFilters = useFinanceStore((s) => s.resetFilters);
  const addTransaction = useFinanceStore((s) => s.addTransaction);
  const updateTransaction = useFinanceStore((s) => s.updateTransaction);
  const deleteTransaction = useFinanceStore((s) => s.deleteTransaction);

  const filters = useFinanceStore((s) => s.filters);
  const rows = useMemo(
    () =>
      selectFilteredTransactions({
        ...useFinanceStore.getState(),
        transactions: allTransactions,
        filters,
      }),
    [allTransactions, filters],
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [editing, setEditing] = useState<Transaction | null>(null);

  const isAdmin = role === "admin";

  function download(name: string, content: string, mime: string) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="panel overflow-hidden">
      <div className="border-b border-indigo-200/30 bg-gradient-to-r from-indigo-500/8 to-cyan-500/8 px-5 py-5 dark:border-indigo-500/15">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-500 shadow-sm shadow-cyan-500/40" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Transactions</h2>
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {isAdmin ? "Full access: add, edit, or remove rows." : "View only: read and export."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {isAdmin && (
              <button
                type="button"
                onClick={() => {
                  setModalMode("create");
                  setEditing(null);
                  setModalOpen(true);
                }}
                className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition hover:from-indigo-500 hover:to-violet-500"
              >
                + Add transaction
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                download(
                  "transactions.json",
                  exportTransactionsJson(allTransactions),
                  "application/json",
                )
              }
              className="rounded-xl border border-indigo-200/70 bg-white/90 px-4 py-2.5 text-sm font-semibold text-indigo-800 shadow-sm hover:bg-indigo-50 dark:border-indigo-500/25 dark:bg-slate-900/90 dark:text-indigo-200 dark:hover:bg-indigo-950/50"
            >
              JSON
            </button>
            <button
              type="button"
              onClick={() =>
                download(
                  "transactions.csv",
                  exportTransactionsCsv(allTransactions),
                  "text/csv",
                )
              }
              className="rounded-xl border border-indigo-200/70 bg-white/90 px-4 py-2.5 text-sm font-semibold text-indigo-800 shadow-sm hover:bg-indigo-50 dark:border-indigo-500/25 dark:bg-slate-900/90 dark:text-indigo-200 dark:hover:bg-indigo-950/50"
            >
              CSV
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-b border-indigo-200/20 bg-indigo-50/30 px-5 py-4 dark:border-indigo-500/10 dark:bg-indigo-950/20 lg:flex-row lg:flex-wrap lg:items-end">
        <label className="flex min-w-[200px] flex-1 flex-col gap-1.5 text-sm">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Search
          </span>
          <input
            type="search"
            placeholder="Note, category, amount…"
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            className={inputClass}
          />
        </label>
        <label className="flex min-w-[130px] flex-col gap-1.5 text-sm">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Category
          </span>
          <select
            value={filters.category}
            onChange={(e) => setFilters({ category: e.target.value })}
            className={inputClass}
          >
            <option value="all">All</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-w-[110px] flex-col gap-1.5 text-sm">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Type
          </span>
          <select
            value={filters.typeFilter}
            onChange={(e) =>
              setFilters({
                typeFilter: e.target.value as "all" | "income" | "expense",
              })
            }
            className={inputClass}
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>
        <label className="flex min-w-[120px] flex-col gap-1.5 text-sm">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Sort
          </span>
          <select
            value={filters.sortField}
            onChange={(e) => setFilters({ sortField: e.target.value as SortField })}
            className={inputClass}
          >
            <option value="date">Date</option>
            <option value="amount">Amount</option>
            <option value="category">Category</option>
          </select>
        </label>
        <label className="flex min-w-[110px] flex-col gap-1.5 text-sm">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Order
          </span>
          <select
            value={filters.sortDirection}
            onChange={(e) =>
              setFilters({ sortDirection: e.target.value as "asc" | "desc" })
            }
            className={inputClass}
          >
            <option value="desc">Newest first</option>
            <option value="asc">Oldest first</option>
          </select>
        </label>
        <button
          type="button"
          onClick={resetFilters}
          className="rounded-xl border border-dashed border-indigo-300/80 px-4 py-2 text-sm font-semibold text-indigo-700 hover:bg-white dark:border-indigo-500/40 dark:text-indigo-300 dark:hover:bg-slate-900"
        >
          Reset
        </button>
      </div>

      <div className="overflow-x-auto">
        {rows.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-3xl opacity-50">📭</p>
            <p className="mt-3 text-sm font-medium text-slate-600 dark:text-slate-400">
              Nothing matches. Try clearing filters.
            </p>
          </div>
        ) : (
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="bg-gradient-to-r from-indigo-100/90 to-slate-100/80 text-xs font-bold uppercase tracking-wider text-indigo-900 dark:from-indigo-950/80 dark:to-slate-900/80 dark:text-indigo-200">
                <th className="px-4 py-3.5">Date</th>
                <th className="px-4 py-3.5">Amount</th>
                <th className="px-4 py-3.5">Category</th>
                <th className="px-4 py-3.5">Type</th>
                <th className="px-4 py-3.5">Note</th>
                {isAdmin && <th className="px-4 py-3.5 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {rows.map((t, i) => (
                <tr
                  key={t.id}
                  className={`border-b border-indigo-100/50 transition hover:bg-indigo-50/40 dark:border-indigo-500/10 dark:hover:bg-indigo-950/30 ${
                    i % 2 === 0 ? "bg-white/40 dark:bg-slate-900/20" : "bg-white/20 dark:bg-slate-900/10"
                  }`}
                >
                  <td className="px-4 py-3 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                    {t.date}
                  </td>
                  <td
                    className={`px-4 py-3 font-mono text-sm font-semibold tabular-nums ${
                      t.type === "income"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {t.type === "income" ? "+" : "−"}
                    {formatMoney(t.amount)}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">
                    {t.category}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-bold ${
                        t.type === "income"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200"
                          : "bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-200"
                      }`}
                    >
                      {t.type}
                    </span>
                  </td>
                  <td
                    className="max-w-[220px] truncate px-4 py-3 text-slate-600 dark:text-slate-400"
                    title={t.note}
                  >
                    {t.note}
                  </td>
                  {isAdmin && (
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        className="mr-3 text-sm font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                        onClick={() => {
                          setModalMode("edit");
                          setEditing(t);
                          setModalOpen(true);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="text-sm font-bold text-rose-600 hover:underline dark:text-rose-400"
                        onClick={() => {
                          if (confirm("Delete this transaction?")) deleteTransaction(t.id);
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <TransactionModal
        open={modalOpen}
        mode={modalMode}
        initial={editing}
        onClose={() => setModalOpen(false)}
        onSave={(payload) => {
          if (payload.id) {
            const { id, ...rest } = payload;
            updateTransaction(id, rest);
          } else {
            addTransaction({
              date: payload.date,
              amount: payload.amount,
              category: payload.category,
              type: payload.type,
              note: payload.note,
            });
          }
        }}
      />
    </section>
  );
}
