---
name: ql-notes-scan
description: Daily Substack Notes breakout scan for Quiet Levers. Pulls the last ~2 days of Notes from every creator Hannah follows, flags the ones breaking out against each creator's normal, explains why each one is working, checks the last 48h of AI news and releases (Anthropic/Claude, other big AI labs, AI in finance software), reads the latest relevant newsletters in her inbox, and drafts 1 to 3 react-now Notes she can post today. Use when Hannah says "run the daily scan", "what's breaking out", "any notes to react to", "daily notes", or "/ql-notes-scan". Does not post; the weekly batch is ql-feed-notes.
---

# Quiet Levers: daily Notes scan

Takes about 10 minutes, mostly Substack's rate limit. The point is **timing**: QL's best Note ever
(❤83, 64 subscribers) was an early reaction to an article that was taking off. A react-now
Note is only worth posting within ~24h of the breakout, and the same goes for a new release.

Three kinds of trigger feed the drafts: **breakouts** in Hannah's network (steps 1 to 3), **AI news
and releases** (step 4b) and **newsletters** (step 4c). Hannah asked for the first two on 2026-11-07 and
the third on 2026-12-21, so run all three before giving any ideas.

## Read first
- `Post rules/substack-posts.md`: the rules. Buckets, what to attach, how a Note ends. It wins over the playbook
- `Post rules/guides-to-link.md`: which of her guides fits which topic
- `outputs/analysis/notes-playbook-Hannah.md`: archetypes, especially **T1 React-now** (`notes-playbook.md` is an older copy)
- `evals/notes-rubric.md`: the gates and scoring every draft must pass
- `inputs/brand/brand.md`: guardrail

## Steps

1. **Pull fresh Notes** (from the project root):
   ```
   node tools/notes-breakouts.mjs sweep --pages 1 --since-days 2 --out inputs/data/<today>/scan.json
   ```
   If it errors with HTTP 429 repeatedly, wait and re-run: it resumes where it stopped.

2. **Find breakouts** against the saved baselines. Young Notes are still climbing, so use 2x, not 3x:
   ```
   node tools/notes-breakouts.mjs breakouts inputs/data/<today>/scan.json --baseline inputs/data/baselines.json --min-ratio 2 --min-likes 8 > inputs/data/<today>/scan-breakouts.json
   ```
   If `baselines.json` is older than ~35 days, say so in the output and suggest the monthly deep
   sweep (see `evals/README.md`). Don't run it unasked, because it takes ~30 min.

3. **Read the breakouts** (top ~10 by ratio). For each, decide:
   - **Archetype** it matches (C1, C2, R1 to R5, T1, or "other")
   - **Why it's working**, in one line, using the playbook's language (payoff, hook, image)
   - **React-worthy for QL?** Yes only if there's a genuine finance angle Hannah can add, the
     topic is in a lane, and it isn't creator drama. Prefer Notes that attach or discuss a
     **post** (the article is the restack target, per T1).

4. **Pull QL's own last 7 days** (`list_my_notes` via the substack-notes MCP, or
   `node tools/fetch-notes.mjs quietlevers 2`) so drafts don't repeat a theme (rubric gate G4).

4b. **AI news and releases, last 48h** (WebSearch, `standard` mode; send the searches in one turn).
   Check, in this order:
   - **Anthropic / Claude:** `code.claude.com/docs/en/whats-new`, `anthropic.com/news`, and Claude release notes.
     These are the most important, since QL's audience uses Claude Code.
   - **Other big AI labs:** OpenAI, Google (Gemini), Microsoft (Copilot in Excel), only for major launches.
   - **AI in finance software:** NetSuite, QuickBooks/Intuit, Sage, Excel, Ramp, Brex, Workday, Datarails,
     and similar: new AI features finance teams would actually touch.

   For each item: the headline, the **primary source** link, the date, and a verdict on whether it's a good
   Note for QL's audience of senior execs and PE partners: **Yes / Maybe / No**, plus a one-line finance
   angle ("what it means for the finance function, the P&L or a portfolio").
   Keep 3 to 6 items. "Nothing worth posting" is a valid result.
   - **Verify before asserting.** Only state features, dates or prices that the primary source says. If only
     secondhand coverage exists, mark it "unconfirmed" and don't draft from it.
   - Not LinkedIn: its feed can't be read, and web results are patchy and stale. If Hannah pastes a LinkedIn
     post, treat it as a trigger like any other.
   - The theme cap (rubric G4) applies to news too, so check it against step 4.

4c. **Newsletters.** Follow `Post rules/newsletters.md`: read the latest relevant issues and add ideas to
   `outputs/research/newsletter-ideas.md`. If the file was already updated today, use it as it is. A Substack newsletter that
   just went out is also a good restack target for a reach Note.

5. **Draft 1 to 3 react-now Notes** from the best triggers across breakouts, news *and* newsletters. Name each one's bucket.
   Reactions are reach. If the best idea is proof, attach the matching guide. A release Note
   follows T1: post within 24h, add the finance angle, restack a post about it if one is breaking out,
   and otherwise post it standalone. One may instead be a non-reaction Note borrowing a
   breakout's *structure* (for example an R2 identity list) with QL content. Never copy wording.

6. **Voice pass, every draft, no exceptions** (rubric gate G3). Invoke the `ql-voice` skill with the
   Skill tool (don't write from memory of the voice). This also applies to follow-up asks in the same session,
   like "a few more ideas" or "rewrite this one": those still go through this step and the rubric. Read
   `Newsletter voice/samples-notes.md`, write with `ql-voice` Write-new, then run
   `ql-voice` Check on your own draft and fix every flag. Breakout Notes from other creators are a
   source of *structure only*. Their phrasing is not Hannah's and pulls drafts toward generic AI-creator voice.
   Then score against `evals/notes-rubric.md`. Rewrite anything under 9/14 or failing a gate.
   Show only passing drafts, each with its voice changes list.

7. **Write** `outputs/notes/daily-scans/scan-<today>.md`:
   ```
   # Daily scan <today>
   Scanned: <N> creators, <N> notes from last 48h, <N> breakouts. Baselines from <date>.
   Newsletters: read <N> (<name date, …>), <N> ideas added.

   ## React now (post today or skip)
   ### 1. <angle>  ·  <reach | trust | proof>  ·  <archetype>  ·  score <x>/14
   Reacting to: <creator>, <ratio>x, ❤<n> | <url> [| post: <title + url>]
   Draft:
   > <note text>
   Attach: <the article she's reacting to, her own guide, or none>
   Image: <what, or none>
   Voice changes: <original → revised, why> (from the ql-voice Check pass)
   How to post: <restack the post with this as the quote | standalone>

   ## AI news and releases (last 48h)
   | Date | Headline | Source | Note? | Finance angle |

   ## Breaking out today (for study)
   | Ratio | ❤ | Creator | Archetype | Why it works | Link |

   ## Pattern watch
   <1-3 lines: anything showing up repeatedly this week that isn't in the playbook yet>
   ```

8. **Stop.** Show Hannah the React-now section and the file path. Do not queue or post anything.
   If she approves a draft, add it to the **Substack Notes** Notion DB per
   `memory/notes-queue-is-its-own-notion-db.md` (text in the page title), and log it in
   `evals/results/notes-log-Hannah.csv` (drafted, archetype, job = the bucket, score, predicted).

## Rules
- Real `/note/c-` URLs only (they come from the tool, so this is automatic). See `memory/notes-are-not-articles.md`.
- A reaction must **add** a finance angle. "Great read" fails S3 and S7.
- Never invent numbers or results (gate G2). If a draft needs a number from Hannah's work, leave `[N]`.
- No breakouts worth reacting to is a valid result. Say so; don't force a draft.
- News claims need a primary source link in the file. Never write release details from memory.
