/**
 * Daily check of official West Bengal scheme pages.
 *
 *   node scripts/check-schemes.mjs            compare, then save snapshots and status
 *   node scripts/check-schemes.mjs --dry-run  compare and report only
 *
 * Reads government sites only. It never edits src/data/schemes.js: a changed page is a prompt
 * for a person to read the source. Exit code 1 means the check itself could not be trusted.
 */
import fs from "node:fs";
import https from "node:https";
import { constants } from "node:crypto";

const DRY = process.argv.includes("--dry-run");
const SNAP = "data/source-snapshots.json";
const STATUS = "src/data/source-status.json";
const REPORT = process.env.REPORT_FILE || "";
const LIST = "https://wb.gov.in/government-schemes.aspx";
const PARALLEL = 6;
const TIMEOUT = 20_000;

const PORTALS = [
  ["bharsha", "BHARSHA", "https://bharsha.wb.gov.in/"],
  ["krishak", "State farmer scheme (Krishak Bandhu portal)", "https://krishakbandhu.wb.gov.in/"],
  ["socialregistry", "Annapurna and Social Registry", "https://socialregistry.wb.gov.in/"],
  ["kanyashree", "Kanyaratna (Kanyashree portal)", "https://kanyashree.wb.gov.in/"],
  ["rupashree", "Rupashree", "https://rupashree.wb.gov.in/"],
  ["yubasathi", "Yuba Sathi", "https://yubasathi.wb.gov.in/"],
  ["svmcm", "Swami Vivekananda scholarship", "https://svmcm.wb.gov.in/"],
  ["oasis", "OASIS scholarships", "https://oasis.wb.gov.in/"],
  ["wbscc", "Student Credit Card", "https://wbscc.wb.gov.in/"],
  ["swasthyasathi", "Swasthya Sathi", "https://swasthyasathi.gov.in/"],
  ["food", "Food and Supplies Department", "https://food.wb.gov.in/"],
  ["bmssy", "Labour welfare (BMSSY)", "https://bmssy.wblabour.gov.in/"],
].map(([id, label, url]) => ({ id, label, url }));

// Many state sites need legacy TLS renegotiation. Certificates are still verified.
const agent = new https.Agent({ keepAlive: true, maxSockets: 3, secureOptions: constants.SSL_OP_LEGACY_SERVER_CONNECT });
const official = (u) => u.protocol === "https:" && /(^|\.)gov\.in$/.test(u.hostname);

function get(url, hops = 0) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    if (!official(u)) return reject(new Error(`left official sites: ${u.origin}`));
    const req = https.get(u, { agent, headers: { "User-Agent": "Mozilla/5.0 (compatible; scheme-source-check/1.0)", Accept: "text/html" } }, (res) => {
      const { statusCode: code, headers } = res;
      if (code >= 300 && code < 400 && headers.location) {
        res.resume();
        clearTimeout(timer);
        return hops > 4 ? reject(new Error("too many redirects")) : get(new URL(headers.location, u).href, hops + 1).then(resolve, reject);
      }
      if (code !== 200) { res.resume(); clearTimeout(timer); return reject(new Error(`HTTP ${code}`)); }
      const parts = [];
      let size = 0;
      res.on("data", (d) => { size += d.length; size > 5e6 ? req.destroy(new Error("page too large")) : parts.push(d); });
      res.on("end", () => { clearTimeout(timer); resolve(Buffer.concat(parts).toString("utf8")); });
      res.on("error", reject);
    });
    const timer = setTimeout(() => req.destroy(new Error("timed out")), TIMEOUT);
    req.on("error", (e) => { clearTimeout(timer); reject(e); });
  });
}
const read = (url) => get(url).catch(() => get(url)); // one retry: these sites drop connections

const ENT = { copy: "©", nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', rsquo: "’", lsquo: "‘", ndash: "–", mdash: "—", rdquo: "”", ldquo: "“" };
const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? m);

/** Visible text as a sorted set of lines, without counters, clocks and copyright lines. */
export function toLines(html) {
  const text = decode(html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|noscript|svg|head)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<(br|\/?(p|div|li|tr|td|th|h[1-6]|section|article|ul|ol|table|option|a|button|label))\b[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " "));
  const lines = text.split("\n").map((l) => l.replace(/\s+/g, " ").trim())
    .filter((l) => /\p{L}{2}/u.test(l))
    .filter((l) => !/visitor|page views?|hit count|copyright|©|last (updated|modified)|current time|captcha/i.test(l));
  return [...new Set(lines)].sort();
}

export const listSchemes = (html) => {
  const found = {};
  for (const [, file, inner] of html.matchAll(/<a[^>]+href="(?:https:\/\/wb\.gov\.in\/)?(government-schemes-details-[^"#?]+\.aspx)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const name = decode(inner.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
    if (name || !found[file]) found[file] = name || file;
  }
  return found;
};

async function pool(items, job) {
  const queue = [...items];
  await Promise.all(Array.from({ length: PARALLEL }, async () => { while (queue.length) await job(queue.shift()); }));
}

async function main() {
  const load = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : d);
  const snap = load(SNAP, { schemes: {}, pages: {} });
  const before = Object.fromEntries((load(STATUS, { sources: [] }).sources).map((s) => [s.id, s]));
  const now = new Date();
  const today = new Date(now.getTime() + 5.5 * 3600e3).toISOString().slice(0, 10); // date in India
  const changes = [], failed = [], pages = {}, okIds = new Set(), changedIds = new Set();

  let schemes;
  try {
    schemes = listSchemes(await read(LIST));
    // A half-loaded or redesigned page must not be read as "every scheme was removed".
    const known = Object.keys(snap.schemes).length;
    if (Object.keys(schemes).length < Math.max(10, known / 2)) throw new Error(`only ${Object.keys(schemes).length} schemes found on the page`);
  } catch (e) {
    console.error(`FAILED: the official scheme list could not be read (${e.message}). Nothing was saved.`);
    return 1;
  }

  const first = !Object.keys(snap.schemes).length;
  if (!first) {
    for (const f in schemes) if (!snap.schemes[f]) changes.push({ title: `New on the official list: ${schemes[f]}`, url: new URL(f, LIST).href, added: [], removed: [] });
    for (const f in snap.schemes) if (!schemes[f]) changes.push({ title: `Removed from the official list: ${snap.schemes[f]}`, url: LIST, added: [], removed: [] });
  }
  if (changes.length) changedIds.add("wbgov");

  const jobs = [
    ...Object.entries(schemes).map(([f, name]) => ({ id: "wbgov", key: f, label: name, url: new URL(f, LIST).href })),
    ...PORTALS.map((p) => ({ ...p, key: p.id })),
  ];
  await pool(jobs, async (j) => {
    try {
      const lines = toLines(await read(j.url));
      if (lines.length < 3) throw new Error("no readable text");
      const old = snap.pages[j.key];
      pages[j.key] = lines;
      if (j.id !== "wbgov") okIds.add(j.id);
      if (!old) return;
      const added = lines.filter((l) => !old.includes(l)), removed = old.filter((l) => !lines.includes(l));
      if (added.length || removed.length) { changes.push({ title: `Text changed: ${j.label}`, url: j.url, added, removed }); changedIds.add(j.id); }
    } catch (e) {
      failed.push({ ...j, why: e.message });
      if (snap.pages[j.key]) pages[j.key] = snap.pages[j.key]; // keep the last good copy
    }
  });
  okIds.add("wbgov");

  const report = [
    `Checked ${jobs.length + 1} official pages on ${today}: ${changes.length} change(s), ${failed.length} could not be read.`, "",
    ...changes.flatMap((c) => [`### ${c.title.replace(/[@#`]/g, "")}`, c.url, "", ...block(c), ""]),
    ...(failed.length ? ["### Could not be read", ...failed.map((f) => `- ${f.url} (${f.why})`), ""] : []),
    ...(changes.length ? ["Read each source, then edit `src/data/schemes.js` if a rule, amount or date has changed. The text above is copied from the source page."] : []),
  ].join("\n").slice(0, 60_000);
  console.log(report);
  if (REPORT) fs.writeFileSync(REPORT, report);
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `changes=${changes.length}\n`);

  if (!DRY) {
    const sources = [{ id: "wbgov", label: "wb.gov.in scheme list and scheme pages", url: LIST }, ...PORTALS].map((s) => ({
      ...s,
      lastRead: okIds.has(s.id) ? today : before[s.id]?.lastRead ?? null,
      lastChanged: changedIds.has(s.id) ? today : before[s.id]?.lastChanged ?? null,
    }));
    const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)));
    fs.mkdirSync("data", { recursive: true });
    fs.writeFileSync(SNAP, JSON.stringify({ schemes: sorted(schemes), pages: sorted(pages) }, null, 1) + "\n");
    fs.writeFileSync(STATUS, JSON.stringify({ checkedAt: today, sources }, null, 2) + "\n");
  }

  if (failed.length > jobs.length / 2) { console.error("FAILED: more than half of the pages could not be read."); return 1; }
  return 0;
}

function block({ added, removed }) {
  const show = (mark, lines) => [...lines.slice(0, 25).map((l) => `${mark} ${l.replace(/`/g, "'").slice(0, 300)}`), ...(lines.length > 25 ? [`${mark} ... and ${lines.length - 25} more lines`] : [])];
  return added.length + removed.length ? ["```diff", ...show("-", removed), ...show("+", added), "```"] : [];
}

const code = await main();
agent.destroy();
process.exitCode = code;
