import { useApp } from "../context/AppContext";
import { cn } from "../utils/cn";

export default function BookmarkButton({ id, className = "", size = 18 }) {
  const { isBookmarked, toggleBookmark } = useApp();
  const active = isBookmarked(id);
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleBookmark(id);
      }}
      aria-label={active ? "Remove bookmark" : "Add bookmark"}
      className={cn(
        "inline-flex items-center justify-center rounded-full p-1.5 transition",
        active
          ? "bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400"
          : "bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700",
        className
      )}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
    </button>
  );
}
