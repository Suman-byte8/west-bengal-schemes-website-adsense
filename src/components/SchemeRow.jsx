import { Link } from "react-router-dom";
import BookmarkButton from "./BookmarkButton";

/** A ledger row: what it pays, who it is for, and its status. */
export default function SchemeRow({ scheme }) {
  const updateTypes = scheme.currentUpdates?.length
    ? [...new Set(scheme.currentUpdates.map((u) => u.type))].slice(0, 2).join(" · ")
    : "";

  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 border-b border-rule py-5 md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,3fr)_auto] md:items-center">
      <div>
        <h3 className="text-lg">
          <Link to={`/scheme/${scheme.slug}`} className="text-brand hover:underline underline-offset-4">{scheme.name}</Link>
        </h3>
        {scheme.formerly && <p className="text-sm text-soft">Formerly {scheme.formerly}</p>}
        {scheme.bn && <p lang="bn" className="text-sm text-soft">{scheme.bn}</p>}
      </div>
      <p className="col-start-1 font-semibold md:col-start-auto">{scheme.amount}</p>
      <div className="col-start-1 text-base text-soft md:col-start-auto">
        {scheme.who}
        {scheme.status !== "Active" && <span className="block text-sm font-semibold text-leaf">{scheme.status}</span>}
        {updateTypes && <span className="block text-sm text-brand">Updates: {updateTypes}</span>}
      </div>
      <BookmarkButton id={scheme.id} name={scheme.name} className="col-start-2 row-start-1 md:col-start-auto md:row-start-auto" />
    </li>
  );
}
