import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { updates } from "../data/schemes";
import { formatDate } from "../utils/date";

const INTERVAL_MS = 4500;

/** Slim top-of-navbar text slider showing dated scheme updates from schemes.js. */
export default function UpdatesTicker() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const count = updates.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (count < 2 || paused || hovering || reducedMotion) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [count, paused, hovering, reducedMotion]);

  if (!count) return null;

  const current = updates[index];
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  return (
    <div
      className="bg-brand-deep text-white"
      role="region"
      aria-label="Latest scheme updates"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setHovering(false);
      }}
    >
      <div className="wrap flex h-10 items-center gap-3">
        <Link
          to="/updates"
          className="shrink-0 rounded bg-sun px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-ink hover:bg-[#ffd052]"
        >
          Updates
        </Link>

        <div className="min-w-0 flex-1 overflow-hidden">
          <div key={current.date + current.title} className="ticker-slide truncate text-sm">
            <Link to={current.to} className="hover:underline underline-offset-2">
              <span className="hidden font-semibold text-sun sm:inline">{formatDate(current.date)}: </span>
              <span>{current.title}</span>
              {current.basis === "Ongoing" && (
                <span className="ml-2 hidden rounded border border-white/40 px-1.5 py-px text-[11px] font-semibold uppercase tracking-wide text-white/90 md:inline">
                  Ongoing
                </span>
              )}
            </Link>
          </div>
        </div>

        {count > 1 && (
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous update"
              className="inline-flex h-7 w-7 items-center justify-center rounded text-white/85 hover:bg-white/15 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play updates slider" : "Pause updates slider"}
              aria-pressed={paused}
              className="hidden h-7 w-7 items-center justify-center rounded text-white/85 hover:bg-white/15 hover:text-white sm:inline-flex"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next update"
              className="inline-flex h-7 w-7 items-center justify-center rounded text-white/85 hover:bg-white/15 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
