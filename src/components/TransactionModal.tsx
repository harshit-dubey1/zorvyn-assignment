import { useEffect, useState } from "react";
import { CATEGORIES } from "../store/useFinanceStore";
import type { Transaction, TransactionType } from "../types";

export type SavePayload = Omit<Transaction, "id"> & { id?: string };

interface Props {
  open: boolean;
  mode: "create" | "edit";
  initial?: Transaction | null;
  onClose: () => void;
  onSave: (payload: SavePayload) => void;
}

const field =
  "rounded-xl border border-indigo-200/60 bg-white px-3 py-2.5 text-slate-900 shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/30 dark:border-indigo-500/30 dark:bg-slate-900 dark:text-slate-100";

export function TransactionModal({ open, mode, initial, onClose, onSave }: Props) {
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<string>(CATEGORIES[0]);
  const [type, setType] = useState<TransactionType>("expense");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!open) return;
    if (mode === "edit" && initial) {
      setDate(initial.date);
      setAmount(String(initial.amount));
      setCategory(initial.category);
      setType(initial.type);
      setNote(initial.note);
    } else {
      setDate(new Date().toISOString().slice(0, 10));
      setAmount("");
      setCategory(CATEGORIES[0]);
      setType("expense");
      setNote("");
    }
  }, [open, mode, initial]);

  if (!open) return null;

  function submit() {
    const amt = Number.parseFloat(amount);
    if (Number.isNaN(amt) || amt <= 0) return;
    onSave({
      ...(mode === "edit" && initial ? { id: initial.id } : {}),
      date,
      amount: amt,
      category,
      type,
      note: note.trim() || "—",
    });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 p-4 backdrop-blur-[2px] sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-indigo-200/50 bg-white shadow-2xl shadow-indigo-500/20 dark:border-indigo-500/30 dark:bg-slate-900">
        <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 px-5 py-4">
          <h2 id="modal-title" className="text-lg font-bold text-white">
            {mode === "create" ? "New transaction" : "Edit transaction"}
          </h2>
          <p className="text-sm text-indigo-100">
            {mode === "create" ? "Add a line to your ledger" : "Update amounts and details"}
          </p>
        </div>
        <div className="space-y-3 p-5">
          <label className="grid gap-1.5 text-sm">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Date
            </span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
          </label>
          <label className="grid gap-1.5 text-sm">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Amount (USD)
            </span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={`${field} font-mono tabular-nums`}
            />
          </label>
          <label className="grid gap-1.5 text-sm">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Category
            </span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={field}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <fieldset className="grid gap-2 text-sm text-slate-800 dark:text-slate-200">
            <legend className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Type
            </legend>
            <div className="flex gap-6">
              <label className="inline-flex items-center gap-2 font-medium">
                <input
                  type="radio"
                  name="type"
                  checked={type === "income"}
                  onChange={() => setType("income")}
                  className="text-indigo-600 focus:ring-indigo-500"
                />
                Income
              </label>
              <label className="inline-flex items-center gap-2 font-medium">
                <input
                  type="radio"
                  name="type"
                  checked={type === "expense"}
                  onChange={() => setType("expense")}
                  className="text-indigo-600 focus:ring-indigo-500"
                />
                Expense
              </label>
            </div>
          </fieldset>
          <label className="grid gap-1.5 text-sm">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Note
            </span>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className={field}
            />
          </label>
        </div>
        <div className="flex justify-end gap-2 border-t border-indigo-100 bg-slate-50/80 px-5 py-4 dark:border-indigo-500/15 dark:bg-slate-950/50">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-white dark:text-slate-400 dark:hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={submit}
            className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 hover:from-indigo-500 hover:to-violet-500"
          >
            {mode === "create" ? "Add" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
