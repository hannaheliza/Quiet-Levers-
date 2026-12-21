# Newsletter voice

Everything about how Hannah sounds, in one place. Every Quiet Levers skill that writes in her voice
(articles, Notes, comments, LinkedIn) reads from here through the `ql-voice` skill.

## What's in here

| File | What it is | Update it when |
|---|---|---|
| `voice.md` | The voice: who's talking, who's listening, tone, signature moves, calls to action, structure habits, decisions | Her published writing shows a new habit, or she decides something about tone |
| `never-use.md` | Every word, phrase and pattern she never uses, plus "Hers, keep" | She says "never use X" (or "that's mine, keep it") |
| `samples-posts.md` | Her published Substack posts, verbatim, newest first | A new post goes out (add it at the top) |
| `samples-notes.md` | Her real Notes and her own LinkedIn rewrite, verbatim, plus the short-form AI tells | She posts Notes or LinkedIn posts she wrote or edited herself |
| `_archive/` | Earlier versions, kept for reference. Nothing reads them | Never; add a dated folder when you replace a file |

## What wins when they disagree

1. `never-use.md` and the strict rules in `.claude/skills/ql-voice/SKILL.md`
2. Her newest published posts (`samples-posts.md`)
3. `voice.md`
4. `inputs/brand/brand.md` for audience, lanes and the guardrail (the guardrail always wins: no
   employer, no multiple jobs)

## Where the rest lives (and why it isn't in this folder)

- **The `ql-voice` skill** is at `.claude/skills/ql-voice/SKILL.md`. It holds the strict editing rules
  (formatting, filler, tone, the whole-draft pass, never add facts). Claude Code only loads skills
  from `.claude/skills/`, so it can't move here.
- **`ql-drafting`** (`.claude/skills/ql-drafting/SKILL.md`) sets the article structure and points here.
- **`inputs/brand/brand.md`** has the audience, lanes and guardrails, plus post-level rules.
- **`inputs/templates/article-outline-template.md`** has the article checklist.

## Keeping it current

- **New post published:** pull it and add it to the top of `samples-posts.md`.
  - List: `https://quietlevers.substack.com/api/v1/archive?sort=new&limit=5`
  - Text: `https://quietlevers.substack.com/api/v1/posts/<slug>` (use a "Mozilla/5.0" User-Agent)
- **"Never use X":** add it to `never-use.md` → "Her additions" with the date.
- **Something sounds off but isn't a single phrase:** add the pattern to `never-use.md` section 6,
  or note the habit in `voice.md`.

## Change log

- **2026-12-19:** Folder set up. `voice.md` v2.0 rebuilt from her posts through Dec 8, including
  the "Who's listening" section from Nov 25 that was stuck in a OneDrive conflict copy.
  Calls to action for sharing and subscribing are now in. `never-use.md` created.
  `samples-posts.md` adds the Dec 8, Dec 1 and Nov 2 posts. `samples-notes.md` is the Nov 27
  version with her LinkedIn rewrite. Old copies are in `_archive/2026-12-19 before reorg/`.
