import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { schemes as allSchemes, categories, departments } from "../data/schemes";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [bookmarks, setBookmarks] = useLocalStorage("wb-bookmarks", []);

  const toggleBookmark = useCallback(
    (id) => {
      setBookmarks((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    },
    [setBookmarks]
  );

  const isBookmarked = useCallback(
    (id) => bookmarks.includes(id),
    [bookmarks]
  );

  const value = useMemo(
    () => ({
      bookmarks,
      toggleBookmark,
      isBookmarked,
      schemes: allSchemes,
      categories,
      departments,
    }),
    [bookmarks, toggleBookmark, isBookmarked]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
