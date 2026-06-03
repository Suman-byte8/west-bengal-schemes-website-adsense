import { Link } from "react-router-dom";
import { LayoutGrid } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function CategoryCard({ category }) {
  const { schemes } = useApp();
  const count = schemes.filter((s) => s.category === category.key).length;

  return (
    <Link
      to={`/category/${encodeURIComponent(category.key)}`}
      className="group relative rounded-2xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800
                 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-5 bg-slate-200 transition-opacity"
      />
      <div
        className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 text-slate-400 shadow-sm mb-3 group-hover:text-orange-500 transition-colors"
      >
        <LayoutGrid size={28} strokeWidth={1.5} />
      </div>
      <h3 className="font-display font-semibold text-slate-900 dark:text-white text-base leading-tight">
        {category.key}
      </h3>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        {count} {count === 1 ? "scheme" : "schemes"}
      </p>
      <span className="absolute top-4 right-4 text-slate-300 dark:text-slate-600 group-hover:text-orange-500 group-hover:translate-x-1 transition-all">
        →
      </span>
    </Link>
  );
}
