import { Link } from "react-router-dom";

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-base text-soft">
      <ol className="flex flex-wrap gap-x-2">
        {items.map((it, i) => (
          <li key={it.label} className="flex gap-2">
            {i < items.length - 1 ? <Link to={it.to} className="link">{it.label}</Link> : <span aria-current="page">{it.label}</span>}
            {i < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
