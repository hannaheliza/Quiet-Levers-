// comment-targets.mjs: rank fresh Notes that are worth commenting on for reach.
//
//   node tools/comment-targets.mjs SCAN.json [--baseline inputs/data/baselines.json]
//        [--max-age-h 24] [--max-replies 60] [--top 30] [--exclude-file FILE]
//
// Input is a sweep file from notes-breakouts.mjs (sweep --pages 1 --since-days 1).
// A comment earns reach when lots of people still have to see the Note, and when the comment
// section is small enough that yours gets noticed. So the score favours:
//   - pace: likes per hour vs the creator's normal (median likes per note, spread over ~24h)
//   - audience: creators with bigger normal engagement put your comment in front of more people
//   - early: younger Notes are still climbing, so comments placed now sit near the top
//   - room: fewer replies, so the comment is visible
// The script does not judge topic or lane. The skill does that from the ranked list.

import fs from "node:fs";

const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : d; };
const file = process.argv[2];
if (!file) { console.error("usage: comment-targets.mjs SCAN.json [options]"); process.exit(1); }

const raw = JSON.parse(fs.readFileSync(file, "utf8"));
const base = JSON.parse(fs.readFileSync(arg("baseline", "inputs/data/baselines.json"), "utf8")).medians || {};
const maxAge = Number(arg("max-age-h", 24));
const maxReplies = Number(arg("max-replies", 60));
const top = Number(arg("top", 30));
const exclude = new Set();
const ex = arg("exclude-file");
if (ex && fs.existsSync(ex)) for (const l of fs.readFileSync(ex, "utf8").split(/\r?\n/)) if (l.trim()) exclude.add(l.trim());

// Flatten whatever shape the sweep wrote: {creators:[{handle, notes:[...]}]} or a flat array.
let notes = [];
const pushAll = (arr, c = {}) => { for (const n of arr || []) notes.push({ ...n, pub: c.handle, handle: n.handle || c.handle, creator: n.creator || c.name }); };
if (Array.isArray(raw)) pushAll(raw);
else if (Array.isArray(raw.notes)) pushAll(raw.notes);
else for (const [k, v] of Object.entries(raw.creators || raw)) {
  if (Array.isArray(v)) pushAll(v, { handle: k });
  else if (v && Array.isArray(v.notes)) pushAll(v.notes, { handle: v.handle || k, name: v.name });
}

const now = Date.now();
const SELF = process.env.QL_SUBSTACK_HANDLE || "quietlevers";
const out = [];
for (const n of notes) {
  if (!n.date || n.handle === SELF) continue;
  const url = n.url || "";
  if (exclude.has(url) || exclude.has(String(n.id))) continue;
  const ageH = (now - new Date(n.date).getTime()) / 3.6e6;
  if (ageH > maxAge || ageH < 0.25) continue;
  const replies = n.replies ?? 0;
  if (replies > maxReplies) continue;
  const likes = n.likes ?? 0;
  const median = base[n.pub] ?? base[n.handle] ?? 3; // baselines are keyed by publication subdomain
  const pace = (likes / Math.max(ageH, 1)) / Math.max(median / 24, 0.25); // >1 = ahead of their normal day
  const audience = Math.log2(1 + median);                                   // bigger creators, diminishing
  const early = ageH <= 3 ? 1.3 : ageH <= 8 ? 1.15 : ageH <= 14 ? 1 : 0.8;
  const room = replies <= 5 ? 1.2 : replies <= 15 ? 1.05 : replies <= 30 ? 0.9 : 0.7;
  const score = Math.round(Math.min(pace, 12) * audience * early * room * 10) / 10;
  out.push({ score, pace: Math.round(pace * 10) / 10, ageH: Math.round(ageH * 10) / 10, likes, replies,
    restacks: n.restacks ?? 0, median, handle: n.handle, pub: n.pub, creator: n.creator, url, att: n.att, body: n.body });
}
out.sort((a, b) => b.score - a.score);
console.log(JSON.stringify(out.slice(0, top), null, 1));
