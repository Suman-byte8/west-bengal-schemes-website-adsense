import fs from "node:fs";
import { indexable } from "../src/routes.js";

const rows = indexable.map((r) => `  <url><loc>https://schemebangla.com${r.path}</loc>${r.lastmod ? `<lastmod>${r.lastmod}</lastmod>` : ""}</url>`);
fs.writeFileSync("public/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join("\n")}\n</urlset>\n`);
console.log(`Sitemap: ${rows.length} addresses`);
