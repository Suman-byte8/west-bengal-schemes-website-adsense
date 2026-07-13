import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AppProvider } from "./context/AppContext";
import Header from "./components/Header";
import Footer from "./components/Footer";

const Home = lazy(() => import("./pages/Home.jsx"));
const SchemeDetails = lazy(() => import("./pages/SchemeDetails.jsx"));
const SearchResults = lazy(() => import("./pages/SearchResults.jsx"));
const Categories = lazy(() => import("./pages/Categories.jsx"));
const Bookmarks = lazy(() => import("./pages/Bookmarks.jsx"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy.jsx"));
const TermsOfUse = lazy(() => import("./pages/TermsOfUse.jsx"));
const Disclaimer = lazy(() => import("./pages/Disclaimer.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const EditorialPolicy = lazy(() => import("./pages/EditorialPolicy.jsx"));
const AdvertisingDisclosure = lazy(() => import("./pages/AdvertisingDisclosure.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-orange-500/30 border-t-orange-500 animate-spin" />
        <div className="text-sm text-slate-500">Loading…</div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <AppProvider>
        <BrowserRouter>
          <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
          <Header />
          <div id="main-content" className="flex-1">
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/scheme/:slug" element={<SchemeDetails />} />
                <Route path="/search" element={<SearchResults />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/category/:name" element={<Categories />} />
                <Route path="/bookmarks" element={<Bookmarks />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms-of-use" element={<TermsOfUse />} />
                <Route path="/disclaimer" element={<Disclaimer />} />
                <Route path="/editorial-policy" element={<EditorialPolicy />} />
                <Route path="/advertising-disclosure" element={<AdvertisingDisclosure />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
          <Footer />
        </div>
        </BrowserRouter>
      </AppProvider>
    </HelmetProvider>
  );
}
