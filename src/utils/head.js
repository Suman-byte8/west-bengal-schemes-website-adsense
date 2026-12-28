export const SITE = "https://schemebangla.com";
export const headCollector = { current: null };

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function buildHead({ title, description, canonical, type = "website", schema, noindex = false }) {
  const full = title ? `${title} | Scheme Bangla` : "Scheme Bangla: West Bengal government schemes explained";
  const desc = description || "Plain-language guides to West Bengal and central government schemes: who qualifies, what you get, documents and official links.";
  const url = SITE + (canonical || "/");
  const meta = (k, v, c) => `<meta data-seo ${k}="${v}" content="${esc(c)}">`;
  const tags = [
    meta("name", "description", desc),
    meta("name", "robots", noindex ? "noindex,follow" : "index,follow,max-image-preview:large"),
    canonical ? `<link data-seo rel="canonical" href="${esc(url)}">` : "",
    meta("property", "og:type", type),
    meta("property", "og:url", url),
    meta("property", "og:title", full),
    meta("property", "og:description", desc),
    meta("property", "og:site_name", "Scheme Bangla"),
    meta("property", "og:image", `${SITE}/og-image.png`),
    meta("name", "twitter:card", "summary_large_image"),
    schema ? `<script data-seo type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>` : "",
  ];
  return { title: full, html: tags.filter(Boolean).join("\n    ") };
}

export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.label, item: SITE + it.to })),
});
