# Test Levers — Weekly Series Template

> Weekly series: Hannah tests one tool, workflow, feature or new learning and gives a verdict.
> **Not a deep dive. Not a guide.** A quick test so readers know whether it's worth their time.
> Always use this structure for Test Levers. The standard article template does not apply.
> First post: `content/post-test-levers-netsuite-plugin.md` (use it as the reference example).

---

## Metadata
- **Title:** `Test Levers: Is [the thing] Worth It?` (or another question-form verdict title, ≤60 chars, keyword in the first half)
- **Subtitle:** `A quick test of [the thing] on [the task], and what I'd do instead`
- **Lane:** A / B / C. Rotate across lanes over time (keep the ~60/25/15 mix from `context/brand.md`).
- **Target length:** 500–700 words. If it runs past ~800, it's a main post, not a Test Lever.
- **Slug:** `<thing>-test` (e.g. `claude-netsuite-plugin-test`); file `content/post-test-levers-<slug>.md`

---

## Structure (H2s in question form, sentence case)

### 1. Hook (40–80 words, no heading)
What the reader has probably been seeing (the tool popping up everywhere), plus why Hannah was
curious given what she already uses. End on: "So I tried it out."

### 2. Series line (1–2 sentences, no heading)
"This is [the first / this week's] Test Levers, a weekly series where I test one tool, workflow or
new feature. It's not a deep dive. It's a quick test so you know whether it's worth your time
before you spend any." Keep it short; it comes *after* the hook, never first.

### 3. What is [the thing] supposed to do?
1–3 plain sentences on what it claims to do. Explain any tech term once, plainly.

### 4. How do you install / set up [the thing]?
Short numbered steps (Jev-post style), one screenshot callout per step with alt text. Link to an
earlier post for any prerequisite (e.g. Claude Code setup, ERP connection) instead of re-teaching it.

### 5. What I used it for
The task, the prompt pasted as-is ("Here's the prompt I used:"), and the receipts: run time, cost
if any, and what came back (what was right, what was off, what had to be fixed). Real numbers
only. Blank → `[NEEDS AUTHOR: …]`.

### 6. The verdict: is [the thing] worth it?
- Open with a one-line punch answer ("Not really." / "Yes." / "Depends.").
- The main reason, backed by the test.
- Who it *is* for (the exception), if anyone.
- "Instead, do this:" the alternative, with a ready-to-paste prompt or file when possible.
- The "quiet lever" callback, once.
- Close the section with the fixed verdict line (plain text, no bold): "Keep, drop or maybe? [Keep / Drop / Maybe]."
- Optional: point to a related post or tool Hannah does recommend.

### 7. Try it this week
One small action the reader can finish this week.

### 8. Close
"Next week on Test Levers: [next test]." then the standard sign-off:
"Thank you so much for reading,\n\nHannah"

---

## Rules
- All `ql-voice` rules and the `context/brand.md` guardrail apply as usual.
- "Drop" and "Maybe" verdicts are welcome. Honest beats positive.
- A "Keep" verdict can graduate into a full main post later; link the Test Lever to it once live.
- Each verdict can double as a Substack Note ("Tested X. Verdict: drop. Here's why.") via `ql-feed-notes`.
- Run `ql-seo-check` as usual. 2–3 internal links still apply.
