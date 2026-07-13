import { Fragment, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SearchX } from "lucide-react";
import { useApp } from "../context/AppContext";
import Breadcrumbs from "../components/Breadcrumbs";
import SEO from "../components/SEO";
import SearchBar from "../components/SearchBar";
import FilterPanel from "../components/FilterPanel";
import SchemeCard from "../components/SchemeCard";
import Pagination from "../components/Pagination";
import AdUnit from "../components/AdUnit";

const PER_PAGE = 12;

function sortSchemes(list, sort) {
  const arr = [...list];
  switch (sort) {
    case "az":
      return arr.sort((a, b) => a.name.localeCompare(b.name));
    case "za":
      return arr.sort((a, b) => b.name.localeCompare(a.name));
    case "updated":
      return arr.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));
    case "deadline":
      return arr.sort((a, b) => {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return new Date(a.deadline) - new Date(b.deadline);
      });
    case "popularity":
      return arr.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    default:
      return arr;
  }
}

export default function SearchResults() {
  const { schemes } = useApp();
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") || "").toLowerCase();
  const [filters, setFilters] = useState({
    category: params.get("category") || "",
    department: "",
    status: "",
    mode: "",
    sort: "az",
  });
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [q, filters]);

  const results = useMemo(() => {
    let list = schemes;
    if (q) {
      list = list.filter((s) => {
        const blob = [
          s.name, s.shortDescription, s.description, s.category, s.department,
          ...(s.tags || []),
        ].join(" ").toLowerCase();
        return blob.includes(q);
      });
    }
    if (filters.category) list = list.filter((s) => s.category === filters.category);
    if (filters.department) list = list.filter((s) => s.department === filters.department);
    if (filters.status) list = list.filter((s) => s.status === filters.status);
    if (filters.mode) list = list.filter((s) => s.applicationMode === filters.mode);
    return sortSchemes(list, filters.sort);
  }, [schemes, q, filters]);

  const totalPages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const pageItems = results.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const resetFilters = () => {
    setFilters({ category: "", department: "", status: "", mode: "", sort: "az" });
    setParams({});
  };

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      <SEO title={q ? `Search results for "${q}"` : "Search Schemes"} canonical="/search" noindex />
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Search Results" }]} />
      <div className="mt-4">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {q ? <>Search results for <span className="text-orange-600">"{q}"</span></> : "All Schemes"}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {results.length} {results.length === 1 ? "scheme" : "schemes"} found
        </p>
      </div>

      <div className="mt-5">
        <SearchBar size="sm" />
      </div>

      <div className="mt-6 grid lg:grid-cols-[280px,1fr] gap-6">
        <FilterPanel filters={filters} setFilters={setFilters} onReset={resetFilters} />

        <div className="min-w-0">
          {pageItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center bg-white flex flex-col items-center">
              <SearchX size={48} className="mb-3 text-slate-300" strokeWidth={1.5} />
              <h3 className="font-display font-bold text-lg text-slate-900">No schemes found</h3>
              <p className="text-sm text-slate-500 mt-1">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {pageItems.map((s, idx) => (
                <Fragment key={s.id}>
                  <SchemeCard scheme={s} />
                  {(idx + 1) % 6 === 0 && idx !== pageItems.length - 1 && (
                    <div className="sm:col-span-2 xl:col-span-3">
                      <AdUnit type="rectangle" />
                    </div>
                  )}
                </Fragment>
              ))}
            </div>
          )}
          <Pagination current={page} total={totalPages} onChange={setPage} />
        </div>
      </div>
    </main>
  );
}
