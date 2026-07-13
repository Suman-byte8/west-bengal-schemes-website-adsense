import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function Contact() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <SEO title="Contact Us" canonical="/contact" description="Contact Scheme Bangla for corrections, feedback, or general questions about West Bengal schemes information." />

      <div className="space-y-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600 mb-3">Contact Us</div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">Get in touch</h1>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            Use the contact details below for feedback, corrections, content concerns, advertising questions, or general enquiries related to Scheme Bangla.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">Contact details</h2>
            <ul className="space-y-3 text-sm text-slate-600">
              <li><strong>Email:</strong> hellosocialbuzzmedia@gmail.com</li>
              <li><strong>Location:</strong> Malda, West Bengal, India</li>
              <li><strong>Response time:</strong> We aim to review enquiries as promptly as possible.</li>
            </ul>
            <p className="text-sm text-slate-600 leading-relaxed">
              Please include the page URL, a short description of the issue, and any source you believe should be referenced when reporting outdated or incorrect scheme information.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">What to send</h2>
            <ul className="list-disc list-inside space-y-2 text-sm text-slate-600 leading-relaxed">
              <li>Scheme name or page link</li>
              <li>Suggested correction or update</li>
              <li>Official source or reference link</li>
              <li>Your contact email for follow-up</li>
            </ul>
            <p className="text-sm text-slate-600 leading-relaxed">
              We do not process official scheme applications. For application support, please use the relevant official government portal.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 text-sm text-slate-500 flex flex-wrap gap-4">
        <Link to="/about" className="text-orange-500 hover:underline">About Us</Link>
        <Link to="/privacy-policy" className="text-orange-500 hover:underline">Privacy Policy</Link>
        <Link to="/" className="text-orange-500 hover:underline">← Back to Home</Link>
      </div>
    </main>
  );
}
