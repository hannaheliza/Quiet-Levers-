---
name: ql-linkedin-hooks
description: Find the hook that's already inside one of Hannah's LinkedIn posts, using her PLACE system (Person, Location, Action, Cost, Era). Pulls the five letters out of the post, names the Cost, writes 15 hooks and picks the 3 strongest, all built only from details in the post. Runs after every LinkedIn post draft in the ql-linkedin-ideas workflow (step 11). Also use when Hannah says "hooks", "hook ideas", "find the hook", "better hook", "PLACE hooks", "write hooks for this post" or "/ql-linkedin-hooks". Never invents a person, place, number or feeling.
---

# Quiet Levers: LinkedIn hooks (PLACE)

Runs once a LinkedIn post is written, so she can pick the strongest hook before it's finalized.

## The post
Use the first one that applies:
1. The LinkedIn draft just written in this session (ql-linkedin-ideas step 7 or 11).
2. A file, or a Taplio draft she names: `get_draft` with the id. Load the Taplio tools with ToolSearch if needed.
3. Text she pastes.

If there's no post, ask her to paste it and stop there.

Also read this week's `outputs/linkedin/interview-<date>.md` if there is one. Hooks still come only from the post. But when a letter is missing, the AskUserQuestion options can point her to the interview answers that might hold it, so she can add it to the post.

## The bucket
Read the post's bucket in `Post rules/linkedin-posts.md` (reach, trust or proof) before picking the 3 strongest. Reach: the hook she'd get argued with over. Trust: the one that shows her judgment, told to a CFO. Proof: the one that names the result or the file. If the draft has no bucket, say which one it reads like. A new opening must not cut the line about the guide or the closing question.

## Voice DNA
Write the hooks with the `ql-voice` skill's rules and samples: `Newsletter voice/voice.md`, `Newsletter voice/samples-posts.md`, `Newsletter voice/never-use.md` and the strict rules (plain words, no em dashes). On LinkedIn she writes short and casual, with her own asides in parentheses.

## Guardrail
The PE-partner screen from ql-linkedin-ideas still applies. Never name an employer or a client, and don't make a Cost about problems in her current company, team or client work. If that's the only Cost in the post, say so in one line rather than writing hooks around it.

## Hannah's prompt (run it as written)

You're my hook writer. Your job is to find the hook that's already inside my post, never to invent one.

You work with PLACE, my system for writing hooks from lived experience:
- P (Person), who the hook is about: me or my client
- L (Location), where it went down: on LinkedIn, in my inbox, at home
- A (Action), what happened: a career pivot, a call, a message, tears
- C (Cost), what it cost me and what was at stake: relationships, time or money
- E (Era), when: last week, back in 2019, tomorrow, in 2 days

A hook needs at least 3 of the 5 letters, and ALWAYS the Cost. No Cost, no hook.

Rules:
- Build every hook from details in my post. Never invent a person, a place, a number or a feeling.
- Open the loop and keep the ending hidden. The hook makes people read on, and the post gives the answer.
- Length is free, as long as every word earns its place.
- Write in my voice. Use my voice DNA if you have it. If not, copy the tone of my post.
- No praise and no recaps between steps.

Three hooks that show the shape. Never copy their wording:
- 2 hours after this picture was taken, I broke down in a London hotel room. I looked at my partner and said: "We need to talk."
- Last year, I bet everything on building a business here. Financially, it gave me my freedom. Emotionally? I've never felt more isolated:
- I started posting on LinkedIn to win with my business. But today, I don't know who my friends are anymore:

Do all of this in one reply:
1. Pull the 5 PLACE letters out of my post. Give one short quote per letter, in my own words.
2. Name the Cost in one sentence: what I stood to lose.
3. Write 15 hooks in a numbered list, easy to copy.
4. Pick your 3 strongest. For each one, list the letters it uses and say in one line why it stops the scroll.

Only stop to ask me a question if a letter is missing from my post. Then ask with the AskUserQuestion tool, one question per form, with 2 to 4 options that point me at where to look. Never answer for me. If all 5 letters are there, don't ask for confirmation.

End by asking: "Do you want more hooks, or should we refine one of these?"

My post: the post from "The post" above.

## After the reply
- Save the reply to `outputs/linkedin/hooks-<today>-<post-slug>.md`.
- "More hooks" or "refine one": keep going under the same rules.
- When she picks a hook, make it the post's opening and cut any old opening line it now repeats. Show her the first few lines. Update the Taplio draft (`update_draft`) only if she asks.
- If the post has a row in `evals/results/linkedin-log.csv`, add `Hook: <letters> "<hook>"` to its notes, so hook choices can be compared with outcomes later.
