import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function EditorialPolicy() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <SEO title="Editorial Policy" canonical="/editorial-policy" description="Our editorial policy outlines how Scheme Bangla researches, reviews, and updates public information about West Bengal schemes." />

      <div className="space-y-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600 mb-3">Editorial Policy</div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">How we create and review content</h1>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            Scheme Bangla publishes informative summaries of public welfare schemes to help readers understand what a scheme is, who it targets, and where to verify the latest details.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-slate-900">Content principles</h2>
            <ul className="list-disc list-inside space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>We prioritise clarity, usefulness, and public-interest value over keyword repetition.</li>
              <li>We avoid inventing facts, deadlines, benefits, or official links.</li>
              <li>We distinguish verified public information from unverified or changing details.</li>
              <li>We link to official sources wherever possible and encourage users to verify final information there.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-slate-900">Review and updates</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Scheme pages are reviewed regularly and updated when scheme status, deadlines, or portal information changes. Readers can contact us with corrections or supporting sources.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-slate-900">Corrections and feedback</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We welcome feedback and corrections. If you notice outdated information, a broken link, or a factual issue, please contact us with the page URL and a reliable reference.
            </p>
          </section>
        </div>
      </div>

      <div className="mt-8 text-sm text-slate-500 flex flex-wrap gap-4">
        <Link to="/contact" className="text-orange-500 hover:underline">Contact Us</Link>
        <Link to="/privacy-policy" className="text-orange-500 hover:underline">Privacy Policy</Link>
        <Link to="/" className="text-orange-500 hover:underline">← Back to Home</Link>
      </div>
    </main>
  );
}
