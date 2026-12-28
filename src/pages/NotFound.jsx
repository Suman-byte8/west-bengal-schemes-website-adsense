import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import SearchBar from "../components/SearchBar";

export default function NotFound() {
  return (
    <div className="wrap min-h-[50vh] py-14">
      <SEO title="Page not found" noindex />
      <h1 className="text-4xl">This page does not exist</h1>
      <p className="mt-3 max-w-2xl">The scheme may have been renamed. Search for it below, or look at the <Link className="link" to="/scheme-status">list of renamed and ended schemes</Link>.</p>
      <div className="mt-6 max-w-xl"><SearchBar /></div>
    </div>
  );
}
