import { categories, schemes, siteReviewedAt } from "./data/schemes.js";
import { guides } from "./data/guides.js";

/** Every indexable address. Used for the sitemap and for building static HTML. */
export const indexable = [
  { path: "/", lastmod: siteReviewedAt },
  ...["/schemes", "/categories", "/guides", "/updates", "/scheme-status"].map((path) => ({ path, lastmod: siteReviewedAt })),
  ...schemes.map((s) => ({ path: `/scheme/${s.slug}`, lastmod: s.lastUpdated })),
  ...guides.map((g) => ({ path: `/guides/${g.slug}`, lastmod: g.lastUpdated })),
  ...categories.map((c) => ({ path: `/category/${encodeURIComponent(c.key)}`, lastmod: siteReviewedAt })),
  ...["/about", "/contact", "/editorial-policy", "/advertising-disclosure", "/privacy-policy", "/terms-of-use", "/disclaimer"].map((path) => ({ path })),
];
export const unlisted = ["/search", "/bookmarks"];
