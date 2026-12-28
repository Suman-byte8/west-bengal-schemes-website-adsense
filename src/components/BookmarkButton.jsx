import { Bookmark } from "lucide-react";
import { useApp } from "../context/AppContext";
import { cn } from "../utils/cn";

export default function BookmarkButton({ id, name = "scheme", className = "" }) {
  const { isBookmarked, toggleBookmark } = useApp();
  const active = isBookmarked(id);
  return (
    <button
      type="button"
      onClick={() => toggleBookmark(id)}
      aria-pressed={active}
      aria-label={`${active ? "Remove" : "Save"} ${name}`}
      className={cn("inline-flex h-11 w-11 items-center justify-center rounded-md text-brand hover:bg-tint", className)}
    >
      <Bookmark size={21} fill={active ? "currentColor" : "none"} />
    </button>
  );
}
