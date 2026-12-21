---
name: ql-morning-brief
description: Hannah's daily morning run. Pulls her LinkedIn + Substack numbers and the 20 tracked creators, scans what is trending in AI × finance, keeps the hot-topic list for the next two weeks, writes the morning briefing and files it in Notion (Quiet levers / Morning briefs). Runs unattended at 7:15 from Task Scheduler (tools/perf/morning-run.ps1). Also use on request: "morning brief", "what's trending", "hot topics", and "refresh the dashboard" (step 8, interactive only).
---

# Morning brief

One run a day. Read-only everywhere outside this project: never post, like, comment, restack,
connect, or create Taplio drafts. The output is local files plus one Notion page a day under
Quiet levers / Morning briefs. The dashboard (https://claude.ai/artifact/U8aWSJ5hHu8mSWGBotoaer,
slug in `tools/perf/dashboard.json`) reads LinkedIn live; its file datasets are refreshed in step 8,
which needs an interactive session (artifact writes ask for approval on every call, so an unattended
run cannot do them: skip step 8 there).

Use `TODAY` = local date (YYYY-MM-DD) and `NOW` = local ISO time with offset (`date -Iseconds`).
Work from the project root. Keep going if one step fails: note it, and it goes into the briefing's
"Action needed" section and the run log.

## 0. Rules to load first
- `inputs/brand/brand.md`: audience (senior execs, PE partners first), lanes, and the guardrails
  (practitioner-teaching framing only, never name an employer, never imply more than one job).
- `Post rules/linkedin-posts.md` and `Post rules/substack-posts.md`: the buckets (reach, trust, proof) and what each post
  needs. They win over the playbook.
- `outputs/analysis/linkedin-playbook.md` sections 4 and 8 (format codes F1–F12, rejected ideas).
- `outputs/research/newsletter-ideas.md`: ideas from the newsletters Hannah gets. An unattended run never opens her inbox;
  it only reads this file. If "Last read" is more than 3 days old, add one line under Action needed: "Newsletters last read
  <date>. Run the daily scan or ask for LinkedIn ideas to refresh."
- Never use Hannah's real revenue close (or any employer data) as example material. Hypothetical only.

## 1. Her Substack numbers
The 7:00 Task Scheduler job already ran `tools/substack-snapshot.mjs`. Read the last block of
`inputs/substack-stats/run-log.txt`. If it says COOKIE EXPIRED or today's date is missing from
`inputs/substack-stats/daily-log.csv`, run `cmd //c "tools\\daily-snapshot.cmd"` once; if it still
fails, put "Substack login cookie expired: re-paste SUBSTACK_SID in .env" under Action needed.

## 2. Her LinkedIn posts
- Taplio `get_post_analytics` with `from` = TODAY − 30 days, `limit` 100.
- Save `inputs/perf/TODAY/linkedin-own.json` as `{rows:[{id, posted, impressions, likes, comments, shares, media_type}]}`
  (daily history for later analysis).
- Any post id missing from `tools/perf/li-tags.json`: append `{id, format, hook_type, topic}` using the
  playbook codes (F1–F12, P1, P2, L, O). Keep the file's existing rows and note.

## 3. The 20 tracked creators (`tools/perf/creators.json`)
- **LinkedIn (≤ 10 Taplio calls; `search_inspiration` shares a 50/day allowance with Hannah):** for each
  LinkedIn creator, `search_inspiration` with `author` = handle, `max_days_old` 7, `limit` 15, `lang` "en".
  Start from the newest earlier `inputs/perf/*/linkedin-creator-posts.json`, upsert by url (refresh
  likes/comments/shares/engagement/eng_rate_pct for known posts; add new ones fully tagged with the same
  schema and format codes), drop rows posted more than 30 days ago, and write
  `inputs/perf/TODAY/linkedin-creator-posts.json`. Drop pure hiring posts.
- **Substack (free, public API):** `node tools/perf/substack-creators.mjs` writes
  `inputs/perf/TODAY/substack-creator-posts.json`, carrying over tags for known urls. Then fill
  `format`, `topic`, `hook` (and `why_it_worked` for each creator's top 2) on rows where `format` is empty,
  using the N codes (N1 reaction to a rising article, N2 one-liner, N3 save-this list, N4 build story,
  N5 hot take, N6 promo of own post, N7 personal, N8 question, O other). Hannah's own rows are included.
- `node tools/perf/creator-rollup.mjs` rewrites `inputs/perf/TODAY/linkedin-creators.json` and
  `substack-creators.json` from the posts files.
- **Mondays only:** recompute the patterns. Write a short script (scratch, not in the project) that computes
  medians by format, hook type, length and media, and lift vs each creator's own median, then rewrite
  `inputs/perf/TODAY/linkedin-patterns.json` and `substack-patterns.json` (6–8 rows each:
  `{platform, pattern, evidence (numbers with n), example_url, how_hannah_uses_it}`), strongest first.
  Other days, copy the newest patterns files into TODAY's folder unchanged.

## 4. Trend scan (≤ 10 web searches, ≤ 4 YouTube search.list, ≤ 3 Substack searches)
Last 24–72 hours first. Topics: Anthropic/Claude and OpenAI finance features, Microsoft/NetSuite/SAP/Workday
AI, AI in audit, CFO surveys, PE firms and AI in portfolio companies, CFO moves and deal news with a
finance-function angle, AI agent incidents and controls, budgeting/planning with AI.
- YouTube: `node tools/perf/youtube-velocity.mjs "Claude finance" "AI CFO" "AI FP&A" "Claude Code Excel"`
  (reads the key from .env itself; prints videos of the last 7 days ranked by views per day).
- Substack: `https://substack.com/api/v1/top/search?query=<q>` with User-Agent "Mozilla/5.0".
- Write `outputs/briefings/trends-TODAY.json` → `{rows:[{headline, url, source, published, signal, why_it_matters, lane}]}`,
  8–14 rows, most important first. Real dates and working URLs only.

## 5. Hot-topic list (`outputs/briefings/hot-topics.json`)
Rows: `{id, topic, angle, platform, bucket, format, heat, why_now, target_week, sources, status, first_seen, last_seen}`.
`bucket` is `Reach`, `Trust` or `Proof`. Fill it in on older rows that don't have one.
- A topic that shows up again: `last_seen` = TODAY, heat = max(old, new), merge sources (max 3).
- Not seen for 3+ days: heat − 1 per run. Heat below 4: status "dropped".
- Hannah posted it (LinkedIn post or Substack Note/post in the last 2 days covers it): status "used".
- Open ideas in `outputs/research/newsletter-ideas.md` count as candidates. Don't use one marked "not confirmed" until you've
  found its original source.
- Add new topics so 8–12 stay active, with at least 3 in each of Reach and Proof and 2 in Trust. Each has an angle
  Hannah can take a position on, test or show (not a list of questions to ask a team), a playbook format code, and
  passes the PE-partner screen. None repeats her last 30
  days of posts or the playbook's rejected list.
- Dedupe new topics against the Notion Content Pipeline (`notion-search` with
  `data_source_url` = `collection://9da9d0b8-47a6-4cd7-9ddf-16be317fd614`); if one overlaps, keep it and
  say so in `why_now`. If Notion isn't reachable, skip this and say so in the run log.
- `target_week` = the Monday of next week, or the week after for topics that fit later (holidays, events).

## 6. The briefing (`outputs/briefings/TODAY.md`, ≤ 300 words)
Use exactly these `##` headings, bullets starting with `- `, links as `[label](url)`:
- `## Action needed` only when something broke (cookie, sign-in, a failed step).
- `## Your numbers` (always): 2–3 bullets from today's data: yesterday's post vs her 30-day median (impressions,
  engagement), LinkedIn followers and Substack subscribers change, any post or Note that is clearly
  beating or missing her median.
- `## What moved in the last 24h`: 3–5 bullets, each with a link and the finance angle.
- `## Take for this week`: the 2 hottest active topics from different buckets, each with its bucket, a first line she
  could post, and the guide that goes with it (`Post rules/guides-to-link.md`).
- `## Watch list`: 2–3 developing stories.
Name her scheduled posts by date and title ("your Dec 21 post \"Five checks…\""), never by the
plan's letter (A, B, D…): she reads this on her phone without the plan open.
Write in plain American English; no hype words.

## 7. File the briefing in Notion
1. `node tools/perf/notion-brief.mjs` → writes `outputs/briefings/TODAY.notion.md` (the briefing plus the
   active hot-topic table and a dashboard link) and prints `{title, parent_page_id, content_path}`.
2. `notion-fetch` the parent page (`parent_page_id`). If a child `<page>` with this `title` is already
   there (a second run today), `notion-update-page` it with `replace_content` = the file's text.
   Otherwise `notion-create-pages` with `parent` `{"page_id": parent_page_id}`, top-level
   `allow_async: false`, one page: `properties {"title": title}`, `icon "☕"`, `content` = the file's
   text, unchanged.
3. If Notion refuses or is unreachable, keep the local files, add "Notion page not created: <error>" to
   the run log, and stop here.

## 8. Refresh the dashboard (interactive sessions only, on "refresh the dashboard")
1. `node tools/perf/build-datasets.mjs`, then `node tools/perf/publish-plan.mjs` (JSON list of changed datasets).
2. `upload_asset` refuses files outside the session's readable folders: copy each item's `path` to the
   scratchpad first and upload the copies (slug; files `[{name, path}]`).
3. Per item: `db_get` `datasets/<dataset>` for its version → `db_write` one `update` op with `ifVersion`:
   `{"source": {"format": "json", "kind": "file", "name": "<name>", "url": "<new /_blob/ url>"}, "updated": {"at": NOW, "by": "Claude"}}`
   → only after that write succeeds, `delete_asset` the item's `old_asset_id` (if any).
4. `node tools/perf/publish-plan.mjs --record '[{"dataset":…, "asset_id":…, "rows_sha":…}, …]'` for the ones that succeeded.
Never write `files/*`, `dash/*` or a dataset's query, and never delete an asset a dataset still points to.
If a write is refused, stop and report it.

## 9. Log and reply
Append one line to `outputs/briefings/run-log.txt`:
`TODAY | taplio_search_calls=N | web_searches=N | notion=<page url or error> | dashboard=<published ids or skipped> | problems=<short or none>`.
Reply with at most 6 lines: the Notion page link, the top 2 hot topics, the numbers headline, and any problem.
