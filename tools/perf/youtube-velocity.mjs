// youtube-velocity.mjs: recent YouTube videos for a few queries, ranked by views per day.
//
//   node tools/perf/youtube-velocity.mjs "Claude finance" "AI CFO" "AI FP&A" "Claude Code Excel"
//
// Reads YOUTUBE_API_KEY from .env (never printed). Read-only GETs to the YouTube Data API v3:
// one search.list per query (100 quota units each) and one videos.list for all ids.
// Prints JSON: [{query, title, channel, published, views, views_per_day, url}], fastest first.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const env = Object.fromEntries(fs.readFileSync(path.join(ROOT, ".env"), "utf8").split(/\r?\n/)
  .filter((l) => l.includes("=") && !l.trim().startsWith("#"))
  .map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()]));
const KEY = env.YOUTUBE_API_KEY;
if (!KEY) { console.log(JSON.stringify({ error: "YOUTUBE_API_KEY missing from .env" })); process.exit(0); }
const queries = process.argv.slice(2).slice(0, 4);
const after = new Date(Date.now() - 7 * 864e5).toISOString();
const api = (p, q) => `https://www.googleapis.com/youtube/v3/${p}?${new URLSearchParams({ ...q, key: KEY })}`;

const found = new Map();
for (const q of queries) {
  const r = await fetch(api("search", { part: "snippet", type: "video", maxResults: "10", order: "viewCount", publishedAfter: after, q }));
  if (!r.ok) { console.error(`search "${q}": HTTP ${r.status}`); continue; }
  for (const it of (await r.json()).items || []) if (it.id?.videoId && !found.has(it.id.videoId)) found.set(it.id.videoId, q);
}
const ids = [...found.keys()];
const out = [];
if (ids.length) {
  const r = await fetch(api("videos", { part: "statistics,snippet", id: ids.slice(0, 50).join(",") }));
  for (const v of r.ok ? (await r.json()).items || [] : []) {
    const days = Math.max(1, (Date.now() - Date.parse(v.snippet.publishedAt)) / 864e5);
    const views = +v.statistics.viewCount || 0;
    out.push({ query: found.get(v.id), title: v.snippet.title, channel: v.snippet.channelTitle, published: v.snippet.publishedAt.slice(0, 10), views, views_per_day: Math.round(views / days), url: `https://www.youtube.com/watch?v=${v.id}` });
  }
}
console.log(JSON.stringify(out.sort((a, b) => b.views_per_day - a.views_per_day), null, 1));
