import { categories } from "../data/schemes";

export default function CategoryBadge({ category, className = "" }) {
  const cat = categories.find((c) => c.key === category);
  const icon = cat?.icon || "🏷️";
  const color = cat?.color || "from-slate-500 to-slate-700";
  return (
    <span
      className={
        "inline-flex items-center gap-1 rounded-full text-[11px] font-semibold px-2.5 py-1 " +
        `bg-gradient-to-r ${color} text-white shadow-sm ${className}`
      }
    >
      <span className="text-sm leading-none">{icon}</span>
      {category}
    </span>
  );
}
