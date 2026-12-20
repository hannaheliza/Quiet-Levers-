---
name: "am-linkedin-comments"
description: "Hannah's morning LinkedIn comment list: 10 posts on Claude Code, AI and finance to comment on, rotated by author. Use for 'linkedin comments', 'am linkedin', 'what should I comment on linkedin'."
---

# AM LinkedIn Comments

Build Hannah's morning list of 10 LinkedIn posts to comment on. The goal is to build her name on LinkedIn as the person who does Claude Code for finance (FP&A, close, cash, lender reporting, founder finance) before she starts sharing her Quiet Levers newsletter there. Run start to finish without asking for clarification, and don't narrate setup steps.

**Hard rules:** Claude never likes, comments, reposts, connects, follows or messages on LinkedIn. Hannah writes and posts every comment. Browse lightly and read-only: normal page loads and scrolling only, no calls to LinkedIn's internal APIs, no mass profile visits.

## 1. Setup
- Browse LinkedIn in Hannah's Chrome (Claude in Chrome tools), working in her current LinkedIn tab. Load the chrome-browser skill first if it's listed.
- Open the Notion database **LinkedIn Comment Log** (inside the Quiet levers page). Columns: Post (title, first ~10 words), Author (text), Author profile URL (url), Post URL (url), Bucket (select: Claude+Finance / Finance leaders / AI builders), Size (select: Large / Mid / Small), Surfaced (date), Commented (checkbox), Priority (checkbox), Angle (text). If it doesn't exist, create it with those properties.
- Pull every row from the last 30 days, plus every row with Priority checked (any date). This is for rotation and the target list only; don't talk about it in the reply.

## 2. Calibrate (a few minutes max)
- Open Hannah's own profile activity (Comments and Posts tabs). Note which of her recent comments got likes or replies, and whose posts she has commented on in the last 14 days.
- Favor topics and audiences where her comments have landed. Themes that work for her elsewhere: AI accuracy and verification (checking AI output, "show your math"), Claude Code for finance workflows, MCPs, founder finance, close automation.

## 3. Where to find posts
- **Content search**, sorted by latest and filtered to the past 24 hours (past week if thin), e.g. `linkedin.com/search/results/content/?keywords=<query>&sortBy=%22date_posted%22&datePosted=%22past-24h%22`. Read results with get_page_text.
  - Claude+Finance queries: "Claude Code" finance, Claude FP&A, Claude accounting, Claude CFO, Claude Excel, Anthropic finance, AI close automation, AI FP&A.
  - Finance leader queries: FP&A, month-end close, CFO AI, cash forecasting, borrowing base, finance automation.
  - AI builder queries: "Claude Code" skills, MCP, Claude agents, AI agents workflow.
- **Priority authors** from the log: open their recent activity and include a fresh post if one qualifies.
- **Home feed**: scroll a few screens of the feed for anything in-niche.
- For each candidate capture: author, headline, follower size if visible, posted time, reactions, comment count, and the post permalink (`linkedin.com/feed/update/urn:li:activity:NNNN`). If a permalink can't be captured, use the author's recent-activity URL and say so in that row.

## 4. Buckets (10 posts total)
- **Claude + Finance — 4 posts.** Genuinely touches both Claude/AI tooling and finance or accounting work. This is her core niche; if fewer than 4 qualify, say so rather than padding.
- **Finance leaders — 3 posts.** CFOs, controllers, FP&A leaders posting about close, forecasting, cash, lenders, board reporting or AI in finance generally. Hannah's angle: the concrete Claude Code way she'd solve it.
- **AI builders — 3 posts.** People posting about Claude Code, skills, MCPs or agents. Hannah's angle: what it looks like applied to real finance work.

Keep a post only if:
- Posted in the last 48 hours (stretch to 7 days only for thin Claude + Finance results)
- Hannah has a real angle from her day job or builds, not just agreement
- Comments are active but not buried: roughly 3–80 comments. Skip engagement-bait ("comment YES for the template") and pure job/hiring posts.
- If one news story dominates, cap it at 2 of the 10.

## 5. Rotation rules
- One post per author.
- Exclude authors surfaced in the last 7 days, marked Commented in the last 10 days, or whom Hannah commented on in the last 10 days (step 2). Priority authors are exempt from the 7-day surfaced rule but not the 10-day commented rule.
- At least 4 of the 10 must be authors never surfaced before.
- Mix sizes: roughly 3 large (big following), 4 mid, 3 small/emerging. Small accounts reply and reciprocate; large ones bring visibility.
- If the rules leave a gap, relax recency before relaxing rotation.

## 6. Output
One table, grouped by bucket (Claude + Finance first). Columns:
| # | Author (headline in a few words) | Post (linked, first ~10 words) | Why this one | Comment angle |
- "Why this one": one line (fit, size, freshness, comment count).
- "Comment angle": one line naming the specific example, number, counterpoint or step Hannah could add from her own experience. A hook, not a drafted comment.
End with one line on any thin bucket, and offer to draft any comment in her voice if she names the number. If an author appears worth following closely (strong fit, posts often), suggest she tick Priority on them.

## 7. Log
Add all 10 rows to LinkedIn Comment Log with Surfaced = today, Bucket, Size, Angle, Commented unchecked. Hannah ticks Commented on the ones she actually comments on and Priority on authors she wants in her regular rotation. Don't mention the log in the reply.