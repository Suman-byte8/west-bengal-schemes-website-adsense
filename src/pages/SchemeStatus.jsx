import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import { siteReviewedAt, statusList } from "../data/schemes";
import { formatDate } from "../utils/date";

export default function SchemeStatus() {
  return (
    <div className="wrap py-8">
      <SEO title="Renamed, replaced or ended schemes" canonical="/scheme-status" description="What happened to Lakshmir Bhandar, Krishak Bandhu, Yuba Sathi, Duare Sarkar and other older West Bengal schemes." />
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Renamed or ended" }]} />
      <h1 className="mt-4 text-4xl">Renamed, replaced or ended</h1>
      <p className="mt-3 max-w-3xl text-lg">
        Many schemes changed after the new state government took office in May 2026. “Not confirmed” means we could not find current terms on {formatDate(siteReviewedAt)}. It does not mean the scheme has ended.
      </p>
      <dl className="mt-6 max-w-4xl border-t-2 border-ink">
        {statusList.map((x) => (
          <div key={x.name} className="grid gap-x-8 gap-y-1 border-b border-rule py-5 sm:grid-cols-[2fr_3fr]">
            <dt><span className="text-lg font-bold">{x.name}</span><span className="block text-base font-semibold text-leaf">{x.state}</span></dt>
            <dd>{x.note}{" "}
              {x.to && <Link className="link" to={x.to}>Current scheme</Link>}
              {x.url && <a className="link" href={x.url} target="_blank" rel="noopener noreferrer">Official site</a>}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 max-w-3xl">Know of an order that settles one of these? <Link className="link" to="/contact">Send us the link</Link>.</p>
    </div>
  );
}
