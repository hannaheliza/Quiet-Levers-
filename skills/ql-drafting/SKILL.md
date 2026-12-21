---
name: ql-drafting
description: Draft a Quiet Levers post in Hannah's established structure and voice. Use after a topic is chosen at Gate 1.
---

# Before drafting
Read `inputs/brand/brand.md` (audience, lanes, the W-2 guardrail) and `inputs/templates/article-outline-template.md`
(the canonical shape). Follow both. Write the prose with the `ql-voice` skill and the files in
`Newsletter voice/`: `voice.md`, `samples-posts.md` and `never-use.md`. On how it should sound,
voice.md and her newest published posts win.

Before a full article, check her newest published posts are in `Newsletter voice/samples-posts.md`.
Pull `https://quietlevers.substack.com/api/v1/archive?sort=new&limit=5` (User-Agent "Mozilla/5.0");
for any post that's missing, fetch `/api/v1/posts/<slug>` and add its text at the top of the
samples. Read at least one of the newest posts in full before writing. (She edits every post before
publishing, so the published text is how she sounds now.)

**Reader:** senior executives, with PE partners as the priority reader (brand.md → Audience and Goal).
- The Hook names the business stake: time, cost, risk, a board or lender moment.
- The Lesson is the takeaway for someone who runs the function or a portfolio.
- The Try-It can be "ask your team to…" or "send this to your CFO". The Walkthrough is the part
  they forward.

# Test Levers posts (weekly series)
If the post is a Test Levers post (Hannah tests one tool, workflow or feature and gives a verdict),
skip the structure below and use `inputs/templates/test-levers-template.md` instead. Always. It's a quick
test, not a deep dive: 500–700 words, ending on the "Keep, drop or maybe?" verdict line.

# Structure (her published articles run about 1,100–1,800 words)
1. **Hook** — 50–100w. Specific pain + a concrete count, or a wry take on the season. End on a curiosity gap.
2. **Pivot** — 30–50w. The turn from problem to the thing built. Then her audience line ("Like all my
   other articles, this is written for CFOs & finance leaders on the operating or deal side. No coding
   required."), the "Here's what you'll get below:" list and the early share line.
3. **Walkthrough** — the build, in prose. Numbered, question-form H3s; numbered modules wrapped in
   sentences, never a "Step 1 / Step 2" listicle. Includes the copy-paste block.
4. **Lesson** — 100–150w. The transferable principle.
5. **Try-It** — 50–80w. One small thing the reader can do this week. Then the close (a curious
   question inviting replies, a send-it-on line) and the sign-off.

# Voice (from brand.md and voice.md, restated for safety)
- Teach the method. First person and "our" about work are fine (that's how Hannah writes), but
  never name an employer and never imply multiple jobs.
- "Quiet lever" callback once. Directional numbers flagged, not faked.
- Calls to action for sharing and subscribing (since 2026-12-19): an early share line, one
  subscribe line mid-post, a closing send-it-on line. Always say who to send it to.
  See voice.md → "Calls to action".
- Next-post preview is optional.
- Don't call a post part of the Claude Code for Finance series, or number it, unless Hannah says it is.
- Nothing from `Newsletter voice/never-use.md`.

# Output
Write to `outputs/drafts/post-<slug>.md`. Surface 2–3 specific choices you made (hook angle, any
directional numbers, length) for Hannah to push on. Add one line each for the posts that will carry it: the
LinkedIn PDF and the two proof Notes (`Post rules/substack-posts.md` → "The weekly article"). Just the idea, not drafts. Then STOP for Gate 2 and iterate on her edits.
