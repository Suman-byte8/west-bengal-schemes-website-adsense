import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Mail, Phone, BellRing, Menu, X } from "lucide-react";

import { useApp } from "../context/AppContext";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/categories", label: "Categories" },
  { to: "/search", label: "All Schemes" },
  { to: "/bookmarks", label: "My Bookmarks" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { bookmarks } = useApp();

  const linkCls = ({ isActive }) =>
    "px-3 py-2 text-sm font-semibold rounded-md transition " +
    (isActive
      ? "text-orange-600 bg-orange-50 dark:bg-orange-500/10 dark:text-orange-400"
      : "text-slate-700 dark:text-slate-200 hover:text-orange-600 hover:bg-slate-50 dark:hover:bg-slate-800");

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="h-1 bg-slate-200" />
      {/* Top utility strip */}
      <div className="hidden md:block bg-slate-900 dark:bg-black text-slate-300 text-xs">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-8">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> hellosocialbuzzmedia@gmail.com</span>
            {/* <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" /> Helpline: 1800-345-2244</span> */}
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-orange-400">Skip to Content</a>
            <a href="#" className="hover:text-orange-400">A-</a>
            <a href="#" className="hover:text-orange-400">A</a>
            <a href="#" className="hover:text-orange-400">A+</a>
            <a href="#" className="hover:text-orange-400">বাংলা</a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-3">
          <div className="relative w-11 h-11 rounded-full bg-slate-200 flex items-center justify-center shadow-sm">
            <div className="absolute inset-1 rounded-full bg-white flex items-center justify-center">
              <span className="text-slate-800 font-extrabold text-lg">WB</span>
            </div>
          </div>
          <div className="leading-tight">
            <div className="font-display font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">
              WB Schemes Portal
            </div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Govt. of West Bengal · 2026
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={linkCls} end={n.to === "/"}>
              {n.label}
              {n.to === "/bookmarks" && bookmarks.length > 0 && (
                <span className="ml-1.5 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-slate-800 text-white text-[10px] font-bold">
                  {bookmarks.length}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
          >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <nav className="flex flex-col p-3 gap-1">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                onClick={() => setOpen(false)}
                className={linkCls}
              >
                {n.label}
                {n.to === "/bookmarks" && bookmarks.length > 0 && (
                  <span className="ml-2 text-orange-600">({bookmarks.length})</span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
      )}

      {/* Marquee */}
      <div className="bg-slate-50 border-t border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center px-4 h-9">
          <span className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-slate-800 text-white text-[10px] font-bold px-2.5 py-0.5 mr-3">
            <BellRing className="w-3 h-3" /> LIVE
          </span>
          <div className="relative flex-1 overflow-hidden whitespace-nowrap">
            <div className="inline-flex animate-marquee gap-12 text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium">
              {[1, 2].map((k) => (
                <span key={k} className="inline-flex gap-12">
                  <span>📢 Duare Sarkar 9th Round begins April 2026</span>
                  <span>💰 Lakshmir Bhandar instalment credited to 2.1 crore beneficiaries</span>
                  <span>🎓 SVMCM Scholarship 2026-27 portal now open</span>
                  <span>🌾 Krishak Bandhu Rabi disbursement live</span>
                  <span>🏥 500+ new hospitals empanelled under Swasthya Sathi</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
