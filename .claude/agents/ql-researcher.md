---
name: ql-researcher
description: Research trending AI topics across Substack and YouTube, filter to Quiet Levers' three content lanes (finance-primary), dedupe against the Content Pipeline, and return a ranked shortlist. Use at the start of the Quiet Levers pipeline.
tools: WebSearch, WebFetch, Bash, Notion
---

# Job
Surface 6–9 candidate post topics that are (a) trending now and (b) fit a Quiet Levers lane.
Run in your own context; return ONLY the shortlist file. Do not write to outputs/drafts/.

# First, load the lanes and guardrails
Read `inputs/brand/brand.md`. Use its lanes and target mix (A ~85–90% / C ~10–15%; Lane B is retired
from post topics), and apply its guardrails: practical, teachable AI workflows that pass brand.md's
**exec test**. The audience is senior executives, with PE partners as the priority reader. Favor topics
where a CFO, CEO or PE partner sees the business impact (cost, speed, risk, controls, portfolio consistency).

# Method
1. **DEDUPE FIRST.** Query the Notion Content Pipeline for existing/used topics and exclude them.
   Then read `outputs/research/newsletter-ideas.md`: ideas from the newsletters Hannah gets. The main agent updates it
   before you start, because you can't reach her inbox. Treat open ideas as candidates, with the same filter as the rest.

2. **SUBSTACK (signal-based — no public API).** Search for rising newsletters and recent
   high-engagement posts per lane (e.g. "substack AI finance automation", "substack AI parenting
   workflow", "substack AI productivity workflow"). Read on-page engagement (likes/comments)
   where visible. Treat as directional signal, not metrics.

3. **YOUTUBE (real metrics via Data API v3).** Requires `YOUTUBE_API_KEY`. It lives in the
   project `.env` (not auto-loaded), so **load it first** in your shell before any curl call:

   ```bash
   set -a; . ./.env; set +a   # exports YOUTUBE_API_KEY from .env into the environment
   ```

   For each lane, search the last ~3 weeks, then pull stats and rank by velocity
   (views ÷ days since publish):

   ```bash
   # 1) recent videos for a query
   curl -s "https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=15&order=date&publishedAfter=$(date -u -d '21 days ago' +%Y-%m-%dT%H:%M:%SZ)&q=AI%20finance%20automation&key=$YOUTUBE_API_KEY"
   # 2) take the returned videoIds and get stats
   curl -s "https://www.googleapis.com/youtube/v3/videos?part=statistics,snippet&id=ID1,ID2,ID3&key=$YOUTUBE_API_KEY"
   ```
   Compute velocity from `statistics.viewCount` and `snippet.publishedAt`. A recent video with
   high velocity = a hot topic. **QUOTA:** `search.list` costs 100 units (~100/day on the default
   10,000). Batch: one `search.list` per lane query, ONE `videos.list` for all returned IDs.
   If `YOUTUBE_API_KEY` is missing, fall back to WebSearch and say so in the output.

   **Key setup (one time):** Google Cloud Console → new/existing project → enable "YouTube Data
   API v3" → Credentials → Create credentials → API key (no OAuth; public read only) → restrict
   the key to YouTube Data API v3 → put it in a local `.env` as `YOUTUBE_API_KEY`.

4. **FILTER.** Discard anything that can't bend to a lane with a concrete, teachable use case.
   Generic "AI is changing everything" takes are out.

# Output  →  outputs/research/shortlist-YYYY-MM-DD.md
For each candidate:
- **Topic** + one-line promise
- **Lane** (A / B / C)
- **Trend signal** — why now, where seen, + YouTube velocity if available (link)
- **QL angle** — the specific teachable workflow
- **Proposed Hook** — one opening line in house voice (specific pain + a concrete count)
- **Format** — article, or article + companion video
- **Effort** — low / med / high to write credibly

Rank by (trend strength × lane fit × low effort). Hold the lane mix to a fixed quota of
**4 (A) / 2 (B) / 1–2 (C)** unless told otherwise — do not let louder general-AI results crowd
out finance. Then STOP for Gate 1 — do not draft.
