import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import { Building2, ShieldCheck } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Hero() {
  const { schemes, categories } = useApp();
  const stats = [
    { label: "Active Schemes", value: schemes.filter((s) => s.status === "Active").length + "+" },
    { label: "Categories", value: categories.length },
    { label: "Departments", value: "14+" },
    { label: "Beneficiaries", value: "10 Cr+" },
  ];
  const popularTags = ["Lakshmir Bhandar", "Kanyashree", "Krishak Bandhu", "Swasthya Sathi", "Banglar Bari"];

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Decorative shapes */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-slate-100 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-slate-100 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 py-10 md:py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left */}
          <div className="text-center lg:text-left animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Government of West Bengal · Updated 2026
            </span>
            <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-slate-900 dark:text-white">
              All West Bengal Govt.
              <span className="block text-slate-700">
                Schemes in One Place
              </span>
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0">
              Discover, compare and apply for over <strong>{schemes.length}+ welfare schemes</strong> across
              agriculture, education, healthcare, women welfare, housing and more.
            </p>

            <div className="mt-6 max-w-2xl">
              <SearchBar />
            </div>

            <div className="mt-4 flex flex-wrap gap-2 justify-center lg:justify-start">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 pt-1">Popular:</span>
              {popularTags.map((t) => (
                <Link
                  key={t}
                  to={`/search?q=${encodeURIComponent(t)}`}
                  className="text-xs rounded-full px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-orange-400 hover:text-orange-600 transition"
                >
                  {t}
                </Link>
              ))}
            </div>
          </div>

          {/* Right - stats card */}
          <div className="relative animate-fade-up">
            <div className="relative rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8">
              <div className="absolute -top-4 left-6 inline-flex items-center gap-2 rounded-full bg-slate-800 text-white text-xs font-bold px-3 py-1 shadow">
                <Building2 className="w-3.5 h-3.5" /> At a glance
              </div>
              <h2 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-5">
                Portal Statistics
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-white border border-slate-200 p-4">
                    <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-800">
                      {s.value}
                    </div>
                    <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-3 rounded-xl bg-emerald-50 border border-emerald-200 p-3">
                <div className="text-emerald-600"><ShieldCheck className="w-6 h-6" /></div>
                <div className="text-xs sm:text-sm font-medium text-emerald-900">
                  100% genuine schemes, sourced from official Government of West Bengal sources.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
