// creator-rollup.mjs: per-creator 30-day numbers from the newest creator posts files.
//
//   node tools/perf/creator-rollup.mjs        (run from quiet-levers/)
//
// Reads  inputs/perf/<newest date>/linkedin-creator-posts.json and substack-creator-posts.json
//        tools/perf/creators.json (the tracked list: handles, profile links, why tracked)
// Writes inputs/perf/<newest date>/linkedin-creators.json and substack-creators.json
// Local files only; no network.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const PERF = path.join(ROOT, "inputs", "perf");
const day = fs.readdirSync(PERF).filter((f) => /^\d{4}-\d{2}-\d{2}$/.test(f)).sort().at(-1);
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "perf", "creators.json"), "utf8"));
const rowsOf = (f) => { try { return JSON.parse(fs.readFileSync(path.join(PERF, day, f), "utf8")).rows || []; } catch { return null; } };
const med = (a) => { const s = a.filter((x) => x != null && !Number.isNaN(+x)).map(Number).sort((x, y) => x - y); if (!s.length) return null; const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const r3 = (x) => (x == null ? null : Math.round(x * 1000) / 1000);
const cutoff = new Date(Date.parse(day) - 30 * 864e5).toISOString().slice(0, 10);

function topFormat(rows) {
  const by = new Map();
  for (const r of rows) { const f = (String(r.format || "O").match(/^(F\d+|P\d|N\d|L|O)\b/) || [])[1] || "O"; if (!by.has(f)) by.set(f, []); by.get(f).push(+r.engagement || 0); }
  const multi = [...by].filter(([, v]) => v.length >= 2);
  const pick = (multi.length ? multi : [...by]).sort((a, b) => med(b[1]) - med(a[1]) || b[1].length - a[1].length)[0];
  return pick ? pick[0] : "";
}

function rollup(platform, file, list) {
  const posts = rowsOf(file);
  if (!posts) { console.log(`${file}: missing, skipped`); return; }
  const out = list.map((c) => {
    const mine = posts.filter((r) => (r.handle && r.handle === c.handle) || r.creator === c.creator).filter((r) => (r.posted || "") >= cutoff);
    const best = mine.slice().sort((a, b) => (+b.engagement || 0) - (+a.engagement || 0))[0] || {};
    const followers = mine.map((r) => r.followers).filter((f) => f != null && f !== "").at(0) ?? c.followers ?? null;
    const notes = mine.filter((r) => (r.kind || "").toLowerCase() === "note");
    const base = { platform, creator: c.creator, handle: c.handle, profile_url: c.profile_url || "", followers: followers == null ? null : +followers, top_format: topFormat(mine), why_tracked: c.why_tracked || "" };
    if (platform === "LinkedIn") {
      return { ...base, posts_30d: mine.length, median_engagement: med(mine.map((r) => r.engagement)), median_eng_rate_pct: r3(med(mine.map((r) => r.eng_rate_pct))), best_post_url: best.url || "", best_post_hook: best.hook || "", best_post_engagement: best.engagement ?? null };
    }
    return { ...base, user_id: c.user_id, notes_30d: notes.length, posts_30d: mine.length - notes.length, median_note_engagement: med(notes.map((r) => r.engagement)), median_eng_rate_pct: r3(med(notes.map((r) => r.eng_rate_pct))), best_url: best.url || "", best_hook: best.hook || "", best_engagement: best.engagement ?? null };
  });
  const name = platform === "LinkedIn" ? "linkedin-creators.json" : "substack-creators.json";
  fs.writeFileSync(path.join(PERF, day, name), JSON.stringify({ rows: out }, null, 1));
  console.log(`${name}: ${out.length} creators, ${out.reduce((s, r) => s + (r.posts_30d || 0) + (r.notes_30d || 0), 0)} items`);
}

rollup("LinkedIn", "linkedin-creator-posts.json", cfg.linkedin || []);
rollup("Substack", "substack-creator-posts.json", cfg.substack || []);
