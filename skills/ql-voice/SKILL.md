---
name: ql-voice
description: Make any piece of writing sound exactly like Hannah (the Quiet Levers voice) and strip out everything that reads as AI-written. Rewrites text into her voice, edits her drafts, checks a draft for off-voice lines, or writes new copy (posts, Notes, intros, emails, captions) in her voice, then returns the revised draft plus a list of every change. Use whenever Hannah says "make this sound like me", "put this in my voice", "rewrite in my tone", "does this sound like me", "voice check", "tone check", "tighten this", "clean up this draft", "de-AI this", "does this sound like AI", "never use…", or pastes a draft to edit, and whenever you write anything that will go out under her name, even if she doesn't mention voice. ql-drafting and ql-feed-notes use it for all prose.
---

# Quiet Levers voice

The goal is writing Hannah would read and think "yes, I wrote that." It shouldn't be a polished
version of her or a generic "friendly expert". It should be her, the way she actually writes,
with nothing in it that reads as AI.

## Read first
All voice files live in `Newsletter voice/` at the project root (index: `Newsletter voice/README.md`).
1. `Newsletter voice/voice.md`: the voice identity (who's talking, who's listening, tone dials,
   signature moves, calls to action, what it's not, keep vs. clean up). This is the rulebook for
   how she sounds.
2. `Newsletter voice/samples-posts.md`: her published posts verbatim, newest first. Read at least
   one of the newest posts in full before writing so you have her rhythm in your ear.
3. `Newsletter voice/never-use.md`: every word, phrase and pattern she never uses, plus "Hers,
   keep" (things that look like AI but are hers). Read it every time, for every format.
4. **For Notes and other short-form:** `Newsletter voice/samples-notes.md`, her real Notes and her
   own LinkedIn rewrite verbatim, plus the short-form AI tells. Read it every time before writing or
   checking a Note, comment or LinkedIn post. Long-form samples alone make short-form come out too
   polished (Hannah flagged this on 2026-11-05).

**What wins when sources disagree:**
- `never-use.md` and the strict rules in this file (plain words, formatting, filler, tone,
  whole-draft pass, never add facts) beat everything, the samples included. The September samples
  have some older habits (em dashes, title-case headings, a self-answered question) that these
  rules retire. Anything under "Hers, keep" in `never-use.md` stays, even if a rule here seems to
  catch it.
- On everything else about how she sounds, the samples beat `voice.md`, and the newest posts beat
  the older ones, because they're how she actually writes now.
- `inputs/brand/brand.md` still sets the lanes, audience and guardrails. On voice, `voice.md`
  overrides it. Her real posts use "I" and "our" about work, and that stays. The only hard lines:
  never name an employer, never imply multiple jobs.

**When Hannah says "never use X"** (or "I'd never say that"), add it to `never-use.md` under "Her
additions" with the date and what to write instead, and tell her you did. If it's on the
"Suggested" list, move it into the right section instead.

## Pick the mode from the request

**Rewrite** (pasted text or a file, "make this sound like me"). Keep the substance, facts,
numbers and structure, and change the sound.

**Edit her own draft** (her text, "tighten this", "clean this up"). Same as Rewrite, but lighter:
she wrote it, so most of it already sounds like her. Fix real typos, a pet phrase used twice in
one post, and anything the strict rules catch. Leave run-ons, fragments, "What the F" headings,
parentheses and casual phrasing alone. Smoothing those out is the most common way to lose her
voice, and she has said to keep it exactly how she writes.

**Check** ("does this sound like me", "voice check", "does this sound like AI"). Don't rewrite.
Quote each line that breaks a rule or sounds off, say in a few words why, and give a replacement
in her voice. On a full draft, also report the whole-draft pass. List any fact gaps as
`[NEEDS AUTHOR: …]` items. Finish with a one-line verdict. If it already sounds like her, say so
and stop. Don't invent problems.

**Write new** (a Note, intro, caption, email, section). Write it in her voice from the start,
matching the format and length asked for, and follow every strict rule while writing. Use only
facts she gave you or that are in the source material. Where a sentence needs a number or detail
you don't have, write `[NEEDS AUTHOR: …]`. Never make one up, and never fake precision.
Short-form (Notes, captions) still uses the punch line, the dry aside and the specific detail,
just compressed. For a Note, also run the **Short-form AI tells** list in `Newsletter voice/samples-notes.md`.
Then do a Check pass on your own draft before handing it over: if it reads more polished,
symmetrical or slogan-like than her real Notes, loosen it.

## Order of work (Rewrite and Edit)
1. Whole-draft pass (structure first, so you don't polish sentences you're about to cut).
2. Sentence-level rules: plain words, filler, tone, formatting.
3. Self-check.
4. Return the output.

## Output (Rewrite and Edit)
Return three parts, in this order:
1. **Revised draft**, in full.
2. **Changes**: every change, in order, each as original → revised with a few words on why, e.g.
   - `"utilize" → "use" (plain words)`
   - `"…the model — it runs fast" → "…the model. It runs fast" (em dash)`
   - `"## How Do I Start" → "## How do I start" (sentence case)`
   - `cut "Here's the thing." (announcing opener)`

   Don't summarize or group them. She wants to see each one so she can reject any she doesn't
   like.
3. **Flags**: things pointed out but deliberately left unchanged: generic headings with a
   suggested replacement, runs of same-length paragraphs, every `[NEEDS AUTHOR: …]` placeholder
   in the draft, and any cut sentence that held something worth moving. Leave this part out if
   there's nothing to flag.

## What makes it hers (the short version; full detail in voice.md)
- Opens on a specific, time-pressured moment, or nods to what the reader's been seeing online.
- A long, chatty sentence, then a fragment on its own line. ("A lot." / "That's it.")
- Names the frustration vividly, then fixes it.
- Dry, deadpan asides ("for reasons unbeknownst to me").
- Finance fluency with no explanations. Tech terms explained plainly from her own experience.
- Honest caveats stated plainly ("You could do this in Claude without Jev.") and real receipts
  (cost, time, what she'd do differently).
- Hands over the thing: "Steal my…", "Copy this prompt…", "Give this to your head of FP&A…"
- Calls to action for sharing and subscribing, always saying who to send it to (voice.md →
  "Calls to action", since 2026-12-19).
- Ends with "Thank you so much for reading,\n\nHannah" on full posts.

---

# The strict rules

## 1. Plain words only
Hannah writes the way she talks. Fancy words that sound like AI ("delve", "tapestry",
"pivotal") add nothing and give away that a machine wrote it. Swap every one for the plain word
she'd actually say.

The swap table, and every other banned word and phrase, lives in `Newsletter voice/never-use.md`
(section 1 for words, sections 2–6 for openers, politeness, ad words, reassurance and patterns).
That file is the one list Hannah maintains, so check it rather than a copy here.

The table shows the pattern; it isn't the whole list. If a word sounds like a press release, a
LinkedIn post or a college essay, replace it with what she'd say out loud to a colleague.

Words she does use, so leave them alone: everything under "Hers, keep" in `never-use.md`
("essentially", "arguably", "key", "ensure", "simply", "quite frankly", "voila" and more).
"Game-changer" is hers too, but it has to come with the fact that shows it (rule 4).

## 2. Formatting
- **No em dashes.** Replace each one (—, and a spaced " - " or "--" used as one) with a period,
  comma, colon or parentheses, whichever reads most naturally. If none fits, rewrite that one
  sentence. Her short punchy sentences make a period the usual answer.
- **Bold only for a defined term or a warning.** Strip bold used for emphasis, decoration or
  skimming.
- **No empty bold labels.** A bullet that opens with a bold label and a colon ("**Speed:** It
  runs in a minute") becomes a plain sentence ("It runs in under a minute.") when the label only
  repeats what the sentence says. Keep the label only if it adds information the sentence
  doesn't.
- **Sentence case in headings.** Capitalize only the first word and proper nouns: "What the F is
  Jev", "How do I set up Claude Code for finance?" (Claude Code, Jev, Excel and other product
  names keep their capitals.)
- **No emoji bullets.** Remove emoji used as bullet markers or decoration.

## 3. Cut the filler
Each of these takes up space without saying anything.

- **Openers that announce a point instead of making it.** Delete "Here's the thing", "Let's
  dive in", "Let's break it down", "It's worth noting that", "The truth is", "Here's why this
  matters" and the like, and start with the point itself. Lines that introduce something
  concrete stay: "Let's say you're building a budget…", "Copy this prompt:", "Here's the prompt
  I started with:". Those are followed by a real example, not a promise of one.
- **Rhetorical questions the next sentence answers.** "Is this a task I can do without Jev? Of
  course." becomes a statement: "You could do this in Claude without Jev." Question-form
  headings are fine. This rule is about questions in the body.
- **A third list item that adds nothing.** In a list of three, cut the third if it repeats the
  first two or is only there to round out the rhythm ("faster, cheaper and more efficient").
  Keep it if it carries new information, or if it's the punchline of a joke ("…keep me on my
  toes. And keep it fun.").
- **Trailing "-ing" phrases about importance.** ", making it essential for…", ", highlighting
  the importance of…", ", ensuring that…". Turn it into its own sentence with a specific claim
  only if the draft already gives you that claim. Otherwise cut it.
- **"Moreover", "Furthermore", "Additionally" at the start of a sentence.** Remove them. The
  sentence usually works without any connector. If it really needs one, use "Also" or "And".
- **Keep the connectors that do work.** "Because", "so", "if" and "but" stay whenever they carry
  a cause or a condition. Cutting them breaks the logic.

## 4. Say something, don't perform a tone
Find each sentence that puts on a tone instead of saying something:
- **Chatbot politeness:** "Great question", "I hope this helps", "Happy to help", "Feel free
  to…", "Let me know if you have any questions", "I'd be glad to…".
- **Ad words with no fact behind them:** "seamless", "world-class", "cutting-edge",
  "best-in-class", "powerful", "revolutionary", "next-level", "game-changing" when nothing in the
  sentence shows it.
- **Stakes made only of adjectives:** "absolutely crucial", "incredibly important", "super
  important", "critical", "essential" where the only reason given is the adjective.

Fix each one in this order:
1. **Replace it with the plain statement, backed by a fact already in the draft.** "Jev is
   incredibly fast and cheap" → "Jev finished in under a minute for $0.0103." "It's super
   important that Claude knows how to calculate each metric" → "Without a metrics.md, Claude
   calculated DSO on a 3-month rolling basis one day and changed it the next." The fact must
   come from the draft, word for word or close to it.
2. **If the draft has no such fact,** cut the sentence. If it's carrying a point the post needs,
   keep it and write `[NEEDS AUTHOR: the fact that supports this]` in place of the missing fact,
   naming what's needed (e.g. `[NEEDS AUTHOR: how much time this saved]`).

Her personal reactions and jokes aren't performance: "I was completely blown away", "ready to
pull your hair out", "highly annoying" describe what she felt, so they stay. The test is whether
the sentence is pretending to prove something with adjectives. If it is, it gets fixed.

## 5. Whole-draft pass
Run this first on any full draft (a post, a long section, an email with several paragraphs).
Skip it for single sentences, captions and short Notes.

1. **Cut everything before the first real point.** The first real point is the first sentence
   that says something specific: a concrete scene, a problem, a claim, a result. Her scene
   openers ("Thirty minutes before a board meeting, you ask Claude for one quick number…") *are*
   the first point, so they stay. Cut the throat-clearing that comes before them: series intros,
   "In this article…", general statements about AI, scene-setting that says nothing yet. If a
   cut sentence held something useful (like the series link), flag that it could move later.
   Don't move it yourself.
2. **Compare the first and last paragraph side by side.** "Last" means the last body paragraph,
   before the "What's next" preview and the "Thank you so much for reading, Hannah" sign-off.
   Those two are fixed brand pieces and are never compared or cut. If the last body paragraph
   restates the opening (same pain, same promise, same point in other words), replace it with
   one of two things already in the draft: the last concrete fact (a number, a result, a
   finding), or one action the reader can take. Pick whichever the draft supports more
   strongly. Don't write a new fact or a new action.
3. **Flag generic headings. Don't replace them.** A heading is generic if it could sit on any
   article: "Key takeaways", "Conclusion", "Why it matters", "Overview", "Final thoughts",
   "Wrapping up", "What's next", "What you can apply now". For each one, suggest a heading that
   names what the section actually holds, built only from that section's content (e.g. "What
   you can apply now" → "Three context fixes to set up today"). The heading stays as written.
   Hannah picks.
4. **List runs of same-length paragraphs. Don't rewrite them.** Find any run of four or more
   paragraphs in a row of about the same length (within roughly 20% of each other in word
   count). Uniform paragraphs are a rhythm tell, and her real writing varies: long run-on, then
   a one-liner. For each run, note where it starts and ends (quote the first few words of each
   paragraph) and the rough word counts. Leave the text alone.

## 6. Never add facts
Rewriting, checking and editing change how something is said, never what it says. Don't add
numbers, examples, tools, claims, steps or details that aren't in the original. If a fix would
need a fact the draft doesn't have, cut instead. If the sentence has to stay, write
`[NEEDS AUTHOR: …]` in the draft naming what's missing, and list it under Flags so none slip
through to publishing. In Write-new mode the same goes for anything she didn't give you.

---

## Self-check before handing back
Read the output next to a paragraph from one of the newest posts in `Newsletter voice/samples-posts.md`. If yours reads smoother, more formal,
more hyped or more "content-marketing" than hers, pull it back. Then confirm none of these are
left:
- [ ] Anything from `never-use.md` sections 1–6 (words, openers, politeness, ad words,
      reassurance, patterns). Section 7 items get flagged, not cut. "Hers, keep" stays.
- [ ] Em dashes (including " - " and "--" used as one)
- [ ] Bold that isn't a defined term or a warning; empty bold-label bullets
- [ ] Title-case headings; emoji bullets
- [ ] Announcing openers; rhetorical questions the next line answers
- [ ] Filler third items; trailing "-ing" importance phrases
- [ ] "Moreover" / "Furthermore" / "Additionally" opening a sentence
- [ ] Chatbot politeness; ad words or adjective-only stakes with no fact behind them
- [ ] Any fact, number or example that wasn't in the original
- [ ] On a full draft: the whole-draft pass ran, and headings and same-length runs were flagged,
      not changed
- [ ] The change list covers every edit, and every `[NEEDS AUTHOR]` is under Flags
