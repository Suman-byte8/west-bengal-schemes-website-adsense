import { Link, useParams } from "react-router-dom";
import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import BookmarkButton from "../components/BookmarkButton";
import SchemeRow from "../components/SchemeRow";
import AdUnit from "../components/AdUnit";
import NotFound from "./NotFound";
import { schemes } from "../data/schemes";
import { guides } from "../data/guides";
import { formatDate } from "../utils/date";
import { breadcrumbSchema, SITE } from "../utils/head";

const Bullets = ({ items }) => (
  <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-leaf">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

export default function SchemeDetails() {
  const { slug } = useParams();
  const s = schemes.find((x) => x.slug === slug);
  if (!s) return <NotFound />;

  const crumbs = [{ label: "Home", to: "/" }, { label: s.category, to: `/category/${encodeURIComponent(s.category)}` }, { label: s.name, to: `/scheme/${s.slug}` }];
  const related = schemes.filter((x) => x.id !== s.id && x.category === s.category).slice(0, 4);
  const reading = guides.filter((g) => g.related.includes(s.slug));
  const article = {
    "@context": "https://schema.org", "@type": "Article", headline: s.name, description: s.shortDescription, dateModified: s.lastUpdated,
    mainEntityOfPage: `${SITE}/scheme/${s.slug}`,
    author: { "@type": "Organization", name: "Scheme Bangla", url: SITE },
    publisher: { "@type": "Organization", name: "Scheme Bangla", url: SITE },
  };

  return (
    <>
      <SEO
        title={`${s.name}${s.formerly ? ` (formerly ${s.formerly})` : ""}: amount, eligibility, how to apply`}
        description={s.shortDescription} canonical={`/scheme/${s.slug}`} type="article" schema={[article, breadcrumbSchema(crumbs)]}
      />
      <div className="bg-tint">
        <div className="wrap py-8">
          <Breadcrumbs items={crumbs} />
          <div className="mt-4 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-[2.1rem] sm:text-5xl">{s.name}</h1>
              <p className="mt-2 text-lg text-soft">
                <span lang="bn">{s.bn}</span>{s.formerly && <span> · formerly {s.formerly}</span>}
              </p>
            </div>
            <BookmarkButton id={s.id} name={s.name} className="bg-white" />
          </div>
          <p className="mt-4 max-w-3xl text-lg">{s.shortDescription}</p>
          <dl className="mt-6 grid gap-x-8 gap-y-4 border-t border-[#bdd0e2] pt-5 sm:grid-cols-2 lg:grid-cols-4">
            {[["What you get", s.amount], ["Who it is for", s.who], ["Status", s.status], ["Apply", s.applicationMode === "Both" ? "Online or on paper" : s.applicationMode === "Offline" ? "On paper or in person" : s.applicationMode]].map(([k, v]) => (
              <div key={k}><dt className="text-base text-soft">{k}</dt><dd className="text-lg font-semibold leading-snug">{v}</dd></div>
            ))}
          </dl>
        </div>
      </div>

      <div className="wrap grid gap-12 py-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="min-w-0 max-w-[72ch] space-y-10">
          {s.currentUpdates?.length > 0 && (
            <section id="current-updates" className="border-l-4 border-brand bg-tint p-5">
              <h2 className="text-2xl">Current updates</h2>
              <p className="mt-1 text-sm text-soft">Key checks and recent changes to keep in mind before you apply or expect a payout.</p>
              <ul className="mt-4 space-y-4">
                {s.currentUpdates.map((u) => (
                  <li key={u.title} className="border-t border-[#bdd0e2] pt-3 first:border-t-0 first:pt-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-xs font-bold uppercase tracking-wide text-leaf">{u.type}</span>
                      {u.date && <span className="text-sm text-soft">{formatDate(u.date)}</span>}
                    </div>
                    <h3 className="mt-1 text-lg">{u.title}</h3>
                    <p className="mt-1 text-base">{u.detail}</p>
                    {u.link && (
                      <p className="mt-1 text-base">
                        <a className="link font-semibold" href={u.link.url} target="_blank" rel="noopener noreferrer">{u.link.label}</a>
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section>
            <h2 className="text-2xl">How it works</h2>
            {s.about.map((p) => <p key={p} className="mt-3">{p}</p>)}
          </section>
          <section><h2 className="text-2xl">What you get</h2><Bullets items={s.benefits} /></section>
          <section><h2 className="text-2xl">Who can apply</h2><Bullets items={s.eligibility} /></section>

          <AdUnit />

          <section><h2 className="text-2xl">Documents</h2><Bullets items={s.documents} /></section>
          <section>
            <h2 className="text-2xl">How to apply</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 marker:font-semibold marker:text-leaf">{s.steps.map((t) => <li key={t}>{t}</li>)}</ol>
            {s.watchOut && <p className="mt-5 bg-[#fff4d6] p-4"><strong>Take care: </strong>{s.watchOut}</p>}
            <p className="mt-6 flex flex-wrap gap-3">
              <a className="btn" href={s.applicationLink} target="_blank" rel="noopener noreferrer">Open the official site</a>
              {s.officialWebsite !== s.applicationLink && <a className="btn btn-line" href={s.officialWebsite} target="_blank" rel="noopener noreferrer">Official information</a>}
            </p>
          </section>

          <section className="border-t border-rule pt-6">
            <h2 className="text-2xl">Where this information comes from</h2>
            <p className="mt-3">
              {s.basis === "official"
                ? "The main facts on this page come from government sources. Where we rely on news reports, the text says so."
                : "The main facts on this page come from news reports or published guides. We did not find a public government order, so confirm them at the office before you act."}
              {" "}Last compared with its sources on {formatDate(s.lastUpdated)}.
            </p>
            <ul className="mt-3 space-y-2">{s.sources.map((x) => <li key={x.url}><a className="link" href={x.url} target="_blank" rel="noopener noreferrer">{x.label}</a></li>)}</ul>
            <p className="mt-4 text-base text-soft">Run by: {s.department}. Found a mistake? <Link className="link" to="/contact">Tell us</Link>.</p>
          </section>
        </article>

        <aside className="hidden lg:block"><div className="sticky top-32"><AdUnit type="side" className="mt-0" /></div></aside>
      </div>

      {(related.length > 0 || reading.length > 0) && (
        <section className="wrap">
          <h2 className="text-2xl">Read next</h2>
          {reading.length > 0 && <ul className="mt-3 space-y-2">{reading.map((g) => <li key={g.slug}><Link className="link font-semibold" to={`/guides/${g.slug}`}>{g.title}</Link></li>)}</ul>}
          <ul className="mt-5 border-t-2 border-ink">{related.map((r) => <SchemeRow key={r.id} scheme={r} />)}</ul>
        </section>
      )}
    </>
  );
}
