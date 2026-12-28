import { Link, useParams } from "react-router-dom";
import SEO from "../components/SEO";
import Breadcrumbs from "../components/Breadcrumbs";
import SchemeRow from "../components/SchemeRow";
import AdUnit from "../components/AdUnit";
import NotFound from "./NotFound";
import { categories, schemes } from "../data/schemes";
import { breadcrumbSchema } from "../utils/head";

export default function Categories() {
  const { name } = useParams();
  if (!name) {
    return (
      <div className="wrap py-8">
        <SEO title="Schemes by subject" canonical="/categories" description="Browse West Bengal schemes by subject: women, farming, work, study, health, pensions, housing, food, business and more." />
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Categories" }]} />
        <h1 className="mt-4 text-4xl">Schemes by subject</h1>
        <ul className="mt-6 grid gap-x-12 border-t-2 border-ink md:grid-cols-2">
          {categories.map((c) => (
            <li key={c.key} className="border-b border-rule py-5">
              <h2 className="text-xl"><Link className="text-brand hover:underline" to={`/category/${encodeURIComponent(c.key)}`}>{c.key}</Link></h2>
              <p className="mt-1 text-soft">{c.intro}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const cat = categories.find((c) => c.key === name);
  if (!cat) return <NotFound />;
  const items = schemes.filter((s) => s.category === cat.key);
  const path = `/category/${encodeURIComponent(cat.key)}`;
  const crumbs = [{ label: "Home", to: "/" }, { label: "Categories", to: "/categories" }, { label: cat.key, to: path }];
  return (
    <div className="wrap py-8">
      <SEO title={`${cat.key}: West Bengal schemes`} canonical={path} description={cat.intro} schema={breadcrumbSchema(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-4 text-4xl">{cat.key}</h1>
      <p className="mt-3 max-w-3xl text-lg">{cat.intro}</p>
      <ul className="mt-6 border-t-2 border-ink">{items.map((s) => <SchemeRow key={s.id} scheme={s} />)}</ul>
      {items.length >= 4 && <AdUnit />}
      <p className="mt-8"><Link className="link" to="/categories">All subjects</Link></p>
    </div>
  );
}
