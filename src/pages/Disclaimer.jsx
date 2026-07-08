import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function Disclaimer() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <SEO title="Disclaimer" canonical="/disclaimer" />

      <div className="space-y-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600 mb-3">Disclaimer</div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">Disclaimer</h1>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            Last Updated: 08 July 2026
          </p>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            SchemeBangla is an informational reference website for government schemes. We are not an official government agency, department, or application processing service.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">No Official Status</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The information provided on this site is for general awareness only. SchemeBangla does not represent, endorse, or guarantee any government scheme, program, or application process.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">Accuracy of Information</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We aim to keep scheme details updated, but we do not guarantee that all information is complete, accurate, or current. Government scheme information may change without notice.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Users must verify all eligibility, benefits, deadlines, required documents, portal URLs, and application procedures with official government sources before taking action.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">External Links</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              This website may link to official government portals and third-party sites. We are not responsible for the content, availability, or practices of those external websites.</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Use external links at your own risk and verify the destination before submitting any personal information.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">No Liability</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              SchemeBangla and its contributors will not be liable for any loss, damage, or inconvenience arising from use of the website, reliance on its content, or interaction with third-party links and advertisements.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">Contact</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              For questions or concerns about this disclaimer, contact us at <strong>hellosocialbuzzmedia@gmail.com</strong>.</p>
          </section>
        </div>
      </div>

      <div className="mt-8 text-sm text-slate-500">
        <Link to="/" className="text-orange-500 hover:underline">← Back to Home</Link>
      </div>
    </main>
  );
}
