import { useFinanceStore } from "../store/useFinanceStore";
import type { UserRole } from "../types";

export function Header() {
  const role = useFinanceStore((s) => s.role);
  const setRole = useFinanceStore((s) => s.setRole);
  const darkMode = useFinanceStore((s) => s.darkMode);
  const toggleDarkMode = useFinanceStore((s) => s.toggleDarkMode);

  return (
    <header className="sticky top-0 z-40 border-b border-indigo-200/40 bg-white/70 backdrop-blur-xl dark:border-indigo-500/15 dark:bg-slate-950/75">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-lg font-bold text-white shadow-lg shadow-indigo-500/30">
            F
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
              Personal finance
            </p>
            <h1 className="mt-0.5 font-sans text-2xl font-bold tracking-tight text-indigo-900 dark:text-white sm:text-3xl">
              Finance Dashboard
            </h1>
            <p className="mt-1 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Balance, cash flow, and spending in one calm workspace.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:justify-end">
          <label className="flex items-center gap-2 rounded-full border border-indigo-200/60 bg-white/80 px-3 py-1.5 text-sm text-slate-700 shadow-sm dark:border-indigo-500/25 dark:bg-slate-900/80 dark:text-slate-300">
            <span className="whitespace-nowrap text-xs font-medium text-slate-500 dark:text-slate-400">
              Role
            </span>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="cursor-pointer rounded-lg border-0 bg-transparent py-0.5 text-sm font-semibold text-indigo-700 focus:outline-none focus:ring-0 dark:text-indigo-300"
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          <button
            type="button"
            onClick={toggleDarkMode}
            className="inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-indigo-50 dark:border-indigo-500/25 dark:bg-slate-900/90 dark:text-slate-100 dark:hover:bg-indigo-950/50"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            <span className="text-base leading-none">{darkMode ? "☀️" : "🌙"}</span>
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>
      </div>
    </header>
  );
}
