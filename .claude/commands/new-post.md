---
description: Run the full Quiet Levers content pipeline — research, draft, capture, schedule — with both human gates.
---

Run the Quiet Levers pipeline defined in CLAUDE.md. Optional seed theme/lane: $ARGUMENTS

Proceed exactly in this order and HONOR BOTH GATES — do not run ahead.

1. **Research.** First read the latest relevant newsletters (`Post rules/newsletters.md`) and update the ideas file.
   Then delegate to the `ql-researcher` subagent (pass the seed theme if given).
   Let it return its ranked, lane-tagged shortlist (Substack/web + YouTube signal) to `outputs/research/`.
   Then dedupe the candidates against the Notion Content Pipeline, and invoke
   `ql-research-dashboard` to publish the visual dashboard (always — every run).
2. **GATE 1.** Show me the dashboard link + shortlist and STOP. Wait for me to pick the topic(s).
   Do not draft anything yet.
3. **Draft.** Once I've chosen, invoke `ql-drafting` on the selected topic. Output to `outputs/drafts/`.
   Surface the 2–3 choices you want me to review.
   Then invoke `ql-seo-check` on that draft so the SEO block and scorecard come to Gate 2 with it.
4. **GATE 2.** Show me the full draft AND the SEO scorecard, then STOP. Iterate until I approve.
   Do not capture or schedule before then.
5. **Capture.** On approval, invoke `quiet-levers-pipeline-capture` to log the post to Notion.
6. **Schedule.** Ask me for a publish datetime, then invoke `ql-publish-handoff` to stage it.
   Confirm what was scheduled. Do not publish — Make handles the timed fire.

If at any point a draft drifts into employer/"my job"/memoir framing, stop and reframe per the
guardrail in inputs/brand/brand.md before continuing.
