import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import SEO from "../components/SEO";
import Hero from "../components/Hero";
import FeaturedSchemeCard from "../components/FeaturedSchemeCard";
import SchemeCard from "../components/SchemeCard";
import CategoryCard from "../components/CategoryCard";
import AdUnit from "../components/AdUnit";
import FAQAccordion from "../components/FAQAccordion";
import Newsletter from "../components/Newsletter";
import { governmentUpdates, faqs } from "../data/schemes";

function SectionHeader({ eyebrow, title, action }) {
  return (
    <div className="flex items-end justify-between flex-wrap gap-3 mb-6">
      <div>
        {eyebrow && (
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400 mb-1.5">
            {eyebrow}
          </div>
        )}
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}

export default function Home() {
  const { schemes, categories } = useApp();
  const featured = useMemo(() => schemes.filter((s) => s.featured).slice(0, 6), [schemes]);
  const popular = useMemo(
    () => [...schemes].sort((a, b) => b.id - a.id).slice(0, 8),
    [schemes]
  );
  const directory = useMemo(
    () => [...schemes].sort((a, b) => a.name.localeCompare(b.name)).slice(0, 12),
    [schemes]
  );

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Scheme Bangla",
    url: "https://schemebangla.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://schemebangla.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <main>
      <SEO canonical="/" schema={websiteSchema} />
      {/* Top billboard */}
      <div className="max-w-7xl mx-auto px-4 pt-4 flex flex-col items-center gap-4">
        <AdUnit type="billboard" showOn="desktop" />
        <AdUnit type="leaderboardSm" showOn="tablet" />
        <AdUnit type="mobileBanner" showOn="mobile" />
      </div>

      <Hero />

      <section className="max-w-7xl mx-auto px-4 py-10 md:py-14">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600">Why this portal exists</p>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              A practical guide to public welfare schemes in West Bengal
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Scheme Bangla helps residents discover welfare and development opportunities offered by the Government of West Bengal and central departments. Instead of scattering information across multiple portals, this directory brings core details together in a more searchable and structured format.
            </p>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Every scheme page highlights the purpose, likely beneficiaries, documents, and official application routes so visitors can make a more informed decision before applying.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Schemes */}
      <section className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <SectionHeader
          eyebrow="Flagship Programs"
          title="Featured Schemes"
          action={
            <Link to="/search" className="text-sm font-semibold text-orange-600 hover:underline">
              View all →
            </Link>
          }
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((s) => (
            <FeaturedSchemeCard key={s.id} scheme={s} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-4">
          <AdUnit type="leaderboard" showOn="desktop" />
          <AdUnit type="rectangle" />
        </div>
      </section>

      <section className="bg-slate-50 py-12 md:py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            eyebrow="Browse by Sector"
            title="Scheme Categories"
            action={
              <Link to="/categories" className="text-sm font-semibold text-orange-600 hover:underline">
                Browse all →
              </Link>
            }
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {categories.map((c) => (
              <CategoryCard key={c.key} category={c} />
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center py-6 gap-4">
        <AdUnit type="leaderboardSm" showOn="tablet-desktop" />
        <AdUnit type="rectangle" showOn="mobile" />
      </div>

      {/* Govt updates + Popular */}
      <section className="max-w-7xl mx-auto px-4 py-12 md:py-16 grid lg:grid-cols-3 gap-8">
        {/* Updates */}
        <div className="lg:col-span-1">
          <SectionHeader eyebrow="Latest News" title="Govt. Updates" />
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800 overflow-hidden">
            {governmentUpdates.map((u) => (
              <div key={u.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition flex gap-3">
                <div className="shrink-0">
                  <span className={
                    "inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide " +
                    (u.badge === "New" ? "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300"
                      : u.badge === "Update" ? "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300"
                      : u.badge === "Notice" ? "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300"
                      : "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300")
                  }>
                    {u.badge}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-snug">{u.title}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {new Date(u.date).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" })}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-center gap-4 sticky top-6 z-10">
            <AdUnit type="halfPage" showOn="desktop" />
            <AdUnit type="rectangle" showOn="mobile-tablet" />
          </div>
        </div>

        {/* Popular */}
        <div className="lg:col-span-2">
          <SectionHeader eyebrow="Trending Now" title="Popular Schemes" />
          <div className="grid sm:grid-cols-2 gap-4">
            {popular.slice(0, 4).map((s) => (
              <SchemeCard key={s.id} scheme={s} />
            ))}
            <div className="sm:col-span-2 md:col-span-1 flex justify-center">
              <AdUnit type="rectangle" />
            </div>
            {popular.slice(4, 5).map((s) => (
              <SchemeCard key={s.id} scheme={s} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-12 md:py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader
            eyebrow="Complete Directory"
            title="Scheme Directory"
            action={
              <Link to="/search" className="text-sm font-semibold text-orange-600 hover:underline">
                Browse all {schemes.length}+ schemes →
              </Link>
            }
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {directory.slice(0, 3).map((s) => (
              <SchemeCard key={s.id} scheme={s} />
            ))}
            <div className="sm:col-span-2 lg:col-span-1 xl:col-span-1 flex items-center justify-center">
              <AdUnit type="rectangle" />
            </div>
            {directory.slice(3, 7).map((s) => (
              <SchemeCard key={s.id} scheme={s} />
            ))}
            <div className="sm:col-span-2 lg:col-span-1 xl:col-span-1 flex items-center justify-center">
              <AdUnit type="rectangle" />
            </div>
            {directory.slice(7, 10).map((s) => (
              <SchemeCard key={s.id} scheme={s} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-5xl mx-auto px-4 py-12 md:py-16">
        <SectionHeader eyebrow="Need Help?" title="Frequently Asked Questions" />
        <FAQAccordion items={faqs} />
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-4 pb-12 md:pb-16">
        <Newsletter />
      </section>

      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-4 pb-8">
        <AdUnit type="leaderboard" showOn="desktop" />
        <AdUnit type="leaderboardSm" showOn="tablet" />
        <AdUnit type="mobileBanner" showOn="mobile" />
      </div>
    </main>
  );
}
