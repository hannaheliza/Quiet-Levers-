# LinkedIn posts: the rules

Every Quiet Levers skill that plans or writes a LinkedIn post reads this first. If the LinkedIn
playbook, the rubric or a skill says something different, this file wins. Two things sit above it:
the guardrails in `inputs/brand/brand.md`, and how Hannah sounds (`Newsletter voice/`).

Set up Dec 21, 2026. The guide in the first comment starts now, holiday posts included. The weekly plan
starts Monday, Jan 4, 2027. Until then, the holiday posts Hannah already picked stay as they are, and any extra
post still gets a bucket. Review it all Monday, Feb 1.

## What has to change

- Ten posts in December reached about 6,500 impressions and brought 5 recorded visits to Quiet Levers.
- When people do click through, they stay: 45 visits from LinkedIn so far, 22 subscribers.
- So the gap is the click. Almost no post told readers there was more to get, or where.
- Posts that open on her own opinion do best. Five of them had a median of 887 impressions and got 67
  comments in total. Seven tips, checklists and "ask your team" lists had a median of 394 and got 16.

Small numbers, so treat them as a direction and check again on Feb 1.

## Every post has one job

Pick the bucket before writing. If a post seems to fit two, choose one and cut what serves the other.

| | Reach | Trust | Proof |
|---|---|---|---|
| **Job** | New people stop and comment | A CFO or PE partner thinks "she'd do this safely" | Finance people see it work and want the guide |
| **Written for** | Finance people | CFOs, execs, PE partners | Finance people who'd build it or forward it |
| **What it is** | Her opinion in the first line, a reaction to news from the last 24 hours, a joke | How she checks AI, what stays with a person, her own story | A file to copy, a real build, a test with a number |
| **Her examples** | "In finance, 95% correct is still wrong" (1,447 impressions, her best) | "What stays with a person" (planned Dec 22) | Everything she tested, sorted into keep, maybe and drop (30 comments, her most) |
| **Length** | About 80 to 250 words, text only | About 100 to 250 words, usually text | The file is the post: a PDF, a full image, or the result |
| **Judge it by** | Impressions and comments | Replies and messages from finance leaders | Visits and subscribers |

## The week

| Day | Bucket | Post |
|---|---|---|
| Mon | Proof | A cheat sheet or template as a PDF, usually from the newest article |
| Tue | Reach | Her opinion on something finance people argue about |
| Wed | Proof | A test with a number, on public or made-up data |
| Thu | Reach | Her opinion, or a reaction to something that's taking off |
| Fri | Trust | How she keeps it safe, or her own story |

- Big finance news can take any day's slot if the post goes out within 24 hours. It counts as reach.
- The Friday news roundup is dropped. Good news items become reach posts.

## How each post is built

1. **Line one is the point.** An opinion, a result or a number. "I tried…" and "Here's a checklist…"
   were her weakest openings. No builder words (Claude.md, MCP, evals, skills folder) in line one.
2. **Give away one complete thing.** The reader can use it without clicking. In a reach post one line
   is enough: a rule, a test, a question to ask. In a proof post it's the file itself.
3. **Say what else there is.** One line near the end, naming what's in the guide that isn't in the post.
   Required in proof posts. In reach and trust posts, use it when a guide really fits.
   - "I also wrote up the quiz I use to decide what needs an agent, plus five workflows to start with
     (free when you subscribe, link in the comments)."
   - "The cheat sheet also has how I check the numbers, not only the wording (free, link in the comments)."
4. **End on one question** her readers can answer from their own work.
5. **"Send this to…" only when there's something to send:** a PDF, a template, a full image. Name the
   person: "Send this to whoever writes your variance commentary." It goes before the question.

**First comment, on every post:** the matching guide from `guides-to-link.md`, with one line on what's
in it. Hannah posts it herself right after publishing, so every draft comes with the comment written.

**A one-off draft** (she asks for a single post) skips the interview, the Taplio pull and the week's plan. It still
needs a bucket, the first comment, the voice pass, the checklist below and the hooks step.

## Notes for each bucket

**Reach.** Start from something she has already said out loud: her interview answers, her Notes, a
comment that got replies. One opinion per post, no list. A joke counts if a finance person would tell it.

**Trust.** Topics that fit: sign-offs, who's allowed to change what, what she never hands over, how she
tests something before relying on it, what she learned slowly. Never a story about a mistake or messy
data where she works now. A PE partner she knows reads these.

**Proof.** Show the real thing: the file, the before and after, the score. Use public filings or made-up
data, and say which. For a cheat sheet post, the one to copy is her own keep, maybe and drop post from Dec 7,
where the image was the content. If the result doesn't exist yet, the draft says exactly what to capture. Before
building something new, check `outputs/drafts/images/`: most of her cheat sheets have never been on LinkedIn.

## Don't

- Lists of questions for the reader's team as a whole post.
- A card that only repeats the post's sentences. A cheat sheet or template people can use is fine: that's the file.
  Then the text says why it matters and doesn't walk through it.
- News older than about five days, or a tool she hasn't tried, unless the post says so and has a real point.
- The same story again: the DSO 3-month/6-month one, metrics.md as "the most helpful file", introducing Andre.
- A subscribe line with no reason in it. Always say what they'd get.
- A promise the guide doesn't keep. Check `guides-to-link.md` first.

## Before Hannah sees a draft

- [ ] The bucket is named at the top.
- [ ] Line one works on its own and has no builder words.
- [ ] The reader gets one complete, usable thing.
- [ ] The first comment is written, with the right link.
- [ ] Proof: the text says what else is in the guide.
- [ ] One question at the end. "Send this to…" only with something to send.
- [ ] Every number and feature has a source. Nothing about her employer.
- [ ] It went through `ql-voice` and sounds like her last real posts.

## After it posts

- Log it in `evals/results/linkedin-log.csv`. Start the notes with `Bucket: proof. Guide: <post>.`
- LinkedIn visits and subscribers are in `inputs/substack-stats/daily/<date>.json` under `sources`.
  Compare the day before with two days after. One post a day keeps that readable.
- On Feb 1, compare the three buckets on their own measure and move a slot if one clearly isn't working.
