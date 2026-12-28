import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import { updates } from "../data/schemes";
import status from "../data/source-status.json";
import { formatDate } from "../utils/date";

export default function Updates() {
  return (
    <div className="wrap py-8">
      <SEO title="Updates and source checks" canonical="/updates" description="Dated changes to West Bengal schemes, and the result of our latest check of official scheme portals." />
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Updates" }]} />
      <h1 className="mt-4 text-4xl">Updates and source checks</h1>

      <h2 className="mt-8 text-2xl">Scheme changes</h2>
      <ul className="mt-4 max-w-3xl border-t-2 border-ink">
        {updates.map((u) => (
          <li key={u.date + u.title} className="grid gap-x-6 border-b border-rule py-4 sm:grid-cols-[11rem_1fr]">
            <span className="text-soft">{formatDate(u.date)}</span>
            <span><Link className="font-semibold text-brand hover:underline" to={u.to}>{u.title}</Link>
              <span className="block text-sm text-soft">{u.basis === "Notified" ? "From a government notification" : "From news reports"}</span></span>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-2xl">Automatic check of official portals</h2>
      <p className="mt-3 max-w-3xl">
        A program reads these government pages and compares them with its previous copy. A change there tells our editors to re-read the scheme; it does not rewrite our pages by itself.
        The last check finished on {formatDate(status.checkedAt)}.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full max-w-3xl text-left">
          <thead><tr className="border-b-2 border-ink"><th className="py-2 pr-4">Source</th><th className="py-2 pr-4">Last read</th><th className="py-2">Last change noticed</th></tr></thead>
          <tbody>
            {status.sources.map((s) => (
              <tr key={s.id} className="border-b border-rule">
                <td className="py-3 pr-4"><a className="link" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></td>
                <td className="py-3 pr-4">{s.lastRead ? formatDate(s.lastRead) : "Could not be read"}</td>
                <td className="py-3">{s.lastChanged ? formatDate(s.lastChanged) : "None yet"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
