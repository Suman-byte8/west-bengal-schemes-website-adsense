import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import SearchBar from "../components/SearchBar";
import EligibilityForm from "../components/EligibilityForm";
import AdUnit from "../components/AdUnit";
import { categories, faqs, schemes, siteReviewedAt, updates } from "../data/schemes";
import { guides } from "../data/guides";
import { formatDate } from "../utils/date";
import { SITE } from "../utils/head";

const siteSchema = [
  { "@context": "https://schema.org", "@type": "WebSite", name: "Scheme Bangla", url: SITE },
  { "@context": "https://schema.org", "@type": "Organization", name: "Scheme Bangla", url: SITE, parentOrganization: { "@type": "Organization", name: "Social Buzz Media" } },
];

export default function Home() {
  return (
    <>
      <SEO canonical="/" schema={siteSchema} />

      <section className="bg-brand text-white">
        <div className="wrap grid gap-10 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <h1 className="text-[2.2rem] sm:text-5xl">West Bengal government schemes, explained plainly</h1>
            <p className="mt-4 max-w-xl text-lg text-white/90">
              What each scheme pays, who qualifies and where to apply. {schemes.length} schemes, compared with their sources on {formatDate(siteReviewedAt)}.
            </p>
            <div className="mt-6 max-w-xl"><SearchBar /></div>
            <p className="mt-4"><a href="#check" className="font-semibold text-sun underline underline-offset-4">Or check which schemes you can apply for</a></p>
            <p className="mt-4 text-base text-white/85">We are a private information site, not a government office.</p>
          </div>

          <div>
            <h2 className="text-xl">Changed in 2026</h2>
            <dl className="mt-3 border-t border-white/35">
              {[
                ["Lakshmir Bhandar", "Annapurna Yojana", "₹3,000 a month", "annapurna-yojana"],
                ["Krishak Bandhu", "Krishak Samman Nidhi", "₹4,000 or ₹6,000 a year", "mukhyamantri-krishak-samman-nidhi"],
                ["Yuba Sathi", "BHARSHA", "₹1,500 or ₹2,000 a month", "bharsha"],
                ["Kanyashree", "Kanyaratna", "Same portal, new name", "kanyashree-prakalpa"],
              ].map(([old, now, pays, slug]) => (
                <div key={slug} className="grid grid-cols-[2fr_3fr] gap-4 border-b border-white/35 py-3">
                  <dt className="text-white/80 line-through decoration-white/60">{old}</dt>
                  <dd>
                    <Link to={`/scheme/${slug}`} className="text-lg font-semibold text-sun hover:underline underline-offset-4">{now}</Link>
                    <span className="block text-base">{pays}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <EligibilityForm />

      <section className="wrap grid gap-12 py-8 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl">Recent changes</h2>
          <ul className="mt-5 border-t border-rule">
            {updates.slice(0, 5).map((u) => (
              <li key={u.date + u.title} className="border-b border-rule py-3">
                <Link to={u.to} className="font-semibold text-brand hover:underline">{u.title}</Link>
                <span className="block text-sm text-soft">{formatDate(u.date)}. {u.basis === "Notified" ? "Government notification" : u.basis === "Ongoing" ? "Ongoing requirement" : "News reports"}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4"><Link className="link" to="/updates">All changes and source checks</Link></p>
        </div>
        <div>
          <h2 className="text-3xl">Guides</h2>
          <ul className="mt-5 border-t border-rule">
            {guides.map((g) => (
              <li key={g.slug} className="border-b border-rule py-3">
                <Link to={`/guides/${g.slug}`} className="font-semibold text-brand hover:underline">{g.title}</Link>
                <span className="block text-base text-soft">{g.summary}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="wrap"><AdUnit /></div>

      <section className="mt-8 bg-tint">
        <div className="wrap py-12">
          <h2 className="text-3xl">Browse by subject</h2>
          <ul className="mt-5 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <li key={c.key} className="border-b border-[#bdd0e2]">
                <Link to={`/category/${encodeURIComponent(c.key)}`} className="flex min-h-12 items-center justify-between font-semibold hover:text-brand">
                  {c.key}<span className="font-normal text-soft">{schemes.filter((s) => s.category === c.key).length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-12">
        <h2 className="text-3xl">Common questions</h2>
        <div className="mt-5 grid gap-x-12 gap-y-7 md:grid-cols-2">
          {faqs.map((f) => (
            <div key={f.q}><h3 className="text-lg">{f.q}</h3><p className="mt-1 text-soft">{f.a}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
