import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function NotFound() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-20 text-center">
      <SEO title="Page Not Found" noindex />
      <div className="text-7xl mb-4">🏛️</div>
      <h1 className="font-display text-4xl font-extrabold text-slate-900 dark:text-white">
        404 · Page not found
      </h1>
      <p className="mt-3 text-slate-600 dark:text-slate-400">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-orange-500 to-red-500 text-white px-5 py-2.5 text-sm font-semibold shadow"
      >
        ← Back to Home
      </Link>
    </main>
  );
}
