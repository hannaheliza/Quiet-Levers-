// build-datasets.mjs: turn Quiet Levers' local performance files into the JSON datasets the
// "Content performance & morning briefing" dashboard reads.
//
//   node tools/perf/build-datasets.mjs        (run from quiet-levers/)
//
// Reads only local files. No network calls. Writes outputs/dashboard/data/<dataset>.json,
// each as {rows, meta}; meta carries this script's own text so the dashboard's Sources panel
// shows exactly how every number was made.
//
// Inputs (a missing input gives an empty dataset, never an error):
//   inputs/substack-stats/daily-log.csv            daily Substack snapshot (substack-snapshot.mjs, 7:00)
//   tools/perf/li-tags.json                        format tags for Hannah's LinkedIn posts (by activity id)
//   inputs/perf/<newest date>/linkedin-creator-posts.json, linkedin-creators.json, linkedin-patterns.json
//   inputs/perf/<newest date>/substack-creator-posts.json, substack-creators.json, substack-patterns.json
//   outputs/briefings/hot-topics.json              rolling hot-topic list
//   outputs/briefings/trends-<newest>.json         trend scan
//   outputs/briefings/<newest YYYY-MM-DD>.md       morning briefing text

import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SELF = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(SELF), "..", "..");
const OUT = path.join(ROOT, "outputs", "dashboard", "data");
const CODE = fs.readFileSync(SELF, "utf8");
const BUILT = new Date().toISOString();
fs.mkdirSync(OUT, { recursive: true });

const rel = (p) => path.relative(ROOT, p).replaceAll("\\", "/");
const readJson = (p, dflt) => { try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch { return dflt; } };
const rowsOf = (p) => { const j = readJson(p, null); return j ? (Array.isArray(j) ? j : j.rows || []) : []; };
const newest = (dir, re) => {
  try { return fs.readdirSync(dir).filter((f) => re.test(f)).sort().at(-1) || null; } catch { return null; }
};
const num = (v) => (v === "" || v == null || Number.isNaN(Number(v)) ? null : Number(v));
const clip = (s, n = 140) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length > n ? s.slice(0, n - 1) + "…" : s; };

function write(name, rows, inputs, extra = []) {
  const meta = [
    { label: "build-datasets.mjs", value: CODE, type: "code", lang: "javascript" },
    { label: "Input", value: inputs.length ? inputs.join(", ") : "(none found)" },
    { label: "Built", value: BUILT },
    ...extra,
  ];
  fs.writeFileSync(path.join(OUT, `${name}.json`), JSON.stringify({ rows, meta }, null, 1));
  MANIFEST[name] = { file: `outputs/dashboard/data/${name}.json`, rows: rows.length, rows_sha: crypto.createHash("sha256").update(JSON.stringify(rows)).digest("hex") };
  fs.writeFileSync(path.join(OUT, "_manifest.json"), JSON.stringify(MANIFEST, null, 1));
  console.log(`${name}: ${rows.length} rows`);
}
const MANIFEST = {};

// ---------- CSV (RFC 4180: quoted fields may hold commas, quotes, newlines) ----------
function parseCsv(text) {
  const out = []; let row = [], f = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(f); out.push(row); row = []; f = ""; }
    else f += c;
  }
  if (f !== "" || row.length) { row.push(f); out.push(row); }
  const [head, ...body] = out;
  return body.filter((r) => r.length > 1).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ""])));
}

// ---------- Substack: daily publication totals + Hannah's Notes/posts ----------
const LOG = path.join(ROOT, "inputs", "substack-stats", "daily-log.csv");
const log = fs.existsSync(LOG) ? parseCsv(fs.readFileSync(LOG, "utf8")) : [];
const byDay = new Map();
for (const r of log) {
  if (r.type !== "publication") continue;
  const d = byDay.get(r.date) || { day: r.date, subscribers: null, email_subscribers: null, followers: null };
  if (r.item_id === "pub-total") d.subscribers = num(r.subs);
  if (r.item_id === "pub-email") d.email_subscribers = num(r.subs);
  if (r.item_id === "pub-followers") d.followers = num(r.subs);
  byDay.set(r.date, d);
}
write("ss_daily", [...byDay.values()].sort((a, b) => a.day.localeCompare(b.day)), log.length ? [rel(LOG)] : []);

const perfDir = path.join(ROOT, "inputs", "perf");
const perfDate = newest(perfDir, /^\d{4}-\d{2}-\d{2}$/);
const P = (f) => (perfDate ? path.join(perfDir, perfDate, f) : null);
const used = (p) => (p && fs.existsSync(p) ? [rel(p)] : []);

const ssPostsFile = P("substack-creator-posts.json");
const ssCreatorRows = ssPostsFile ? rowsOf(ssPostsFile) : [];
const isHannah = (r) => /hannah/i.test(r.creator || "") || r.handle === "quietlevers";
const fmtByUrl = new Map(ssCreatorRows.filter(isHannah).map((r) => [String(r.url || "").split("?")[0], r.format || ""]));

const lastDay = log.reduce((m, r) => (r.date > m ? r.date : m), "");
const cutoff = lastDay ? new Date(Date.parse(lastDay) - 60 * 864e5).toISOString().slice(0, 10) : "";
const ssItems = log
  .filter((r) => r.date === lastDay && (r.type === "note" || r.type === "post") && r.posted >= cutoff)
  .map((r) => ({
    id: r.item_id,
    kind: r.type === "post" ? "Post" : "Note",
    posted: r.posted,
    hook: clip(r.text),
    format: fmtByUrl.get(String(r.url || "").split("?")[0]) || "",
    likes: num(r.likes) ?? 0,
    restacks: num(r.restacks) ?? 0,
    comments: num(r.replies_or_comments) ?? 0,
    subs: num(r.subs) ?? 0,
    views: num(r.views),
    url: r.url || (r.item_id.startsWith("c-") ? `https://substack.com/@quietlevers/note/${r.item_id}` : ""),
  }))
  .sort((a, b) => b.posted.localeCompare(a.posted) || b.likes - a.likes);
write("ss_items", ssItems, [...(log.length ? [rel(LOG)] : []), ...used(ssPostsFile)],
  [{ label: "Window", value: `posted on or after ${cutoff}, metrics as of ${lastDay}` }]);

// ---------- LinkedIn: format tags for Hannah's own posts ----------
const tagsFile = path.join(ROOT, "tools", "perf", "li-tags.json");
write("li_tags", rowsOf(tagsFile), used(tagsFile));

// ---------- Creators: 10 LinkedIn + 10 Substack ----------
const liPostsFile = P("linkedin-creator-posts.json");
const creatorPosts = [
  ...(liPostsFile ? rowsOf(liPostsFile) : []).map((r) => ({ ...r, platform: "LinkedIn" })),
  ...ssCreatorRows.map((r) => ({ ...r, platform: "Substack" })),
].map((r) => ({
  platform: r.platform,
  creator: isHannah(r) ? "Hannah (you)" : r.creator,
  you: isHannah(r),
  posted: r.posted,
  kind: r.kind || (r.platform === "LinkedIn" ? "post" : ""),
  format: r.format || "O Other",
  hook: clip(r.hook),
  topic: r.topic || "",
  likes: num(r.likes) ?? 0,
  comments: num(r.comments) ?? 0,
  shares: num(r.shares ?? r.restacks) ?? 0,
  engagement: num(r.engagement) ?? (num(r.likes) ?? 0) + (num(r.comments) ?? 0) + (num(r.shares ?? r.restacks) ?? 0),
  followers: num(r.followers),
  eng_per_100: num(r.followers) ? +((((num(r.likes) ?? 0) + (num(r.comments) ?? 0) + (num(r.shares ?? r.restacks) ?? 0)) / num(r.followers)) * 100).toFixed(3) : null,
  why_it_worked: r.why_it_worked || "",
  url: r.url || "",
}))
  .filter((r) => r.posted)
  .sort((a, b) => b.engagement - a.engagement);
write("creator_posts", creatorPosts, [...used(liPostsFile), ...used(ssPostsFile)],
  [{ label: "eng_per_100", value: "(likes + comments + shares or restacks) ÷ followers × 100" }]);

const liCreatorsFile = P("linkedin-creators.json"), ssCreatorsFile = P("substack-creators.json");
const creators = [
  ...(liCreatorsFile ? rowsOf(liCreatorsFile) : []).map((r) => ({ ...r, platform: "LinkedIn" })),
  ...(ssCreatorsFile ? rowsOf(ssCreatorsFile) : []).map((r) => ({ ...r, platform: "Substack" })),
].map((r) => ({
  id: `${r.platform}-${r.handle || r.creator}`,
  platform: r.platform,
  creator: r.creator,
  handle: r.handle || "",
  profile_url: r.profile_url || "",
  followers: num(r.followers),
  posts_30d: num(r.posts_30d ?? ((num(r.notes_30d) ?? 0) + (num(r.posts_30d) ?? 0))),
  median_engagement: num(r.median_engagement ?? r.median_note_engagement),
  median_eng_per_100: num(r.median_eng_rate_pct),
  top_format: r.top_format || "",
  best_url: r.best_post_url || r.best_url || "",
  best_hook: clip(r.best_post_hook || r.best_hook, 120),
  why_tracked: r.why_tracked || "",
}));
write("creators", creators, [...used(liCreatorsFile), ...used(ssCreatorsFile)]);

const liPatFile = P("linkedin-patterns.json"), ssPatFile = P("substack-patterns.json");
const patterns = [
  ...(liPatFile ? rowsOf(liPatFile) : []).map((r, i) => ({ ...r, platform: "LinkedIn", rank: i + 1 })),
  ...(ssPatFile ? rowsOf(ssPatFile) : []).map((r, i) => ({ ...r, platform: "Substack", rank: i + 1 })),
].map((r) => ({ id: `${r.platform}-${r.rank}`, platform: r.platform, rank: r.rank, pattern: r.pattern, evidence: r.evidence || "", how_hannah_uses_it: r.how_hannah_uses_it || "", example_url: r.example_url || "" }));
write("patterns", patterns, [...used(liPatFile), ...used(ssPatFile)]);

// ---------- Morning briefing: hot topics, trends, briefing text ----------
const BR = path.join(ROOT, "outputs", "briefings");
const hotFile = path.join(BR, "hot-topics.json");
const hot = rowsOf(hotFile)
  .filter((r) => r.status !== "dropped" && r.status !== "used")
  .map((r) => ({ id: r.id, heat: num(r.heat) ?? 0, topic: r.topic, angle: r.angle || "", platform: r.platform || "", format: r.format || "", why_now: r.why_now || "", target_week: r.target_week || "", status: r.status || "new", first_seen: r.first_seen || "", last_seen: r.last_seen || "", sources: (r.sources || []).filter((u) => /^https?:\/\//.test(u)) }))
  .sort((a, b) => b.heat - a.heat);
write("hot_topics", hot, used(hotFile));

const trendsName = newest(BR, /^trends-\d{4}-\d{2}-\d{2}\.json$/);
const trendsFile = trendsName ? path.join(BR, trendsName) : null;
write("trends", (trendsFile ? rowsOf(trendsFile) : []).map((r, i) => ({ rank: i + 1, ...r })), used(trendsFile));

const briefName = newest(BR, /^\d{4}-\d{2}-\d{2}\.md$/);
const briefRows = [];
if (briefName) {
  let section = "", n = 0;
  for (const line of fs.readFileSync(path.join(BR, briefName), "utf8").split(/\r?\n/)) {
    const h = line.match(/^#{2,3}\s+(.*)/) || line.match(/^\*\*(.+?)\*\*\s*$/);
    if (h) { section = h[1].replace(/[*_]/g, "").trim(); continue; }
    const b = line.match(/^\s*(?:[-*]|\d+\.)\s+(.*)/);
    if (!b || !section) continue;
    const link = b[1].match(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/);
    const text = b[1].replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, "$1").replace(/\*\*|__/g, "").trim();
    briefRows.push({ n: ++n, date: briefName.slice(0, 10), section, text, url: link ? link[2] : "" });
  }
}
write("briefing", briefRows, briefName ? [rel(path.join(BR, briefName))] : []);
