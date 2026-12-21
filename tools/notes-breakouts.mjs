// notes-breakouts.mjs: find Substack Notes that broke out relative to their author's normal.
//
//   node tools/notes-breakouts.mjs sweep          [--pages 4] [--since-days 0] [--out FILE]
//   node tools/notes-breakouts.mjs breakouts FILE [--min-ratio 3] [--min-likes 10] [--since-days 0]
//                                              [--baseline inputs/data/baselines.json]
//   node tools/notes-breakouts.mjs baselines FILE   -> writes inputs/data/baselines.json
//
// Daily scan:  sweep --pages 1 --since-days 2  then  breakouts FILE --baseline inputs/data/baselines.json
//              (a 1-page pull is too few notes to know a creator's normal, so the medians come from
//               the last deep sweep. Refresh baselines monthly with a --pages 8 sweep.)
// Young notes: a note 1-2 days old is still climbing, so the daily scan uses --min-ratio 2.
//
// sweep:     reads the creators @quietlevers publicly subscribes to (from her public profile),
//            pulls each one's recent Notes with likes / restacks / replies, writes one JSON file.
//            Resumable: re-running skips creators already in the file.
// breakouts: scores every note against its own author's median likes, so a small creator's
//            hit counts the same as a big creator's. Prints a JSON array of breakouts.
//
// Public, logged-out endpoints only. No credentials, no posting. Substack rate-limits hard,
// so every request waits 2.5s and backs off on HTTP 429. A full sweep takes ~10-15 minutes.

import fs from "node:fs";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36";
const HANDLE = process.env.QL_SUBSTACK_HANDLE || "quietlevers";
// Off-niche subscriptions (wellness, personal finance). Edit freely.
const SKIP = new Set(["mindfulmovementacademy", "yourrichbff", "helenadibiase", "wanderwealth"]);
// Niche creators she doesn't subscribe to but should benchmark against: [handle, label].
const EXTRA = [["onlycfo", "OnlyCFO"], ["natesnewsletter", "Nate's Newsletter"]];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, tries = 0) {
  await sleep(2500);
  const res = await fetch(url, { headers: { "user-agent": UA, accept: "application/json" } });
  if (res.status === 429 && tries < 5) { await sleep(30000 * (tries + 1)); return get(url, tries + 1); }
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const arg = (name, dflt) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : dflt;
};

async function creatorList() {
  const p = await get(`https://substack.com/api/v1/user/${HANDLE}/public_profile`);
  const list = (p.subscriptions || [])
    .map((s) => ({ handle: s.publication?.subdomain, name: s.publication?.name, id: s.publication?.author_id }))
    .filter((c) => c.id && c.handle && !SKIP.has(c.handle));
  for (const [handle, name] of EXTRA) {
    if (list.some((c) => c.handle === handle)) continue;
    try {
      const x = await get(`https://substack.com/api/v1/user/${handle}/public_profile`);
      list.push({ handle, name, id: x.id });
    } catch { /* skip creators that fail to resolve */ }
  }
  return list;
}

async function sweep() {
  const pages = +arg("pages", 4);
  const sinceDays = +arg("since-days", 0);
  const cutoff = sinceDays ? Date.now() - sinceDays * 86400000 : 0;
  const day = new Date().toISOString().slice(0, 10);
  const out = arg("out", `inputs/data/${day}/sweep.json`);
  fs.mkdirSync(out.replace(/[\\/][^\\/]*$/, ""), { recursive: true });
  const data = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, "utf8")) : {};

  for (const c of await creatorList()) {
    if (data[c.handle] && !data[c.handle].err) continue;
    const notes = [];
    let cursor = null;
    try {
      for (let i = 0; i < pages; i++) {
        const u = new URL(`https://substack.com/api/v1/reader/feed/profile/${c.id}`);
        u.searchParams.append("types[]", "note");
        if (cursor) u.searchParams.set("cursor", cursor);
        const d = await get(u);
        let old = false;
        for (const it of d.items || []) {
          const m = it.comment;
          // Own top-level notes only: no replies, no restacks of other people.
          if (it.type !== "comment" || !m || m.user_id !== c.id || m.ancestor_path) continue;
          if (cutoff && new Date(m.date).getTime() < cutoff) { old = true; continue; }
          notes.push({
            id: m.id, date: m.date, body: m.body,
            likes: m.reaction_count || 0, restacks: m.restacks || 0, replies: m.children_count || 0,
            att: (m.attachments || []).map((a) => a.type),
            url: `https://substack.com/@${m.handle}/note/c-${m.id}`, author: m.name, handle: m.handle,
          });
        }
        cursor = d.nextCursor;
        if (!cursor || old) break;
      }
      data[c.handle] = { name: c.name, notes };
      console.error(`${c.handle}: ${notes.length}`);
    } catch (e) {
      data[c.handle] = { name: c.name, notes, err: e.message };
      console.error(`${c.handle}: ERR ${e.message}`);
    }
    fs.writeFileSync(out, JSON.stringify(data));
  }
  console.error(`done -> ${out}`);
}

const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };

function breakouts() {
  const file = process.argv[3];
  const minRatio = +arg("min-ratio", 3);
  const minLikes = +arg("min-likes", 10);
  const sinceDays = +arg("since-days", 0);
  const cutoff = sinceDays ? Date.now() - sinceDays * 86400000 : 0;
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  const basePath = arg("baseline", null);
  const base = basePath ? JSON.parse(fs.readFileSync(basePath, "utf8")).medians : null;
  const rows = [];
  for (const [handle, c] of Object.entries(data)) {
    const ns = c.notes || [];
    let med;
    if (base) {
      if (base[handle] === undefined) continue; // creator not in baseline yet
      med = Math.max(base[handle], 2);
    } else {
      if (ns.length < 8) continue; // too few notes to know what "normal" is
      med = Math.max(median(ns.map((n) => n.likes)), 2);
    }
    for (const n of ns) {
      if (cutoff && new Date(n.date).getTime() < cutoff) continue;
      const ratio = n.likes / med;
      if (ratio >= minRatio && n.likes >= minLikes) {
        rows.push({ ...n, creator: c.name, creatorMedian: med, ratio: +ratio.toFixed(1),
          words: n.body.split(/\s+/).filter(Boolean).length });
      }
    }
  }
  rows.sort((a, b) => b.ratio - a.ratio);
  console.log(JSON.stringify(rows, null, 1));
}

function baselines() {
  const data = JSON.parse(fs.readFileSync(process.argv[3], "utf8"));
  const medians = {};
  for (const [handle, c] of Object.entries(data)) {
    if ((c.notes || []).length >= 8) medians[handle] = median(c.notes.map((n) => n.likes));
  }
  const out = arg("out", "inputs/data/baselines.json");
  fs.writeFileSync(out, JSON.stringify({ from: process.argv[3], built: new Date().toISOString(), medians }, null, 1));
  console.error(`${Object.keys(medians).length} creator baselines -> ${out}`);
}

const cmd = process.argv[2];
if (cmd === "sweep") await sweep();
else if (cmd === "breakouts") breakouts();
else if (cmd === "baselines") baselines();
else console.error("usage: notes-breakouts.mjs sweep|breakouts|baselines ...");
