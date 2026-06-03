import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar({ size = "lg", placeholder = "Search by scheme name, category, department or keywords..." }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`);
    else navigate("/search");
  };

  const padding = size === "lg" ? "py-4 pl-14 pr-32 text-base" : "py-2.5 pl-11 pr-24 text-sm";
  const iconLeft = size === "lg" ? "left-5 top-4" : "left-3.5 top-2.5";
  const btnSize = size === "lg" ? "px-5 py-2.5 text-sm" : "px-3 py-1.5 text-xs";

  return (
    <form onSubmit={onSubmit} className="relative w-full" role="search">
      <svg
        width={size === "lg" ? 22 : 18}
        height={size === "lg" ? 22 : 18}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className={`absolute ${iconLeft} text-slate-400 pointer-events-none`}
      >
        <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
      </svg>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={placeholder}
        aria-label="Search schemes"
        className={`w-full ${padding} rounded-full bg-white dark:bg-slate-900
                   border border-slate-200 dark:border-slate-700 shadow-lg
                   text-slate-900 dark:text-white placeholder:text-slate-400
                   focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent
                   transition`}
      />
      <button
        type="submit"
        className={`absolute right-2 top-1/2 -translate-y-1/2 ${btnSize}
                   rounded-full font-semibold text-white shadow
                   bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600
                   transition`}
      >
        Search
      </button>
    </form>
  );
}
