---
name: ql-comment-targets
description: Morning list of 10 Substack Notes Hannah should comment on today to grow Quiet Levers' reach, each with a ready comment in her voice. Pulls the last 24h of Notes from creators she follows, ranks them by how fast they're climbing, how big the creator's audience is, and how much room there is in the replies, then picks 10 where a finance person has something real to add. Use when Hannah says "comment targets", "who should I comment on", "notes to comment on", "morning comments", "engagement list", or "/ql-comment-targets". Does not post or comment.
---

# Quiet Levers: morning comment targets

Comments are the cheapest reach on Substack. A good comment near the top of a Note that's still
climbing gets read by that creator's audience, and a share of them click through to the commenter's
profile. Two things decide whether that happens: **timing** (the Note is young and still rising) and
**substance** (the comment adds something, so people like it and it rises in the replies).

Takes about 5 minutes, mostly Substack's rate limit.

## Read first
- `inputs/brand/brand.md`: lanes and the guardrail (never name an employer, never imply multiple jobs)
- `Newsletter voice/samples-notes.md`: how Hannah sounds in short form
- `outputs/notes/comment-targets/commented.txt` (if it exists): URLs already suggested. Don't repeat them.

## Steps

1. **Pull the last 24h** (from the project root, `<today>` = YYYY-MM-DD):
   ```
   node tools/notes-breakouts.mjs sweep --pages 1 --since-days 1 --out inputs/data/<today>/comment-scan.json
   ```
   It resumes if interrupted. On repeated HTTP 429, wait and re-run.

2. **Rank** them:
   ```
   node tools/comment-targets.mjs inputs/data/<today>/comment-scan.json --exclude-file outputs/notes/comment-targets/commented.txt --top 40 > inputs/data/<today>/comment-ranked.json
   ```
   Score = pace (likes per hour vs the creator's normal) × audience size × earliness × room in the replies.
   Notes over 24h old, or with 60+ replies, are already dropped.

3. **Check QL's own last 24h** (`node tools/fetch-notes.mjs quietlevers 1`). Put one line at the top
   on how yesterday's and this morning's Notes are doing. If a QL Note has replies, reply to those first,
   because replying to your own comments is the fastest reach of all.

4. **Pick 10 from the ranked list.** Go down the list and keep a Note only if all of these hold:
   - **Hannah can add something real:** a finance angle, a thing she has built or tried (from her files,
     posts or Notes), or a sharp question. No angle, skip it.
   - **In a lane** (finance / AI workflows first, then parenting/household or general AI). No creator drama,
     politics, layoff threads or pure self-congratulation where only "congrats" fits (one milestone a day is fine).
   - **Max 2 per creator.**
   - **Mix of sizes:** about 3 big creators (median 20+ likes), 4 mid (8 to 20), and 3 peers near QL's size.
     Big gets the most eyes; peers are likelier to reply and follow back.
   Order the final 10 by when to comment: youngest and fastest-climbing first.

5. **Draft one comment per Note.** Invoke the `ql-voice` skill with the Skill tool (Write-new, then
   Check). Rules for comments:
   - 1 to 3 sentences. Reads like Hannah typing, not a reply-guy template.
   - Adds one thing: how it plays out in finance, a detail from her own setup, a caveat, or a real question to the author.
     A genuine question is fine in a comment (it's the opposite of a Note ending: questions earn replies).
   - Never "Great post", "Love this", "So true", "This!" on their own. Never a link or a plug for QL.
   - Never invent a number, result or experience. If it needs one from Hannah, write `[N]` or `[NEEDS AUTHOR: …]`.
   - Guardrail: no employer, nothing implying a second job.

6. **Write** `outputs/notes/comment-targets/targets-<today>.md`:
   ```
   # Comment targets <today>
   Pulled <N> notes from <N> creators (last 24h). QL yesterday: <one line>.
   Comment in this order. The first few are the youngest, so they matter most in the next 2 hours.

   | # | Age | Pace | ❤ | 💬 | Creator (size) | Why this one | Link |

   ## 1. <creator> · <age>h old · climbing <pace>x its normal
   They said: <one-line summary>
   Comment:
   > <comment>
   Voice changes: <from the ql-voice Check>
   ...
   ```

7. **Append** the 10 URLs to `outputs/notes/comment-targets/commented.txt` (one per line), so tomorrow
   doesn't suggest the same Notes.

8. **Stop.** Show Hannah the list in chat (the table, then each comment) plus the file path.
   Never comment or post yourself.

## Tips to show once a week (Mondays), not every day
- Comment within the first 2 to 3 hours of a Note. After that the replies are mostly settled.
- Come back once in the afternoon to reply to anyone who answered you.
- Ten good comments beat thirty quick ones.
