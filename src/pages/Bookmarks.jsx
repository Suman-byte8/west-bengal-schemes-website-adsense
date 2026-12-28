import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import SEO from "../components/SEO";
import SchemeRow from "../components/SchemeRow";
import { schemes } from "../data/schemes";

export default function Bookmarks() {
  const { bookmarks } = useApp();
  const items = schemes.filter((s) => bookmarks.includes(s.id));
  return (
    <div className="wrap min-h-[50vh] py-10">
      <SEO title="Saved schemes" canonical="/bookmarks" noindex />
      <h1 className="text-4xl">Saved schemes</h1>
      <p className="mt-2 text-soft">Saved in this browser only.</p>
      {items.length > 0
        ? <ul className="mt-6 border-t-2 border-ink">{items.map((s) => <SchemeRow key={s.id} scheme={s} />)}</ul>
        : <p className="mt-6">Nothing saved yet. Press the bookmark beside any scheme to keep it here. <Link className="link" to="/schemes">See all schemes</Link></p>}
    </div>
  );
}
