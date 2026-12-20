---
name: ql-seo-check
description: Check a Quiet Levers post's SEO for Substack and hand back the exact paste-ready fields — title, subtitle, SEO description, slug, preview image — plus a short list of accept-or-reject body edits (question-form H2s, keyword placement, alt text, internal links). Use whenever Hannah has written an article and wants the SEO pieces checked or filled in, whether she pastes the text, names a file, or gives a published URL; also runs at pipeline Stage 3.5 and in batch over outputs/drafts/. Never rewrites her prose.
---

# When to run

**Primary mode — Hannah wrote the article herself.** This is the common case. She arrives with a
finished draft as a file path (`.md`, `.docx`, `.txt`), a pasted block of text in chat, or a
published Substack URL. **Take it as-is.** Your job is the SEO wrapper, not the prose. Do not
rewrite her sentences, restructure her argument, or "improve" her voice. The only body edits you may
propose are the six in Part 2 below, and every one of them is hers to accept or reject.

Other entry points:
- **Stage 3.5 of the pipeline:** after `ql-drafting`, before Gate 2 — so one review covers body + SEO.
- **Audit mode:** one named file, or all of `outputs/drafts/post-*.md`, for posts already written or live.

**Never** silently edit a file. Show the panel, then apply only what she picks.

# Where the project lives
Every relative path below — `inputs/brand/brand.md`, `outputs/drafts/post-*.md`, `inputs/templates/` — is relative to
the Quiet Levers project root:

    C:\Users\hanna\OneDrive\Desktop\My Docs\Claude\Quiet Levers\quiet-levers

This skill is loadable from any directory, so resolve those paths against that root rather than the
current working directory. If `brand.md` cannot be read, say so and stop — do not run the pass
without it.

# Read first
`inputs/brand/brand.md`. **Voice and the W-2 guardrail outrank every SEO rule below.** If a fix would make
the post keyword-stuffed, listicle-flavored, or drift toward employer / "my job" / memoir framing —
don't make it. Name the tension in one line and move on.

# What Substack actually gives you
These are the only levers. Optimize them; ignore generic blog-SEO advice that assumes you control
the template.

1. **Title** — the biggest single factor.
2. **Subtitle** — auto-fills the SEO description if you don't set one explicitly.
3. **SEO description** — Post settings → *SEO & Social*. Falls back to the subtitle, and if there's
   no subtitle, to the post's first sentence.
4. **URL slug** — editable **only before publish**. Changing it after publish breaks every existing
   link. For an already-published post, report a weak slug as *leave it* unless Hannah explicitly
   asks for a redirect.
5. **Social preview image** — defaults to the first image in the post, or the publication logo.
6. **Body** — headings, the first 100 words, image alt text, and links.

# The pass — run in this order

1. **Primary keyword.** The phrase a reader would actually type. Prefer a specific long-tail phrase
   ("variance commentary automation") over a head term ("FP&A"). Derive it from the lane:
   A = finance/close/FP&A tooling, B = family logistics/home ops, C = general AI workflow. Pick
   2–4 secondaries for the H2s.

   People increasingly type a whole question at an assistant rather than keywords at a search box, so
   also name the **long-tail question** the post answers ("how do I stop Claude recalculating DSO
   differently every session?"). Keep the keyword for the title and slug; use the question to shape an
   H2 (step 6) and the block underneath it (step 7). Don't fabricate demand data for either — an
   unvalidated question is judgment, exactly like an unvalidated keyword.
2. **Title, ≤60 characters** so Google doesn't truncate it, keyword in the first half. Her titles
   carry a curiosity gap — keep it. A title that ranks but doesn't get clicked is worse than one
   that does neither. **If the emotional title and the searchable title genuinely fight, propose
   both and let her choose.** Never silently trade the hook for the keyword.
3. **Subtitle + SEO description.** Write the SEO description explicitly (~155 chars) — don't rely on
   the subtitle fallback. It should contain the primary keyword and the concrete promise, and read
   as a sentence a human would click, not a keyword list.
4. **Slug.** 3–5 words, kebab-case, primary keyword, no filler ("the", "how-to", "a"). Match the
   `outputs/drafts/post-<slug>.md` filename where it's still a draft.
5. **First 100 words.** The primary keyword must appear naturally in the hook paragraph. If it can't
   go there without wrecking the specific-pain-plus-count opener, the keyword is wrong — go back to 1.
6. **H2s.** Aim for 3–6. At least one in the exact **question form** a reader would search
   ("How Do I Run Kimi K3 Inside Claude Code?") — she already does this well; enforce it. Put
   secondaries in the H2s rather than repeating the primary.
7. **Answer-engine pass.** Directly under the first question-form H2, make sure the first 2–3
   sentences answer that question completely and standalone. That's the block Google's snippet and
   LLM answer engines lift. Standalone means it survives being quoted with nothing around it: no "as
   I mentioned above", no pronoun whose referent sits in the previous paragraph.
8. **Reason-to-retrieve test.** Ranking and getting cited are different problems. An answer engine
   searches, then assembles an answer out of what it found — so it quotes what it could not get
   anywhere else. Ask the one question that decides it:

   > **Does this post contain a fact, result, phrase, framework or opinion an answer engine could
   > only get from Hannah?**

   If the answer is no, say so plainly and name the candidate. It is usually already in the draft and
   mis-weighted: the measured result buried in paragraph nine, the opinion hedged back into consensus,
   the framework she invented and then labelled "a few practical techniques". **Point at it — don't
   write it for her.** A post that passes every other check here and fails this one is a post that
   ranks and never gets cited.

   Her most citable assets, in order: a number she actually measured, a named framework or file
   convention she invented, and a real opinion that cuts against the consensus. Generic how-to —
   however well written — is the one thing an answer engine has no reason to prefer over its own
   summary of everyone else's.

   **Respect the brand tension.** Original measured data is the most citable thing she can publish,
   and `brand.md` forbids faked precision. If the citable asset would be a number she hasn't
   actually measured, flag it as a blank for her to fill. Never invent it — an invented figure is the
   one SEO win that can cost her the brand.
9. **Internal links.** 2–3 links to prior Quiet Levers posts, with descriptive anchor text (never
   "read more"). Source candidates from `outputs/drafts/post-*.md` and the Notion Content Pipeline. If
   fewer than 2 genuinely relevant prior posts exist, say so — don't force an irrelevant link.
10. **Image alt text.** Every `🟨 SCREENSHOT:` / `HERO SCREENSHOT:` callout gets alt text that
    describes what's actually in the image. Add the keyword only where it's honestly descriptive.
11. **Density sanity.** Primary phrase ~3–6 times in a 600–1,000w post, including title and one H2.
    If you have to force an instance, remove it — under-optimized beats stuffed.

**Optional keyword validation.** If Hannah asks to check a keyword, use WebSearch to see what
actually ranks for the candidate phrase and how competing titles are worded, and cite the URLs.
Without that step, label the keyword choice as **judgment, not data** — never invent search volume,
difficulty scores, or ranking positions.

# Output — three parts, always in this order, always this format

Print all three in chat. **Never hand back a rewritten article.** Nothing below is a suggestion to
go think about — every line is either a value she copies or an edit she approves.

## Part 1 — PASTE INTO SUBSTACK
The finished values, each labeled with exactly where it goes in the Substack editor and its
character count against the limit. This is the deliverable; it must be copyable without editing.

```
📋 PASTE INTO SUBSTACK

  Title              [ 54/60 ]  → editor, top line
  <the title>

  Subtitle           [ 88/100 ]  → editor, under the title
  <the subtitle>

  SEO description    [ 149/155 ]  → Post settings → SEO & Social → Description
  <the description>

  URL slug           → Post settings → SEO & Social → URL   ⚠️ pre-publish only
  <the-slug>

  Social preview     → Post settings → SEO & Social → Image
  <which image, and why that one>

  Primary keyword:   <phrase>          (judgment — not search-volume data)
  Secondary:         <a>, <b>, <c>
  Long-tail question: <the question this post answers, in the words a reader would type>
  Cited for:         <the one fact, result, framework or opinion only this post has>
```

Over the character limit is a ❌, not a note — shorten it and show the shortened version.

## Part 2 — EDITS IN YOUR ARTICLE
Only these six things touch her prose. Each row is an exact **find → replace**, with the reason in
five words or fewer, so she can eyeball and say yes/no per row. If a row needs no change, omit it —
don't pad the table.

| # | Where | Now | Change to | Why |
|---|---|---|---|---|
| 1 | Title (line 1) | … | … | keyword in first half |
| 2 | Hook, 1st ¶ | … | … | keyword in first 100w |
| 3 | H2 #2 | … | … | question form searchers use |
| 4 | Under H2 #2 | … | … | standalone answer for snippets |
| 5 | Screenshot callouts | (no alt) | `alt: …` | images need alt text |
| 6 | Para N | … | `[anchor](/p/slug)` | internal link |

Then: **"Say which numbers you want and I'll apply them."** Apply only those. If she's working from
a paste rather than a file, output the edited lines for her to drop in — don't create a file she
didn't ask for.

## Part 3 — SCORECARD
One line per check, ✅ / ⚠️ / ❌, no commentary beyond the fix reference:

```
✅ Title ≤60 with keyword          ❌ Keyword in first 100 words → edit 2
✅ SEO description set             ⚠️ Only 1 internal link available
✅ Slug clean                      ❌ No question-form H2 → edit 3
✅ 3–6 H2s                         ❌ Alt text missing on 3 images → edit 5
✅ Density 4× (target 3–6)         ✅ No guardrail / voice conflicts
✅ Answer block is standalone      ❌ Reason-to-retrieve: nothing only she has → note

Score: 6/10 — fix edits 2, 3, 5 and you're at 9/10.
```

## Hand-off
Close by pointing her at `inputs/templates/publishing-day-checklist.md` — that's where the paste steps,
the alt-text how-to, and the link-both-directions step live. Don't restate them here.

## Filing it (only when she's working from a file in `outputs/drafts/`)
After she accepts edits, append — or update in place, never duplicate — the Part 1 values as a
`### — SEO (for Substack post settings) —` block at the bottom of the file, after the voice check
and before the Notion capture fields.

# Notion
The Content Pipeline DB has **no SEO properties today** (Title, Hook, Pivot, Walkthrough, Lesson,
Try It, Status, Content Pillar, Target Publish Date). Until `SEO Title`, `SEO Description`, and
`Slug` text properties are added there, the SEO block lives in the markdown and gets pasted into
Substack by hand. Do not invent Notion fields; if a write fails, re-fetch the data source schema.

# Batch audit mode
Asked to audit "all my posts": read every `outputs/drafts/post-*.md`, run the pass on each, and output
**one ranked table — weakest first — with the single highest-leverage fix per post.** Do not rewrite
files in batch mode. Propose, then apply only what she picks. Flag published posts as slug-frozen.

# Hard rules
- You never publish and never change `Status`. That's `quiet-levers-pipeline-capture` and
  `ql-publish-handoff`.
- Never change a published post's slug.
- Never fabricate search volume, keyword difficulty, or ranking data. Unverified means say so.
- Never fabricate an original result to pass the reason-to-retrieve test. A blank she fills beats a
  number you invented.
- Don't recommend `llms.txt`, schema markup, or keyword-density tricks. Substack owns the
  template, and the evidence on `llms.txt` is that crawlers don't request it.
- Report reason-to-retrieve last and separately. It isn't an edit she can paste, it's a judgment about
  whether the post is worth citing — a ❌ there outranks everything above it, and it's hers to fix or
  accept.
- Brand voice and the W-2 guardrail win over SEO, every time.
