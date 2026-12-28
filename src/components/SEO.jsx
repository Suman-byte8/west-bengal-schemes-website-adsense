import { useEffect } from "react";
import { buildHead, headCollector } from "../utils/head";

/** Sets title, meta and structured data. The build script reads the same values for the static HTML. */
export default function SEO(props) {
  const head = buildHead(props);
  if (typeof window === "undefined") headCollector.current = head;

  useEffect(() => {
    document.title = head.title;
    document.head.querySelectorAll("[data-seo]").forEach((el) => el.remove());
    const holder = document.createElement("template");
    holder.innerHTML = head.html;
    document.head.append(holder.content);
  }, [head.title, head.html]);

  return null;
}
