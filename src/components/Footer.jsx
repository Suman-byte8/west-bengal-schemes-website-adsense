import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-16 bg-slate-900 text-slate-300">
      <div className="h-1 tricolor-bar" />
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 via-white to-green-600 flex items-center justify-center">
              <div className="absolute inset-1 rounded-full bg-slate-900 flex items-center justify-center text-orange-300 font-extrabold text-sm">WB</div>
            </div>
            <div>
              <div className="font-display font-bold text-white">WB Schemes Portal</div>
              <div className="text-xs text-slate-400">Govt. of West Bengal · 2026</div>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-400 leading-relaxed">
            An informational aggregator portal for all West Bengal Government welfare schemes. Always verify on official department websites before applying.
          </p>
          <div className="mt-5 flex gap-2">
            {["🐦", "📘", "📸", "▶️"].map((i, k) => (
              <a key={k} href="#" className="w-9 h-9 inline-flex items-center justify-center rounded-full bg-slate-800 hover:bg-orange-500 transition">{i}</a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-white text-sm mb-4 uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-orange-400">Home</Link></li>
            <li><Link to="/categories" className="hover:text-orange-400">Categories</Link></li>
            <li><Link to="/search" className="hover:text-orange-400">All Schemes</Link></li>
            <li><Link to="/bookmarks" className="hover:text-orange-400">My Bookmarks</Link></li>
            <li><a href="#faq" className="hover:text-orange-400">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white text-sm mb-4 uppercase tracking-wider">Useful Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="https://wb.gov.in" target="_blank" rel="noopener" className="hover:text-orange-400">Government of West Bengal</a></li>
            <li><a href="https://india.gov.in" target="_blank" rel="noopener" className="hover:text-orange-400">National Portal of India</a></li>
            <li><a href="https://ds.wb.gov.in" target="_blank" rel="noopener" className="hover:text-orange-400">Duare Sarkar</a></li>
            <li><a href="https://jaibangla.wb.gov.in" target="_blank" rel="noopener" className="hover:text-orange-400">Jai Bangla Pensions</a></li>
            <li><a href="https://wbeproc.gov.in" target="_blank" rel="noopener" className="hover:text-orange-400">e-Procurement WB</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-white text-sm mb-4 uppercase tracking-wider">Contact</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>📍 Social Buzz Media, 732101 - Malda, West Bengal</li>
            {/* <li>☎ Helpline: <span className="text-white font-semibold">1800-345-2244</span></li> */}
            <li>📧 hellosocialbuzzmedia@gmail.com</li>
            <li>🕘 Working Hours: Mon-Fri 10:00 AM - 5:30 PM</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>© 2026 WB Schemes Portal. Content sourced from public Government of West Bengal records.</div>
          <div className="flex gap-4">
            <Link to="/privacy-policy" className="hover:text-orange-400">Privacy Policy</Link>
            <Link to="/terms-of-use" className="hover:text-orange-400">Terms of Use</Link>
            <Link to="/disclaimer" className="hover:text-orange-400">Disclaimer</Link>
            <a href="/sitemap.xml" className="hover:text-orange-400">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
