import { cn } from "../utils/cn";

export default function Pagination({ current, total, onChange }) {
  if (total <= 1) return null;
  const pages = [];
  const max = Math.min(total, 7);
  let start = Math.max(1, current - 3);
  let end = Math.min(total, start + max - 1);
  if (end - start + 1 < max) start = Math.max(1, end - max + 1);
  for (let i = start; i <= end; i++) pages.push(i);

  const btn = "min-w-[36px] h-9 px-3 rounded-md text-sm font-semibold transition border";
  return (
    <nav className="flex items-center justify-center gap-1 flex-wrap mt-8" aria-label="Pagination">
      <button
        onClick={() => onChange(Math.max(1, current - 1))}
        disabled={current === 1}
        className={cn(btn, "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 disabled:opacity-40")}
      >
        ← Prev
      </button>
      {start > 1 && (
        <>
          <button onClick={() => onChange(1)} className={cn(btn, "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900")}>1</button>
          {start > 2 && <span className="px-1 text-slate-400">…</span>}
        </>
      )}
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={cn(
            btn,
            p === current
              ? "bg-orange-500 border-orange-500 text-white shadow"
              : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-slate-800"
          )}
        >
          {p}
        </button>
      ))}
      {end < total && (
        <>
          {end < total - 1 && <span className="px-1 text-slate-400">…</span>}
          <button onClick={() => onChange(total)} className={cn(btn, "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900")}>{total}</button>
        </>
      )}
      <button
        onClick={() => onChange(Math.min(total, current + 1))}
        disabled={current === total}
        className={cn(btn, "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 disabled:opacity-40")}
      >
        Next →
      </button>
    </nav>
  );
}
