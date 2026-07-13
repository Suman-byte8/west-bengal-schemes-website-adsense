import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function About() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <SEO title="About Us" canonical="/about" description="Learn what Scheme Bangla does, who it serves, and how it gathers and reviews public information about West Bengal government schemes." />

      <div className="space-y-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600 mb-3">About Us</div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">About Scheme Bangla</h1>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            Scheme Bangla is a public-interest information portal focused on West Bengal government welfare schemes. We gather and present scheme-related information in a simple, searchable format so residents can understand the categories, eligibility, documents, and official sources involved.
          </p>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            Our aim is to make public scheme information easier to discover, compare, and verify without overwhelming readers with scattered links or duplicated content.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-slate-900">Who this website serves</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The portal is designed for students, job seekers, farmers, women, senior citizens, small businesses, and families who want a clearer overview of welfare and development schemes available in West Bengal.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Visitors can browse by category, search by keyword, compare schemes, and save useful options for later review.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-slate-900">What we publish</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We publish structured summaries of publicly available information about government schemes, including overview, category, department, benefits, eligibility, deadlines, required documents, and application links when such information is available from official sources.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              We do not process applications or claim to be an official government department. Every scheme page clearly points users back to official portals for final verification.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-slate-900">How we research and review information</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our editorial process focuses on clarity, consistency, and source transparency. We review publicly available government information and keep our summaries updated when changes are identified.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              When a scheme detail changes, we update the relevant page and note the revision date wherever possible. We also encourage readers to report possible inaccuracies through our contact page.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-slate-900">Who operates this website</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Scheme Bangla is operated by Social Buzz Media, which manages the public-facing information portal and its editorial and technical publishing workflow.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              The site is maintained as an informational reference service and is not an official government service or application platform.
            </p>
          </section>
        </div>
      </div>

      <div className="mt-8 text-sm text-slate-500 flex flex-wrap gap-4">
        <Link to="/contact" className="text-orange-500 hover:underline">Contact Us</Link>
        <Link to="/editorial-policy" className="text-orange-500 hover:underline">Editorial Policy</Link>
        <Link to="/" className="text-orange-500 hover:underline">← Back to Home</Link>
      </div>
    </main>
  );
}
