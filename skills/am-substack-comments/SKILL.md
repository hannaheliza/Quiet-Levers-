---
name: "am-substack-comments"
description: "Hannah's morning Substack comment list: 10 notes in her niche to comment on, 10 notes mentioning Claude + finance, rotated so she isn't commenting on the same authors. Use for 'am comments', 'morning comment list', 'what should I comment on'."
---

# AM Substack Comments

Build Hannah's morning list of things to comment on, for growing Quiet Levers (finance + AI, Claude Code for finance, FP&A, lender reporting, founder finance). **The list is mainly Substack Notes, not long-form posts.** Run it start to finish without asking for clarification, and don't narrate setup steps. Claude never posts comments itself; Hannah writes and posts every comment.

## Mix
- Each bucket: **at least 8 Notes**, at most 2 long-form posts (only if a post is clearly better than the next-best note).
- A restack counts as a note only if the author added their own commentary.

## 1. Setup
- Browse Substack in Hannah's Chrome (Claude in Chrome tools), working in her current Substack tab. Load the chrome-browser skill first if it's listed. She is @quietlevers.
- Open the Notion database **Substack Comment Log** (in the Quiet levers page; data source collection://55d1ba8b-f0bb-4466-bacf-53fbe5a2b262). Columns: Post (title), Author (text), Author handle (text), URL (url), Bucket (select: Niche / Claude+Finance), Surfaced (date), Commented (checkbox), Angle (text). If it's missing, create it with those properties.
- Pull every row from the last 30 days. This is only for author rotation; don't talk about it in the reply.

## 2. Calibrate to what works for her account
Spend no more than a few minutes here:
- Open substack.com/@quietlevers. Note which of her notes and comments got likes, replies or restacks, and whose notes she has commented on or restacked in the last 14 days.
- Note her last 3–4 published posts' topics so comment angles can tie back to them naturally.
- Themes landing for her so far: AI accuracy and verification ("95% accurate is wrong", "show your math", time spent checking AI output), Claude Code for finance, MCPs, founder finance. Favor topics and audiences where her comments have landed.

## 3. Where to find notes
- **Notes feed**: substack.com/notes (For you and Following). Scroll several screens and read with get_page_text.
- **Search**: substack.com/search/<query> (Top and Recent views); keep only results that are notes (URLs containing /note/c-). If the page exposes a search API in its network requests, it's fine to call it from the page with javascript_tool, 3–4 queries per call (bigger batches time out). Strip query strings from any URL before outputting it.
- **Creators in her space** (e.g. Mostly Metrics, AI CFO Office, Jenny Ouyang, OnlyCFO, CFOs on AI) and the people they restack or reply to: open their profile's Activity/Notes tab.
- Capture each note's permalink (substack.com/@handle/note/c-NNNN), author, posted time, likes and replies.

## 4. Bucket A — 10 niche notes
Keep a note if:
- Posted in the last 24 hours (stretch to 72 hours only if needed); notes go stale faster than posts
- About finance/FP&A, CFO work, founder finance, accounting/close, lending/cash, budgeting, or AI workflows for operators
- Hannah has a real angle from her day job or her series (not just "great point!")
- Replies are active but not buried: roughly 2–60 replies

## 5. Bucket B — 10 Claude + finance notes
Search the feed and Substack search for: Claude finance, Claude Code finance, Claude FP&A, Claude accounting, Claude CFO, Claude Excel, Anthropic finance, Claude for Financial Services. Keep only notes that genuinely touch both Claude and finance/accounting work. Prefer the last 48 hours; go back to 7 days if the topic is thin, and say so if fewer than 10 qualify rather than padding. If one news story (a filing, a launch) dominates, cap it at 3 of the 10.
If a note fits both buckets, put it in B and find another for A.

## 6. Diversity rules (apply across both lists)
- **One item per author** across all 20.
- **Exclude** any author surfaced in the last 7 days, marked Commented in the last 14 days, or whose notes Hannah commented on or restacked in the last 14 days (from step 2).
- **At least 4 per bucket** must be authors Hannah has never been surfaced before.
- **Mix account sizes**: in each bucket aim for roughly 3 large, 4 mid, 3 small/emerging writers. Small accounts reply and reciprocate more; large ones bring visibility.
- If the rules leave a gap, relax recency before relaxing author rotation.

## 7. Output
Two short tables, Niche first then Claude + Finance. Columns:
| # | Author | Note (linked, first ~10 words) | Why this one | Comment angle |
- Mark any long-form post with "(post)".
- "Why this one": one line (topic fit, size, freshness, reply count).
- "Comment angle": one line naming the specific point Hannah could add from her own experience — a hook, not a drafted comment.
End with one line on which bucket was thin, if any, and offer to draft any comment in her voice if she names the number.

## 8. Log
Add all 20 to Substack Comment Log with Surfaced = today, Bucket, Angle, and Commented unchecked. Hannah ticks Commented on the ones she actually comments on; future runs use that to rotate authors. Don't mention the log in the reply.