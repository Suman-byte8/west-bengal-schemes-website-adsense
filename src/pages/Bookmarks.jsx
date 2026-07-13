import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";
import SchemeCard from "../components/SchemeCard";

export default function Bookmarks() {
  const { bookmarks, schemes } = useApp();
  const items = schemes.filter((s) => bookmarks.includes(s.id));

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <SEO title="My Bookmarks" canonical="/bookmarks" noindex />
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "My Bookmarks" }]} />

      <div className="mt-4 flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            🔖 My Bookmarked Schemes
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {items.length} saved {items.length === 1 ? "scheme" : "schemes"} on this device.
          </p>
        </div>
        <Link to="/search" className="text-sm font-semibold text-orange-600 hover:underline">
          Browse all schemes →
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 p-10 sm:p-14 text-center bg-white dark:bg-slate-900">
          <div className="text-6xl mb-4">📑</div>
          <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">No bookmarks yet</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
            Tap the bookmark icon on any scheme card to save it here for quick access later.
          </p>
          <Link
            to="/"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-orange-500 to-red-500 text-white px-5 py-2.5 text-sm font-semibold shadow hover:from-orange-600"
          >
            Explore schemes →
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((s) => <SchemeCard key={s.id} scheme={s} />)}
        </div>
      )}
    </main>
  );
}
