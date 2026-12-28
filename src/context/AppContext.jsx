import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const KEY = "wb-bookmarks";
const AppContext = createContext(null);

export function AppProvider({ children }) {
  // Start empty so the first client render matches the prerendered HTML, then load saved items.
  const [bookmarks, setBookmarks] = useState([]);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY));
      if (Array.isArray(saved)) setBookmarks(saved);
    } catch { /* storage unavailable */ }
  }, []);

  const toggleBookmark = useCallback((id) => {
    setBookmarks((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ bookmarks, toggleBookmark, isBookmarked: (id) => bookmarks.includes(id) }), [bookmarks, toggleBookmark]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
