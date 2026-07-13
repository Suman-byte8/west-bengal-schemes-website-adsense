import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-16 bg-slate-900 text-slate-300">
      <div className="h-1 tricolor-bar" />
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full bg-linear-to-br from-orange-500 via-white to-green-600 flex items-center justify-center">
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
            <a
              href="https://www.facebook.com/profile.php?id=61591929744171"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 inline-flex items-center justify-center rounded-full bg-slate-800 hover:bg-orange-500 transition"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-slate-200">
                <path d="M22 12.07c0-5.52-4.48-10-10-10S2 6.55 2 12.07c0 4.99 3.66 9.12 8.44 9.88v-6.99h-2.54v-2.89h2.54V9.41c0-2.51 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.89h-2.34v6.99C18.34 21.19 22 17.06 22 12.07z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/schemebanglaofficial/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 inline-flex items-center justify-center rounded-full bg-slate-800 hover:bg-orange-500 transition"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-slate-200">
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm8.75 2.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm-4.25 1a5.25 5.25 0 1 1 0 10.5 5.25 5.25 0 0 1 0-10.5Zm0 1.5a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold text-white text-sm mb-4 uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-orange-400">Home</Link></li>
            <li><Link to="/categories" className="hover:text-orange-400">Categories</Link></li>
            <li><Link to="/search" className="hover:text-orange-400">All Schemes</Link></li>
            <li><Link to="/bookmarks" className="hover:text-orange-400">My Bookmarks</Link></li>
            <li><Link to="/about" className="hover:text-orange-400">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-orange-400">Contact Us</Link></li>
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
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex gap-2 items-start">
              <span className="mt-0.5 text-orange-400">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M12 2C6.48 2 2 5.58 2 10c0 3.51 2.38 6.54 5.73 7.53L8 22l3.2-1.72c.22.03.44.05.67.05 5.52 0 10-3.58 10-8s-4.48-8-10-8Zm0 13c-1.35 0-2.6-.44-3.63-1.18-.3-.21-.35-.64-.11-.93l.76-.88a.66.66 0 0 1 .94-.06C9.13 12.29 10.52 12.75 12 12.75c1.5 0 2.88-.47 3.99-1.35a.66.66 0 0 1 .96.08l.7.86c.24.29.18.72-.12.93A6.976 6.976 0 0 1 12 15Zm5-7.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
                </svg>
              </span>
              <span>Social Buzz Media, 732101 - Malda, West Bengal</span>
            </li>
            <li className="flex gap-2 items-start">
              <span className="mt-0.5 text-orange-400">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M20 4H4C2.9 4 2 4.9 2 6v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4.5-8 4.5-8-4.5V6l8 4.5L20 6v2.5Z" />
                </svg>
              </span>
              <span>
                <a href="mailto:hellosocialbuzzmedia@gmail.com" className="hover:text-orange-400">hellosocialbuzzmedia@gmail.com</a>
              </span>
            </li>
            <li className="flex gap-2 items-start">
              <span className="mt-0.5 text-orange-400">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M12 2a8 8 0 0 0-8 8c0 4.42 3.58 8 8 8s8-3.58 8-8a8 8 0 0 0-8-8Zm0 14.5c-1.88 0-3.63-.74-4.95-1.95A6.98 6.98 0 0 1 5.5 10 6.98 6.98 0 0 1 7.05 6.45C8.37 5.24 10.12 4.5 12 4.5s3.63.74 4.95 1.95A6.98 6.98 0 0 1 18.5 10c0 1.88-.74 3.63-1.95 4.95A6.98 6.98 0 0 1 12 16.5Z" />
                </svg>
              </span>
              <span>Working Hours: Mon-Fri 10:00 AM - 5:30 PM</span>
            </li>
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
            <Link to="/editorial-policy" className="hover:text-orange-400">Editorial Policy</Link>
            <Link to="/advertising-disclosure" className="hover:text-orange-400">Ads</Link>
            <a href="/sitemap.xml" className="hover:text-orange-400">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
