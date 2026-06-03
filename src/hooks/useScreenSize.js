import { useEffect, useState } from "react";

/**
 * useScreenSize - returns the current screen width category and width number.
 * Categories:
 *   mobile  : < 768px
 *   tablet  : 768px - 1023px
 *   desktop : >= 1024px
 */
export function useScreenSize() {
  const getInfo = () => {
    if (typeof window === "undefined") {
      return { width: 1280, isMobile: false, isTablet: false, isDesktop: true };
    }
    const w = window.innerWidth;
    return {
      width: w,
      isMobile: w < 768,
      isTablet: w >= 768 && w < 1024,
      isDesktop: w >= 1024,
    };
  };

  const [size, setSize] = useState(getInfo);

  useEffect(() => {
    let frame = 0;
    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setSize(getInfo()));
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return size;
}
