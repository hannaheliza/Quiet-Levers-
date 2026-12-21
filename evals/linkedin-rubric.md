# LinkedIn ideas rubric

Every LinkedIn idea is scored against this **before** Hannah sees it. A failed gate means it isn't shown. Ideas under 10/14 are reworked or dropped. Criteria come from `Post rules/linkedin-posts.md` (since 2026-12-21), which wins if the two disagree. Formats and model posts are in `outputs/analysis/linkedin-playbook.md`.

## Gates (pass / fail)
| Gate | Fails when |
|---|---|
| **G1 Guardrail + PE screen** | Names an employer or client, implies multiple jobs ("every portfolio company I work with"), tells a story about mistakes or problems in her current work, could read as criticism of her own team or management, or would show client data on screen |
| **G2 No invention** | Any fact, number, date, feature or quote without a primary source link, or a result from her work that isn't in her data (use `[N]` and say what to capture) |
| **G3 Copies a proven post** | Doesn't name a specific post that worked, with its link and likes/comments/shares, or doesn't say which format (F1–F12) it borrows. One of her own posts with 800+ impressions counts. Structure only: borrowed wording also fails |
| **G4 Not a repeat** | On the playbook's rejected list, the same theme as one of her posts in the last 14 days, or already pitched in the last two runs (unless she asked for it back) |
| **G5 Voice** | Any first line or draft text that hasn't been through `ql-voice` (Write-new, then Check) |
| **G6 Immediately useful** | A CFO, CEO or PE partner finishes the post with nothing they can act on this week. Passing ideas name the usable thing in one line: questions to put to their team, a setting to check, a decision to write down, a test to run, a template or prompt to copy. It must work without buying a product or building anything. News, career stories and "AI is changing finance" takes fail unless they end in that usable thing. In a reach or trust post one line is enough: a rule, a test, a question to ask. (Hannah's rule, 2026-11-27.) |
| **G7 Bucket and guide** | No bucket (reach, trust or proof), or more than one. No first comment with the matching guide from `Post rules/guides-to-link.md`. For proof: the text doesn't say what else is in the guide, or promises something the guide doesn't have |

## Mix check (whole run, pass/fail)
Each planned week has 2 reach, 1 trust and 2 proof posts (Mon proof, Tue reach, Wed proof, Thu reach, Fri trust). Both proof posts carry the asset or result in the post itself, as a document, full image or number, not only as a link, and say who to send it to. A finance release posted within 24 hours can replace any slot. Benchmark from other creators: build-and-give-away posts and release explainers get 4 to 10 shares per 100 likes, while opinion, story and question posts get 0 to 2.

## Scored criteria (0 / 1 / 2 each, max 14)
| # | Criterion | 0 | 1 | 2 |
|---|---|---|---|---|
| S1 | **Right reader for the bucket** | Builder jargon (CLAUDE.md, MCP, evals, skills folders) with no translation, or only matters to an analyst | Finance topic, but the tool leads | Trust: opens on a stake a CFO, CEO or PE partner recognizes (cost, speed, risk, board/lender, portfolio). Reach and proof: opens on something finance people live with. Tool named second |
| S2 | **Line one** | Describes the post ("I tried…", "Here's a checklist…") | Specific but flat | Names something specific and new (a product, company, dollar figure, filing or named artifact), or states an opinion finance people would argue with, like "95% correct is still wrong" |
| S3 | **Proof** | Tips or opinion only | Proof is possible but not planned | A real result, screenshot, number, worked example or free asset, or an exact capture plan |
| S4 | **Model-post strength** | Model post under ~100 likes and under 3% of the author's followers | Solid model post, or one of hers with 800+ impressions | Model post at 400+ likes, or 10%+ of the author's followers |
| S5 | **Timing** | Stale news (over ~5 days) with no evergreen value | Evergreen | News peg within ~72h, or tied to her own publish date (article or asset launch) |
| S6 | **Effort fit** | A build, unless she opted in | 20–40 min | 10–20 min with what she already has |
| S7 | **Does its bucket's job** | Nothing to save, answer or click for | A generic "thoughts?" or "link in the comments" with no reason | Reach: an opinion worth arguing with and a specific question. Trust: shows her judgment, and a finance leader would reply. Proof: complete on its own, something to forward, and a clear reason to get the guide |

## Logging
When Hannah picks an idea, add a row to `evals/results/linkedin-log.csv` with `picked`, `format`, `model_post`, `score`, notes starting `Bucket: <bucket>. Guide: <post>.`, and `predicted` (`low` = under 5 likes, `normal` = 5 to 19, `breakout` = 20+ likes or 1,500+ impressions). Fill in the outcome 7 days after it posts from Taplio `get_post_analytics`. For proof posts, add the change in LinkedIn visits and subscribers over the two days after posting (`sources` in `inputs/substack-stats/daily/<date>.json`).
