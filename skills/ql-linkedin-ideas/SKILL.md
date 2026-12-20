---
name: ql-linkedin-ideas
description: Hannah's LinkedIn post ideas, built only from formats that are proven to work for other AI-in-finance creators. Pulls her Taplio performance, refreshes the creator benchmark, checks the week's Claude/AI-finance/CFO news, then pitches 4–5 ideas, each copying a specific high-performing creator post and adapted for senior executives, with PE partners as the priority reader she wants to attract. Every idea must be immediately useful: a CFO or senior leader can act on it this week. Every idea passes the PE-partner screen. Use when Hannah says "linkedin ideas", "what should I post on linkedin", "linkedin post ideas", "ideas for this week", or "/ql-linkedin-ideas". Starts by interviewing her about her week, so every post is built on something that really happened to her. Does not post or draft into Taplio unless she asks. Once a post is drafted, runs ql-linkedin-hooks on it for PLACE hook options.
---

# Quiet Levers: LinkedIn ideas

A short interview with Hannah, then about 10 minutes of research. Two non-negotiables:
1. **Every post is immediately useful to a CFO or senior leader** (Hannah, 2026-11-27: "all of them need to be immediately useful… I always want to provide utility for CFOs or senior leaders"). The reader finishes the post with something they can use this week: a question to put to their team, a setting to check, a decision to write down, a test to run, a template or prompt to copy. News, opinion or a story on its own isn't enough. It has to end in the usable thing.
2. **Only pitch formats with evidence behind them.** Her own LinkedIn history is thin and her early posts didn't work (playbook §1), so the evidence comes from other creators.

## Read first
- `outputs/analysis/linkedin-playbook.md`: diagnosis, audience, rules, formats F1–F10 with model posts, backlog, rejected list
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
   - Note her cadence: posts this week compared with the target of about 3.

3. **Refresh the benchmark (Taplio `search_inspiration`, at most 15 calls).** Starter plan: 50 searches a day; curated feeds and "for you" need Growth.
   - **Author pulls** (`max_days_old` 14, `limit` 10) for the creators Taplio indexes: `thealibilawal`, `scottduncanai`, `christianheining`, `bhanusharma11`, `cfochristina`, `donbrett`, `anou-n-khot`, `ade-ajibola`, `ericpartaker`, `alexander-miguel-meyer`, plus any newer ones listed in the latest benchmark file. Boucher, Martinez, Labes, Born and others return nothing, so skip them.
   - **3–4 query searches** (`min_likes` 100, `max_days_old` 14, `lang` en) using this week's specific nouns, such as a release name, "CFO", "FP&A" or "Anthropic", plus the nouns from her interview answers. Matching is loose, so keep only on-niche results.
   - Keep any post with 400+ likes, or engagement of 10%+ of the author's followers. Add new strong posts to the benchmark file's top-posts table, and new creators to its creator table.

4. **News from the last 7 days** (WebSearch, `standard` mode; send the searches in one turn):
   - Anthropic/Claude primary sources (release notes, anthropic.com/news, code.claude.com whats-new)
   - Finance software AI releases (Microsoft Excel/Copilot/Power BI, NetSuite, Intuit, Sage, Ramp, Brex, Workday)
   - CFO/exec moves and big finance-relevant deals or IPOs
   - Keep only items with a primary source. Mark anything secondhand as "unconfirmed" and don't build on it.

5. **Check the backlog first** (playbook §7). Anything time-sensitive or ready to go gets pitched before new ideas.

6. **Generate 6–8 candidates**, then keep the best 4–5 after scoring. Each candidate is:
   - the **utility**: the one thing a CFO, CEO or PE partner can do with it this week, stated in a single line (the questions to ask, the setting to check, the decision to write down, the test to run, the template to copy). Start here. If you can't write this line, drop the candidate.
   - a **model post**: one specific creator post (link and likes/comments/shares) and its format code F1–F10. Prefer model posts that already end in something usable (F9, or F2's "try it on / check this" close).
   - a **peg**: the news item, her publish date, or an evergreen asset
   - **her substance**: what Hannah adds as a finance leader. It comes from this week's interview: name the answer it's built on. Generalize it as needed, and it must pass the PE screen. A candidate with no interview material behind it ranks below one that has it.
   - a **proof plan**: the result, screenshot, number or asset, and exactly how she gets it
   - **effort**, in minutes

   Copy the model post's **structure** only. Never its wording.

7. **Voice pass** (rubric G5). Write each idea's first line, and any draft she asks for, with the `ql-voice` skill (Write-new, then Check), and fix every flag. Long drafts are written only on request, and every draft then goes to step 11.
   - 12-18: Hannah rejected a set of drafts as "too AI sounding". Before drafting, read her last 10 real posts (Taplio `list_posts`) and write the way they do:
     - she thinks out loud: "I wonder", "quite frankly", "Yes, in theory… In practice, however…", "(for now)"
     - joking asides in parentheses
     - "Share this to whoever…"
     - one broad question at the end
   - Reuse her own lines from her Notes, posts and articles before writing new ones.
   - No slogan lines, no crisp parallel fragments, no tidy closers.
   - "Always always optimize for utility and sharability": every draft hands over something usable and says who to share it with.

8. **Score against the rubric.** Drop anything that fails a gate. Rework or drop anything under 10/14.

9. **Write** `outputs/linkedin/ideas-<today>.md`:
   ```
   # LinkedIn ideas <today>
   Her last 30 days: <N> posts · median <impr> impressions / <likes> likes · cadence <N>/wk (target 3)
   Benchmark refresh: <N> calls, <N> new strong posts
   Interview: outputs/linkedin/interview-<today>.md

   ## 1. <idea name> · <share | conversation | personal> · F<n> · score <x>/14 · ~<min> min
   Copies: <creator> — <hook of model post> (<L>/<C>/<S>) <url>
   Peg: <news + primary source | date | evergreen>
   From your week: <the interview answer it's built on, in her words>
   Line one: "<hook in her voice>"
   Utility: <what the reader can do this week, in one line>
   Outline: <3–5 beats, the last one is the usable thing>
   Proof: <what to capture and how>
   PE screen: <why it's safe>

   ## News this week
   | Date | Item | Primary source | Usable? | Finance angle |

   ## New strong posts in the niche
   | L/C/S | Creator (followers) | Format | Hook | Link |
   ```

10. **Stop.** Show Hannah the ideas (table or short list) and the file path. Don't post, comment, like or connect on LinkedIn. Create Taplio drafts only if she asks. When she picks an idea, log it in `evals/results/linkedin-log.csv`. When she rejects ideas, add them to playbook §8 with the reason if she gives one.

11. **Hooks, after every post draft.** Whenever a LinkedIn post gets written (a draft she asked for, her own rewrite, or a Taplio draft she points to), run the `ql-linkedin-hooks` skill on it before it's finalized or scheduled. It pulls the PLACE letters (Person, Location, Action, Cost, Era) from the post, writes 15 hooks built only from the post, and picks the 3 strongest. The hook she picks becomes the post's opening. Until then, the "Line one" in the ideas file is only a placeholder.

## Rules
- **Goal (Hannah, 2026-12-18): shareability and utility, for reach, followers and subscribers.** Read playbook §2 and §5. The asset goes *in* the post (a PDF document or a full image holding the template, prompt or result) with the Substack link in the first comment. F9 ask-this lists and brand cards that restate the text are no longer defaults: they were her weakest posts. Prefer F1, F2/F3, F7, F11 (a test with a scoreboard on public data) and F12 (the monthly roundup). Before building anything new, check her existing Substack assets in `outputs/drafts/images/`, because most cheat sheets have never been posted on LinkedIn.
- **Daily cadence** (Hannah, 2026-12-18). She posts every weekday. A run plans the **next Monday-to-Friday week**: 5 posts on the themed days in playbook §5 (Mon asset, Tue verdict, Wed proof, Thu verdict, Fri weekly roundup). Pitch 6–7 candidates so she can swap one out. A finance-relevant release takes over any slot within 24 hours.
- **Share slot** (Hannah, 2026-12-13; raised 2026-12-18). Three posts in five are built to be shared (Mon/Wed/Fri), and Tue/Thu are short text posts opening on her own verdict. A share post is: a file to copy, a release explained within 24 hours, or a hard number plus a list. It's complete on its own and ends on who to send it to ("send this to whoever owns your close"), not on a question. The rest stay conversation posts that end on a question, because those drive her comments and reach. Tag every idea `share`, `conversation` or `personal`. Taplio only counts reposts, so a share post's real result also shows in LinkedIn's own saves and sends.
- **Immediately useful or nothing** (rubric G6). Every idea hands a CFO or senior leader something they can use this week without buying or building anything. Pure news, opinion, career stories and "AI is changing finance" takes fail unless they end in the usable thing. Test: could a CFO forward it to their team on Monday with "let's do this"?
- **Never pitch an idea without a model post** (playbook §3.1). If no proven format fits a topic, drop the topic.
- **Senior execs and PE partners first** (brand.md → Audience and Goal). Every idea answers "why would a PE partner care?" in line one or two. Translate any builder term (CLAUDE.md, MCP, evals, skills folder) or leave it out.
- **Proof or nothing.** Tips-only ideas score 0 on S3, so they can only pass if everything else is strong.
- **PE-partner screen on everything,** including screenshots and video footage. Clean desktop, no client names, no Claude sidebar chat titles.
- **Don't re-pitch** anything on the rejected list, or anything from the last two runs unless she asks.
- **Habits matter as much as ideas.** If her cadence is under 2 posts a week, or the Notion comment log shows no Commented ticks, say so in one line at the top.
