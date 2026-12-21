// substack-snapshot.mjs: daily read-only snapshot of Quiet Levers stats.
//
//   node tools/substack-snapshot.mjs            (run from quiet-levers/)
//
// READ-ONLY: GET requests only. Nothing here can publish, edit or change settings.
// Needs SUBSTACK_SID in .env (the substack.sid login cookie). It is sent only to
// *.substack.com and is never printed or written anywhere.
//
// Writes:
//   inputs/substack-stats/daily/<date>.json    filtered snapshot (no subscriber names/emails)
//   inputs/substack-stats/daily-log.csv        one row per item per day (re-running a day replaces it)
//   inputs/substack-stats/COOKIE-EXPIRED.txt   only when the cookie stops working (deleted on success)
//
// Endpoints (verified 2026-11-15, Substack private web API, may change without notice):
//   GET {pub}/api/v1/publication/stats/growth/sources?dateRange=365   subscribers by source, all-time
//       (no dateRange = last 30 days; 365 and above return the same all-time totals)
//   GET {pub}/api/v1/post_management/published                      posts + lifetime stats
//   GET {pub}/api/v1/publication/stats/subscribers                  email subscriber totals
//   GET substack.com/api/v1/reader/feed/profile/{id}?types[]=note    public Note engagement (no auth)

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "inputs", "substack-stats");
const DAILY = path.join(OUT, "daily");
const LOG = path.join(OUT, "daily-log.csv");
const FLAG = path.join(OUT, "COOKIE-EXPIRED.txt");
const HANDLE = "quietlevers";
const PUB = `https://${HANDLE}.substack.com/api/v1`;
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36";

const today = new Date().toLocaleDateString("en-CA"); // local YYYY-MM-DD
const env = Object.fromEntries(
  fs.readFileSync(path.join(ROOT, ".env"), "utf8").split(/\r?\n/)
    .filter(l => l.includes("=") && !l.trim().startsWith("#"))
    .map(l => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()])
);
const SID = env.SUBSTACK_SID;

const sleep = ms => new Promise(r => setTimeout(r, ms));
class CookieError extends Error {}

async function get(url, { auth = false, tries = 0 } = {}) {
  const headers = { "User-Agent": UA, Accept: "application/json" };
  if (auth) {
    if (!SID) throw new CookieError("SUBSTACK_SID is missing from .env");
    if (!new URL(url).hostname.endsWith("substack.com")) throw new Error("refusing to send cookie off substack.com");
    headers.Cookie = `substack.sid=${SID}`;
  }
  const r = await fetch(url, { method: "GET", headers });
  if (r.status === 429 && tries < 4) { await sleep(20000 * (tries + 1)); return get(url, { auth, tries: tries + 1 }); }
  if (auth && (r.status === 401 || r.status === 403)) throw new CookieError(`HTTP ${r.status} on ${new URL(url).pathname}`);
  if (!r.ok) throw new Error(`HTTP ${r.status} on ${url}`);
  return r.json();
}

const sumSeries = (metrics, name) =>
  (metrics || []).find(m => m.name === name)?.timeseries?.reduce((a, b) => a + (b.value || 0), 0) ?? 0;
const clean = s => (s || "").replace(/^Hannah:\s*/, "").replace(/\s+/g, " ").trim();

async function main() {
  // 1. Subscribers by source, all-time.
  const growth = await get(`${PUB}/publication/stats/growth/sources?dateRange=365`, { auth: true });
  if (!Array.isArray(growth.sourceMetrics)) throw new CookieError("growth/sources returned no sourceMetrics (logged out?)");
  const totals = Object.fromEntries((growth.totals || []).map(t => [t.name, t.total]));
  const sources = [];
  const attributed = {}; // "c-123"/"p-123" -> {subs, traffic, label, path}
  const walk = (rows, trail) => {
    for (const r of rows || []) {
      const label = clean(r.sourceName || r.source);
      const p = [...trail, label];
      const subs = sumSeries(r.metrics, "Subscribers"), traffic = sumSeries(r.metrics, "Traffic");
      if (/^[cp]-\d+$/.test(r.source)) attributed[r.source] = { subs, traffic, label, path: trail.join(" > ") };
      else sources.push({ source: p.join(" > "), subs, traffic });
      walk(r.children, p);
    }
  };
  walk(growth.sourceMetrics, []);

  // 2. Email subscriber totals.
  const subStats = await get(`${PUB}/publication/stats/subscribers`, { auth: true });

  // 3. Posts with lifetime stats.
  const posts = [];
  for (let offset = 0; offset < 1000; offset += 25) {
    const page = await get(`${PUB}/post_management/published?offset=${offset}&limit=25&order_by=post_date&order_direction=desc`, { auth: true });
    for (const x of page.posts || []) {
      const s = x.stats || {};
      posts.push({
        id: `p-${x.id}`, title: x.title, posted: x.post_date?.slice(0, 10), url: x.canonical_url || null,
        audience: x.audience, views: s.views ?? null, opens: s.opens ?? null, open_rate: s.open_rate ?? null,
        clicks: s.clicks ?? null, signups: s.signups ?? null, paid_subscribes: s.subscribes ?? null,
        shares: s.shares ?? null, likes: x.reaction_count ?? 0, comments: x.comment_count ?? 0,
      });
    }
    if (!page.posts?.length || posts.length >= (page.total ?? 0)) break;
  }

  // 4. Public Note engagement (no cookie).
  const prof = await get(`https://substack.com/api/v1/user/${HANDLE}/public_profile`);
  const notes = [];
  let cursor = null;
  for (let i = 0; i < 30; i++) {
    const u = new URL(`https://substack.com/api/v1/reader/feed/profile/${prof.id}`);
    u.searchParams.append("types[]", "note");
    if (cursor) u.searchParams.set("cursor", cursor);
    await sleep(1500);
    const d = await get(u.toString());
    for (const it of d.items || []) {
      const c = it.comment;
      if (it.type !== "comment" || !c) continue;
      notes.push({
        id: `c-${c.id}`, posted: c.date?.slice(0, 10), text: clean(c.body),
        kind: it.post && !clean(c.body) ? "restack" : it.post ? "restack w/ quote" : c.ancestor_path ? "reply" : "note",
        restacked: it.post?.title || null, likes: c.reaction_count || 0, restacks: c.restacks || 0,
        replies: c.children_count || 0, url: `https://substack.com/@${HANDLE}/note/c-${c.id}`,
      });
    }
    cursor = d.nextCursor;
    if (!cursor) break;
  }

  // 5. Join attribution onto items.
  const items = [];
  const seen = new Set();
  for (const n of notes) {
    const a = attributed[n.id];
    items.push({ ...n, type: n.kind, subs: a?.subs ?? 0, traffic: a?.traffic ?? 0 });
    seen.add(n.id);
  }
  for (const p of posts) {
    const a = attributed[p.id];
    items.push({ ...p, type: "post", text: p.title, subs: p.signups ?? 0, subs_via_notes: a?.subs ?? 0, traffic: a?.traffic ?? 0 });
    seen.add(p.id);
  }
  // Attributed items the public feed didn't return (older Notes, deleted ones).
  for (const [id, a] of Object.entries(attributed)) {
    if (seen.has(id)) continue;
    items.push({ id, type: id.startsWith("p-") ? "post (not in list)" : "note (not in feed)", text: a.label, subs: a.subs, traffic: a.traffic, posted: null });
  }

  const snapshot = {
    date: today, fetched_at: new Date().toISOString(),
    publication: {
      subscribers_all_sources: totals.subscribers ?? null, traffic_all_time: totals.traffic ?? null,
      email_subscribers: subStats.totalEmail ?? null, paid_subscribers: subStats.subscribers ?? null,
      followers: prof.followerCount ?? null,
    },
    sources, items,
  };

  fs.mkdirSync(DAILY, { recursive: true });
  fs.writeFileSync(path.join(DAILY, `${today}.json`), JSON.stringify(snapshot, null, 1));

  // 6. CSV log, replacing any rows already written for today.
  const cols = ["date", "item_id", "type", "posted", "text", "subs", "subs_via_notes", "traffic", "likes", "restacks", "replies_or_comments", "views", "opens", "open_rate", "paid_subscribes", "url"];
  const esc = v => v == null ? "" : /[",\r\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
  const rows = [
    { item_id: "pub-total", type: "publication", text: "All subscribers (all sources)", subs: totals.subscribers, traffic: totals.traffic },
    { item_id: "pub-email", type: "publication", text: "Email subscribers", subs: subStats.totalEmail },
    { item_id: "pub-followers", type: "publication", text: "Profile followers", subs: prof.followerCount },
    ...sources.map(s => ({ item_id: "src:" + s.source, type: "source", text: s.source, subs: s.subs, traffic: s.traffic })),
    ...items.map(i => ({ ...i, item_id: i.id, text: (i.text || "").slice(0, 300), replies_or_comments: i.replies ?? i.comments })),
  ].map(r => cols.map(c => esc(c === "date" ? today : r[c])).join(","));
  let old = fs.existsSync(LOG) ? fs.readFileSync(LOG, "utf8").split(/\r?\n/).filter(Boolean) : [cols.join(",")];
  old = [old[0], ...old.slice(1).filter(l => !l.startsWith(today + ","))];
  fs.writeFileSync(LOG, [...old, ...rows].join("\n") + "\n");

  if (fs.existsSync(FLAG)) fs.unlinkSync(FLAG);
  const conv = items.filter(i => i.subs > 0).length;
  console.log(`${today}: ${totals.subscribers} subscribers (all sources), ${subStats.totalEmail} email, ${prof.followerCount} followers | ${notes.length} Notes, ${posts.length} posts, ${conv} items with conversions`);
}

main().catch(e => {
  if (e instanceof CookieError) {
    fs.mkdirSync(OUT, { recursive: true });
    fs.writeFileSync(FLAG, `${new Date().toISOString()}\nThe Substack login cookie stopped working (${e.message}).\n` +
      `Fix: log in to substack.com, F12 > Application > Cookies > substack.sid, and replace the SUBSTACK_SID line in quiet-levers/.env.\n`);
    console.error("COOKIE EXPIRED: re-paste SUBSTACK_SID in .env (" + e.message + ")");
    process.exit(2);
  }
  console.error(e.stack || e.message);
  process.exit(1);
});
