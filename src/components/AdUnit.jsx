import { useEffect } from "react";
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
 */
const AD_SPECS = {
  billboard:     { w: 970, h: 250, label: "Billboard Ad (970x250)", slot: "9122344950" },
  leaderboard:   { w: 970, h: 90,  label: "Leaderboard Ad (970x90)", slot: "9810830425" },
  leaderboardSm: { w: 728, h: 90,  label: "Leaderboard Ad (728x90)", slot: "3985834277" },
  rectangle:     { w: 300, h: 250, label: "Medium Rectangle (300x250)", slot: "6454039348" },
  mobileBanner:  { w: 300, h: 50,  label: "Mobile Banner (300x50)", slot: "5873631013" },
  halfPage:      { w: 300, h: 600, label: "Half Page Ad (300x600)", slot: "8441908435" },
};

export default function AdUnit({ type = "rectangle", className = "", showOn = "all" }) {
  const { isMobile, isTablet, isDesktop } = useScreenSize();
  const spec = AD_SPECS[type];

  useEffect(() => {
    if (!spec || typeof window === "undefined") return;

    const path = window.location.pathname;
    const allowedPages = ["/", "/categories", "/search"];
    const isAllowed = allowedPages.includes(path) || path.startsWith("/scheme/") || path.startsWith("/category/");

    if (!isAllowed) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error("AdSense error", err);
    }
  }, [spec]);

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
        className="relative overflow-hidden"
        style={{ width: spec.w, maxWidth: "100%", height: spec.h }}
      >
        <ins
          className="adsbygoogle"
          style={{ display: "inline-block", width: spec.w, height: spec.h }}
          data-ad-client="ca-pub-9104246397494831"
          data-ad-slot={spec.slot}
        />
      </div>
    </div>
  );
}
