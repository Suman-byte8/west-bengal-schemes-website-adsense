import { useSearchParams } from "react-router-dom";
import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import SearchBar from "../components/SearchBar";
import SchemeRow from "../components/SchemeRow";
import { audiences, categories, schemes, statusList } from "../data/schemes";
import { Link } from "react-router-dom";

const MODES = [["Online", "Online"], ["Offline", "On paper or in person"]];
const normalize = (str) => str.toLowerCase().replace(/\baadhar\b/g, "aadhaar").replace(/\bekyc\b/g, "e-kyc");
const text = (s) => normalize([
  s.name, s.formerly, s.bn, s.shortDescription, s.category, s.department, s.who, ...s.tags,
  ...(s.currentUpdates || []).flatMap((u) => [u.type, u.title, u.detail]),
].filter(Boolean).join(" "));

/** /schemes is the indexable A to Z list. /search is the same list with filters, kept out of search engines. */
export default function Schemes({ search = false }) {
  const [params, setParams] = useSearchParams();
  const get = (k) => (search ? params.get(k) || "" : "");
  const q = get("q"), who = get("for"), cat = get("category"), mode = get("mode");
  const words = normalize(q).split(/\s+/).filter(Boolean);

  const results = schemes
    .filter((s) => words.every((w) => text(s).includes(w)))
    .filter((s) => !who || s.audience.includes(who))
    .filter((s) => !cat || s.category === cat)
    .filter((s) => !mode || s.applicationMode === mode || s.applicationMode === "Both")
    .sort((a, b) => a.name.localeCompare(b.name));
  const older = words.length ? statusList.filter((x) => words.every((w) => x.name.toLowerCase().includes(w))) : [];

  const set = (k, v) => { const p = new URLSearchParams(params); v ? p.set(k, v) : p.delete(k); setParams(p, { replace: true }); };
  const select = (k, label, value, options) => (
    <label className="block text-base font-semibold" htmlFor={`f-${k}`}>{label}
      <select id={`f-${k}`} className="field mt-1 font-normal" value={value} onChange={(e) => set(k, e.target.value)}>
        <option value="">Any</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );

  return (
    <div className="wrap py-8">
      <SEO title={search ? "Search schemes" : "All West Bengal schemes, A to Z"} canonical={search ? "/search" : "/schemes"} noindex={search}
        description={`${schemes.length} West Bengal and central government schemes with the amount, who qualifies and current status.`} />
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: search ? "Search" : "All schemes" }]} />
      <h1 className="mt-4 text-4xl">{search ? (q ? `Results for “${q}”` : "Search schemes") : "All schemes, A to Z"}</h1>
      <div className="mt-5 max-w-2xl"><SearchBar initial={q} /></div>
      {search ? (
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {select("for", "For", who, audiences.map((a) => [a.key, a.label]))}
          {select("category", "Subject", cat, categories.map((c) => [c.key, c.key]))}
          {select("mode", "How to apply", mode, MODES)}
        </div>
      ) : <p className="mt-4"><Link className="link" to="/search">Filter by person, subject or how to apply</Link></p>}

      <p className="mt-6 text-soft" role="status">{results.length} {results.length === 1 ? "scheme" : "schemes"}</p>
      {older.length > 0 && (
        <ul className="mt-3 bg-[#fff4d6] p-4">{older.map((x) => <li key={x.name}><strong>{x.name}: </strong>{x.note} {x.to && <Link className="link" to={x.to}>Read the current page</Link>}</li>)}</ul>
      )}
      {results.length > 0
        ? <ul className="mt-3 border-t-2 border-ink">{results.map((s) => <SchemeRow key={s.id} scheme={s} />)}</ul>
        : <p className="mt-6">No scheme matches. Try fewer words, or <Link className="link" to="/schemes">see all schemes</Link>.</p>}
    </div>
  );
}
