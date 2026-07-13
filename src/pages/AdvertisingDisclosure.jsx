import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function AdvertisingDisclosure() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <SEO title="Advertising Disclosure" canonical="/advertising-disclosure" description="Learn how Scheme Bangla uses advertising and how ads support the site." />

      <div className="space-y-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600 mb-3">Advertising Disclosure</div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">How advertising is used on this site</h1>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            Scheme Bangla may display advertisements through Google AdSense and similar services to help support the operation of the website and keep public information accessible.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-4">
          <p className="text-sm text-slate-600 leading-relaxed">
            The presence of advertising does not change the editorial purpose of the site. We aim to maintain clear separation between helpful public information and promotional content.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Ads may appear on some pages, but they do not replace the main informational content. We do not guarantee the quality, accuracy, or suitability of third-party advertisements or offers shown on the website.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            If you have questions about advertising, contact us through the contact page.
          </p>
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
