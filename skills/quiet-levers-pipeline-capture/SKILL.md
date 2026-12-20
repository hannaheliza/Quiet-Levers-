---
name: quiet-levers-pipeline-capture
description: >
  Capture Quiet Levers post and video ideas into the Content Pipeline Notion
  database — one row per idea, each pre-filled with a short Hook, Pivot,
  Walkthrough, Lesson, and Try It stub so the pipeline is populated and
  scannable.

  ALWAYS use this skill whenever Hannah says any of the following:
  - "add this idea to Notion" / "save this idea" / "log this post idea"
  - "add these to the content pipeline" / "push to my pipeline"
  - "update my post database" / "add these to my Notion"
  - "capture these ideas" / "drop these in Notion"
  - or generates Quiet Levers post/video ideas and wants them stored.

  Also trigger right after an idea-generation session in the Quiet Levers
  project, when the candidate ideas should be persisted to Notion.

  Writes to the Content Pipeline data source, sets Status to "Idea", and never
  deletes or archives rows. Do not ask which database — it's always Content
  Pipeline.
---

# Quiet Levers — Pipeline Capture

Turn Quiet Levers idea candidates into rows in the **Content Pipeline** Notion
database. Each idea becomes one page, seeded with a short stub in the five
structural fields (Hook, Pivot, Walkthrough, Lesson, Try It) so the pipeline is
ready to develop later. This is the *capture* step — it stores short seeds, not
the full 600–1,000 word draft. The full draft is written separately in the
draft flow and lives in the post draft / page body, not in these property cells.

---

## Notion Database Reference

| Item                | Value                                                                                  |
|---------------------|----------------------------------------------------------------------------------------|
| Database            | Content Pipeline                                                                       |
| Data Source ID      | `9da9d0b8-47a6-4cd7-9ddf-16be317fd614`                                                 |
| Database URL        | https://www.notion.so/02d3e031f6ff49b29068cacf46e2560d                                 |
| Default view (dedupe) | `https://www.notion.so/02d3e031f6ff49b29068cacf46e2560d?v=08d44d42-aef4-40e4-9913-39b90a8a313a` |

Create pages with `notion-create-pages` using
`parent: { "data_source_id": "9da9d0b8-47a6-4cd7-9ddf-16be317fd614" }`.

---

## Fields this skill writes

| Field           | Type         | What goes in it                                                                 |
|-----------------|--------------|---------------------------------------------------------------------------------|
| `Title`         | title        | Working title, in the "The X workflow that runs on Y" shape                     |
| `Hook`          | text         | One present-tense, sensory scene line — the reason someone clicks               |
| `Pivot`         | text         | One sentence: what was built and why                                            |
| `Walkthrough`   | text         | 2–3 sentences: what was fed in, what was wired up, what it outputs + the artifact |
| `Lesson`        | text         | One sentence: the worldview, not the trick                                      |
| `Try It`        | text         | One sentence: a concrete action the reader can take this week                   |
| `Status`        | select       | Always `"Idea"` for new captures                                                |
| `Content Pillar`| multi_select | One or more valid pillars (see below)                                           |
| `Priority`      | select       | Optional — `High` / `Medium` / `Low`                                            |

> **Field-name gotchas (silent failures if wrong):**
> - The field is **`Try It`** with a space — not "Try-It" or "TryIt".
> - `Content Pillar` is a **multi_select**: pass a JSON array *string*, e.g.
>   `"[\"AI Workflows\",\"Automation\"]"`. Only use values that already exist
>   in the schema (below). Inventing a new option silently fails or creates noise.
> - Leave file/date/url fields (`Final Video`, `Thumbnail`, `Target Publish
>   Date`, `Video URL`, etc.) **empty** at capture time.

### Valid option values

- **Content Pillar:** `AI Workflows`, `Finance`, `Automation`, `Claude Code`,
  `Notion`, `MCP`, `Case Study`, `Tutorial`, `Daily Life`
- **Priority:** `High`, `Medium`, `Low`
- **Status:** `Idea`, `Researching`, `Scripting`, `Filming`, `Editing`,
  `Ready to Post`, `Published`, `Archived` — capture always uses `Idea`.

---

## Stub-writing rules (keep each field short)

These fields are property cells, not the body of the post. Keep them tight so
the pipeline stays scannable, and write in the Quiet Levers voice — specific,
present-tense, workflow-first (never "How I used Claude to do X").

| Field        | Length            | Test it must pass                                              |
|--------------|-------------------|---------------------------------------------------------------|
| Hook         | 1 sentence, ≤25 wds | Opens on a scene, not a thesis                                |
| Pivot        | 1 sentence        | Names what was built in one line                              |
| Walkthrough  | 2–3 sentences     | Includes the one real artifact you'd show as proof            |
| Lesson       | 1 sentence        | Teaches a worldview, would survive being quoted alone         |
| Try It       | 1 sentence        | A concrete action for *this week*, not "subscribe"            |

If the idea came from a real, already-built workflow, the Walkthrough stub must
name the **artifact** (screenshot / prompt block / before-after / diagram).
Flag — don't write — any idea tied to a specific employer or client until it's
genericized.

---

## Craft patterns — structure, wording, ideas

A reference layer for *how* to write the stubs and *which* ideas score highest.
Distilled from teardown of strong operator-newsletters in this lane. Borrow the
rhetoric; refuse the parts that sell instead of prove. Use these as instincts,
not a checklist to stuff into every field.

### Idea lens — prioritize workflows that teach a worldview
When proposing or scoring ideas, run these in order. An idea that passes the
first two is a `High`; a pure how-to is `Medium` at best.

1. **The second-question test.** Does the workflow do more than produce an
   output — does it also improve the *next* run? A close memo is a trick; a
   close review that proposes what to fix before next month is a worldview.
   Ideas with a self-improving loop ("the system gets sharper each cycle") are
   the most shareable; flag them and favor them.
2. **The misdiagnosis reframe.** Does the idea relocate the problem somewhere
   surprising? "Teams don't fail to learn — the system forgets" beats "here's a
   close checklist." If an idea can be stated as *not X, but Y*, it has a Lesson.
3. **Human-in-the-loop as the story.** Workflows where the AI proposes and the
   human approves (the capture skill's own preview step is one) have built-in
   trust and a natural dramatic beat. Surface that beat in the Walkthrough stub.

### Wording moves that carry the Quiet Levers voice
- **Name the problem as a reversal.** Pivot/Lesson stubs land harder framed as a
  correction: "The unlock wasn't the AI — it was treating email as a database."
- **Two-system contrast.** Name the default loop, then the upgraded one: "Most
  teams close the books. The good ones get sharper doing it." One line each.
- **Parallel triads for the Lesson.** The quotable beat likes three short
  clauses in the same shape — "The AI proposes. The human decides. The system
  improves." Use *once* per post, in the Lesson, never sprinkled everywhere.
- **Symptom → weakness mapping in the Walkthrough.** Concrete pairs prove the
  mechanism: "A late invoice shows where the cutoff check is weak." Real nouns,
  not abstractions.
- **Short declarative lines beat long ones** — but stay sensory and grounded.
  QL's register is "showing a smart friend over coffee," not aphorism-stacking.

### Anti-patterns — present in the source, banned in Quiet Levers
- **Never end on a sales pitch.** The teardown post ends "here's my pack, let's
  build." QL's Try-It is always a *reader action this week*, never a buy-CTA.
- **Never gate the proof.** That post withholds the artifact behind a paid pack.
  QL inverts the economics: the receipt *is* the free post. Every Walkthrough
  stub names an artifact the reader can see in the post, not buy.
- **Don't drift into abstraction.** Punchy parallelism with no concrete build is
  hype in a quieter outfit. If a stub has rhythm but no real artifact, it fails.

---

## Workflow

### Step 1 — **Draft** the five stubs per idea
For each idea, write the Title plus the five stubs following the rules above and
the **Craft patterns** section. Run the idea lens first: favor workflows with a
self-improving loop or a misdiagnosis reframe, and set `Priority` from how well
the idea teaches a worldview (passes tests 1–2 → `High`; pure how-to → `Medium`).
Pick the `Content Pillar`(s) that fit.

### Step 2 — **Check** for duplicates
Query the Default view with `notion-query-database-view`:
```
view_url: https://www.notion.so/02d3e031f6ff49b29068cacf46e2560d?v=08d44d42-aef4-40e4-9913-39b90a8a313a
```
Compare `Title` (case-insensitive) against existing rows. If an idea already
exists, don't duplicate — ask whether to **update** the existing row (via
`notion-update-page`; `tool_search` to load it) or skip it.

### Step 3 — **Preview** and confirm
Show Hannah exactly what will be written, then confirm before writing:
```
📥 READY TO ADD TO CONTENT PIPELINE — [N] ideas

1. [Title]
   Hook:        ...
   Pivot:       ...
   Walkthrough: ...
   Lesson:      ...
   Try It:      ...
   Pillar: [...]   Priority: [...]
```
Ask: **"Add these to your Content Pipeline? (yes / edit / skip some)"**

Skip this confirmation only if Hannah explicitly said to auto-add (e.g. "just
add them," "no need to check," "auto-add these").

### Step 4 — **Write** the rows
Batch all approved ideas into a single `notion-create-pages` call (up to 100
pages). One page per idea:

```json
{
  "parent": { "data_source_id": "9da9d0b8-47a6-4cd7-9ddf-16be317fd614" },
  "pages": [
    {
      "icon": "⚡",
      "properties": {
        "Title": "The inbox-triage workflow that runs on Claude",
        "Hook": "It's 7:58am and you're already on your fifth inbox tab.",
        "Pivot": "I built one Claude agent that folds five inboxes into a single morning digest.",
        "Walkthrough": "Gmail and Outlook pulled in over MCP, deduped, ranked, and summarized into one snapshot. Artifact: a side-by-side of the five-tab morning versus the one-screen digest.",
        "Lesson": "Treat email as a database you query, not a feed you scroll.",
        "Try It": "Pick one inbox you open more than twice a day — that's your first candidate.",
        "Status": "Idea",
        "Content Pillar": "[\"AI Workflows\",\"Automation\"]",
        "Priority": "Medium"
      }
    }
  ]
}
```

Optionally, set the page **body** (`content`) to a short outline scaffold
(the five headers as a checklist) so the page is ready to expand into a full
draft later. Keep the heavy lifting for the draft flow.

### Step 5 — **Report** back
Confirm what landed and link each new row:
```
✅ Added [N] ideas to Content Pipeline (Status: Idea)
   • [Title] → [page URL]
```

---

## Edge cases & rules

- **Never delete or archive** a row unless Hannah explicitly asks. Capture only
  adds or (on request) updates.
- **Partial approval:** if Hannah approves only some ideas, write those and
  leave the rest out — don't write rejected ones.
- **Duplicate title:** never create a second row with the same Title. Offer to
  update the existing one instead.
- **Proprietary/client ideas:** if an idea exposes a specific employer or client
  (e.g. a named finance close), capture it but set the Walkthrough stub to a
  genericized version and note "needs genericizing before publish."
- **Unknown pillar:** if no existing `Content Pillar` option fits, leave it
  empty and mention it — do not invent a new option.
- **Idea vs. draft:** this skill stores short seeds only. If Hannah wants the
  full post written, that's the draft flow, not this skill.
