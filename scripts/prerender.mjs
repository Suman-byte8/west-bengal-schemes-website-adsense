/** Runs after the two Vite builds. Writes real HTML for every address, 404.html, and the old-address redirects. */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { indexable, unlisted } from "../src/routes.js";
import { schemes, statusList } from "../src/data/schemes.js";
import { rules } from "../src/data/eligibility.js";

const slugs = schemes.map((s) => s.slug);
const unruled = [...slugs.filter((s) => !rules[s]), ...Object.keys(rules).filter((r) => !slugs.includes(r))];
if (unruled.length) throw new Error(`Fix src/data/eligibility.js. Scheme and rule do not match: ${unruled.join(", ")}`);

const SSR = "node_modules/.cache/ssr";
const { render } = await import(pathToFileURL(path.resolve(SSR, "entry-server.js")).href);
const template = fs.readFileSync("dist/index.html", "utf8");
for (const mark of ["<!--head-->", '<div id="root"></div>']) if (!template.includes(mark)) throw new Error(`index.html is missing ${mark}`);
const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

function write(url, file) {
  const { html, head } = render(url);
  const page = template
    .replace("<!--head-->", () => `<title>${attr(head.title).replace(/</g, "&lt;")}</title>\n    ${head.html}`)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${attr(decodeURIComponent(url))}">${html}</div>`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page);
}

const urls = [...indexable.map((r) => r.path), ...unlisted];
for (const url of urls) write(url, url === "/" ? "dist/index.html" : `dist${decodeURIComponent(url)}.html`);
write("/404", "dist/404.html");

const current = new Set(schemes.map((s) => s.slug));
const redirects = statusList.flatMap((x) => (x.from || []).filter((s) => !current.has(s)).map((s) => `RewriteRule ^scheme/${s}/?$ ${x.to || "/scheme-status"} [R=301,L]`));
const ht = fs.readFileSync("dist/.htaccess", "utf8");
if (!ht.includes("# REDIRECTS")) throw new Error(".htaccess is missing the # REDIRECTS line");
fs.writeFileSync("dist/.htaccess", ht.replace("# REDIRECTS", redirects.join("\n")));
console.log(`Prerendered ${urls.length + 1} pages, ${redirects.length} redirects`);
