import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import UpdatesTicker from "./UpdatesTicker";
import logo from "../assets/scheme_bangla_logo.webp";

const NAV = [
  { to: "/schemes", label: "All schemes" },
  { to: "/categories", label: "Categories" },
  { to: "/guides", label: "Guides" },
  { to: "/scheme-status", label: "Renamed or ended" },
  { to: "/bookmarks", label: "Saved" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { bookmarks } = useApp();
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  const cls = ({ isActive }) =>
    `flex min-h-11 items-center px-3 font-semibold ${isActive ? "text-brand underline decoration-sun decoration-[3px] underline-offset-8" : "text-ink hover:text-brand"}`;
  const links = NAV.map((n) => (
    <NavLink key={n.to} to={n.to} className={cls}>
      {n.label}{n.to === "/bookmarks" && bookmarks.length > 0 && ` (${bookmarks.length})`}
    </NavLink>
  ));

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-white">
      <a href="#main-content" className="sr-only focus:not-sr-only">Skip to content</a>
      <UpdatesTicker />
      <div className="wrap flex h-[72px] items-center justify-between">
        <Link to="/" aria-label="Scheme Bangla home">
          <img src={logo} alt="Scheme Bangla" width="214" height="48" className="h-12 w-[214px]" />
        </Link>
        <nav aria-label="Main" className="hidden lg:flex">{links}</nav>
        <button type="button" className="inline-flex h-11 w-11 items-center justify-center lg:hidden" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && <nav aria-label="Main" className="wrap grid border-t border-rule py-2 lg:hidden">{links}</nav>}
    </header>
  );
}
