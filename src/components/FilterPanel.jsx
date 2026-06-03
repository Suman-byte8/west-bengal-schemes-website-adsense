import { categories, departments } from "../data/schemes";

const STATUSES = ["Active", "Closed", "Upcoming"];
const MODES = ["Online", "Offline", "Both"];
const SORTS = [
  { value: "az", label: "A → Z" },
  { value: "za", label: "Z → A" },
  { value: "updated", label: "Recently Updated" },
  { value: "deadline", label: "By Deadline" },
  { value: "popularity", label: "Most Popular" },
];

export default function FilterPanel({ filters, setFilters, onReset }) {
  const update = (key) => (e) =>
    setFilters((f) => ({ ...f, [key]: e.target.value }));

  const selectCls =
    "w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 " +
    "px-3 py-2 text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500";

  return (
    <aside className="rounded-2xl bg-white border border-slate-200 p-5 self-start">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-slate-900 dark:text-white">Filters</h3>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-orange-600 hover:underline"
        >
          Reset
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Category</label>
          <select value={filters.category} onChange={update("category")} className={selectCls}>
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.key} value={c.key}>{c.icon} {c.key}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Department</label>
          <select value={filters.department} onChange={update("department")} className={selectCls}>
            <option value="">All departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Status</label>
          <select value={filters.status} onChange={update("status")} className={selectCls}>
            <option value="">All statuses</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Application Mode</label>
          <select value={filters.mode} onChange={update("mode")} className={selectCls}>
            <option value="">Any mode</option>
            {MODES.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Sort By</label>
          <select value={filters.sort} onChange={update("sort")} className={selectCls}>
            {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
      </div>
    </aside>
  );
}
