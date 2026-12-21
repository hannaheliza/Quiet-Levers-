# LinkedIn playbook

> Since Dec 21, 2026 the rules live in `Post rules/linkedin-posts.md`, which wins over sections 3 and 5 here. This file is still
> the home of the format codes, scorecard, backlog and rejected list.

The strategy behind `ql-linkedin-ideas`. Built 2026-11-24 from Hannah's Taplio data, the creator benchmark (`outputs/research/linkedin-creators-2026-11-23.md`) and the baseline/feedback log (`outputs/analysis/2026-11-23-linkedin-baseline.md`). Update it when the scorecard says something changed.

## 1. Why her LinkedIn wasn't working (diagnosis, 2026-11-24)

| | Followers | Median likes/post |
|---|---|---|
| Christian Heining | 4.3k | 444 |
| Bhanu Sharma | 4.1k | 192 |
| Adesola Ajibola | 3.5k | 69 |
| **Hannah** | **3.3k** | **~3** (4 posts, 282–923 impressions) |

LinkedIn shows her posts to 10–28% of followers, but almost nobody engages, so distribution stops. Causes, most likely first:
1. **Audience mismatch.** Many followers likely came from her 2023–24 working-parent/productivity posts (see the Taplio drafts). Claude Code content lands on people who didn't follow her for it. This is inferred, not measured.
2. **Builder vocabulary for a finance-leader audience.** CLAUDE.md, MCP, evals, mods and skills folders mean little to her target readers. The worst post was the Nov 19 folder tree (314 impressions, 1 like).
3. **Descriptive first lines.** "I tried Claude Code Mods for finance." 9 of the top 10 niche posts open by naming something specific and new: a product, a company, a dollar figure.
4. **No proof.** The posts are tips and checklists with no result. 7 of the top 10 niche posts contain a worked example or a real number.
5. **Irregular cadence.** 4 posts in 90 days (one, then a five-week gap, then three in one week).
6. **Possibly no commenting around posts.** The Notion LinkedIn Comment Log has 60 surfaced posts and 0 ticked Commented.

## 2. Who the LinkedIn audience is

**Since 2026-11-25, the same as Quiet Levers (brand.md → Audience and Goal):** senior executives (CFOs, CEOs, COOs, founders), with **PE partners and operating partners as the priority reader she wants to attract**. On LinkedIn that includes execs at CPG and manufacturing companies. **The PE partner she works with already reads her posts** (since 2026-11-24).

**The goal, from 2026-12-18 (Hannah):** "increase shareability and utility so that I can extend reach and get more followers and subscribers."
- The right people already read her.
- What's missing is reach, and reach comes from posts people share. The analysis is in `2026-12-18-linkedin-review.md`.
- Success is measured by:
  - sends, saves and reposts per post (LinkedIn native analytics; Taplio counts only reposts)
  - followers per week
  - Substack subscribers from LinkedIn
- Execs and PE partners stay the readers she wants to impress, and the PE screen stays. The person to design for is **whoever would forward the post** to their CFO or their team.

**Earlier goal (11-25), still the positioning:** readers. Senior execs and PE partners follow her and subscribe to Quiet Levers; this isn't about advisory work. A PE partner reads it and thinks "she gets how AI changes a finance function, and she knows how to do it safely." **Thesis:** every post is one piece of building an AI-driven finance function, from an operator's perspective. Brand.md now allows CFO/exec and deal news with a finance angle, so the news formats (F2–F5) are consistent with the brand.

The hard guardrails from brand.md still apply everywhere: never name an employer or client, never imply multiple jobs. Watch phrasing like "every portfolio company I work with" and write "if you oversee a portfolio…" instead. The parent/household lane stays retired as a post topic.

## 3. The rules every idea must follow

1. **Copy a proven post.** Every idea names one specific post from another creator (link and likes/comments/shares) and the format it borrows. Copy the structure, never the wording. Ideas built from Hannah's history or topic gaps alone were rejected twice (2026-11-23).
2. **Make it immediately useful to a CFO or senior leader** (Hannah, 2026-11-27, applies to every post). The reader leaves with something to use this week: questions for their team, a setting to check, a decision to write down, a test to run, a template or prompt to copy. No purchase or build required. News and opinion only count when they end in that usable thing. Rubric gate G6. **From 12-18, utility should travel with the post.** The asset itself goes in the post: a PDF document or a full-page image of the template, cheat sheet, prompt or test result. It shouldn't only be described, with a link in the comments. That way a repost carries the value, and the link in the first comment converts readers to subscribers. A list of questions for the reader's team is the weakest kind of utility in her data: the Dec 14 to 16 posts were her lowest.
3. **Write for the person who'd forward it.** That's a finance practitioner sending it to their CFO or team, or a CFO sending it down. Lead with the business stake: cost, speed, risk, a board or lender moment, portfolio consistency. Name the tool second. Translate builder terms. (Before 12-18 this rule read "the CFO, not the builder". Her best posts, skill vs agent and keep/drop, were builder-ish, and execs mostly read without reacting.)
4. **Line one names something specific and new:** a product, company, dollar figure, filing or named artifact.
5. **Show proof:** a real result, screenshot, number, worked example or free asset. If the proof doesn't exist yet, the idea says exactly what to capture.
6. **Pass the PE-partner screen.** No stories about mistakes, problems or messy data in her current work. No takes that could read as criticism of her own team or management. No client names, numbers or screens. Prefer ideas that show rigor, controls and PE-relevant expertise.
7. **Fit a busy week.** Default to 10–20 minutes of writing. Builds (repos, skills, videos) only go in the backlog unless she opts in.

## 4. Formats that work (model posts)

| Code | Format | Model post | L / C / S | Structure |
|---|---|---|---|---|
| F1 | Build and give away | [Scott Duncan, P&ID→knowledge graph skill](https://www.linkedin.com/feed/update/urn:li:activity:7525923190502612992/) (10.7k) | 6,894 / 523 / 439 | "I used Claude Code to build X that turns [messy input] into [output]. Free (link in comments)." → myth → what it does → numbered outputs incl. a QA report → "don't have your own? sample here" → worked example → honest caveat → "tell me what to add next". **Ungated.** |
| F2 | Release explainer | [Bhanu Sharma, Power BI apps](https://www.linkedin.com/feed/update/urn:li:activity:7512783715215867904/) (4.1k) | 666 / 27 / 69 | "[Vendor] is bringing [feature] to [product]." → "Think of [one finance scenario]" → "Three details worth knowing" → "Try it on…" |
| F3 | Pain hook + fast release reaction | [Christian Heining, Claude for Manufacturing](https://www.linkedin.com/feed/update/urn:li:activity:7526707484367953920/) (4.3k) | 803 / 101 / 57 | Pain line ("You are still exporting ERP data to Excel.") → release → what it means → bold claim. Within ~24h of the release. |
| F4 | CFO/exec news with numbers | [Ali Bilawal, FedEx CFO pay](https://www.linkedin.com/feed/update/urn:li:activity:7523009793217867777/) | 460 / 17 / 9 | Named exec + hard numbers → career path → what carried over → question. Ali's best lane (median 252). |
| F5 | Two news items, one question | [Ali Bilawal, PwC + Anthropic](https://www.linkedin.com/feed/update/urn:li:activity:7512856185746788352/) | 820 / 62 / 50 | Link two releases or deals → what it means for finance → "who owns the error?" style close. |
| F6 | Tested on a real task | [Ali Bilawal, Opus 5.5 cash forecast](https://www.linkedin.com/feed/update/urn:li:activity:7521907547642179585/) | 171 / 18 / 5 | The task → what it did → the specific catch ("$27,800 duplicate receipt") → the limit. |
| F7 | Authority stat + controls list | [Ali Bilawal, "MIT warns CFOs"](https://www.linkedin.com/feed/update/urn:li:activity:7528085904524206080/) | 286 / 55 / 21 | Borrowed stat → numbered list on why AI needs controls → takeaway. |
| F8 | Comment magnets (use with care) | [Adesola Ajibola, sandbagging](https://www.linkedin.com/feed/update/urn:li:activity:7513935828814000128/), [Anou N Khot, résumé = pitch deck](https://www.linkedin.com/feed/update/urn:li:activity:7511043640966746112/) | 85 / 126 / 4; 270 / 121 / 6 | Contrarian line or PE metaphor → each reader applies it to themselves. Gets comments, not reach. Must pass the PE-partner screen, so aim it at the industry, never at her own company. |
| F9 | Ask-this list (added 2026-11-27) | [Eric Partaker, "89% of companies copy their rivals' KPIs"](https://www.linkedin.com/feed/update/urn:li:activity:7528079838461644800/) (20.1k); also [Alexander Miguel Meyer, AI policy from data governance](https://www.linkedin.com/feed/update/urn:li:activity:7529514202391027712/) (27.5k) | 983 / 271 / 0; 161 / 69 / 23 | Specific hook → one short example → "you don't need all of them, start with these N" → each item gets one line plus the question to ask (↳ or "Ask:") → one-line takeaway → question. **12-18: not a default.** Her 11-19, 12-14, 12-15 and 12-16 posts in this shape had a median of 385 impressions, and three of them are in her bottom seven. Use it only when every item has a concrete example. |
| F10 | Context explainer + worked example (added 2026-11-27) | [Scott Duncan, plant ontology](https://www.linkedin.com/feed/update/urn:li:activity:7524478869131776001/) (10.7k) | 885 / 114 / 60 | "If you want [result], the crucial step is giving AI [context]" → "this is where [setup] comes in" → "Let's say [someone] asks: '[specific question]'" → numbered steps showing how each piece handles it → "AI needs the same context a [human expert] would" → honest "heavy lift" caveat → closing claim. Pairs well with a one-page cheat sheet image. |
| F11 | Test with a scoreboard on public data (added 2026-12-18) | [Francesco Nobili, Claude Code bearing-failure test](https://www.linkedin.com/feed/update/urn:li:activity:7530972024421367808/) (1.7k); also [Benedict Dohmen, model benchmark on accounting tasks](https://www.linkedin.com/feed/update/urn:li:activity:7537381872981528576/) (7.3k) | 320 / 66 / 21 (23% of followers); 93 / 18 / 0 | "I used Claude Code to [finance task] on [public data], without [shortcut]. [Free file/link]." → "Many people say AI can't [X]. I wanted to see." → the setup in 3–4 bullets → the specific moment it got one right or wrong → **the score against a benchmark** → honest limits → "where would you let it near your [process]?" Public filings or sample data make the numbers PE-safe. |
| F12 | Monthly "what shipped" roundup (added 2026-12-18) | [Olushola Oladipupo, "Here's what's new on AWS this week"](https://www.linkedin.com/feed/update/urn:li:activity:7530268080472526848/) (25.4k) | 423 / 26 / 45 | "Here's what shipped in [AI for finance] in [month]." → 5–8 numbered items, each with 2–3 short lines: what it is, who gets it, what to check → one-line summary → "Which would you try first?" Primary sources only. It recurs monthly, which gives people a reason to follow. |

**Every format ends in the usable thing** (rule 2). F2 ends on "try it on / check this"; F4 and F5 end with what a CFO should ask or do about the news; F8 ends with the test the reader can run on themselves.

**Avoid:** builder-jargon tips and checklists, generic opinion first lines, graphics that restate the text, assets gated behind a newsletter signup, and posts that inform without handing over anything to use.

## 5. Habits around the post (not ideas, but part of the strategy)
- **Cadence: daily, Monday to Friday** (Hannah, 2026-12-18: "I want daily posting, that's what everyone does").
  - Evidence: Jan Rasmussen ran 5 posts a week "including the weeks they flopped" and reached 1M+ impressions and +5,765 followers in 93 posts ([post](https://www.linkedin.com/feed/update/urn:li:activity:7533103253467643904/), 301/96/0). Adesola Ajibola (4.5k) posts every weekday. Her own 4-days-running week (Dec 7–10) was her best.
  - Same morning slot (about 7:30–8:30am ET).
  - Weekends are off unless she asks. Exception: the holiday fortnight from Dec 19 to Jan 1 posts daily, except Dec 24–26 and Jan 1. It includes the weekend test from the 12-13 plan: Sat Dec 19 and Sun Dec 20 (keep weekends if one reaches 400+ impressions) and Sun Dec 27.
  - The last week of the year is year wrap-up and 2027 predictions. Plan: `outputs/linkedin/ideas-2026-12-18.md`.
  - Judge it after 6 weeks of daily posting, around 2027-02-01.
- **Themed days** (each makes the week easier to fill):
  - **Mon: share, the asset.** The week's Substack piece or an existing cheat sheet, as a PDF document or full image.
  - **Tue: verdict.** A short text post opening on her position, from her week.
  - **Wed: share, proof.** A test with a score on public data (F11), a free skill or template (F1), or a context explainer (F10).
  - **Thu: verdict.** Same as Tuesday.
  - **Fri: share, the weekly roundup** (F12): "what shipped in AI for finance this week", with one thing to check per item. Claude researches it Thursday.
  - A big finance-relevant release takes over any day's slot, posted within 24 hours (F2/F3).
- **Weekly production** (about 90 minutes of her time a week):
  - A 15-minute interview on Thursday or Friday (`ql-linkedin-ideas` step 1).
  - Claude drafts all 5 posts for the next week.
  - She rewrites them in Taplio and schedules.
  - Each Substack article she publishes becomes the next Monday asset.
- **Comment routine:** about 15 minutes on niche posts before and after each post (`am-linkedin-comments`). Tick Commented in Notion so the effect can be measured.
- **First hour:** reply to every comment.
- **Mix (12-18):** 3 share posts (Mon/Wed/Fri) and 2 position posts (Tue/Thu) a week.
  - Share posts are F1, F2/F3, F7, F10, F11 or F12, with the asset in the post.
  - Position posts are short text (about 80 to 250 words) that open on her own verdict, the shape of the 12-02, 12-08 and 12-09 posts (median 887 impressions vs 394 for tips and lists).
  - Use images or documents only when they are the asset. No brand cards that restate the text.
- **Share packaging:**
  - Use a PDF document (multi-page) or a full image that holds the actual template or result.
  - Put the Substack link in the first comment for the full version.
  - Close on who to send it to ("Send this to whoever runs your January close").
  - Don't ask "Share this" without an asset.
- **Measure sharing in LinkedIn's own analytics:** sends, saves and reposts on each post. Taplio misses sends and saves. Log them in the scorecard notes.
- **Don't reuse:** the DSO 3-month/6-month story, "one file I found most helpful" (metrics.md) and the Andre intro, until there's new material.

## 6. Scorecard (update each run)

| Week of | Posts | Median impressions | Median likes | Median comments | Notes |
|---|---|---|---|---|---|
| 2026-11-16 | 3 | 405 | 2 | 4 | Baseline. Builder-jargon tips, image cards. (Refreshed 11-27: 432 / 2 / 4.) |
| 2026-11-23 | 1 | 521 | 2 | 0 | Thanksgiving week. Text-only note about the AI CFO Office session. Cadence 1/wk, under target. |
| 2026-11-30 | 3 | 324 | 1 | 1 | On target. Dec 2 text contrarian (Excel) 641/4/4 beat both image + tool-in-line-one posts (Dec 1 playground 324/1/1; Dec 3 metrics 123/1/0 at day 2). Dec 1 recovered from 26 to 324, so the scheduler is probably not the cause. (Refreshed 12-13: 374 / 2 / 1.) |
| 2026-12-07 | 4 | 954 | 9 | 14 | Best week so far: 3,729 impressions vs 1,391 the week before, followers +50 (3,386 to 3,436). Above target (4/wk). Dec 8 short text "95% correct is still wrong" (her own, ~80 words, no list) 1,389/9/4, best reach ever but few comments. Dec 7 first-person keep/maybe/drop list 845/12/30, most comments ever. Dec 9 skill/workflow/agent (opened on a position plus aside) 1,062/9/17. Dec 10 Gartner 433/8/11 at day 3. Zero shares all week, still none in 30 days. (Refreshed 12-18: 1,042 / 10 / 14; week total 4,045.) |
| 2026-12-14 | 3 | 297 | 8 | 3 | Worst week since November: 978 impressions total (at day 2 to 4). All three were brand cards in the F9 Ask-this or checklist shape: Dec 14 four questions 297/9/3, Dec 15 segregation of duties 503/8/2, Dec 16 ChatGPT for Accounting (4 weeks late, untested) 178/6/4. Likes per impression held up, so the problem is distribution. Seasonality is likely part of it. Followers kept rising (+62 for the week, 3,482 on 12-18). Still 0 shares across all 15 posts. **Strategy under review: see `2026-12-18-linkedin-review.md`.** |

Suggested first milestone (Hannah to confirm): median 1,000+ impressions and 15+ likes within 6 weeks. Measure against the peers above, not against Ali.

## 7. Backlog (picked, parked or pending)
- **Board deck → metrics.md skill** (F1). Picked 11-24 and parked as too involved this week. Plan: build the skill + a sample deck, publish a public GitHub repo, post after the metrics.md article.
- **Computer use + Anthropic's S-1 video** (F6/F2). Record Claude pulling the income statement from the IPO filing on EDGAR into Excel, read-only, then cut it with `brand-video-cut`. Fallback if it won't drive the browser: two fake Excel files.
- **Anthropic's CFO by the numbers** (F4). Krishna Rao: Bain, Blackstone, then CFO of Cedar, then CFO of Fanatics Commerce, then Airbnb 2018–21, then Anthropic's first CFO in May 2024; IPO priced at $83 on 11-19. Sources differ on his Airbnb IPO role, so don't claim he led it. Time-sensitive.
- **Free metrics.md template** (F1-lite). The core file as an image in the post, the article in the comments. Same day as the metrics.md article. Pitched 11-27 as idea B in `outputs/linkedin/ideas-2026-11-27.md`.
- **Budget model cheat sheet** (F10) and **budget playground** (F1). Requested by Hannah 11-27, ideas A and C in the same file. The cheat sheet image waits on her confirming which agents she actually runs.
- **Microsoft Finance plugin vs Claude Sheets** (F5).

## 8. Rejected (don't re-pitch)
- 11-22/23: "would you catch it" / the NetSuite copy-paste story / Claude Sheets hype test / Anthropic IPO from the finance side / Claude for Manufacturing from an FP&A view / old-draft remix.
- 11-23: AI line item on a P&L / trade spend leaks / hiring an FP&A analyst / PE week-one reports / missing customer master story / Claude Personal Finance on the family budget.
- 12-18: L "Saves time or changes a decision?" worksheet (Sun Dec 20) / E "In 2025 I didn't know what an IDE was" + week one (Sun Dec 27). She liked the evals, "what stays with a person" and 2027 predictions posts from the same set.
