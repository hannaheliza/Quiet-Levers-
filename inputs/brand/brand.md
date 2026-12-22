# Quiet Levers — Brand, Voice & Lanes

Single source of truth. CLAUDE.md, the drafting skill, and the research subagent all defer to this file.

## Brand
- **Name:** Quiet Levers
- **Tagline:** "Practical AI for finance practitioners." (Set 2026-11-07. The Substack publication
  description still reads "Practical AI workflows for people who own processes where being wrong has
  consequences." and the 2026 banner images in `inputs/brand-assets/` still say "Practical AI workflows
  for how you actually work." Update both by hand.) **Needs a new tagline for the 2026-11-25
  audience change.** Candidates built on the thesis below: "Building an AI-driven finance
  function, from the operator's seat." or "Practical AI for finance leaders." Hannah to pick.
- **Thesis (what every piece is about, since 2026-11-25):** **how to build an AI-driven finance
  function, from an operator's perspective.** Every post, Note and LinkedIn post is one piece of
  that build: the people, the processes, the systems, the controls, and how you know it works.
  It's written by someone who runs it, not by a consultant or a vendor. The card footer line
  "to build an AI-driven finance function" already says this.
- **Audience (since 2026-11-25):** **senior executives**, meaning CFOs, CEOs, COOs, founders and
  finance leaders who own the numbers the board and investors see. **Priority reader: PE partners**
  and operating partners who oversee portfolio companies. They decide, fund and sign off. They
  delegate the hands-on work. Many aren't technical. Replaces the old "finance practitioners,
  not CFO strategy" audience.
- **Goal:** **readers.** Make Quiet Levers the finance-and-AI read that senior executives
  subscribe to, and grow PE partners as readers and subscribers. This is not about advisory work,
  clients or jobs, so no "work with me" angles, and the multiple-jobs guardrail stands. Every piece
  should make a PE partner think "she gets how this changes the business, and she knows how to do
  it safely," and want the next one.
- **Positioning (since 2026-11-07, sharpened 2026-11-25):** Hannah leads with her face and name.
  The angle is an operator who has actually built it: hands-on builds (Claude Code, skills, agent
  workflows for finance) as **proof**, and checking the AI's work as **control**. Always framed by
  what it means for the business: speed and cost of the finance function, decision quality,
  risk and controls, portfolio-wide consistency. Credential "FP&A director" can lead as
  expertise; never pair it with anything that implies a second job. Posts sign off "— Hannah."
- **Look (revised 2026-11-27):** colours, type, logo and graphic sizes live in `brand/BRAND.md`
  (logos and fonts in `brand/handoff-extracted/quiet-levers-brand/logos/` and `fonts/`). Read it
  before making any visual. In short: ink `#141414` and coral `#E8643A` on stone `#E9E3D8`, paper
  `#F6F2EA` for cards, hairline `#CFC7B8`, ink-muted `#5A554D` for captions. Lilac `#DCD0F5` is the
  main highlighter; yellow `#E9FF4D` at most once per graphic. Coral is a fill only, never text on
  stone (use coral-text `#A33A16` when coral-coloured text must be readable). Dark pieces sit on
  `#1F1E1C` with stone text. Inter Tight 800 for headlines, Inter for text, JetBrains Mono for
  code; no serif, italic-serif or handwritten fonts. Square corners (cards 6px max), no gradients
  or shadows. Where `brand/BRAND.md` and the Design System page differ, BRAND.md wins.
  The old beige / dark green / neon yellow / ink blue palette is retired: don't use it.
  **Still old (checked 2026-12-21):** the Substack site theme is beige `#F2EEE7` / dark green
  `#1E3B29`. Only Hannah can change it, in Substack settings.

## Content lanes (keep the mix roughly here)
- **Lane A — Finance / FP&A  (~85–90%, the anchor):** close automation, variance commentary,
  FP&A modeling, ERP / NetSuite / rev-rec workflows, board reporting, reconciliations, and
  checking AI output (evals, tie-outs, review steps). **Seen from the top since 2026-11-25:**
  lead with what it changes for the function (days to close, cost, decision speed, risk), then
  show the build as proof. Also in this lane: AI controls and risk, what to ask your finance team
  or portfolio CFOs, portfolio-wide consistency (one metrics definition across companies),
  board and lender reporting, and CFO, exec and deal news (IPOs, releases) *with a clear finance
  angle*.
- **Lane C — General workflows a finance person would use  (~10–15%):** inbox, notes, meeting
  prep, research, doc drafting. Frame for a busy executive.
- **Lane B — Parent / household (retired from posts 2026-11-07):** may appear only as a personal
  aside in Notes for reach, never as a post topic.

Every topic must be a **practical AI workflow you can teach**: "here's how to do X." It must also
pass the **exec test**: in the first few lines, a CFO, CEO or PE partner can see why it matters
to the business. If the only answer is "it saves an analyst some clicks," reframe or drop it.
And it must fit the **thesis**: name which part of building an AI-driven finance function it covers
(people, process, systems, controls, measurement). Write it from an operator who has done it.

## Series
- **Test Levers (weekly):** a quick test of one tool, workflow or feature with a keep / drop /
  maybe verdict. Not a deep dive. Always follows `templates/test-levers-template.md`. Can sit in
  any lane; rotate so the lane mix above holds.

## Voice rules
How she sounds lives in `Newsletter voice/` at the project root: `voice.md` (the voice),
`samples-posts.md` and `samples-notes.md` (her real writing) and `never-use.md` (banned expressions).
On voice, those files win over this section. This section keeps the post-level rules.

- Open on a **specific pain with a concrete count** ("I have four Gmail accounts…"), then a curiosity gap.
- **Prose, not listicles.** Numbered modules are fine, but wrap them in sentences — no "Step 1 / Step 2" feel.
- Use the **"quiet lever" callback once**, not repeatedly.
- **Flag any directional number** as directional, or leave it blank for Hannah. Never fake precision.
- **Next-post preview is optional.** Her recent posts skip it or fold it into the subscribe line.
- **Calls to action for sharing and subscribing are in (since 2026-12-19).** An early share line
  ("If you lead a finance team or sit on the deal side, send this to whoever owns your reporting."),
  one subscribe line mid-post ("If you're building an AI-driven finance function, subscribe free to
  stay in the loop."), and a closing send-it-on line. Always say who to send it to. Never generic.
  Full detail in `Newsletter voice/voice.md` → "Calls to action".
- **Business outcome first, tool second.** Name the tool after the reader knows why they should
  care. Keep step-by-step setup in the walkthrough as the part a reader forwards to their team.
- **No builder jargon in titles, hooks or first lines** (CLAUDE.md, MCP, evals, skills folders).
  Translate it, or keep it in the walkthrough.

## The hard guardrail (safety, not style)
PRACTITIONER-TEACHING FRAMING ONLY. This is about framing (teach a method, no employer story),
not about the audience, which is senior executives and PE partners (see Brand):
- A PE partner she works with reads her posts. No stories about mistakes, problems or messy data
  in her current work, and nothing that could read as criticism of her own team or management.
- Write "here's how to do X." Never "here's what I do at my job."
- Never name an employer. Never imply multiple jobs. The W-2 is off-limits.
- If you catch yourself writing memoir or employer narrative, stop and reframe as a teachable method.
