import fs from "fs";
import path from "path";
import { schemes, categories } from "../src/data/schemes.js";

const DOMAIN = "https://schemebangla.com";

function generateSitemap() {
  const urls = [];

  // Static routes
  urls.push({ loc: "/", priority: 1.0 });
  urls.push({ loc: "/about", priority: 0.7 });
  urls.push({ loc: "/contact", priority: 0.7 });
  urls.push({ loc: "/privacy-policy", priority: 0.6 });
  urls.push({ loc: "/terms-of-use", priority: 0.6 });
  urls.push({ loc: "/disclaimer", priority: 0.6 });
  urls.push({ loc: "/editorial-policy", priority: 0.6 });
  urls.push({ loc: "/advertising-disclosure", priority: 0.6 });
  urls.push({ loc: "/categories", priority: 0.8 });

  // Category routes
  categories.forEach((c) => {
    urls.push({
      loc: `/category/${encodeURIComponent(c.key)}`,
      priority: 0.7,
    });
  });

  // Scheme routes
  schemes.forEach((s) => {
    urls.push({
      loc: `/scheme/${s.slug}`,
      priority: 0.9,
      lastmod: s.lastUpdated,
    });
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${DOMAIN}${u.loc}</loc>
    ${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ""}
    ${u.priority ? `<priority>${u.priority}</priority>` : ""}
  </url>`
  )
  .join("\n")}
</urlset>`;

  const outPath = path.resolve(process.cwd(), "public", "sitemap.xml");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, xml);
  console.log(`Sitemap generated with ${urls.length} URLs at ${outPath}`);
}

generateSitemap();
