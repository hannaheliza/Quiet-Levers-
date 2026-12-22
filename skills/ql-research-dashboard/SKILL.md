---
name: ql-research-dashboard
description: Render the Quiet Levers research dashboard as a visual Artifact after Stage-1 research. Shows every topic idea as a scored (1–10 fit) card with its lane, hook, trend signal, and direct links split into Substack/Web vs YouTube (with view velocity), plus a "Trending this week" strip. ALWAYS run this at the end of RESEARCH, before presenting Gate 1.
---

# Quiet Levers — Research Dashboard

Turn the latest `outputs/research/shortlist-YYYY-MM-DD.md` into a published Artifact so Hannah reviews
the shortlist visually at Gate 1 instead of reading raw markdown.

## When to run
Automatically, at the **end of Stage 1 (RESEARCH)** of the pipeline, right before Gate 1 —
every run, no need to be asked. Also run on request ("show me the dashboard").

## The one stable link — reuse it, never mint a new one
There is ONE dashboard artifact. Always redeploy to it so the link never changes:

- **url:** `https://claude.ai/artifact/UMR6kNTqcUWKGoa6Fks2Fp`
- **title:** `Quiet Levers — Topic Shortlist`
- **favicon:** `🎚️` (keep stable)

Pass that `url` to the Artifact tool on every publish. Only mint a new artifact if that one is
ever deleted — then update this file with the new URL.

## How to render
1. Read the newest `outputs/research/shortlist-*.md` (article candidates) AND the newest
   `outputs/notes/weekly-batches/notes-*.md` (Feed Posts / Substack Notes, from the `ql-feed-notes` skill), if present.
2. Parse the article candidates into `DATA` rows and the trending items into `TRENDING` (schema below).
   - `substack`: the **Substack/Web sources** lines → `[label, url]` pairs.
   - `youtube`: the **YouTube trending** lines → `[title, velocityLabel, url]` triples. If a
     candidate had no YouTube signal, use `[]`.
   - `TRENDING.youtube` / `TRENDING.substack`: from the file's "Trending this week (raw)" section.
   - If YouTube data came from web fallback (no API), set `ytFallback = true` so the strip says so.
2b. Parse the notes file into `NOTES` rows and the news items into `CLAUDE_NEWS` (schema below).
   If there is no notes file this run, set `NOTES=[]` and `CLAUDE_NEWS=[]` — the Feed Posts section
   then shows an empty-state line, which is fine.
3. Copy the template below into `outputs/research/_dashboard.html`, replacing ONLY the `const DATA=[...]`,
   `const TRENDING={...}`, `const NOTES=[...]`, `const CLAUDE_NEWS=[...]`, `ytFallback`, `RUN_DATE`,
   and the summary-strip numbers. Do not restyle. Colours and fonts follow `brand/BRAND.md`; if the
   brand changes, change the token block at the top of the style, not the data.
4. Publish with the Artifact tool: `file_path` = that HTML file, `url` = the stable URL above,
   `favicon` = `🎚️`, `description` = one line naming the run date and candidate count.
5. Give Hannah the link and the Gate-1 prompt. STOP — nothing drafts until she picks.

Before publishing, load the `artifact-design` skill once if you have not this session (house rule).

## Data schema
```js
// one per candidate
{rank:1, lane:"A", score:9, title:"…", promise:"…", hook:"…",
 why:"…",            // one line: why this score
 signal:"…",         // trend signal sentence
 format:"Article", effort:"Low",
 flag:"Adjacent — file-drop loop",  // OPTIONAL: short dedupe/overlap warning pill; omit if none
 substack:[["Label","https://…"], …],
 youtube:[["Video title","~6,772 views/day","https://youtube.com/…"], …]}  // [] if none

// once, top of file
TRENDING = {
 youtube:[{title:"…", vel:"~6,772 views/day", url:"…", lane:"A"}, …],  // top movers
 substack:[{label:"…", url:"…", lane:"A"}, …]
}
ytFallback = false   // true if YouTube came from WebSearch, not the Data API
RUN_DATE = "2026-07-21"

// Feed Posts (Substack Notes) — one per note idea, from outputs/notes/weekly-batches/notes-*.md
NOTES = [
 {rank:1, lane:"A", score:9, angle:"Short label for the idea",
  seq:1, day:"Fri · Aug 8",   // OPTIONAL: for a dated N-day posting plan — seq orders the cards, day shows a badge
  draft:"The actual ~50–150w Note text, ready to tighten and ship.",
  reactLabel:"Creator / source it reacts to", reactUrl:"https://…",  // omit reactUrl for an original Note
  why:"one line: why now / why this score"}
]
// Claude news → short post? — one per recent item
CLAUDE_NEWS = [
 {headline:"Claude Opus 5 released", url:"https://…", verdict:"Yes", why:"one line: the finance hook"}  // verdict: Yes | Maybe | No
]

// Trending Notes from OTHER creators — the signal our Notes react to (from the notes file's creator sweep)
TRENDING_NOTES = [
 {creator:"OnlyCFO", lane:"A", note:"~10–20w gist of their post / Note", url:"https://…", why:"one line: why it's trending"}  // lane: A finance | C general
]
```

## Template
Paste verbatim; inject data only.

```html
<title>Quiet Levers — Topic Shortlist</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;700&display=swap">
<style>
  /* Colours and type from brand/BRAND.md (revised 2026-11-27): ink and coral on stone, lilac as the
     highlighter, Inter Tight + Inter + JetBrains Mono, square corners, no shadows. */
  :root{
    --bg:#E9E3D8; --surface:#F6F2EA; --surface-2:#EDE7DC; --white:#FFFFFF;
    --ink:#141414; --ink-soft:#3D3A35; --ink-mute:#5A554D;
    --line:#CFC7B8; --line-strong:#B5AC9C;
    --lilac:#DCD0F5; --on-lilac:#141414;
    --coral:#E8643A; --link:#A33A16;
    --laneA-bg:#DCD0F5; --laneA-ink:#141414;
    --laneB-bg:#FFFFFF; --laneB-ink:#A33A16;
    --laneC-bg:#EDE7DC; --laneC-ink:#5A554D;
    --laneA-bar:#141414; --laneB-bar:#A33A16; --laneC-bar:#8C877E;
    --yt:#A33A16; --yt-bg:#F4DDD2;
    --score-hi:#141414; --score-mid:#5A554D; --score-lo:#A33A16;
    --shadow:none;
    --radius:6px; --tag-radius:2px;
    --sans:Inter,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;
    --display:"Inter Tight",Inter,system-ui,-apple-system,"Segoe UI",Arial,sans-serif;
    --mono:"JetBrains Mono",ui-monospace,Consolas,monospace;
  }
  @media (prefers-color-scheme:dark){:root{
    --bg:#1F1E1C; --surface:#2A2926; --surface-2:#33312D; --white:#2A2926;
    --ink:#E9E3D8; --ink-soft:#CFC7B8; --ink-mute:#A39C90;
    --line:#3A3833; --line-strong:#4A4741;
    --lilac:#DCD0F5; --on-lilac:#141414;
    --coral:#E8643A; --link:#DCD0F5;
    --laneA-bg:#DCD0F5; --laneA-ink:#141414; --laneB-bg:#3A2A24; --laneB-ink:#F2A487;
    --laneC-bg:#3A3833; --laneC-ink:#CFC7B8; --yt:#F2A487; --yt-bg:#3A2A24;
    --laneA-bar:#DCD0F5; --laneB-bar:#F2A487; --laneC-bar:#A39C90;
    --score-hi:#E9E3D8; --score-mid:#A39C90; --score-lo:#F2A487;
  }}
  :root[data-theme="dark"]{
    --bg:#1F1E1C; --surface:#2A2926; --surface-2:#33312D; --white:#2A2926;
    --ink:#E9E3D8; --ink-soft:#CFC7B8; --ink-mute:#A39C90;
    --line:#3A3833; --line-strong:#4A4741;
    --lilac:#DCD0F5; --on-lilac:#141414;
    --coral:#E8643A; --link:#DCD0F5;
    --laneA-bg:#DCD0F5; --laneA-ink:#141414; --laneB-bg:#3A2A24; --laneB-ink:#F2A487;
    --laneC-bg:#3A3833; --laneC-ink:#CFC7B8; --yt:#F2A487; --yt-bg:#3A2A24;
    --laneA-bar:#DCD0F5; --laneB-bar:#F2A487; --laneC-bar:#A39C90;
    --score-hi:#E9E3D8; --score-mid:#A39C90; --score-lo:#F2A487;
  }
  :root[data-theme="light"]{
    --bg:#E9E3D8; --surface:#F6F2EA; --surface-2:#EDE7DC; --white:#FFFFFF;
    --ink:#141414; --ink-soft:#3D3A35; --ink-mute:#5A554D;
    --line:#CFC7B8; --line-strong:#B5AC9C;
    --lilac:#DCD0F5; --on-lilac:#141414;
    --coral:#E8643A; --link:#A33A16;
    --laneA-bg:#DCD0F5; --laneA-ink:#141414; --laneB-bg:#FFFFFF; --laneB-ink:#A33A16;
    --laneC-bg:#EDE7DC; --laneC-ink:#5A554D; --yt:#A33A16; --yt-bg:#F4DDD2;
    --laneA-bar:#141414; --laneB-bar:#A33A16; --laneC-bar:#8C877E;
    --score-hi:#141414; --score-mid:#5A554D; --score-lo:#A33A16;
  }
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--sans);line-height:1.55;-webkit-font-smoothing:antialiased;}
  .wrap{max-width:1080px;margin:0 auto;padding:32px 24px 80px;}
  .mast{border-bottom:1px solid var(--line-strong);padding-bottom:22px;margin-bottom:26px;}
  .eyebrow{font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--ink-mute);display:flex;align-items:center;gap:8px;font-weight:600;}
  .dot{width:10px;height:10px;background:var(--coral);border:1.5px solid var(--ink);display:inline-block;}
  h1{font-family:var(--display);font-weight:800;font-size:clamp(30px,5vw,44px);line-height:1.08;margin:12px 0 6px;letter-spacing:-.035em;text-wrap:balance;}
  .sub{color:var(--ink-soft);font-size:15.5px;max-width:62ch;}
  .gate{margin-top:16px;display:inline-flex;align-items:center;gap:10px;background:var(--surface-2);border:1px solid var(--line-strong);border-radius:var(--tag-radius);padding:7px 15px;font-size:13.5px;color:var(--ink-soft);}
  .gate b{color:var(--ink);}
  .gate .pulse{width:9px;height:9px;background:var(--coral);border:1.5px solid var(--ink);}
  .summary{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:24px 0 8px;}
  @media(max-width:720px){.summary{grid-template-columns:repeat(2,1fr);}}
  .stat{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:16px;box-shadow:var(--shadow);}
  .stat .k{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-mute);font-weight:600;}
  .stat .v{font-family:var(--display);font-size:30px;font-weight:800;letter-spacing:-.03em;margin-top:4px;font-variant-numeric:tabular-nums;}
  .stat .v small{font-size:15px;color:var(--ink-mute);font-family:var(--sans);font-weight:500;}
  .lanebars{display:flex;gap:4px;margin-top:9px;height:8px;border-radius:0;overflow:hidden;}
  .lanebars i{display:block;height:100%;}
  .legend{display:flex;gap:12px;margin-top:9px;font-size:11.5px;color:var(--ink-mute);flex-wrap:wrap;}
  .legend span{display:inline-flex;align-items:center;gap:5px;}
  .swatch{width:9px;height:9px;border-radius:0;display:inline-block;}
  /* Trending strip */
  .trending{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:22px 0 4px;}
  @media(max-width:720px){.trending{grid-template-columns:1fr;}}
  .tcol{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:16px 18px;box-shadow:var(--shadow);}
  .tcol h3{margin:0 0 10px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-mute);display:flex;align-items:center;gap:8px;font-weight:700;}
  .tcol.yt h3 .tag{background:var(--yt-bg);color:var(--yt);padding:2px 8px;border-radius:var(--tag-radius);font-size:11px;letter-spacing:.04em;}
  .tcol.ss h3 .tag{background:var(--lilac);color:var(--on-lilac);padding:2px 8px;border-radius:var(--tag-radius);font-size:11px;letter-spacing:.04em;}
  .trow{display:flex;gap:8px;align-items:baseline;padding:6px 0;border-top:1px solid var(--line);font-size:13px;}
  .trow:first-of-type{border-top:none;}
  .trow a{color:var(--ink);text-decoration:none;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
  .trow a:hover{color:var(--link);text-decoration:underline;}
  .vel{font-variant-numeric:tabular-nums;color:var(--yt);font-weight:700;font-size:12px;white-space:nowrap;}
  .lanetag{font-size:10px;font-weight:700;padding:1px 6px;border-radius:var(--tag-radius);}
  .lanetag.A{background:var(--laneA-bg);color:var(--laneA-ink);}
  .lanetag.B{background:var(--laneB-bg);color:var(--laneB-ink);}
  .lanetag.C{background:var(--laneC-bg);color:var(--laneC-ink);}
  .fallback{font-size:12px;color:var(--score-lo);margin-top:8px;font-style:italic;}
  .controls{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:26px 0 18px;padding-bottom:16px;border-bottom:1px solid var(--line);}
  .controls .lbl{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-mute);font-weight:600;margin-right:2px;}
  .chip{border:1px solid var(--line-strong);background:var(--surface);color:var(--ink-soft);border-radius:var(--tag-radius);padding:6px 14px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;transition:all .15s;}
  .chip:hover{border-color:var(--ink);color:var(--ink);}
  .chip[aria-pressed="true"]{background:var(--ink);color:var(--bg);border-color:var(--ink);}
  .spacer{flex:1 1 auto;}
  .count-note{font-size:13px;color:var(--ink-mute);}
  .cards{display:flex;flex-direction:column;gap:16px;}
  .card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);overflow:hidden;display:grid;grid-template-columns:96px 1fr;}
  @media(max-width:640px){.card{grid-template-columns:1fr;}}
  .scorecol{background:var(--surface-2);border-right:1px solid var(--line);padding:18px 12px;display:flex;flex-direction:column;align-items:center;gap:6px;}
  @media(max-width:640px){.scorecol{flex-direction:row;justify-content:flex-start;border-right:none;border-bottom:1px solid var(--line);}}
  .rank{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:var(--ink-mute);font-weight:700;}
  .score{font-family:var(--display);font-size:38px;font-weight:800;letter-spacing:-.03em;line-height:1;font-variant-numeric:tabular-nums;}
  .score small{font-size:15px;color:var(--ink-mute);font-weight:500;}
  .meter{width:46px;height:6px;border-radius:0;background:var(--line);overflow:hidden;}
  @media(max-width:640px){.meter{width:80px;}}
  .meter i{display:block;height:100%;border-radius:0;}
  .body{padding:18px 20px 20px;min-width:0;}
  .toprow{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;}
  .lane{font-size:11.5px;font-weight:700;letter-spacing:.03em;padding:3px 10px;border-radius:var(--tag-radius);}
  .lane.A{background:var(--laneA-bg);color:var(--laneA-ink);}
  .lane.B{background:var(--laneB-bg);color:var(--laneB-ink);}
  .lane.C{background:var(--laneC-bg);color:var(--laneC-ink);}
  .meta{font-size:12px;color:var(--ink-mute);display:inline-flex;gap:5px;align-items:center;}
  .meta b{color:var(--ink-soft);font-weight:600;}
  .flag{margin-left:auto;font-size:11px;font-weight:700;color:var(--score-lo);background:color-mix(in srgb,var(--score-lo) 14%,transparent);border:1px solid color-mix(in srgb,var(--score-lo) 40%,transparent);padding:3px 9px;border-radius:var(--tag-radius);}
  h2{font-family:var(--display);font-size:20px;line-height:1.2;margin:2px 0 8px;font-weight:800;letter-spacing:-.02em;text-wrap:balance;}
  .promise{font-size:14.5px;color:var(--ink-soft);margin:0 0 12px;}
  .hook{border-left:4px solid var(--lilac);padding:6px 0 6px 13px;margin:0 0 13px;color:var(--ink);font-size:14.5px;font-weight:500;}
  .why{font-size:13px;color:var(--ink-soft);background:var(--surface-2);border-radius:var(--radius);padding:9px 12px;margin:0 0 13px;}
  .why b{color:var(--ink);}
  .signal{font-size:13.5px;color:var(--ink-soft);margin:0 0 12px;}
  .srcgroup{margin-top:11px;}
  .srclabel{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-mute);font-weight:700;margin:0 0 7px;display:flex;align-items:center;gap:7px;}
  .srclabel .pill{padding:1px 7px;border-radius:var(--tag-radius);font-size:10px;}
  .srclabel .pill.ss{background:var(--lilac);color:var(--on-lilac);}
  .srclabel .pill.yt{background:var(--yt-bg);color:var(--yt);}
  .links{display:flex;flex-wrap:wrap;gap:7px;}
  .links a{font-size:12.5px;text-decoration:none;color:var(--ink);background:var(--surface-2);border:1px solid var(--line-strong);border-radius:var(--tag-radius);padding:5px 10px;transition:all .15s;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-flex;align-items:center;gap:6px;}
  .links a:hover{border-color:var(--ink);color:var(--link);}
  .links a.sslink::before{content:"↗";color:var(--link);font-weight:700;}
  .links a.ytlink::before{content:"▶";color:var(--yt);font-weight:700;font-size:10px;}
  .links a .vbadge{color:var(--yt);font-weight:700;font-variant-numeric:tabular-nums;font-size:11px;}
  .foot{margin-top:34px;padding-top:18px;border-top:1px solid var(--line);font-size:12.5px;color:var(--ink-mute);line-height:1.7;}
  .foot b{color:var(--ink-soft);}
  /* Feed posts / Substack Notes */
  .feed{margin-top:36px;padding-top:26px;border-top:1px solid var(--line-strong);}
  .feedhead{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:6px;}
  .feedhead h2{margin:0;padding:0;border:none;}
  .feedsub{font-size:13px;color:var(--ink-mute);}
  .feednote{font-size:13px;color:var(--ink-soft);margin:0 0 16px;}
  .notecards{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
  @media(max-width:720px){.notecards{grid-template-columns:1fr;}}
  .notecard{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:15px 16px;display:flex;flex-direction:column;gap:9px;}
  .ntop{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}
  .nscore{font-family:var(--display);font-weight:800;font-size:15px;font-variant-numeric:tabular-nums;padding:1px 8px;border-radius:var(--tag-radius);background:var(--surface-2);}
  .nangle{font-weight:700;font-size:14.5px;color:var(--ink);}
  .nday{font-size:10px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--on-lilac);background:var(--lilac);border:0;padding:2px 8px;border-radius:var(--tag-radius);}
  .ndraft{font-size:13.5px;line-height:1.5;color:var(--ink-soft);border-left:3px solid var(--lilac);padding-left:11px;margin:0;white-space:pre-wrap;}
  .nreact{font-size:12px;color:var(--ink-mute);}
  .nreact a{color:var(--link);text-decoration:none;}
  .nreact a:hover{text-decoration:underline;}
  /* Claude news strip */
  .newsstrip{margin-top:16px;}
  .tcol.news h3 .tag{background:var(--laneC-bg);color:var(--laneC-ink);padding:2px 8px;border-radius:var(--tag-radius);font-size:11px;letter-spacing:.04em;}
  .newsrow{padding:7px 0;border-top:1px solid var(--line);}
  .newsrow:first-of-type{border-top:none;}
  .verdict{font-size:10px;font-weight:800;padding:1px 7px;border-radius:var(--tag-radius);text-transform:uppercase;letter-spacing:.03em;white-space:nowrap;}
  .verdict.yes{background:color-mix(in srgb,var(--score-hi) 18%,transparent);color:var(--score-hi);}
  .verdict.maybe{background:color-mix(in srgb,var(--score-mid) 20%,transparent);color:var(--score-mid);}
  .verdict.no{background:color-mix(in srgb,var(--score-lo) 18%,transparent);color:var(--score-lo);}
  .newswhy{font-size:11.5px;color:var(--ink-mute);margin:3px 0 0;padding-left:2px;}
  /* Trending Notes from other creators */
  .notestrend{margin:0 0 18px;}
  .tcol.cn h3 .tag{background:var(--lilac);color:var(--on-lilac);padding:2px 8px;border-radius:var(--tag-radius);font-size:11px;letter-spacing:.04em;}
  .cnrow{padding:7px 0;border-top:1px solid var(--line);}
  .cnrow:first-of-type{border-top:none;}
</style>

<div class="wrap">
  <header class="mast">
    <div class="eyebrow"><span class="dot"></span> Quiet Levers · Research · Stage 1</div>
    <h1>Topic Shortlist</h1>
    <p class="sub">Trend sweep across Substack &amp; the web plus YouTube velocity — every idea scored 1–10 for fit with the three content lanes. <span id="runstamp"></span></p>
    <div class="gate"><span class="pulse"></span> <b>Gate&nbsp;1 — awaiting your pick.</b>&nbsp;Nothing drafts until you choose.</div>
  </header>

  <section class="summary" aria-label="Run summary">
    <div class="stat"><div class="k">Candidates</div><div class="v" id="s-count">0</div></div>
    <div class="stat"><div class="k">Avg fit</div><div class="v" id="s-avg">0<small>/10</small></div></div>
    <div class="stat"><div class="k">Top fit</div><div class="v" id="s-top">0<small>/10</small></div></div>
    <div class="stat">
      <div class="k">Lane mix</div>
      <div class="v" id="s-mix" style="font-size:16px;margin-top:6px;"></div>
      <div class="lanebars" id="s-bars"></div>
      <div class="legend">
        <span><i class="swatch" style="background:var(--laneA-bar)"></i>Finance</span>
        <span><i class="swatch" style="background:var(--laneB-bar)"></i>Parent</span>
        <span><i class="swatch" style="background:var(--laneC-bar)"></i>General</span>
      </div>
    </div>
  </section>

  <section class="trending" aria-label="Trending this week">
    <div class="tcol yt"><h3><span class="tag">▶ YouTube</span> Trending in your lanes</h3><div id="t-yt"></div><div class="fallback" id="yt-fallback" hidden>YouTube figures from web search this run — API was unavailable, treat as directional.</div></div>
    <div class="tcol ss"><h3><span class="tag">↗ Substack</span> Hot posts this week</h3><div id="t-ss"></div></div>
  </section>

  <div class="controls">
    <span class="lbl">Lane</span>
    <button class="chip" data-filter="all" aria-pressed="true">All</button>
    <button class="chip" data-filter="A" aria-pressed="false">Finance</button>
    <button class="chip" data-filter="B" aria-pressed="false">Parent</button>
    <button class="chip" data-filter="C" aria-pressed="false">General</button>
    <span class="spacer"></span>
    <span class="lbl">Sort</span>
    <button class="chip" data-sort="rank" aria-pressed="true">Rank</button>
    <button class="chip" data-sort="score" aria-pressed="false">Fit</button>
    <span class="count-note" id="countNote"></span>
  </div>

  <div class="cards" id="cards"></div>

  <section class="feed" aria-label="Feed posts — Substack Notes">
    <div class="feedhead">
      <h2>Feed Posts <span style="font-size:13px;color:var(--ink-mute);font-family:var(--sans);font-weight:500;">· Substack Notes</span></h2>
      <span class="feedsub">Short, reactive posts — not newsletters. Pick which to ship.</span>
    </div>
    <p class="feednote">Sourced from what creators in the Claude / AI / finance niche are posting this week, plus the latest Claude news. Each is a ready-to-tighten ~50–150-word Note.</p>
    <div class="notestrend">
      <div class="tcol cn"><h3><span class="tag">✎ Notes feed</span> Trending from other finance &amp; general creators</h3><div id="t-cnotes"></div></div>
    </div>
    <div class="notecards" id="notecards"></div>
    <div class="newsstrip">
      <div class="tcol news"><h3><span class="tag">◆ Claude news</span> Worth a short post?</h3><div id="t-news"></div></div>
    </div>
  </section>

  <div class="foot" id="foot"></div>
</div>

<script>
// ===== INJECT: replace DATA, TRENDING, NOTES, TRENDING_NOTES, CLAUDE_NEWS, ytFallback, RUN_DATE per run =====
const RUN_DATE="2026-07-21";
const ytFallback=false;
const DATA=[/* rows per schema */];
const TRENDING={youtube:[/* {title,vel,url,lane} */], substack:[/* {label,url,lane} */]};
const NOTES=[/* {rank,lane,score,angle,draft,reactLabel,reactUrl,why} */];
const TRENDING_NOTES=[/* {creator,lane,note,url,why} — real short posts/Notes from OTHER creators */];
const CLAUDE_NEWS=[/* {headline,url,verdict,why} */];
// ===== end inject =====

const laneName={A:"Finance",B:"Parent",C:"General"};
function scoreColor(s){return s>=9?"var(--score-hi)":s>=8?"var(--score-mid)":"var(--score-lo)";}
const cardsEl=document.getElementById("cards"), note=document.getElementById("countNote");
let filter="all", sort="rank";

// summary
document.getElementById("runstamp").textContent="Run "+RUN_DATE+".";
document.getElementById("s-count").textContent=DATA.length;
const avg=DATA.length?(DATA.reduce((a,d)=>a+d.score,0)/DATA.length):0;
document.getElementById("s-avg").innerHTML=avg.toFixed(1)+"<small>/10</small>";
document.getElementById("s-top").innerHTML=(DATA.length?Math.max(...DATA.map(d=>d.score)):0)+"<small>/10</small>";
const cnt={A:0,B:0,C:0}; DATA.forEach(d=>cnt[d.lane]++);
document.getElementById("s-mix").innerHTML=`${cnt.A}·A&nbsp; ${cnt.B}·B&nbsp; ${cnt.C}·C`;
document.getElementById("s-bars").innerHTML=
  `<i style="flex:${cnt.A||0.01};background:var(--laneA-bar)"></i><i style="flex:${cnt.B||0.01};background:var(--laneB-bar)"></i><i style="flex:${cnt.C||0.01};background:var(--laneC-bar)"></i>`;

// trending strip
document.getElementById("t-yt").innerHTML=TRENDING.youtube.map(v=>
  `<div class="trow"><span class="lanetag ${v.lane}">${v.lane}</span><a href="${v.url}" target="_blank" rel="noopener">${v.title}</a><span class="vel">${v.vel||""}</span></div>`).join("")||`<div class="trow" style="color:var(--ink-mute)">No YouTube movers surfaced this run.</div>`;
document.getElementById("t-ss").innerHTML=TRENDING.substack.map(s=>
  `<div class="trow"><span class="lanetag ${s.lane}">${s.lane}</span><a href="${s.url}" target="_blank" rel="noopener">${s.label}</a></div>`).join("")||`<div class="trow" style="color:var(--ink-mute)">No standout posts this run.</div>`;
if(ytFallback) document.getElementById("yt-fallback").hidden=false;

// trending Notes from OTHER creators (the signal we react to)
document.getElementById("t-cnotes").innerHTML = (typeof TRENDING_NOTES!=="undefined" && TRENDING_NOTES.length) ? TRENDING_NOTES.map(n=>
  `<div class="cnrow"><div class="trow"><span class="lanetag ${n.lane}">${n.lane}</span><a href="${n.url}" target="_blank" rel="noopener"><b>${n.creator}</b> — ${n.note}</a></div>${n.why?`<div class="newswhy">${n.why}</div>`:""}</div>`).join("") : `<div class="trow" style="color:var(--ink-mute)">No trending Notes surfaced this run.</div>`;

// feed posts (Substack Notes) — rendered once, sorted by fit
document.getElementById("notecards").innerHTML = NOTES.length ? NOTES.slice().sort((a,b)=>((a.seq||99)-(b.seq||99))||(b.score-a.score)).map(n=>
  `<article class="notecard" data-lane="${n.lane}">
     <div class="ntop">
       ${n.day?`<span class="nday">${n.day}</span>`:""}
       <span class="nscore" style="color:${scoreColor(n.score)}">${n.score}<small style="font-size:10px;color:var(--ink-mute);font-family:var(--sans);">/10</small></span>
       <span class="lanetag ${n.lane}">${n.lane}</span>
       <span class="nangle">${n.angle}</span>
     </div>
     <p class="ndraft">${n.draft}</p>
     ${n.reactUrl?`<div class="nreact">↩ reacting to <a href="${n.reactUrl}" target="_blank" rel="noopener">${n.reactLabel||"source"}</a></div>`:(n.reactLabel?`<div class="nreact">↩ ${n.reactLabel}</div>`:"")}
   </article>`).join("") : `<div style="color:var(--ink-mute)">No Note ideas this run.</div>`;

// claude news → short post?
document.getElementById("t-news").innerHTML = CLAUDE_NEWS.length ? CLAUDE_NEWS.map(x=>
  `<div class="newsrow"><div class="trow"><span class="verdict ${(x.verdict||"").toLowerCase()}">${x.verdict}</span><a href="${x.url}" target="_blank" rel="noopener">${x.headline}</a></div><div class="newswhy">${x.why}</div></div>`).join("") : `<div class="trow" style="color:var(--ink-mute)">No Claude news surfaced this run.</div>`;

function render(){
  let rows=DATA.filter(d=>filter==="all"||d.lane===filter);
  rows.sort((a,b)=> sort==="score" ? (b.score-a.score||a.rank-b.rank) : a.rank-b.rank);
  cardsEl.innerHTML=rows.map(d=>`
   <article class="card" data-lane="${d.lane}">
     <div class="scorecol">
       <span class="rank">#${d.rank}</span>
       <span class="score" style="color:${scoreColor(d.score)}">${d.score}<small>/10</small></span>
       <span class="meter"><i style="width:${d.score*10}%;background:${scoreColor(d.score)}"></i></span>
     </div>
     <div class="body">
       <div class="toprow">
         <span class="lane ${d.lane}">Lane ${d.lane} · ${laneName[d.lane]}</span>
         <span class="meta"><b>Format</b> ${d.format}</span>
         <span class="meta"><b>Effort</b> ${d.effort}</span>
         ${d.flag?`<span class="flag">⚠ ${d.flag}</span>`:""}
       </div>
       <h2>${d.title}</h2>
       <p class="promise">${d.promise}</p>
       <p class="hook">"${d.hook}"</p>
       <p class="why"><b>Why ${d.score}/10 —</b> ${d.why}</p>
       <p class="signal"><b>Trend signal.</b> ${d.signal}</p>
       ${d.substack&&d.substack.length?`<div class="srcgroup"><div class="srclabel"><span class="pill ss">↗ Substack / Web</span></div><div class="links">${d.substack.map(l=>`<a class="sslink" href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join("")}</div></div>`:""}
       ${d.youtube&&d.youtube.length?`<div class="srcgroup"><div class="srclabel"><span class="pill yt">▶ YouTube</span></div><div class="links">${d.youtube.map(l=>`<a class="ytlink" href="${l[2]}" target="_blank" rel="noopener">${l[0]}${l[1]?` <span class="vbadge">${l[1]}</span>`:""}</a>`).join("")}</div></div>`:""}
     </div>
   </article>`).join("");
  note.textContent=`${rows.length} of ${DATA.length} shown`;
}
document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{
  filter=b.dataset.filter;
  document.querySelectorAll("[data-filter]").forEach(x=>x.setAttribute("aria-pressed",x===b));
  render();
}));
document.querySelectorAll("[data-sort]").forEach(b=>b.addEventListener("click",()=>{
  sort=b.dataset.sort;
  document.querySelectorAll("[data-sort]").forEach(x=>x.setAttribute("aria-pressed",x===b));
  render();
}));
document.getElementById("foot").innerHTML=
  `<b>Dedupe:</b> the orchestrator checks each candidate against the Notion Content Pipeline before drafting; flagged overlaps are noted at Gate 1.<br><b>Method:</b> Substack/web read for written trend signal; YouTube via Data API v3 velocity (views ÷ days live)${ytFallback?" — unavailable this run, web fallback used":""}. Fit weighs lane match, teachable-workflow framing, cross-source trend strength, draft effort, and distinctness from the pipeline. Full write-up: outputs/research/shortlist-${RUN_DATE}.md.`;
render();
</script>
```
