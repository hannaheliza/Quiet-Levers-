# Evals: is the Notes system actually working?

The playbook is built on correlation from other creators' Notes. Evals check whether following
it works **for Quiet Levers**, and are how the playbook gets corrected.

## Three loops
| Loop | When | What | Where |
|---|---|---|---|
| **Pre-ship** | every draft | score against the rubric; gates must pass, 9/14 to show | `notes-rubric.md` |
| **Outcome** | weekly (Monday, in the weekly batch run) | fill likes / restacks / replies at 7 days for last week's Notes; add subscribers from the Substack dashboard screenshot (`inputs/substack-stats/`) | `results/notes-log-Hannah.csv` |
| **Calibration** | monthly (first Monday) | (1) does rubric score predict outcomes? (2) which archetypes win for QL? (3) re-run the network study with a deep sweep and update the playbook | `results/YYYY-MM-calibration.md` |

## Calibration questions (monthly)
1. **Does the score predict anything?** Compare average likes and subs for Notes scored 12+ vs 9 to 11.
   If there's no difference, the rubric is measuring the wrong things: change it.
2. **Which archetype wins for QL?** Likes, subs and restacks per archetype. Move the weekly mix toward winners.
3. **Hit rate of predictions.** How often did `predicted` match `actual`? Under 50% means we don't
   understand the audience yet: say so in the calibration file.
4. **Which bucket does its job?** Reach on likes, restacks and replies, trust on replies from finance people, proof on
   subscribers. Compare on Feb 1, 2027, after four weeks of the mix in `Post rules/`, and move a slot if one isn't working.
5. **Network drift.** Re-run: `node tools/notes-breakouts.mjs sweep --pages 8`, then
   `baselines` and `breakouts`, then a blind-tag pass. Note any lift that flipped.

## Baseline to beat (before the playbook, from 2026-11-05 data)
- Oct 2026: 33 Notes, avg ❤3.0, median ❤3, restacks/note 0.30.
- Subscribers from Notes since Oct 1: about 4 visible (one Note), versus about 110 in Aug to Sep.
- Target for Dec 2026: at least 1 Note a week bringing subscribers, and C1 Notes averaging 2+ subs.
