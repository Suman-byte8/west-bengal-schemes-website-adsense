import { Fragment } from "react";
import { useParams } from "react-router-dom";
import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import AdUnit from "../components/AdUnit";
import SchemeRow from "../components/SchemeRow";
import NotFound from "./NotFound";
import { guides } from "../data/guides";
import { schemes } from "../data/schemes";
import { formatDate } from "../utils/date";
import { breadcrumbSchema, SITE } from "../utils/head";

export default function GuideDetails() {
  const { slug } = useParams();
  const g = guides.find((x) => x.slug === slug);
  if (!g) return <NotFound />;
  const path = `/guides/${g.slug}`;
  const crumbs = [{ label: "Home", to: "/" }, { label: "Guides", to: "/guides" }, { label: g.title, to: path }];
  const org = { "@type": "Organization", name: "Scheme Bangla", url: SITE };
  const middle = Math.floor(g.sections.length / 2);

  return (
    <div className="wrap py-8">
      <SEO title={g.title} description={g.summary} canonical={path} type="article"
        schema={[{ "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.summary, dateModified: g.lastUpdated, author: org, publisher: org, mainEntityOfPage: SITE + path }, breadcrumbSchema(crumbs)]} />
      <Breadcrumbs items={crumbs} />
      <div className="mt-6 grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="prose min-w-0">
          <h1>{g.title}</h1>
          <p className="text-soft">By Scheme Bangla. Updated {formatDate(g.lastUpdated)}.</p>
          {g.sections.map((s, i) => (
            <Fragment key={s.h || i}>
              {i === middle && <AdUnit />}
              <section>
                {s.h && <h2>{s.h}</h2>}
                {s.p?.map((t) => <p key={t}>{t}</p>)}
                {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
                {s.table && (
                  <div className="overflow-x-auto"><table>
                    <thead><tr>{s.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                    <tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
                  </table></div>
                )}
              </section>
            </Fragment>
          ))}
        </article>
        <aside className="hidden lg:block"><div className="sticky top-24"><AdUnit type="side" className="mt-0" /></div></aside>
      </div>
      <h2 className="mt-12 text-2xl">Schemes in this guide</h2>
      <ul className="mt-4 border-t-2 border-ink">{g.related.map((r) => schemes.find((s) => s.slug === r)).filter(Boolean).map((s) => <SchemeRow key={s.id} scheme={s} />)}</ul>
    </div>
  );
}
