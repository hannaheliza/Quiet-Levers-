// outside-sweep.mjs: find fresh Notes from in-niche creators OUTSIDE the ones @quietlevers follows.
//
//   node tools/outside-sweep.mjs [--max 40] [--min-shared 1] [--since-days 1] [--out DIR]
//
// How it finds them (second degree): reads who each creator in QL's network subscribes to,
// keeps publications QL doesn't follow whose name/description matches the niche (AI, Claude,
// finance, CFO, FP&A, accounting, ops...), ranks them by how many of QL's creators follow them,
// then pulls one page of each one's Notes.
//
// Writes, in DIR (default inputs/data/<today>/):
//   outside-candidates.json  the discovered publications (cached; delete to rediscover)
//   outside-scan.json        sweep-format Notes from the last --since-days (feed to comment-targets.mjs)
//   outside-baselines.json   each creator's median likes from that page (pass as --baseline)
//
// Public, logged-out endpoints only. No credentials, no posting. 2.5s between requests.

import fs from "node:fs";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36";
const HANDLE = process.env.QL_SUBSTACK_HANDLE || "quietlevers";
const NICHE = /\b(ai|a\.i\.|claude|anthropic|llm|gpt|agent|agents|agentic|automat\w*|prompt\w*|finance|financial|cfo|fp&a|fpa|accounting|accountant|controller|audit|excel|spreadsheet|ops|operations|saas|fintech|data|analytics|workflow\w*|productivity|no-?code|build\w*)\b/i;
const OFF = /\b(crypto|bitcoin|trading|stocks?|dividend|real estate|wellness|fitness|recipe|parenting|poetry|fiction|horoscope|astrology)\b/i;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, tries = 0) {
  await sleep(2500);
  const res = await fetch(url, { headers: { "user-agent": UA, accept: "application/json" } });
  if (res.status === 429 && tries < 5) { await sleep(30000 * (tries + 1)); return get(url, tries + 1); }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : d; };
const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };

const day = new Date().toISOString().slice(0, 10);
const dir = arg("out", `inputs/data/${day}`);
fs.mkdirSync(dir, { recursive: true });
const maxN = +arg("max", 40);
const minShared = +arg("min-shared", 1);
const cutoff = Date.now() - +arg("since-days", 1) * 86400000;
const candFile = `${dir}/outside-candidates.json`;
const scanFile = `${dir}/outside-scan.json`;

const subsOf = (p) => (p.subscriptions || []).map((s) => ({
  handle: s.publication?.subdomain, name: s.publication?.name || "", id: s.publication?.author_id,
  blurb: s.publication?.hero_text || "",
})).filter((c) => c.handle && c.id);

// 1. Discover (cached)
let cands;
if (fs.existsSync(candFile)) cands = JSON.parse(fs.readFileSync(candFile, "utf8"));
else {
  const me = await get(`https://substack.com/api/v1/user/${HANDLE}/public_profile`);
  const mine = subsOf(me);
  const known = new Set([HANDLE, ...mine.map((c) => c.handle), "onlycfo", "natesnewsletter"]);
  const tally = new Map();
  for (const c of mine) {
    let p;
    try { p = await get(`https://substack.com/api/v1/user/${c.handle}/public_profile`); }
    catch {
      try { p = await get(`https://substack.com/api/v1/user/${c.id}-/public_profile`); }
      catch (e) { console.error(`${c.handle}: ERR ${e.message}`); continue; }
    }
    for (const s of subsOf(p)) {
      if (known.has(s.handle)) continue;
      const t = tally.get(s.handle) || { ...s, shared: 0, via: [] };
      t.shared++; t.via.push(c.handle); tally.set(s.handle, t);
    }
    console.error(`${c.handle}: follows ${p.subscriptions?.length || 0}`);
  }
  cands = [...tally.values()]
    .filter((c) => c.shared >= minShared)
    .filter((c) => NICHE.test(`${c.name} ${c.handle} ${c.blurb}`) && !OFF.test(`${c.name} ${c.blurb}`))
    .sort((a, b) => b.shared - a.shared)
    .slice(0, maxN);
  fs.writeFileSync(candFile, JSON.stringify(cands, null, 1));
  console.error(`discovered ${tally.size} outside pubs, kept ${cands.length} in-niche`);
}

// 2. Pull one page of Notes each (resumable)
const data = fs.existsSync(scanFile) ? JSON.parse(fs.readFileSync(scanFile, "utf8")) : {};
const medians = {};
for (const c of cands) {
  if (data[c.handle] && !data[c.handle].err) { medians[c.handle] = data[c.handle].median; continue; }
  try {
    const u = new URL(`https://substack.com/api/v1/reader/feed/profile/${c.id}`);
    u.searchParams.append("types[]", "note");
    const d = await get(u);
    const own = (d.items || []).map((it) => it.comment)
      .filter((m, i) => d.items[i].type === "comment" && m && m.user_id === c.id && !m.ancestor_path);
    const med = median(own.map((m) => m.reaction_count || 0));
    const notes = own.filter((m) => new Date(m.date).getTime() >= cutoff).map((m) => ({
      id: m.id, date: m.date, body: m.body,
      likes: m.reaction_count || 0, restacks: m.restacks || 0, replies: m.children_count || 0,
      att: (m.attachments || []).map((a) => a.type),
      url: `https://substack.com/@${m.handle}/note/c-${m.id}`, author: m.name, handle: m.handle,
    }));
    data[c.handle] = { name: c.name, notes, median: med, shared: c.shared };
    medians[c.handle] = med;
    console.error(`${c.handle} (shared ${c.shared}, median ${med}): ${notes.length}`);
  } catch (e) {
    data[c.handle] = { name: c.name, notes: [], err: e.message };
    console.error(`${c.handle}: ERR ${e.message}`);
  }
  fs.writeFileSync(scanFile, JSON.stringify(data));
}
// Baselines are keyed by both subdomain and the note author's handle (they can differ).
for (const v of Object.values(data)) for (const n of v.notes || []) if (v.median != null) medians[n.handle] = v.median;
fs.writeFileSync(`${dir}/outside-baselines.json`, JSON.stringify({ built: new Date().toISOString(), medians }, null, 1));
console.error(`done -> ${scanFile}`);
