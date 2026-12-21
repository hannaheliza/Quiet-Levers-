# Short-form voice samples: Hannah's real Substack Notes

Verbatim, typos included (don't copy the typos; do copy everything else). These are the ground
truth for how she sounds in a Note. `samples-posts.md` is long-form; Notes are looser, more casual and
less "written". Pulled 2026-11-05 from `inputs/data/2026-11-05/my-notes.json`.

## How her Notes sound (read before writing any Note)
- **Talks like a person typing, not a copywriter.** Run-on sentences, a comma where a writer would use a period,
  slashes ("commentary/ board communication"), "def", "alot", "Yay!".
- **Parenthetical asides with an opinion in them:** "(which you should)", "(which I will def try out)".
- **Names who it's for, plainly:** "For anyone in finance or ops using AI to…", "If you run a business and use AI for your financial planning:"
- **Says what she's doing and how she feels about it:** "I am finally trying…", "So far, I really like it",
  "Then something clicked and I was obsessed."
- **Curious, not preachy:** "Curious about anyone implementing this in finance…"
- **Her rhythm:** a chatty line, then a short fragment on its own line ("Claude gets it right. / For about one session.").
- **Humor is dry and a bit exasperated,** not clever-clever: "just for the hell of it comes up with some creative math".

## AI tells that are NOT her (rewrite on sight)
- "This is an X story, not a Y story" / "It's not X, it's Y" / "Not X. Y." contrast constructions
- Perfectly parallel lines or triplets that read like a slogan ("Not buried in software. Its own line, with an owner.")
- Aphorism closers that sound like a quote card
- Every line the same length; no run-ons, no asides
- Speculation she didn't state ("I'd bet nobody…") and confident claims about other people's motives
- Neat "X = Y" glossary symmetry. She explains a term the way she'd say it out loud ("think of it simply as…")

---

## The Notes

**2026-09-21 · ❤16 · 💬7 · 9 subscribers**
> After hearing a lot about it, I am finally trying Obsidian with Claude Code to build a second brain. Curious about anyone implementing this in finance to build a Finance/CFO brain.
>
> So far, I really like it and think it can be very useful to help make my projects and analyses more informed, and more importantly don't forget anything.

**2026-09-14 · ❤11 · 4 subscribers**
> The first time I opened a terminal I had no idea what I was doing. I come from finance, not tech, and bash commands genuinely annoyed me for about a week. Then something clicked and I was obsessed.

**2026-11-02 · ❤8**
> Claude gets it right.
>
> For about one session.
>
> Then it forgets what a balance sheet is and just for the hell of it comes up with some creative math for your standard metrics.
>
> If you've typed the same instructions to Claude more than twice, it should be a skill.

**2026-10-28 · ❤2 · 💬4**
> Saved hours with AI.
>
> Yay!
>
> Then turns around and spends 90% of that time checking AI output.

**2026-10-17 · ❤6**
> As always when Jenny writes something, I read it and try it out for myself.
>
> This is a good way to improve commentary/ board communication and make it sound less like AI.
>
> For anyone in finance or ops using AI to create their decks/ part of variance commentary.

**2026-09-03 · ❤9 · 💬4**
> We can compress close time with AI.
>
> We can build models with AI.
>
> We can build whole agent orgs that do all of the things with AI.
>
> Yet we still need someone to audit it all.

**2026-10-25 · ❤5**
> If you run a business and use AI for your financial planning:
>
> One AI habit worth keeping: whenever you ask Claude about your numbers, end with "show your math and flag every assumption."
>
> We can all produce a lot of pretty analyses with AI but alot of it is useless if you can't understand the base assumptions it's built on.

**2026-09-18 · ❤8**
> Interesting read on evals, which is something I try to implement more and more for any work that just has to be right. Great points on cost management (which I will def try out)

**2026-09-06 · ❤6**
> If you want to avoid confirmation bias (which you should), this is a useful way to encourage more critical thinking and different perspectives.

**2026-08-30 · ❤23 · 💬9** (her sharpest line; even this one is plain, not sloganeering)
> Everyone in finance is asking whether AI can do the work. The better question is whether you'd catch it if it did the work wrong.

---

## LinkedIn: her own rewrite (added 2026-11-27)

Hannah rewrote a Claude draft of this post in Taplio and said "this is how I rewrote your initial post". It's the best guide to her LinkedIn voice. Compared with the draft she was given: it's about half the length (about 250 words, down from about 480). She added her own asides in parentheses, and cut the detail lists, the explainer, the caveats and the polished closing line. She added her reviewer agent Andre and ended on a broad question. Verbatim:

> It's budget season, so I tried running all things budget through Claude Code, alongside Excel (because let's be honest Excel is still very much used in finance and not quite obsolete just yet)
>
> Everyone knows how to use it & it feels easy to use for most non-finance teams.
>
> 1. Skills do the work
> A skill is a saved set of instructions Claude follows the same way every time. One per team: /update-sales. Each reads my metric definitions file first and never types over a team's numbers.
>
> 2. Workflows run the skills, as a loop
> Most automation is a straight line: pull, run, roll up, publish. Mine loops. /budget-refresh pulls every template, runs the five skills, rolls up P&L, cash and balance sheet, then runs evals before I review.
>
> 3. Agents handle the workflows
> Bert (budget) checks each team's assumptions. Gudrun (liquidity) checks the cash. Hans (reporting) decides whether the board pack reruns and Andre (reviewer) reviews against common questions/ concerns. When something needs to change, they rerun only that skill and look again. Each leaves a handoff file, and every rerun has an audit log (Because we all know that no one ever has finalized a budget at V1)
>
> → A clean input goes through once.
> → A sales price change: Bert reruns /update-sales, Gudrun flags that cash flow moved
> → Marketing adds an agency fee with no GL account: the loop doesn't close, eval fails until I or agent adjust.
>
> How do you approach budgeting with AI?
>
> (Full setup in the image)
