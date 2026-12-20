---
name: ql-feed-notes
description: Weekly Substack Notes batch for Quiet Levers (feed posts, NOT newsletter articles). Drafts the week's ~7 Notes from the evidence-based playbook (outputs/analysis/notes-playbook.md): REACH vs CONVERT jobs, archetypes C1/C2/R1-R5/T1, scored against evals/notes-rubric.md before Hannah sees them. Also runs the weekly evals step (fills last week's outcomes in evals/results/notes-log.csv) and a "latest Claude news → good short post?" pass. Use when Hannah asks for Notes / feed posts / short posts / "the week's notes" / "weekly notes batch", or as part of a research run. The daily breakout scan is ql-notes-scan.
---

# Quiet Levers — Feed Notes (Substack Notes track)

Short-form is a different product from the teaching articles. A **Note** is one sharp idea in
~50–150 words: a hook that stops the scroll, a single take or example, and a line that invites a
reply. No walkthrough, no five-section structure.

# First, load the lanes and guardrails
Read `inputs/brand/brand.md`. Same three lanes (A finance ~60% / B parent-household ~25% / C general ~15%)
and the SAME hard guardrail: practitioner-teaching framing only, never an employer, never "my job."
A Note is short, but the W-2 rule still applies.

# What a Substack "Note" actually is (do not confuse with articles)
A **Note** is a short post on the Substack **Notes feed** — identifiable by a URL like
`substack.com/@handle/note/c-XXXX` (the `/note/c-` path is the tell). A newsletter article/essay
lives at `…substack.com/p/…` and is NOT a Note. When the ask is for Notes, only real Notes count.

---

# THE PLAYBOOK drives everything below

**Read `outputs/analysis/notes-playbook.md` and `evals/notes-rubric.md` before drafting.** They replace
the old format hierarchy (built on 34 QL Notes and restacks only; archived at
`inputs/data/archive-2026-09-05/ql-feed-notes-SKILL-before-2026-11-05.md`).

The short version (evidence: 341 blind-tagged breakouts plus QL subscriber data, 2026-11-05):
- Every Note has one job. **REACH** wins on emotion (celebration, humor, relatable, vulnerable).
  **CONVERT** wins by showing a finance person building with AI. Pick the job first.
- **Weekly mix (7), weighted by QL's own subscriber data since 2026-11-27:** 3× C1 build-in-public,
  1× T1 react-now or restack with her take, 1× R1 milestone or R5 confession, 1× Conversation, and 1 to 2× C2 save-this.
  C2 is a reach and replies format: 3 of the top 10 Notes in Nov, and the basics list got ❤10 and 💬4. Tie at least one
  C2 a week to a live post so it can convert (the MCPs list, 2 subs). Every C2 item needs a receipt from her own work,
  the items go in the text, and the list ends on its last item. Jokes (R3/R4) are swap-ins, max 1 a week. Before planning, read the
  **Forecast model** tab of `inputs/substack-stats/ql-conversions.xlsx` and move slots toward the formats
  with the highest forecast subs per Note. At 2026-11-27: C1 2.1 avg, R5 1.0, R1 1.0, C2 0.3, and R3, R4, tips and
  feature try-outs about 0.
- **D1 Data + take (added 2026-12-05, testing, max 1 a week):** a verified AI-in-finance stat (who surveyed
  whom, year) → Hannah's habit or position with a receipt → one plain line on why. No link in the Note. Pull stats
  only from `outputs/notes/stat-bank.md`, where each was checked on the source page; add new ones the same way,
  never from a blog summary. Log results so the Forecast model can score D1 after ~4 runs.
- **Retire as defaults:** contrarian reframes and "sharp insight" one-liners (max 1 a week),
  "great read" endorsements, and summary-plus-link promos of QL's own posts.
- **Theme cap:** no theme more than twice a week. Check QL's last 14 days first.

# Hard rules

- **Ad-hoc requests count.** "Give me a few ideas for Monday", "more Notes on X", "swap this one": any time
  Note text gets drafted, this whole skill applies. That means the trend check, voice skill and rubric, even for one idea.
  Hannah rejected a set on 2026-11-05 because they were written freehand outside the skill.
- **Trend check before drafting** (every batch and every ad-hoc ask): read the latest
  `inputs/data/<date>/scan*-breakouts.json` and `outputs/notes/daily-scans/scan-*.md`, list what is breaking
  out this week (archetype + example) plus the scans' "AI news and releases" tables, and give each draft a **Trend:** line naming the breakout pattern
  it borrows the *shape* of (never the wording). If nothing fresh is in the scans (older than ~2 days), run
  `ql-notes-scan` steps 1 and 2 first.
- **Invoke the `ql-voice` skill with the Skill tool**, every time. Don't write "from memory of the voice".
- **Voice pass on every draft, no exceptions** (rubric gate G3): read
  `Newsletter voice/samples-notes.md`, write with `ql-voice` Write-new, then run
  `ql-voice` Check on the draft and fix every flag. Hannah rejected drafts on 2026-11-05 for sounding like AI.
- **Score every draft** against `evals/notes-rubric.md`. A failed gate or under 9/14 means rewrite or drop. Never show it.
- **A reaction must add something:** the finance angle, a counter-case, a number, a caveat nobody raised.
- **Images only when the image is the point:** a build screenshot, the joke, or the list visual.
- **Never paste a bare URL** when the target is a Substack post. Restack the post so the card travels.
- **The ending follows the goal** (playbook rule 2): a statement or punchline for reach, a genuine question for the
  weekly Conversation Note. Never a link, never a tacked-on "thoughts?".
- **Each week also gets one Conversation Note and one Personal Note** (playbook weekly mix), and save-this lists show
  items in the text. During the attach test (Nov 7 to 20), attach a QL post wherever it fits naturally.
- **Never invent** numbers, milestones or results. Leave `[N]` for Hannah. On Claude news, verify
  against `code.claude.com/docs/en/whats-new` or the `claude-api` skill before asserting specifics.
- **Check what's already queued before planning the week.** Substack's scheduled Notes can't be read through
  the API, so list every approved Note from earlier batches that hasn't posted yet and ask Hannah which are
  scheduled. Plan around them. In the week of Nov 23, two leftovers from the Nov 7 and Nov 14 batches went out
  next to the new batch, so three save-this lists ran in three days.
- **Don't plan a Note around a post that isn't live.** Check the latest `inputs/substack-stats/daily/*.json`
  for the post. If it isn't published yet, the Note must stand alone, with "attach X if it's live" as an
  option. The Nov 24 and 25 metrics.md Notes were never posted because the post didn't go out.
- **One Note a day, a few hours apart at minimum.** On Nov 25 two lists went out a minute apart and split the
  likes (❤4 and ❤7).
- **R1 needs a real number** (200 subscribers got ❤12, a plain Thanksgiving thank-you got ❤3). The subscriber
  count is `publication.email_subscribers` in the snapshot (what Hannah sees in her dashboard), never
  `subscribers_all_sources`, which runs about 8 higher. Watch the
  snapshot for the next round number.
- **Save-this lists end on a statement, never a question.** The month-end tier list ended on "Where would you
  move things?" and got ❤1 against a 13/14 score.

# Sources (this is a reaction track — start from what others posted)

1. **Creator posts worth reacting to.** Sweep recent articles from creators in the Claude / AI /
   FP&A / finance-automation niche. Prefer **posts over notes** as reaction targets. Capture the
   angle, the creator, the link, and the QL-specific take that nobody else will have.
2. **Latest Claude / Anthropic news.** Pull the newest announcements — model releases, Claude Code
   features, pricing/policy news. For EACH item judge: *would this make a good short post for a
   QL's audience of senior finance execs and PE partners?* Give a yes/maybe/no + one-line why.

Use the `substack-notes` MCP for real data:
- `list_creator_notes(handle)` — a creator's Notes with **real** reaction/restack/reply counts
- `list_my_notes()` — how QL's own recent Notes actually performed
- `compose_note(markdown, linkUrl)` — the publish payload; store `bodyJson` in the Notion row

# Filter
Every Note must (a) fit a lane with a concrete angle, and (b) be something Hannah can post with a
straight face — no "AI changes everything" fluff, no hot-take dunking. Reactions stay generous.

# Step 0 (weekly evals and database update, before drafting)
"Pull performance and update the database" means all five of these. Run them from the project root.

1. **Pull Notes.** Run `node tools/fetch-notes.mjs quietlevers 3 > inputs/data/<today>/my-notes.json`.
   The daily snapshot (`inputs/substack-stats/daily/<date>.json`, Task Scheduler at 7:00) already holds
   subscribers per item and per source. If today's snapshot is missing, run `tools/daily-snapshot.cmd`.
2. **Diff the snapshots** (last batch date → today):
   - subscriber change by source (Substack Notes, LinkedIn, Direct, Onboarding, Leaderboards and so on)
   - new subs per item
   - likes per new Note
   This shows whether Notes or something else drove growth. In the week of Nov 22 to 27, Notes brought +4 of
   +41, LinkedIn +16 and Direct +13.
3. **Tag every new item** in `inputs/substack-stats/item-tags.csv` (`item_id,archetype,lane,series,…`). Use the
   codes in `tools/py/build_conversions.py` ARCH. `FT` is for feature try-outs and demos. `T1` is only for a
   reaction to a rising post or news with her take. Posts get `POST` plus a series. Untagged items fall back
   to the overall average and blur the forecast. 21 items went untagged from Nov 16 to 27.
4. **Rebuild the workbook:** `python -I tools/py/build_conversions.py`. Then read its Forecast model tab.
5. **Update `evals/results/notes-log.csv`:**
   - Add a row for every Note posted since the last run, including Notes Hannah wrote herself and leftovers from
     older batches. Leave score and predicted blank if it wasn't drafted by this skill.
   - For rows posted 7+ days ago, fill `likes_7d`, `restacks_7d`, `replies_7d`, `subs` (from the snapshot
     item's `subs`) and `actual` (low / normal / breakout per the rubric). Never guess subs.

Report a short summary at the top of the batch file:
- what won last week
- what flopped
- predicted vs actual
- where the week's subscribers came from

On the first Monday of the month, also do the calibration in `evals/README.md`.

Also read this week's `outputs/notes/daily-scans/scan-*.md` for patterns and react targets.

# Output → outputs/notes/weekly-batches/notes-YYYY-MM-DD.md
Aim for **7 Notes** in the playbook's weekly mix (finance-first lane mix), plus the Claude-news pass.

For each Note:
- **Angle**: the one idea, in a phrase
- **Lane** (A / B / C)
- **Job + archetype**: REACH or CONVERT, plus C1 / C2 / R1 to R5 / T1 from the playbook
- **Draft Note**: the actual post text, ready to ship. Write it with the `ql-voice` skill
  (Write-new mode, short-form). Its strict rules win, so no em dashes in the Note text.
- **Image**: what the image is (build screenshot / joke / list visual), or "none"
- **Reacting to**: the creator post it responds to (label + URL), or "original"
- **Voice changes**: the ql-voice Check list (original → revised, why)
- **Rubric score**: x/14 with the per-criterion breakdown (S1 to S7) and gates passed
- **Predicted**: low / normal / breakout. Default to normal. Use breakout only for:
  - a T1 inside 24h of a breakout
  - a real round-number milestone
  - a C1 with a screenshot of a real result

  The two 13/14 "breakout" calls in Nov (tier list, Andre) both came in low or normal early. The score isn't
  predicting yet.

After Hannah approves Notes, append each one to `evals/results/notes-log.csv`
(drafted, archetype, job, score, predicted), and add its planning forecast to `item-tags.csv` once it has an ID.

Then a **Claude news → short post?** section: headline, link, verdict (Yes / Maybe / No), one-line
why, and if Yes/Maybe a one-line Note angle.

End with a **Feed raw (for dashboard)** block:
- `notes`: the note rows above. For the dashboard, `format` = the archetype and `score` = round(rubric/14 × 10)
- `claudeNews`: `[headline, url, verdict, why]` per item

# Dashboard + gate
This track feeds the **Feed Posts** section and **Claude news** strip of `ql-research-dashboard`.
After writing the file, the dashboard render picks these up. Then STOP for Gate 1 — Hannah picks
which Notes to ship. Approved Notes go to the **Substack Notes** Notion DB (see
`memory/notes-queue-is-its-own-notion-db.md`), text in the page title, `bodyJson` in `Body JSON`.
