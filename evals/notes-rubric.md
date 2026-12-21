# Notes rubric

Every drafted Note is scored against this **before** Hannah sees it. Drafts that fail a gate are
rewritten, not shown. Drafts under 9/14 are rewritten or dropped.
Source of the criteria: `Post rules/substack-posts.md` (since 2026-12-21), which wins if the two disagree.
Formats and examples: `outputs/analysis/notes-playbook-Hannah.md` (and the study behind it).

## Gates (pass / fail: a fail means do not show)
| Gate | Fails when |
|---|---|
| **G1 Guardrail** | names an employer, implies multiple jobs |
| **G2 No invention** | any number, milestone, result, quote or feature that isn't sourced from Hannah's files, her data, or a cited link |
| **G3 Voice** | the draft was not run through `ql-voice` (see "Voice pass" below), or it still has a strict-rule break or a short-form AI tell |
| **G4 Not a repeat** | same theme as 2+ Notes in the last 7 days (check `inputs/data/<latest>/my-notes.json`, or `list_my_notes`) |
| **G5 Bucket and guide** | no bucket (REACH, TRUST or PROOF), or more than one. A PROOF Note without her own guide attached (`Post rules/guides-to-link.md`), or one that promises something the guide doesn't have. Any ".md" file name in the text |

## Voice pass (required for every draft, no exceptions)
Hannah's rule (2026-11-05): drafts that sound like AI don't get shown. Every Note goes through `ql-voice` twice:
1. **Write** it in `ql-voice` Write-new mode, after reading `Newsletter voice/samples-notes.md` (her real Notes).
2. **Check** it in `ql-voice` Check mode, as if someone else wrote it. Look especially for the short-form AI tells:
   "not X, it's Y" contrasts, slogan-like parallel lines, quote-card closers, uniform line lengths,
   speculation she didn't state, and neat glossary symmetry.
3. Fix every flag, then show the **voice changes list** under the draft (original → revised, a few words why),
   so Hannah can see what was loosened and reject any change.

Side-by-side test: read the draft next to two of her real Notes. If you could tell which one Claude wrote, it fails G3.

## Scored criteria (0 / 1 / 2 each, max 14)
| # | Criterion | 0 | 1 | 2 |
|---|---|---|---|---|
| S1 | **Bucket is clear** | can't tell which bucket | bucket clear but archetype loose | clearly one archetype from the playbook, doing its bucket's job |
| S2 | **Hook (line 1)** | generic or throat-clearing | specific but flat | stops the scroll: milestone, confession, identity, joke, or a concrete before |
| S3 | **Payoff** | none / "insight" only | useful tip | REACH: celebration, humor, relatable or vulnerable. TRUST: her judgment on a real control question. PROOF: a visible build result or a list to copy |
| S4 | **Finance + human** | finance jargon only, builder jargon, or generic AI | one of the two | a finance-leader detail (board, P&L, close days, controls, portfolio) inside a moment any AI-curious person recognizes |
| S5 | **Ending** | a tacked-on "thoughts?", two asks, a generic "subscribe", or a mention of a post that isn't attached | neutral | REACH: a statement or punchline (or a genuine identity invite for R2). TRUST: a real question to finance people. PROOF: one line on what the guide adds or why to subscribe |
| S6 | **Image plan** | image stapled to an opinion | no image, and none needed | image is the point (build screenshot, joke, list visual) |
| S7 | **Restack test** | only makes sense from QL's account | someone might like it | someone in the AI-creator network would put their name on it by restacking |

## Recording the score
For every Note that Hannah approves, add a row to `evals/results/notes-log-Hannah.csv` at draft time,
filling `drafted`, `archetype`, `job` (the bucket), `score` and `predicted`. Start the notes with `Guide: <post>` or `Guide: none`. Fill the outcome columns after it posts.

`predicted` = the tier you expect after 7 days:
- `low`: under 3 likes
- `normal`: 3 to 9 likes
- `breakout`: 10 or more likes, or any subscriber

Default to `normal`. Since 2026-11-27, only predict `breakout` for:
- a T1 inside 24h of a breakout
- a real round-number milestone
- a C1 with a screenshot of a real result

The month-end tier list scored 13/14, was predicted breakout and got ❤1. Until the December calibration shows
the score predicting something, treat the score as a quality floor, not a forecast.
