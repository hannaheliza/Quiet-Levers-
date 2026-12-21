---
name: ql-linkedin-ideas
description: Hannah's LinkedIn post ideas for the week, planned around her reach, trust and proof buckets (rules in Post rules/linkedin-posts.md). Pulls her Taplio performance, refreshes the creator benchmark, reads the latest relevant newsletters in her inbox, checks the week's Claude/AI-finance/CFO news, then pitches 6–7 ideas for the five weekday slots, each borrowing the shape of a post that has already worked and each with its matching guide and first comment. Every idea leaves the reader with something usable and passes the PE-partner screen. Use when Hannah says "linkedin ideas", "what should I post on linkedin", "linkedin post ideas", "ideas for this week", or "/ql-linkedin-ideas". Starts by interviewing her about her week, so every post is built on something that really happened to her. Does not post or draft into Taplio unless she asks. Once a post is drafted, runs ql-linkedin-hooks on it for PLACE hook options.
---

# Quiet Levers: LinkedIn ideas

A short interview with Hannah, then about 10 minutes of research.

**`Post rules/linkedin-posts.md` decides what gets posted:** the three buckets (reach, trust, proof), the week, how a post is built, and the link to the guide. Where this skill or the playbook says something else, that file wins.

Two non-negotiables from Hannah:
1. **Every post is immediately useful to a CFO or senior leader** (Hannah, 2026-11-27: "all of them need to be immediately useful… I always want to provide utility for CFOs or senior leaders"). The reader finishes the post with something they can use this week: a question to put to their team, a setting to check, a decision to write down, a test to run, a template or prompt to copy. News, opinion or a story on its own isn't enough. In a reach or trust post one usable line is enough; it doesn't need a list.
2. **Only pitch formats with evidence behind them.** Most of that evidence comes from other creators, because her own history is short. Her own posts count too when they did well: 800+ impressions, or a subscriber.

## Read first
- `Post rules/linkedin-posts.md`: the rules. Read all of it, every run
- `Post rules/guides-to-link.md`: which guide goes in the first comment, and what a post may promise about it
- `Post rules/newsletters.md`: how to read the inbox for ideas (step 4)
- `outputs/analysis/linkedin-playbook.md`: background only. Formats F1–F12 with model posts (§4), scorecard (§6), backlog (§7), rejected list (§8)
- `evals/linkedin-rubric.md`: gates and scoring
- `outputs/research/linkedin-creators-*.md` (latest): the creator benchmark
- `inputs/brand/brand.md` (guardrails only: never name an employer, never imply multiple jobs)
- `interview.md` (in this skill's folder): the weekly interview questions

## Steps

1. **Interview her about her week first** (`interview.md`). Ask the questions in three rounds in chat and wait for her answers before doing anything else. Save them to `outputs/linkedin/interview-<today>.md` along with the story candidates. Her answers are the raw material for every idea: the specific moments, people, numbers and costs that make a post one only she could write. If she says to skip the interview this week, use her last interview's unused story candidates and say so at the top of the ideas file.

2. **Her performance (Taplio).** Load the Taplio tools with ToolSearch if needed.
   - `get_me` for followers.
   - `get_post_analytics` for the last 30 days: impressions, likes, comments, shares and format for each post.
   - `list_posts` for the last 14 days, used for the repeat check (rubric G4).
   - Add a row to the playbook scorecard (§6) if a new week has posts.
   - If any picked idea in `evals/results/linkedin-log.csv` posted 7+ days ago, fill in its outcome columns.
   - Note her cadence: posts this week compared with five weekdays, and how many from each bucket.
   - LinkedIn visits and subscribers since the last run, from `sources` in `inputs/substack-stats/daily/<date>.json`.

3. **Refresh the benchmark (Taplio `search_inspiration`, at most 15 calls).** Starter plan: 50 searches a day; curated feeds and "for you" need Growth.
   - **Author pulls** (`max_days_old` 14, `limit` 10) for the creators Taplio indexes: `thealibilawal`, `scottduncanai`, `christianheining`, `bhanusharma11`, `cfochristina`, `donbrett`, `anou-n-khot`, `ade-ajibola`, `ericpartaker`, `alexander-miguel-meyer`, plus any newer ones listed in the latest benchmark file. Boucher, Martinez, Labes, Born and others return nothing, so skip them.
   - **3–4 query searches** (`min_likes` 100, `max_days_old` 14, `lang` en) using this week's specific nouns, such as a release name, "CFO", "FP&A" or "Anthropic", plus the nouns from her interview answers. Matching is loose, so keep only on-niche results.
   - Keep any post with 400+ likes, or engagement of 10%+ of the author's followers. Add new strong posts to the benchmark file's top-posts table, and new creators to its creator table.

4. **Newsletters, then news.** Required, every run.
   **Newsletters:** follow `Post rules/newsletters.md`. Read the latest relevant issues in her inbox and add the ideas to `outputs/research/newsletter-ideas.md`. Open ideas in that file are candidates in step 6.
   **News from the last 7 days** (WebSearch, `standard` mode; send the searches in one turn):
   - Anthropic/Claude primary sources (release notes, anthropic.com/news, code.claude.com whats-new)
   - Finance software AI releases (Microsoft Excel/Copilot/Power BI, NetSuite, Intuit, Sage, Ramp, Brex, Workday)
   - CFO/exec moves and big finance-relevant deals or IPOs
   - Keep only items with a primary source. Mark anything secondhand as "unconfirmed" and don't build on it.

5. **Check the backlog first** (playbook §7). Anything time-sensitive or ready to go gets pitched before new ideas.

6. **Generate 8–10 candidates**, then keep the best 6–7 after scoring: one for each weekday slot in `Post rules/linkedin-posts.md` (2 reach, 1 trust, 2 proof) plus one or two spares. Each candidate is:
   - the **bucket**: reach, trust or proof. Choose it first. One per post.
   - the **utility**: the one thing a CFO, CEO or PE partner can do with it this week, stated in a single line (the questions to ask, the setting to check, the decision to write down, the test to run, the template to copy). If you can't write this line, drop the candidate.
   - the **guide**: the matching post from `Post rules/guides-to-link.md`, and what it has that the LinkedIn post doesn't.
   - a **model post**: one specific post that worked (link and likes/comments/shares) and its format code F1–F12. Another creator's, or one of her own with 800+ impressions. F9 ("ask this" lists) isn't a default: those were her weakest posts.
   - a **peg**: the news item, a newsletter idea, her publish date, or an evergreen asset
   - **her substance**: what Hannah adds as a finance leader. It comes from this week's interview: name the answer it's built on. Generalize it as needed, and it must pass the PE screen. A candidate with no interview material behind it ranks below one that has it.
   - a **proof plan**: the result, screenshot, number or asset, and exactly how she gets it
   - **effort**, in minutes

   Copy the model post's **structure** only. Never its wording.

7. **Voice pass** (rubric G5). Write each idea's first line, and any draft she asks for, with the `ql-voice` skill (Write-new, then Check), and fix every flag. Long drafts are written only on request, and every draft then goes to step 11.
   - 12-18: Hannah rejected a set of drafts as "too AI sounding". Before drafting, read her last 10 real posts (Taplio `list_posts`) and write the way they do:
     - she thinks out loud: "I wonder", "quite frankly", "Yes, in theory… In practice, however…", "(for now)"
     - joking asides in parentheses
     - "Share this to whoever…" (only when there's a file, PDF or full image to pass on)
     - one broad question at the end
   - Reuse her own lines from her Notes, posts and articles before writing new ones.
   - No slogan lines, no crisp parallel fragments, no tidy closers.
   - "Always always optimize for utility and sharability": every draft hands over something usable. When there's a file, PDF or full image to pass on, it also says who to send it to.
   - Every draft comes with its first comment written: the guide's link and one line on what's in it.

8. **Score against the rubric.** Drop anything that fails a gate. Rework or drop anything under 10/14.

9. **Write** `outputs/linkedin/ideas-<today>.md`:
   ```
   # LinkedIn ideas <today>
   Her last 30 days: <N> posts · median <impr> impressions / <likes> likes · cadence <N>/wk (target 5) · LinkedIn visits <N>, subscribers <N>
   Benchmark refresh: <N> calls, <N> new strong posts
   Newsletters: read <N> (<name date, …>), <N> ideas added
   Interview: outputs/linkedin/interview-<today>.md

   ## <Mon–Fri or spare> · <reach | trust | proof> · <idea name> · F<n> · score <x>/14 · ~<min> min
   Copies: <creator> — <hook of model post> (<L>/<C>/<S>) <url>
   Peg: <news + primary source | date | evergreen>
   From your week: <the interview answer it's built on, in her words>
   Line one: "<hook in her voice>"
   Utility: <what the reader can do this week, in one line>
   Outline: <3–5 beats, including the usable thing and the closing question>
   What else there is: <the line near the end that names what's in the guide; required for proof>
   First comment: <guide link + one line on what's in it>
   Proof: <what to capture and how>
   PE screen: <why it's safe>

   ## News this week
   | Date | Item | Primary source | Usable? | Finance angle |

   ## New strong posts in the niche
   | L/C/S | Creator (followers) | Format | Hook | Link |
   ```

10. **Stop.** Show Hannah the ideas (table or short list) and the file path. Don't post, comment, like or connect on LinkedIn. Create Taplio drafts only if she asks. When she picks an idea, log it in `evals/results/linkedin-log.csv` and start the notes with `Bucket: <bucket>. Guide: <post>.` When she rejects ideas, add them to playbook §8 with the reason if she gives one.

11. **Hooks, after every post draft.** Whenever a LinkedIn post gets written (a draft she asked for, her own rewrite, or a Taplio draft she points to), run the `ql-linkedin-hooks` skill on it before it's finalized or scheduled. It pulls the PLACE letters (Person, Location, Action, Cost, Era) from the post, writes 15 hooks built only from the post, and picks the 3 strongest. The hook she picks becomes the post's opening. Until then, the "Line one" in the ideas file is only a placeholder.

## Rules
- **Goal (Hannah, 2026-12-18): shareability and utility, for reach, followers and subscribers.** Proof posts carry the asset *in* the post (a PDF document or a full image holding the template, prompt or result). Useful formats: F1, F10 and F11 for proof; F2/F3, F5 and F8 for reach. Before building anything new, check her existing Substack assets in `outputs/drafts/images/`, because most cheat sheets have never been posted on LinkedIn.
- **Daily cadence** (Hannah, 2026-12-18). She posts every weekday. A run plans the **next Monday-to-Friday week**: 5 posts on the days in `Post rules/linkedin-posts.md` (Mon proof, Tue reach, Wed proof, Thu reach, Fri trust). Pitch 6–7 so she can swap one out. A finance-relevant release takes over any slot within 24 hours.
- **Built to be shared** (Hannah, 2026-12-13): that's the job of the two proof posts now. Each has something to forward and says who to send it to, then ends on one question. Reach and trust posts end on the question, with no send-it-on line. When a guide fits, the line about it goes just before. Taplio only counts reposts, so a proof post's sharing also shows in LinkedIn's own saves and sends.
- **Immediately useful or nothing** (rubric G6). Every idea hands a CFO or senior leader something they can use this week without buying or building anything. Pure news, career stories and "AI is changing finance" takes fail. An opinion passes when it gives the reader a rule, a test or a question they can use.
- **Never pitch an idea without a model post,** another creator's or her own. If no proven format fits a topic, drop the topic.
- **Who it's for depends on the bucket.** Trust posts speak to CFOs, execs and PE partners and answer "why would they care?" in the first two lines. Reach and proof posts speak to finance people. Every post still has to be something a PE partner can read (brand.md). Translate any builder term (CLAUDE.md, MCP, evals, skills folder) or leave it out.
- **No tips-only posts.** They score 0 on S3, so they can only pass if everything else is strong.
- **PE-partner screen on everything,** including screenshots and video footage. Clean desktop, no client names, no Claude sidebar chat titles.
- **Don't re-pitch** anything on the rejected list, or anything from the last two runs unless she asks.
- **Habits matter as much as ideas.** If her cadence is under 3 posts a week, or the Notion comment log shows no Commented ticks, say so in one line at the top.
