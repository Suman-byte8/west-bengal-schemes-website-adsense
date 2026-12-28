import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SchemeDetails from "./pages/SchemeDetails";
import Schemes from "./pages/Schemes";
import Categories from "./pages/Categories";
import Guides from "./pages/Guides";
import GuideDetails from "./pages/GuideDetails";
import Updates from "./pages/Updates";
import SchemeStatus from "./pages/SchemeStatus";
import Bookmarks from "./pages/Bookmarks";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";
import Disclaimer from "./pages/Disclaimer";
import About from "./pages/About";
import Contact from "./pages/Contact";
import EditorialPolicy from "./pages/EditorialPolicy";
import AdvertisingDisclosure from "./pages/AdvertisingDisclosure";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

/** The router is supplied by main.jsx in the browser and entry-server.jsx at build time. */
export default function App() {
  return (
    <AppProvider>
      <ScrollToTop />
      <Header />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/scheme/:slug" element={<SchemeDetails />} />
          <Route path="/schemes" element={<Schemes />} />
          <Route path="/search" element={<Schemes search />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/category/:name" element={<Categories />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="/guides/:slug" element={<GuideDetails />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="/scheme-status" element={<SchemeStatus />} />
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
      </main>
      <Footer />
    </AppProvider>
  );
}
