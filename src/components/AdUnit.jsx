import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const SLOTS = { inline: "6454039348", side: "8441908435" };

/**
 * One labelled AdSense unit.
 *  - inline: responsive, between sections of an article
 *  - side:   tall unit in the desktop sidebar
 * Place it only on pages with real content. Never on search, bookmarks, 404 or policy pages,
 * and never directly beside a button or link that people are about to press.
 */
export default function AdUnit({ type = "inline", className = "" }) {
  const { pathname } = useLocation();
  return <AdSlot key={pathname} type={type} className={className} />;
}

function AdSlot({ type, className }) {
  const ref = useRef(null);
  const asked = useRef(false);

  useEffect(() => {
    const el = ref.current;
    // Hidden units have no width. Asking for an ad there is an AdSense error.
    if (asked.current || !el || el.offsetWidth === 0) return;
    asked.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* blocked or not loaded: the page works without ads */
    }
  }, []);

  return (
    <aside className={`ad ad-${type} ${className}`} aria-label="Advertisement">
      <div className="ad-label">Advertisement</div>
      <ins
        ref={ref}
        className="adsbygoogle"
        data-ad-client="ca-pub-9104246397494831"
        data-ad-slot={SLOTS[type]}
        data-ad-format={type === "side" ? "vertical" : "auto"}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
