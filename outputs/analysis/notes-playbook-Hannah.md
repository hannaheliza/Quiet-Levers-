# Quiet Levers Notes playbook

> Since Dec 21, 2026 the rules and the weekly mix live in `Post rules/substack-posts.md`, which wins over this file. Use this
> for the formats and examples. CONVERT here is PROOF there. (This is the newest copy; `notes-playbook.md` is from Nov 6.)

Living document. The weekly batch (`ql-feed-notes`) and the daily scan (`ql-notes-scan`) both
draft from it, and `evals/notes-rubric.md` scores against it.
Evidence: `2026-11-05-notes-study.md` (341 breakouts, 56 creators, blind-tagged; plus QL's own
subscriber data). Re-run the study monthly and update this file when the evals log disagrees with it.

---

## The one idea
**Every Note has one job: REACH or CONVERT.** Pick the job before writing.

- **REACH** gets you in front of new people. It wins on *emotion*: celebration, humor,
  "this is so me", vulnerability. Finance alone doesn't travel in this network (0.29x), so
  wrap finance in a human moment.
- **CONVERT** turns readers into subscribers. It wins on *showing a finance person building
  with AI*. On QL's own data these converted at 4 to 9 subs per Note, even with 3 likes.
- **The best Note does both:** a finance-AI build story told as a confession or a small win, with a screenshot.
- **Judge a Note by subscribers, not likes** (daily snapshot in `inputs/substack-stats/`). Lifetime: the Obsidian
  Note (❤16) brought 9 subs, a ❤23 Note brought 2, and the Oct 27 NetSuite P&L Note (❤7) brought 3 more in the
  week of Nov 15 to 22, a month after it went up. (Updated 2026-11-22, `2026-11-22-growth-review.md`.)

## What QL's own data says (2026-11-27, `ql-conversions.xlsx` Forecast model, 186 Notes)
| Format | Notes | Avg subs per Note | Read |
|---|---|---|---|
| C1 Build in public | 8 | 2.1 | the converter. NetSuite P&Ls (8), Obsidian (9) |
| R5 Confession | 4 | 1.0 | "first time I opened a terminal" (4) |
| R1 Milestone | 2 | 1.0 | both brought a sub |
| Great-read restack | 55 | 0.45 capped | 8 of 55 hit, only when she adds her own take |
| C2 Save-this list | 10 | 0.3 | a top reach and replies format: 3 of the top 10 Notes in Nov, basics list ❤10 💬4. Converts only when tied to a live post (MCPs list, 2) |
| R3 / R4 jokes | 22 | about 0 | reach only, decays on repeat |
| Tips, feature try-outs | 22 | 0 | retire |

Week of Nov 23 (Thanksgiving week): 6 Notes, avg ❤4.2, 0 subs from new Notes. Subscribers still grew +41
(251 → 292), from LinkedIn (+16), Direct (+13), the evals post (+3) and old items. **Posts and LinkedIn are
doing the converting right now. Notes keep the profile visible.** The restack with her own take
("career in finance, not tech") was the only Note that got restacks (↻2).

## Weekly mix (7 Notes, updated 2026-11-27)
| Slot | Job | Archetype |
|---|---|---|
| 3 | CONVERT | C1 Build in public: a real build with a screenshot, business stake first |
| 1 | REACH (timing) | T1 React-now or restack with her take, from the daily scan, within 24h |
| 1 | REACH + CONVERT | R1 milestone (only with a real number) or R5 confession |
| 1 | REPLIES | Conversation: something Hannah is really doing or deciding, ending on a genuine question to finance people (model: the Obsidian Note, 💬7) |
| 1 to 2 | REACH + replies (CONVERT when tied to a post) | C2 Save-this list, using the Nov 18 basics list as the model. Each item gets a receipt from her own work (DSO Monday vs Tuesday, "vendor not identified"). Items go in the text, opened in her voice ("I'm going to try to keep this to about 30 secs"), ending on the last item. At least one a week goes out with a live post attached. |
| swap | REACH | R3/R4 joke, max 1 a week, never the same format twice in 7 days |
| daily | REACH | 10 comments from `ql-comment-targets` (not a Note, but it's where the reach comes from at QL's size) |

One Note a day. Check the scheduled queue for leftovers from older batches before planning.

**Theme cap:** no single theme more than twice a week. In late Oct to early Nov, "don't trust AI
output" ran six times in eight days.

---

## The archetypes

**The example drafts below show SHAPE only. Don't reuse their wording.** They were written before the
voice fix and read too polished. Hannah's real Notes are in `.claude/skills/ql-voice/references/samples-notes.md`.
Every draft goes through the `ql-voice` pass in `evals/notes-rubric.md`. Every bracket must be filled with
something real. Never invent a number, milestone or result.

### C1 Build in public · CONVERT
Show a thing you built or tried, with a screenshot, in the voice of a finance person who isn't a tech person.
- **Shape:** what I tried → the before (pain, concrete count) → the after (screenshot) → one honest caveat or "guide coming".
- **Evidence:** QL's Obsidian Note (9 subs), the NetSuite P&L Note (4 subs at ❤3), the terminal story (4 subs).
  Network: [Jimmy's AI Guides, 16.5x](https://substack.com/@jimmychim/note/c-360475469): "Pretty fun to build a company control tower like this with Claude Dashboards linked to live data… Will write a guide on this."
- **Image:** the actual output (dashboard, file tree, before/after). The image is the proof.
- **Not:** "I tried the new feature." Feature try-outs with a video demo (Mods, Artifacts, Whiteboard, Duet,
  Nov 13 to 20) averaged ❤3.6 and 0 subs. Show what you built with it for finance work and what it did.
- **Example:**
  > I used to pull [N] customer P&Ls out of [ERP] one at a time. Copy, paste, paste again.
  > This week I pointed Claude Code at it instead.
  > [Screenshot]
  > [N] minutes. One caveat: it still needed me to check the [account] mapping.
  > Writing up the setup this week.

### C2 Save-this list · CONVERT + restacks
A resource list a finance person would bookmark. The restack magnet: lists in the sample drew 70 to 103 restacks.
- **Shape:** promise in line 1 + "(save this)" → 5 to 10 numbered items, each one line → no CTA.
- **Evidence:** [System Design, 18.2x, ↻103](https://substack.com/@systemdesignone) concept lists. [Growth.exe, 35.7x, ↻82](https://substack.com/@divyanshisharma2/note/c-289036355): "Become a Claude Certified Architect… all the required resources in one place (save it)".
- **Image:** a clean one-page visual of the list (use the brand palette).
- **Example:**
  > Every Claude Code skill I'd set up first as a finance team (save this):
  > 1. Cash rec: [one line on what it does]
  > 2. Variance commentary that refuses to guess
  > 3. …
- **Links:** this is the only archetype where links in the body are fine, and only to your own posts, one per item.

### R1 Milestone + gratitude · REACH (celebration, 11.8x)
Share a real milestone with gratitude and your mission. Use only when there is a real one.
- **Shape:** "[Time] ago I started…" → the milestone, with a real number → a surprised or grateful line → the mission in one line.
- **Evidence:** [Dangerously Educated, 61.7x, ❤987](https://substack.com/@taylaburrell/note/c-339563258). [ai girl gang, 10.3x](https://substack.com/@drlaureningram/note/c-311776656): "This is where I'm supposed to say 'Steal my exact strategy!' but I think that's disingenuous."
- **Example:**
  > [N] months ago I started writing about AI for finance people who aren't tech people.
  > I genuinely thought it would be me and [three] coworkers' worth of readers.
  > Today it's [N] of you.
  > Still no computer science degree. Still figuring out the terminal. Thank you.
- **Real milestones to watch:** subscriber round numbers, the first paid subscriber, a Rising list, a webinar or talk.

### R2 Call for your people · REACH (identity, the biggest reply driver)
Describe exactly who you write for, as a list of traits they'll recognize in themselves.
- **Shape:** "Dear Substack algo, please connect me with [people] who:" → 3 to 4 specific, slightly funny traits → one humanizing last trait.
- **Evidence:** [ai girl gang, 171.7x, ❤1030, 💬245](https://substack.com/@drlaureningram/note/c-301150864). [Same creator, 65.2x](https://substack.com/@drlaureningram/note/c-258246010).
- **Example:**
  > Dear Substack algo, please connect me with finance people who:
  > are the only one on their team who has opened a terminal
  > have rebuilt the same variance bridge [N] months in a row
  > are a little scared of AI and a little obsessed with it
  > and don't mind the occasional school-pickup rant

### R3 Relatable observation · REACH (relatable, 2.2x)
A finance-meets-AI moment the reader has lived. No lesson attached.
- **Shape:** a setup the reader recognizes → a deadpan turn. End on a statement, not a question.
- **Evidence:** [Product with Attitude, 11.2x](https://substack.com/@karozieminski): "If AI is supposed to be making me intellectually lazy, it's doing a spectacularly bad job. My brain has never had this much work to do."
- **Example:**
  > Budget season before AI: three versions of the forecast.
  > Budget season with AI: three versions of the forecast and a Claude session that remembers none of them.

### R4 Joke / image-led · REACH (humor 2.4x, image-led 4.1x)
The image is the joke. The caption is 2 to 8 words.
- **Evidence:** [Building a Lifestyle Business, 32.8x](https://substack.com/@mayagrossman/note/c-329111089): image + "Business planning like it's 1999. Claude who?" [OnlyCFO, 32.2x](https://substack.com/@onlycfo/note/c-97194701): "VCs adding value". [Nate, 65.7x](https://substack.com/@natesnewsletter/note/c-355841324): "Calvin was a true prophet of our time".
- **For QL:** a finance meme or a screenshot of an absurd AI moment ("Claude, confidently: the balance sheet balances").
- **Not:** an image stapled to an opinion. QL's own opinion + image Notes got 0 restacks.

### R5 Confession · REACH (vulnerability, 3.2x)
Admit something a little embarrassing about learning AI or building in public.
- **Shape:** the confession → why it's awkward → where you are now (no neat lesson needed).
- **Evidence:** [AI After Carpool, 8.5x](https://substack.com/@aiaftercarpool/note/c-366049524): "I'm someone who writes about my AI systems. And I feel so behind." [Backstage Pass, 6.9x](https://substack.com/@mackcollier/note/c-363757459): "It's 9pm Saturday night and I have no idea what I will publish next week."
- **Example:**
  > I write about Claude Code for finance every week.
  > I still google "how to exit vim" about once a month.

### T1 React-now · REACH (timing)
QL's single best Note (❤83, 64 subs) was an early reaction to a rising article.
- **Source:** the daily scan (`outputs/notes/daily-scans/`) flags posts and Notes climbing fast in your network.
- **Shape:** restack *with a quote* (never a bare pasted URL) → the finance use for it in 1 to 2 lines → what you'll try.
- **Rule:** post within 24h of it showing in the scan, or skip it. Late reactions don't travel.
- **Not:** "Great read" or "Agree". Add the finance angle or don't post.

---

## Rules that apply to every Note
1. **Pick the job (REACH / CONVERT) first.** If you can't say which, it's neither.
2. **The ending follows the goal.** For likes and restacks, end on a statement or punchline (question endings 0.63x,
   link/CTA endings 0.72x). For **replies**, end on a genuine question to a specific group ("Curious for anyone in finance…").
   QL's replies dropped to 0 to 1 per Note after the statement-only rule (Nov 2026). Before that, the questions got 💬4 to 💬9.
   So **every week has one Conversation Note** (below), and R2 identity invites can end on a question too.
3. **No bare URLs.** Restack the post, or attach it.
   **Attach test result (Nov 7 to 20, 2026):** Notes with a QL post attached averaged ❤9.2 (n=6) vs ❤4.8 without (n=18),
   but only when the Note stood alone: the "timing" joke (❤11) and reactions to other people's posts (❤18, 14, 7).
   The one Note that summarized its own post got ❤1. **Rule:** attach a QL post whenever the Note works without it.
   Never write a summary of the post as the Note. Keep logging `attached` in the evals log notes column.
4b. **Save-this lists show the items in the text,** at least 3 to 4 of them, not only on the card. A card-only list
   (Commands part 1, Nov 6) gives nobody a reason to stop scrolling.
4. **Images only when the image is the point:** a screenshot of the build, the joke, or the list.
   For a feature Note, use a screenshot of the result, not a video demo.
5. **Emoji and first person are fine:** both are over-represented in breakouts (1.6x, 1.3x).
6. **Length is free.** 20 to 120 words is neutral. Use what the archetype needs.
7. **Guardrail:** never name an employer, never imply multiple jobs. Build stories are fine in first person.
8. **Never invent** a number, milestone, result or quote.

## What to retire
- Contrarian reframes and "sharp insight" one-liners as the default (0.65x to 0.81x). Keep at most 1 a week.
- "Interesting read" / "Great use case" endorsements (0.50x, and 0 to 1 subs on QL data).
- Linking your own post with a summary. Show the build instead. (Fable teaser, Nov 2026: ❤1.)
- Video demos of a new feature (❤3.6, 0 subs, Nov 13 to 20). Screenshot the result instead.
- A question Note with nothing real behind it (❤1, 0 replies, Sat 10pm). Questions go at the end of a Conversation Note.
- The same joke format more than once a week. "Me: / Claude:" ran 3 times in 4 days: ❤3, then 11, then 4.

---

## The weekly post (what the Notes point to)
Posts are the growth engine; Notes are distribution. Nov 21 to 22 added 14 subs with no new Notes.
Subscribers per post, lifetime at Nov 22:

| Kind of post | Posts | Subs | Shares |
|---|---|---|---|
| Guides and cheat sheets (setup, context, MCPs, CFO brain, skills, evals) | 6 | 17 | 63 |
| Hands-on tool review with real data (Jev) | 1 | 9 | 24 |
| Test Levers quick tests (NetSuite plugin, Git, Fable vs Opus) | 3 | 0 | 1 |

- Keep growth posts **public and practical**: something a finance person saves or forwards.
- News and model-pricing opinions go in Notes, not posts.
- Test Levers quick tests haven't brought a subscriber yet. Use them as Notes, or turn a test into a full review with real data (the Jev format).
