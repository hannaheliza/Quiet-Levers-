// substack-creators.mjs: last 30 days of Notes and posts for the tracked Substack creators and Hannah.
//
//   node tools/perf/substack-creators.mjs        (run from quiet-levers/)
//
// Read-only GETs to Substack's public API (no login). Creator list: tools/perf/creators.json.
// Writes inputs/perf/<today>/substack-creator-posts.json. Rows already tagged in the newest
// earlier file (format, topic, hook, why_it_worked) keep their tags; new rows get format "" so the
// morning run knows which ones to tag.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const PERF = path.join(ROOT, "inputs", "perf");
const TODAY = new Date().toLocaleDateString("en-CA");
const CUT = Date.now() - 30 * 864e5;
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "tools", "perf", "creators.json"), "utf8"));
const list = [...(cfg.substack || []), { creator: "Hannah (you)", handle: "quietlevers" }];

// tags from the newest existing file (today's included, so a re-run keeps them)
const prevDay = fs.readdirSync(PERF).filter((f) => /^\d{4}-\d{2}-\d{2}$/.test(f) && fs.existsSync(path.join(PERF, f, "substack-creator-posts.json"))).sort().at(-1);
const prev = new Map();
if (prevDay) for (const r of JSON.parse(fs.readFileSync(path.join(PERF, prevDay, "substack-creator-posts.json"), "utf8")).rows || []) prev.set(r.url, r);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, tries = 0) {
  await sleep(1500);
  const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0", accept: "application/json" } });
  if (res.status === 429 && tries < 4) { await sleep(20000 * (tries + 1)); return get(url, tries + 1); }
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res.json();
}
const words = (s) => (String(s || "").trim().match(/\S+/g) || []).length;
const firstLine = (s) => { const l = String(s || "").split("\n").map((x) => x.trim()).find(Boolean) || ""; return l.length > 140 ? l.slice(0, 139) + "…" : l; };
const day = (iso) => new Date(iso).toLocaleDateString("en-CA");

const rows = [], problems = [];
for (const c of list) {
  try {
    const p = await get(`https://substack.com/api/v1/user/${c.handle}/public_profile`);
    const followers = p.followerCount ?? null;
    const ownPubs = new Set([p.primaryPublication?.id, ...(p.publicationUsers || []).map((pu) => pu.publication?.id)].filter(Boolean));
    const base = { platform: "Substack", creator: c.creator, handle: c.handle, followers, followers_basis: "Substack profile followerCount" };
    const add = (r) => {
      const engagement = r.likes + r.comments + r.restacks;
      const old = prev.get(r.url) || {};
      rows.push({ ...base, ...r, engagement, eng_rate_pct: followers ? +((engagement / followers) * 100).toFixed(3) : null,
        hook: old.hook || r.hook, format: old.format || "", topic: old.topic || "", why_it_worked: old.why_it_worked || "" });
    };
    // Notes
    let cursor = null;
    for (let i = 0; i < 20; i++) {
      const u = new URL(`https://substack.com/api/v1/reader/feed/profile/${p.id}`);
      u.searchParams.append("types[]", "note");
      if (cursor) u.searchParams.set("cursor", cursor);
      const d = await get(u);
      let old = false;
      for (const it of d.items || []) {
        const m = it.comment;
        if (it.type !== "comment" || !m || m.user_id !== p.id || m.ancestor_path) continue;
        if (Date.parse(m.date) < CUT) { old = true; continue; }
        const att = (m.attachments || [])[0];
        const media = !att ? "text" : att.type === "image" ? "image" : att.type === "post" ? (ownPubs.has(att.post?.publication_id) ? "own-post card" : "restack-with-comment") : att.type === "comment" ? "restack-with-comment" : "external link";
        if (!String(m.body || "").trim() && media !== "image") continue; // bare recommendation cards
        add({ posted: day(m.date), kind: "note", url: `https://substack.com/@${m.handle || c.handle}/note/c-${m.id}`, likes: m.reaction_count || 0, comments: m.children_count || 0, restacks: m.restacks || 0, media, words: words(m.body), hook: firstLine(m.body) });
      }
      cursor = d.nextCursor;
      if (!cursor || old) break;
    }
    // Posts
    const hosts = [p.primaryPublication?.subdomain && `${p.primaryPublication.subdomain}.substack.com`, p.primaryPublication?.custom_domain].filter(Boolean);
    let got = false;
    for (const host of hosts) {
      try {
        const d = await get(`https://${host}/api/v1/archive?sort=new&limit=25`);
        for (const x of Array.isArray(d) ? d : d.posts || []) {
          if (Date.parse(x.post_date) < CUT) continue;
          add({ posted: day(x.post_date), kind: "post", url: x.canonical_url, likes: x.reaction_count ?? 0, comments: x.comment_count || 0, restacks: x.restacks || 0, media: "post", words: x.wordcount ?? null, hook: firstLine(x.title) });
        }
        got = true; break;
      } catch (e) { /* try the next host */ }
    }
    if (!got && hosts.length) problems.push(`${c.handle}: posts unavailable`);
  } catch (e) { problems.push(`${c.handle}: ${e.message}`); }
}

fs.mkdirSync(path.join(PERF, TODAY), { recursive: true });
fs.writeFileSync(path.join(PERF, TODAY, "substack-creator-posts.json"), JSON.stringify({ rows, meta: [{ label: "Source", value: `Substack public API, last 30 days, pulled ${TODAY}` }] }, null, 1));
console.log(JSON.stringify({ rows: rows.length, untagged: rows.filter((r) => !r.format).length, tags_from: prevDay || null, problems }));
