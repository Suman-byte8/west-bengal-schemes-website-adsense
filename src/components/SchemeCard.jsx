import { Link } from "react-router-dom";
import { FileText } from "lucide-react";
import CategoryBadge from "./CategoryBadge";
import BookmarkButton from "./BookmarkButton";
import DeadlineAlert from "./DeadlineAlert";

export default function SchemeCard({ scheme }) {
  return (
    <Link
      to={`/scheme/${scheme.slug}`}
      className="group relative flex flex-col rounded-xl border border-slate-200 dark:border-slate-800
                 bg-white dark:bg-slate-900 overflow-hidden hover:-translate-y-1 hover:shadow-lg
                 transition-all duration-200"
    >
      <div className="relative h-28 flex items-center justify-center bg-slate-50 border-b border-slate-100">
        <div className="flex items-center justify-center text-slate-300 group-hover:text-orange-200 transition-colors">
          <FileText size={48} strokeWidth={1.5} />
        </div>
        <div className="absolute top-2 right-2">
          <BookmarkButton id={scheme.id} />
        </div>
        <div className="absolute top-2 left-2">
          <CategoryBadge category={scheme.category} />
        </div>
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-display font-bold text-base text-slate-900 dark:text-white line-clamp-2 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition">
          {scheme.name}
        </h3>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
          {scheme.shortDescription}
        </p>
        <div className="mt-3 flex items-center justify-between text-xs">
          <DeadlineAlert deadline={scheme.deadline} />
          <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-slate-600 dark:text-slate-300 font-medium">
            {scheme.applicationMode}
          </span>
        </div>
      </div>
    </Link>
  );
}
