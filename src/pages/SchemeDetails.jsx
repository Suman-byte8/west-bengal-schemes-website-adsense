import { useEffect, useMemo } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { FileText, Gift, CheckCircle, ClipboardList, Calendar, Edit, FileCheck } from "lucide-react";
import { useApp } from "../context/AppContext";
import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import CategoryBadge from "../components/CategoryBadge";
import DeadlineAlert from "../components/DeadlineAlert";
import BookmarkButton from "../components/BookmarkButton";
import AdUnit from "../components/AdUnit";
import SchemeCard from "../components/SchemeCard";

function InfoBlock({ title, icon, children }) {
  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
      <h3 className="font-display font-bold text-slate-900 dark:text-white text-lg mb-3 flex items-center gap-2">
        <span className="text-xl">{icon}</span> {title}
      </h3>
      {children}
    </div>
  );
}

function List({ items, color = "orange" }) {
  const dotColor = color === "orange" ? "bg-orange-500" : color === "green" ? "bg-emerald-500" : "bg-blue-500";
  return (
    <ul className="space-y-2">
      {items.map((b, i) => (
        <li key={i} className="flex gap-3 text-sm text-slate-700 dark:text-slate-300">
          <span className={"mt-1.5 inline-block w-1.5 h-1.5 rounded-full shrink-0 " + dotColor} />
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

export default function SchemeDetails() {
  const { slug } = useParams();
  const { schemes } = useApp();
  const scheme = schemes.find((s) => s.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [slug]);

  const related = useMemo(() => {
    if (!scheme) return [];
    return schemes.filter((s) => s.category === scheme.category && s.id !== scheme.id).slice(0, 3);
  }, [scheme, schemes]);

  if (!scheme) return <Navigate to="/search" replace />;

  // Structured data for SEO
  const ldJson = {
    "@context": "https://schema.org",
    "@type": "GovernmentService",
    name: scheme.name,
    description: scheme.description,
    serviceType: scheme.category,
    provider: {
      "@type": "GovernmentOrganization",
      name: scheme.department,
    },
    areaServed: { "@type": "State", name: "West Bengal" },
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: scheme.name,
    description: scheme.shortDescription,
    articleSection: scheme.category,
    dateModified: scheme.lastUpdated,
    author: {
      "@type": "GovernmentOrganization",
      name: scheme.department,
    },
    publisher: {
      "@type": "Organization",
      name: "Scheme Bangla",
      logo: {
        "@type": "ImageObject",
        url: "https://schemebangla.com/logo.png"
      }
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://schemebangla.com/"
      },
      {
        "@type": "ListItem",
        position: 2,
        name: scheme.category,
        item: `https://schemebangla.com/category/${encodeURIComponent(scheme.category)}`
      },
      {
        "@type": "ListItem",
        position: 3,
        name: scheme.name,
        item: `https://schemebangla.com/scheme/${scheme.slug}`
      }
    ]
  };

  return (
    <main>
      <SEO 
        title={scheme.name} 
        description={scheme.shortDescription} 
        canonical={`/scheme/${scheme.slug}`} 
        type="article"
        schema={[ldJson, articleSchema, breadcrumbSchema]} 
      />

      {/* Hero */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: scheme.category, to: `/category/${encodeURIComponent(scheme.category)}` },
              { label: scheme.name },
            ]}
          />
          <div className="mt-6 grid md:grid-cols-[120px,1fr,auto] gap-6 items-center">
            <div className="hidden md:flex w-28 h-28 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 items-center justify-center shadow-sm">
              <span className="text-6xl">{scheme.thumbnail}</span>
            </div>
            <div>
              <div className="flex flex-wrap gap-2 mb-2">
                <CategoryBadge category={scheme.category} />
                <span className="inline-flex items-center gap-1 rounded-full text-[11px] font-semibold px-2.5 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                  ● {scheme.status}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full text-[11px] font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {scheme.applicationMode}
                </span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
                {scheme.name}
              </h1>
              <p className="mt-2 text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-3xl">
                {scheme.shortDescription}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                <DeadlineAlert deadline={scheme.deadline} />
                <span className="text-slate-500 dark:text-slate-400">
                  📅 Updated: {new Date(scheme.lastUpdated).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                </span>
              </div>
            </div>
            <div className="flex md:flex-col gap-2 items-end">
              <BookmarkButton id={scheme.id} size={20} />
              <a
                href={scheme.applicationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-slate-800 hover:bg-slate-700 text-white px-6 py-3 font-semibold text-sm shadow-sm transition whitespace-nowrap"
              >
                Apply Now →
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-[1fr,320px] gap-8">
        {/* Main */}
        <div className="space-y-6 min-w-0">
          <InfoBlock title="About the Scheme" icon={<FileText className="w-5 h-5 text-orange-500" />}>
            <p className="text-slate-700 leading-relaxed">{scheme.description}</p>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              This summary is intended to help readers understand the scheme’s purpose and the type of support it offers. Final eligibility, deadlines, and application steps should always be checked on the official government portal before applying.
            </p>
          </InfoBlock>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <strong>Important:</strong> Government welfare schemes may change without notice. Confirm the latest details, documents, and portals before submitting any application.
          </div>

          <AdUnit type="rectangle" />

          <div className="grid md:grid-cols-2 gap-6">
            <InfoBlock title="Benefits" icon={<Gift className="w-5 h-5 text-green-500" />}>
              <List items={scheme.benefits} color="green" />
            </InfoBlock>
            <InfoBlock title="Eligibility" icon={<CheckCircle className="w-5 h-5 text-blue-500" />}>
              <List items={scheme.eligibility} color="orange" />
            </InfoBlock>
          </div>

          <InfoBlock title="Required Documents" icon={<ClipboardList className="w-5 h-5 text-purple-500" />}>
            <div className="grid sm:grid-cols-2 gap-2">
              {scheme.requiredDocuments.map((d, i) => (
                <div key={i} className="flex items-center gap-2 text-sm rounded-lg bg-slate-50 px-3 py-2 border border-slate-200">
                  <FileCheck className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="text-slate-700 dark:text-slate-200">{d}</span>
                </div>
              ))}
            </div>
          </InfoBlock>

          {scheme.importantDates?.length > 0 && (
            <InfoBlock title="Important Dates" icon={<Calendar className="w-5 h-5 text-red-500" />}>
              <div className="grid sm:grid-cols-2 gap-3">
                {scheme.importantDates.map((d, i) => (
                  <div key={i} className="rounded-xl border border-slate-200 dark:border-slate-700 p-3 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-300 flex flex-col items-center justify-center font-bold">
                      <span className="text-xs">{new Date(d.date).toLocaleDateString("en-IN", { month: "short" })}</span>
                      <span className="text-base leading-none">{new Date(d.date).getDate()}</span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">{d.label}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{new Date(d.date).getFullYear()}</div>
                    </div>
                  </div>
                ))}
              </div>
            </InfoBlock>
          )}

          <InfoBlock title="How to Apply" icon={<Edit className="w-5 h-5 text-indigo-500" />}>
            <ol className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
              <li className="flex gap-3"><span className="shrink-0 w-6 h-6 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center">1</span> Visit the official scheme website linked below.</li>
              <li className="flex gap-3"><span className="shrink-0 w-6 h-6 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center">2</span> Read the latest eligibility criteria & gather required documents.</li>
              <li className="flex gap-3"><span className="shrink-0 w-6 h-6 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center">3</span> Submit your application — {scheme.applicationMode === "Online" ? "online via the portal" : "at your nearest BDO / SDO office or Duare Sarkar camp"}.</li>
              <li className="flex gap-3"><span className="shrink-0 w-6 h-6 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center">4</span> Track your application status & receive benefits via DBT.</li>
            </ol>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href={scheme.applicationLink} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 text-sm font-semibold transition">
                Application Portal ↗
              </a>
              <a href={scheme.officialWebsite} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 px-4 py-2 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition">
                Official Website ↗
              </a>
            </div>
          </InfoBlock>

          {related.length > 0 && (
            <div>
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-4">
                Related Schemes in {scheme.category}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {related.map((r) => <SchemeCard key={r.id} scheme={r} />)}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
            <h4 className="font-display font-bold text-slate-900 dark:text-white mb-3">Scheme Snapshot</h4>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide">Department</dt>
                <dd className="text-slate-800 dark:text-slate-100 font-medium mt-0.5">{scheme.department}</dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide">Category</dt>
                <dd className="text-slate-800 dark:text-slate-100 font-medium mt-0.5">{scheme.category}</dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide">Mode</dt>
                <dd className="text-slate-800 dark:text-slate-100 font-medium mt-0.5">{scheme.applicationMode}</dd>
              </div>
              <div>
                <dt className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide">Status</dt>
                <dd className="mt-0.5"><span className="inline-flex items-center gap-1 rounded-full text-[11px] font-semibold px-2 py-0.5 bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">{scheme.status}</span></dd>
              </div>
              {scheme.tags?.length > 0 && (
                <div>
                  <dt className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide mb-1.5">Tags</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {scheme.tags.map((t) => (
                      <span key={t} className="text-[11px] rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5">#{t}</span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <AdUnit type="rectangle" />
        </aside>
      </div>

      <div className="max-w-7xl mx-auto px-4 flex justify-center pb-8">
        <div className="w-full max-w-[300px]">
          <AdUnit type="rectangle" />
        </div>
      </div>
    </main>
  );
}
