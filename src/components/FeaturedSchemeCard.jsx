import { Link } from "react-router-dom";
import { Landmark, Star } from "lucide-react";
import CategoryBadge from "./CategoryBadge";
import BookmarkButton from "./BookmarkButton";
import DeadlineAlert from "./DeadlineAlert";

export default function FeaturedSchemeCard({ scheme }) {
  return (
    <Link
      to={`/scheme/${scheme.slug}`}
      className="group relative flex flex-col rounded-2xl overflow-hidden
                 bg-white border border-slate-200
                 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="absolute top-3 right-3 z-10">
        <BookmarkButton id={scheme.id} />
      </div>
      <div className="absolute top-3 left-3 z-10">
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 shadow">
          <Star size={10} fill="currentColor" /> FEATURED
        </span>
      </div>

      <div className="h-40 flex items-center justify-center bg-slate-50 border-b border-slate-100">
        <div className="text-slate-300 group-hover:text-orange-200 group-hover:scale-110 transition-all duration-300">
          <Landmark size={72} strokeWidth={1.5} />
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <CategoryBadge category={scheme.category} className="self-start" />
        <h3 className="mt-3 font-display font-bold text-lg text-slate-900 dark:text-white line-clamp-2
                       group-hover:text-orange-600 dark:group-hover:text-orange-400 transition">
          {scheme.name}
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-3">
          {scheme.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-slate-200 dark:border-slate-700 pt-3">
          <DeadlineAlert deadline={scheme.deadline} />
          <span className="text-xs font-semibold text-orange-600 dark:text-orange-400 inline-flex items-center gap-1
                           group-hover:gap-2 transition-all">
            View Details
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
