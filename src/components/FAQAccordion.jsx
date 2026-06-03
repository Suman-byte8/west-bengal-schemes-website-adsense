import { useState } from "react";

export default function FAQAccordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      {items.map((item, i) => {
        const active = open === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(active ? -1 : i)}
              className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition"
              aria-expanded={active}
            >
              <span className="font-display font-semibold text-slate-900 dark:text-white text-sm md:text-base">
                {item.q}
              </span>
              <span
                className={
                  "shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full text-white text-sm font-bold transition " +
                  (active ? "bg-orange-500 rotate-45" : "bg-slate-300 dark:bg-slate-700")
                }
              >
                +
              </span>
            </button>
            <div
              className={
                "grid transition-all duration-300 ease-in-out " +
                (active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")
              }
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
