import { useScreenSize } from "../hooks/useScreenSize";
import { cn } from "../utils/cn";

/**
 * AdUnit Component - AdSense-ready ad placeholder
 *
 * Supported types (size key):
 *   billboard      -> 970x250  (desktop only)
 *   leaderboard    -> 970x90   (desktop only)
 *   leaderboardSm  -> 728x90   (desktop only)
 *   rectangle      -> 300x250  (desktop + mobile)
 *   mobileBanner   -> 300x50   (mobile only)
 *   halfPage       -> 300x600  (desktop only)
 *
 * Usage:
 *   <AdUnit type="billboard" />
 *
 * To enable real AdSense, replace the placeholder markup inside this
 * component with the Google AdSense <ins> snippet, e.g.:
 *
 *   // <ins className="adsbygoogle"
 *   //   style={{ display: "block" }}
 *   //   data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
 *   //   data-ad-slot="XXXXXXXXXX"
 *   //   data-ad-format="auto"
 *   //   data-full-width-responsive="true" />
 *   // {useEffect(() => { (window.adsbygoogle = window.adsbygoogle || []).push({}); }, [])}
 */
const AD_SPECS = {
  billboard:     { w: 970, h: 250, label: "Billboard Ad (970x250)" },
  leaderboard:   { w: 970, h: 90,  label: "Leaderboard Ad (970x90)" },
  leaderboardSm: { w: 728, h: 90,  label: "Leaderboard Ad (728x90)" },
  rectangle:     { w: 300, h: 250, label: "Medium Rectangle (300x250)" },
  mobileBanner:  { w: 300, h: 50,  label: "Mobile Banner (300x50)" },
  halfPage:      { w: 300, h: 600, label: "Half Page Ad (300x600)" },
};

export default function AdUnit({ type = "rectangle", className = "", showOn = "all" }) {
  const { isMobile, isTablet, isDesktop } = useScreenSize();
  const spec = AD_SPECS[type];
  if (!spec) return null;

  if (showOn === "desktop" && !isDesktop) return null;
  if (showOn === "tablet" && !isTablet) return null;
  if (showOn === "mobile" && !isMobile) return null;
  if (showOn === "tablet-desktop" && isMobile) return null;
  if (showOn === "mobile-tablet" && isDesktop) return null;

  if (showOn === "all") {
    // Responsive visibility rules defaults
    const desktopOnly = ["billboard", "leaderboard", "halfPage"];
    const mobileOnly = ["mobileBanner"];
    const notMobile = ["leaderboardSm"];

    if (desktopOnly.includes(type) && !isDesktop) return null;
    if (mobileOnly.includes(type) && !isMobile) return null;
    if (notMobile.includes(type) && isMobile) return null;
  }

  return (
    <div
      className={cn(
        "mx-auto flex items-center justify-center my-4",
        className
      )}
      aria-label="advertisement"
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-md border border-dashed",
          "border-slate-300 dark:border-slate-700",
          "bg-gradient-to-br from-slate-50 to-slate-100",
          "dark:from-slate-800/40 dark:to-slate-900/40"
        )}
        style={{ width: spec.w, maxWidth: "100%", height: spec.h }}
      >
        {/*
          === Replace this block with Google AdSense Code ===
          <ins className="adsbygoogle"
               style={{ display: "block" }}
               data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
               data-ad-slot="XXXXXXXXXX"
               data-ad-format="auto"
               data-full-width-responsive="true" />
        */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-3">
          <span className="text-[10px] tracking-[0.2em] uppercase text-slate-400 dark:text-slate-500">
            Advertisement
          </span>
          <span className="mt-1 text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
            {spec.label}
          </span>
        </div>
      </div>
    </div>
  );
}
