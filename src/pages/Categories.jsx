import { Fragment, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { LayoutGrid, SearchX } from "lucide-react";
import { useApp } from "../context/AppContext";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";
import CategoryCard from "../components/CategoryCard";
import SchemeCard from "../components/SchemeCard";
import AdUnit from "../components/AdUnit";

export default function Categories() {
  const { categories, schemes } = useApp();
  const { name } = useParams();
  const decoded = name ? decodeURIComponent(name) : null;

  const cat = decoded ? categories.find((c) => c.key === decoded) : null;
  const items = useMemo(
    () => (decoded ? schemes.filter((s) => s.category === decoded) : []),
    [decoded, schemes]
  );

  if (!decoded) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-8">
        <SEO title="Categories" canonical="/categories" />
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Categories" }]} />
        <h1 className="mt-4 font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Browse West Bengal Scheme Categories
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-3 max-w-3xl leading-relaxed">
          Use these categories to find welfare schemes by theme such as agriculture, health, housing, education, women empowerment, employment, scholarships, and rural development. Each category groups related schemes so visitors can understand what support is available in a specific sector.
        </p>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {categories.map((c) => <CategoryCard key={c.key} category={c} />)}
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <SEO title={`${decoded} Schemes`} canonical={`/category/${encodeURIComponent(decoded)}`} />
      <Breadcrumbs items={[
        { label: "Home", to: "/" },
        { label: "Categories", to: "/categories" },
        { label: decoded },
      ]} />

      <div className="mt-6 rounded-3xl overflow-hidden relative border border-slate-200 bg-white shadow-sm">
        <div className="relative px-6 sm:px-10 py-8 sm:py-10 text-slate-900">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400">
              <LayoutGrid size={36} strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-4xl font-extrabold">{decoded}</h1>
              <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
                This section brings together {items.length} {items.length === 1 ? "scheme" : "schemes"} related to {decoded.toLowerCase()} so readers can compare options, understand common eligibility themes, and find the official portal for the most relevant program.
              </p>
            </div>
          </div>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center flex flex-col items-center">
          <SearchX size={48} className="mb-3 text-slate-300" strokeWidth={1.5} />
          <h3 className="font-display font-bold text-lg text-slate-900">No schemes yet</h3>
          <Link to="/categories" className="mt-2 inline-block text-sm text-orange-600 hover:underline">
            ← Back to categories
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((s, idx) => (
            <Fragment key={s.id}>
              <SchemeCard scheme={s} />
              {(idx + 1) % 8 === 0 && idx !== items.length - 1 && (
                <div className="sm:col-span-2 lg:col-span-3 xl:col-span-4">
                  <AdUnit type="rectangle" />
                </div>
              )}
            </Fragment>
          ))}
        </div>
      )}
    </main>
  );
}
