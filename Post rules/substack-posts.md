# Substack posts: the rules

Every Quiet Levers skill that writes a Substack Note reads this first. The last section covers the
weekly article. If the Notes playbook, the rubric or a skill says something different, this file wins.
Two things sit above it: the guardrails in `inputs/brand/brand.md`, and how Hannah sounds
(`Newsletter voice/`).

Set up Dec 21, 2026. Attaching the guide starts now. The weekly mix starts Monday, Jan 4, 2027; until then,
every Note still gets a bucket. Review it
Monday, Feb 1.

## What has to change

From 108 Notes, Oct 10 to Dec 21:

| Notes | How many | Subscribers |
|---|---|---|
| With one of her own guides attached | 17 | 16 |
| Without one | 91 | 6 |
| Save-this lists with a guide attached | 5 | 7 |
| Save-this lists without | 15 | 1 |

- **Attach the guide.** That's the biggest difference in her data.
- The Setup Guide brings the most subscribers of any article (23), and only one of the 108 Notes attached it.
- None of the last 34 Notes gave a reason to subscribe.

Small numbers, so treat them as a direction and check again on Feb 1.

## Every Note has one job

| | Reach | Trust | Proof |
|---|---|---|---|
| **Job** | New people see her name | A finance leader thinks "she'd do this safely" | Finance people see it work and subscribe |
| **What it is** | A reaction to an article that's taking off, a joke, a milestone, a confession | How she checks AI, what stays with a person, a decision she's weighing up | Something she built, or a list to copy, with the guide attached |
| **Her example** | Nov 15, reacting to a systems thinking article (20 likes, 3 subscribers) | Oct 28, "It's 95% accurate" sounds good until it's cash | Oct 27, pulling ten P&Ls out of NetSuite by hand (8 subscribers) |
| **Per week** | 2 | 1 | 4 |
| **Attach** | The article she's reacting to | A guide if one fits | Always her own guide |
| **Judge it by** | Likes, restacks, replies | Replies from finance people | Subscribers |

One Note a day. The four proof Notes: two things she built and two lists. The two reach Notes: one
reaction from the daily scan, and one joke, milestone or confession.

Formats and examples for each are in `outputs/analysis/notes-playbook-Hannah.md` (Nov 27, the newest
copy). C1 and C2 there are proof. T1 and R1 to R5 are reach. The weekly Conversation Note is the trust slot.

## Two that worked

**Something she built (Oct 27, 8 subscribers, MCPs guide attached)**
> A few months ago I was pulling ten customer P&Ls out of NetSuite one by one, pasting them into a
> spreadsheet, and then pasting that into Claude to analyze.
>
> Then copying the results into an Outlook email.
>
> Looking back, the insanity.
>
> I wrote a post on setting up MCP connections for Finance in Claude Code

**A list to copy (Dec 12, 4 subscribers, Setup Guide attached)**
> The Excel rules in my Claude md file, so every model Claude builds follows best practices (save this):
> Every number is a formula, fully linked. Hardcodes in blue. Inputs in blue, highlighted yellow. […]

Four days later a very similar list, "These 5 lines stop it", went out with nothing attached. No subscribers.

## How each Note is built

1. **Line one is a moment, an opinion or a promise.** Never a warm-up.
2. **Lists show the items in the text,** not only on an image, and each item comes from her own work
   or one of her published guides. "(save this)" in line one is hers. "Save this for later" isn't.
3. **Proof Notes attach the matching guide** from `guides-to-link.md`. The card travels with the Note.
   Attach the post itself, never a pasted link. The Note still has to be worth reading without the click.
4. **Proof Notes give one reason to subscribe or read on,** in one line that says what they'd get.
   "The rest of the file is in the setup guide." This is a test: no data on it yet. Expect fewer likes
   on these, which is fine, because they're judged on subscribers.
5. **One ask per Note.** Either the guide or "Restack for whoever…", never both. The restack line has
   been tried twice, for one restack.
6. **Reach Notes end on a statement or a punchline. The trust Note ends on a real question** to finance people.
7. **Reactions add something:** the finance side, a number, a caveat nobody raised. Within 24 hours, or skip it.

## Don't

- Say "full breakdown in this week's post" with nothing attached (this happened Dec 21).
- Type "claude.md", "metrics.md" or "eval.md". Substack turns them into links to other people's sites.
  Write "Claude md file".
- Tell people what her article covers. Give them one usable piece of it, like a single list or five steps.
- "Great read" with nothing added.
- The same theme more than twice a week, or the same joke format twice.
- Two Notes within a few hours of each other.

## Before Hannah sees a draft

- [ ] The bucket is named at the top.
- [ ] Proof: her own guide is attached, and one line says what they'd get.
- [ ] One ask at most.
- [ ] No ".md" file names in the text.
- [ ] Every number is hers or has a source. Nothing about her employer.
- [ ] It went through `ql-voice` and could pass for one of her real Notes.

## After it posts

Log it in `evals/results/notes-log-Hannah.csv` (the current log). The `job` column holds the bucket:
`REACH`, `TRUST` or `PROOF`. Start the notes with `Guide: <post>` or `Guide: none`. On Feb 1, compare the
three buckets on their own measure.

## The weekly article

Subscribers per article so far (Dec 21):

- **Guides and cheat sheets bring subscribers:** Setup Guide 23, MCPs and plugins 10, Evals 9, Skills 4, CFO Brain 3.
- **One full test with real data did too:** Jev, 10.
- **The quick Test Levers posts haven't:** 0 so far. Use a quick test as a Note, or make it a full test with a result.

So a growth article is free to read, practical, and has something to copy. When one is planned, plan its
posts at the same time: the cheat sheet that becomes Monday's LinkedIn PDF, and two proof Notes that
each show one thing from it. Then add it to `guides-to-link.md`.
