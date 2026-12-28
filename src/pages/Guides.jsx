import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import { guides } from "../data/guides";
import { formatDate } from "../utils/date";

export default function Guides() {
  return (
    <div className="wrap py-8">
      <SEO title="Guides" canonical="/guides" description="Guides that compare West Bengal schemes, explain which can be combined, and help you avoid fake portals." />
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Guides" }]} />
      <h1 className="mt-4 text-4xl">Guides</h1>
      <ul className="mt-6 max-w-3xl border-t-2 border-ink">
        {guides.map((g) => (
          <li key={g.slug} className="border-b border-rule py-6">
            <h2 className="text-2xl"><Link className="text-brand hover:underline" to={`/guides/${g.slug}`}>{g.title}</Link></h2>
            <p className="mt-1">{g.summary}</p>
            <p className="mt-1 text-sm text-soft">Updated {formatDate(g.lastUpdated)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
