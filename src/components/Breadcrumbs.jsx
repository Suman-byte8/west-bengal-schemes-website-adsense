import { Link } from "react-router-dom";

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-slate-500 dark:text-slate-400">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1.5">
              {it.to && !last ? (
                <Link to={it.to} className="hover:text-orange-600 dark:hover:text-orange-400 font-medium">
                  {it.label}
                </Link>
              ) : (
                <span className={last ? "text-slate-800 dark:text-slate-200 font-semibold" : ""}>
                  {it.label}
                </span>
              )}
              {!last && <span className="text-slate-300 dark:text-slate-600">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
