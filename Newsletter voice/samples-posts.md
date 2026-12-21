# Voice samples: Hannah's published Quiet Levers posts

Verbatim text of her published posts, newest first (images replaced with [image], Substack buttons shown as [Share button] / [Subscribe button] so you can see where her calls to action sit). These are the ground truth for how she sounds, because she edits every post before it goes out. Copy the rhythm, not the content.

- Newest three pulled from the Substack API on 2026-12-19. To add a post: `https://quietlevers.substack.com/api/v1/posts/<slug>` (see `README.md`).
- The three September posts below them are older. They still have some habits the strict rules retire (em dashes, title-case headings, a self-answered question): copy the rhythm, not those.


---

## How to build your 2027 budget with Claude Code and Excel
*Evals check every step, a person signs off on each one, and every number traces back in a click* (2026-12-08, https://quietlevers.substack.com/p/claude-code-budget-excel)

Oh, joy, it’s budget season, aka when we all pretend we can accurately predict the future by creating neatly formatted plans that the board approves and that, 60 days from now, may or may not become completely obsolete.

To make it more fun, I built this year's budget with Claude Code and Excel.

[image]
Why in Excel, you may ask, and not one of the 100s of fancy AI tools we now have available? Well, this may be a bit contrarian, but I don’t think Excel is going anywhere (for now).

Everyone either loves it or hates it, but most importantly, everyone knows it.

Knows how to use it, work with it, and audit it.

Your lender will want reporting in Excel, and your sponsor will want an Excel backup (even if you have a fancy Claude dashboard).

Like all my other articles, this is written for CFOs & finance leaders on the operating or deal side. No coding required.

Before we dive in, here’s the short version of the setup if you are short on time (it’s Q4 after all).

### The short version

- Departments keep their own Excel spreadsheets. Claude reads them and never edits them.

- Three agents do the work: Bert builds the budget, Gudrun checks the cash, and Andre reviews it the way the board will.

- Every agent step has an eval, a check that stops the work when something doesn’t tie.

- Every step has a person who signs off, and the top-down calls stay human.

- Every number is a plain Excel formula you can trace back to its source.

- Copy-and-paste skill to set up your budget reviewer agent.

If you lead a finance team or are on the deal side, share this with whoever runs your budgeting process.

[Share button]

### What should your budget answer before it goes to the board?

For any budget, I’d want these six questions answered before presenting:

- Are all items captured and mapped correctly (no missing GL codes)?

- Can I explain the main drivers/vendors for each number and easily illustrate the why behind the numbers?

- Can I explain which numbers are done bottom-up vs. top-down, and what my assumptions are?

- Have we run sensitivity tests and scenarios, and can we speak to them?

- Did we analyze the impact on cash?

- Does it answer the questions the board asked last time?

### How I set up Claude Code for the budget

Here’s how to set it up so all six answers are yes.

Three agents do the work, all based on skills and workflows that already existed or that I added specifically for the budget process.

Bert is my budget agent, Gudrun is my liquidity agent, and Andre is my review agent. Yes, in case you wondered, I am originally from Germany, so my AI agents (and houseplants) have German names to keep it interesting.

Each has a pre-existing skill set and guardrails to follow.

Every step an agent does has an eval: a check Claude runs on its own work, the same way every time. If it fails, Claude stops and says what failed, someone fixes it, and the check runs again.

The agents all work from the same few files: CLAUDE.md for the Excel rules, metrics.md for the definitions, and mapping.md for which GL code goes to which vendor and P&L line. Plus the sales and marketing skills we already had, and the direct ERP MCP for actuals and run rate.

[image]
For me, one of the most important aspects of using AI in budgeting is making sure our team is fully in the loop and can answer questions. I don’t want to create a budget I don’t understand, or have AI make assumptions without my team or me reviewing them. So sign-off and review nodes remain human.

How I set up Bert, Gudrun and Andre gets its own article next year. Subscribe if you want it in your inbox.

### 1. Departments keep their spreadsheets

Each department fills out the same Excel spreadsheet it always has, in a shared location. Claude reads those files and never writes to them. Nobody learns a new tool, and the budget doesn’t wait on a rollout.

### 2. Bert pulls it together, and every pull gets checked

Bert built aggregator files that pull every department’s lines into one place, map them to the P&L, and link them back to the cell they came from. He used the skills we already had in sales and marketing to see what to pull from where, plus general best practices on formatting and linking, so half the map already existed.

As with most of the work I do with AI in finance, evals do matter here. For any skills you build to aggregate/ pull data together, make sure you have checks in place (e.g., if anything is >20% off run rate, I’d want it flagged).

[image]

### 3. Top-down calls and adjustments remain human

That part stays human: where the business is going, what the board expects, and what you know that isn’t in any spreadsheet.

Since everything is done in Excel, you can easily review, make top-down adjustments where you see fit, and adjust assumptions otherwise.

### 4. Bert builds scenarios & the 3-stmt model

Bert builds different scenarios and the full 3-stmt model. If you have a working model, no need to reinvent the wheel; just work with what you have. If you want to start from scratch, a 3-stmt model with Claude is pretty easy to set up, you just want to be sure you own all assumptions.

### 5. Handover to Gudrun for liquidity models

I like to keep anything related to cash separate and have a separate agent run any cash-related workflows. Bert creates a simple handover.md and Gudrun works through cash scenarios and flags anything that stands out.

### 6. Andre reviews with a council approach

Andre is my reviewer agent who lives in a completely separate folder. He reads through Outlook, Teams and other documentation and creates a council review approach, with one seat for each perspective behind the questions the board has asked before. Each seat reviews the scenarios, Bert’s recommendation, and the liquidity view on its own. Then Andre pulls it together: the questions most likely to come up, the repeats this budget still doesn’t answer, and the weakest assumption. You can play around with this a bit. Obviously, you know your budget, board, and company best. Certain themes will always come up, and you want to be prepared for them, but the goal here is also to review from a more critical perspective.

### 7. Publish to a shareable dashboard

Publish results to a whiteboard or shareable dashboard in Claude that you can directly share with your team for an interactive review. Claude shows you assumptions down to the vendor and GL level, and you and your team can leave comments without sending 10 Excel spreadsheets back and forth. Excel is still where every number lives. The dashboard is where the comments live.

### Under all of it: Version Control & Excel formulas I can audit

Every output is in Excel, and every agent has the same instruction: no named ranges, no SUMPRODUCT, no INDEX MATCH. Those are some of my pet peeves because they are hard to audit in a few minutes. Yours may be different; you may love SUMPRODUCTs (though if you do, I will seriously question why?). The takeaway is to tell Claude to work with Excel the way you would, so you can review easily without wasting time checking overcomplicated spreadsheets. All  versions are saved along with changes you made to the model or assumptions. Highly recommend making that part of your set up so you can easily track back changes.

### How to run a board review on your budget with Claude Code (copy and paste this)

I find that having the right reviews set up is half the work in any finance and AI workflows. Copy and paste the reviewer skill below to give to your agent.

> --- name: board-council-review description: Reviews a budget, forecast or board pack from every angle our board has questioned before, using the questions they've actually asked. Use when asked to run the board review, or "what will the board ask". --- # Board council review Review the budget before the board sees it, through a council built from the questions our board has actually asked. Read only. Don't change any file, and never send, reply to or forward anything. ## 1. Look back first Before you open the budget, find what our board has actually asked. - Search Outlook and Teams for the last [12 months]: board pack follow-ups, replies to pre-reads, meeting notes, and emails or chats from [the board, our sponsor, our lender] with a question about the numbers. - Add each question to board-questions.md: the date, the question in one line, the number or assumption it was about, and whether it got answered. - Copy only the question. Don't record who asked it, or anything else from the email or chat. - Keep the file and add to it every cycle. ## 2. Build the council from the questions - Group the questions by the perspective behind them, for example cash and covenants, growth, or margin and cost. Let the questions decide the groups. - Each group becomes a seat on the council. Name each seat after its perspective, never after a person. - Give each seat its questions and what it keeps coming back to. - If the questions miss an angle a board should cover (say nobody has asked about the downside), add a seat for it and mark it as new. ## 3. Each seat reviews on its own Each seat reads [budget file] (the P&L, the scenarios, the recommendation and the cash view) without seeing the other seats' notes. List the three hardest questions from that perspective, the way the board would ask them, and the number or assumption each one is about. ## 4. Pull it together - The questions most likely to come up, most likely first. - Repeats: anything they've asked before that this budget still doesn't answer. - The weakest assumption in the budget. - What you'd answer or change before the meeting. Don't soften it. ## 5. Close the loop. Save it all to board-review.md: one row per question, with the seat, the number it's about, and an empty column for the answer. Before sign-off, check that every question has an answer or a budget change, and that every repeat is covered. List any that aren't.
I am curious how you and your teams are approaching budgeting with AI this year, and I always welcome comments or replies directly to this email.

If you know someone in the middle of their budget right now, send this their way.

Thank you so much for reading,

Hannah

---

## How to make Claude Code use your company's KPI definitions
*So Claude stops getting creative with your DSO.* (2026-12-01, https://quietlevers.substack.com/p/claude-code-kpi-definitions)

Before I set up a metrics file with my KPI definitions, Claude Code calculated DSO on a 3-month rolling basis one day and then, in the next session, for reasons unbeknownst to me, changed it up a bit to six months. Because, why not.

A small detail, I know, but a very uncomfortable one if you don’t catch it and have to tell your board and sponsors why in the world your team can’t get your DSO calc straight. It’s not that hard after all.

Since we all have better things to do than constantly check AI output for avoidable errors, I decided to find a way to improve my workflows.

I started implementing a metrics.md file that functions similarly to my CLAUDE.md files, as the basis for almost everything Claude does.

A metrics.md is one plain text file in your Claude Code folder that spells out how your company calculates every metric.

[image]
This is the sixth article in the Claude Code for Finance series. It’s written for CFOs and finance leaders and PE sponsors, not developers, so no coding required.

- The first article covers the setup and installation of your IDE

- The second article goes through context and workflow management (where metrics.md first came up)

- The third article covers MCPs and plugins

- The fourth article goes through how to set up your skills

- The fifth article covers evals

- This article gives you a finished metrics.md to start from

If you lead a finance team or sit on the deal side, send this to whoever owns your reporting. Here’s what you’ll get below:

- A core metrics.md any finance team can copy, with the decisions to settle before Claude uses it

- A simple audience table so Claude knows who sees which metrics, and how often

- The two lines for your CLAUDE.md that make Claude use the file every time

- A setup prompt that builds yours from your chart of accounts and last month’s board deck

[Share button]

[image]

### 1. . Why does Claude calculate the same KPI two different ways?

Claude works out a KPI from scratch in each session unless you write down how your company calculates it, so it won't always pick the same method. A metrics file gives it one definition to use every time.

Aside from the aforementioned scenario, it’s good practice to keep track of your KPIs and calcs. Most of them probably live in 37 Excel workbooks across teams right now. Your Head of Ops may calculate gross margin one way while your Head of FP&A does it differently, and you end up looking at two numbers that may or may not tell the same story.

Like anything else you may have set up in Claude by now, a metrics file is a simple markdown (text) file that Claude reads whenever it needs it. Set it up the same way as your CLAUDE.md, and tell Claude to always refer back to it when calculating anything.

Think of it as the hub for all things metrics, calcs and reporting. It will save you a lot of future headaches.

### 2. The core file every finance team can start with

Give this to your head of FP&A as a start for the core metrics most businesses report on.

Copy it, swap in your account numbers, and fill in every Decide line before Claude uses it.

```
# metrics.md

## Rules
- Use these definitions every time. If a metric isn't here, flag it.
  Don't build your own.
- Account numbers, not names.
- Favorable variances are positive. Revenue: actual less budget.
  Costs: budget less actual.
- Shared costs are allocated by [headcount / revenue / square footage].

## Net revenue
Gross sales (4000) less returns, allowances and co-op (4100-4130)
Lagging · Board · Monthly

## Gross margin %
(Net revenue less COGS (5000-5100)) / net revenue
Decide: Are you differentiating between gross margin on net and also reporting gross margin on gross?
Lagging · Board · Monthly

## EBITDA
Net income plus interest, taxes, depreciation and amortization [accounts]
Decide: reported or adjusted? If adjusted, list every add-back by name. [ ] (If you have a BBC/covenant/FCRR this is the place to make sure whatever rules or mapping you have for this)
Lagging · Board, lender · Monthly

## DSO
AR [accounts] / net revenue for the last 3 months x 90
Decide: Are you using rolling metrics, if so what timeframe? Do different leaders look at different DSO calcs?
Lagging · Lender · Monthly

## Cash runway (months)
Cash [accounts] / average monthly net burn for the last 3 months
Decide: This can get very specific to your lender/BBC/Financing structure. This is a good place to define it.
Leading · Board · Monthly

## Material variance
$[X] or more AND [Y]% of budget or more
Leadership · Monthly
```

### 3. Add audience and cadence

Next, tell Claude who sees what. Here’s an example:

[image]
Now once you start building agents that work across your skill suite and tell your analyst agent to prepare lender reporting, there is a clear guardrail on what metrics are relevant. You could of course spell this out exactly in each of your skills, I just find it much easier to update one document and keep one source of truth if you will that everyone is aligned on.

If you're building an AI-driven finance function, subscribe free to stay in the loop.

### 4. Add two lines in your CLAUDE.md

To make Claude read my metrics document every single time it needs to read it (but not for simple things that don’t need it, so it doesn’t waste tokens), I added two lines to my CLAUDE.md:

Always use metrics.md for any work that uses metrics or calculations. Flag any metric not in it.
New metric: show the calculation and rationale.

If you set up evals from the last article, add one check: every metric in the report uses the metrics.md definition.

### 5. Here’s how to build your metrics.md in an afternoon

- Copy the core file and add your industry’s and your business’s main metrics (the cheat sheet above lists the usual ones by industry).

- Paste the prompt below and review what Claude sends back, especially every Decide line.

- Add the two lines from #4 to your CLAUDE.md.

- Test it on last month. Ask Claude for your three most-used metrics and compare them to the board deck. If they don’t match, that’s the definition to fix first.

```
I want to create a metrics.md that helps me keep all of our metrics
clean and helps you calculate them. Start with the core metrics
below and add the main metrics for [industry]. Look at our chart of
accounts, last month's board deck and our budget file, and fill in
the account numbers. For every Decide line, show me how we
calculated it last month and ask me before you pick. Mark each
metric as leading or lagging, and build the audience and cadence
table. Send me the calculations to review before creating the
metrics.md.

[paste the core file]
```

[Subscribe now button]

Thank you so much for reading,

Hannah

---

## Claude Code for CFOs: Setting Up Skills
*Stop re-typing the same instructions every close. Create Claude Skills instead to set up your Finance OS* (2026-11-02, https://quietlevers.substack.com/p/claude-code-skills-finance)

If you are still using Claude primarily as a chat box or ad hoc tool and find yourself repeating the same instructions at each month end;

reviewing the same errors, and fighting the same feelings of intense frustration because AI is supposed to make things easier, not create more work.

Read this.

Claude gets it right.

For about one session.

Then it tends to pretend it doesn’t know what a balance sheet is and, just for fun, throw in some questionably calculated metrics.

To keep you on your toes.

So instead of starting all over again and slowly but surely losing your sanity, skills are what help Claude Code repeat the work exactly how you want it done.

Every single time.

This is the fourth article in the Claude Code for Finance series.

- The first article covers the setup and installing your IDE

- The second article goes through context and workflow management

- This third article covers MCPs and Plugins and how to set them up in Claude Code

- This article goes through how to set up your skills

[image]
This article will show you:

- What a skill is and how it’s different from your Claude.md

- How to create your first skill in a few minutes, without writing any code

- How to test your skills with evals, both inside the skill and separately

- How to make your skills better every time you use them

By the end, you should feel confident setting up your skills in Claude Code and running recurring workflows with ease, without having to repeat yourself.

### What the F is a skill?

A skill is essentially a saved set of instructions for one specific task. Think of it as the step-by-step memo you’d hand a new analyst on their first close, except Claude actually reads it every time.

Like everything else in Claude Code, a skill is just a Markdown file. It lives in its own folder and is always called SKILL.md. At the top, it has a short name and a description that tells Claude what the skill is for and when to use it. Below that are the instructions themselves, written in plain English.

That’s really all there is to it.

Claude reads the descriptions of all your skills at the start of a session, and when you ask for something that matches, it pulls in the full instructions and follows them.

### How is a skill different from a Claude.md?

If you set up your Claude.md and context files from the last two articles, you may be wondering why you need yet another file.

Your Claude.md holds the general stuff: who you are, how you like to work, and what Claude should never do. Claude reads it before every single session. Your context files hold what Claude needs to know about one specific project. A skill explains how to do one specific task, step by step, and loads only when that task comes up.

If you remember reading about context management in one of the last articles, this actually matters.

Since Claude only reads the short description until a skill is actually needed, you can have a lot of skills without filling up your context window. So instead of packing every process into your Claude.md (which, as a reminder, should stay at 200–500 words), you move each process into its own skill.

As a general rule of thumb, if you’ve typed the same instructions to Claude more than twice, it should be a skill.

### Where do skills live?

That's what confused me most when I first started working with Claude Code.

If you are used to Claude AI or Claude Cowork, you probably know that you can see your skills in the Customize section here.

[image]
When working with Claude Code skills, they live either centrally in the .claude/skills folder on your computer or in individual subfolders, depending on where you instruct Claude to save them.

It’s up to you what works best. I prefer to have a master copy of all my skills in a central Finance folder; the live version lives in .claude/skills, and Claude updates any changes from the master copies to the live copy with a short automated script.

I recommend downloading Git to add version control that tracks any changes you make to your master copy files.

[image]
More to come, including a Git + Claude Code walkthrough for finance. Subscribe to follow along.

### How do you create a skill in Claude Code?

You don’t need to write it from scratch, and you don’t need to know any code. Simply ask Claude.

My general recommendation is to do the task once with Claude first, get it right, and then ask Claude to turn what you just did into a skill. That way, Claude accounts for every correction you made along the way, and it already saw what went wrong and can catch it. I find this a much better approach than simply creating a skill with a fancy prompt. Yes, it’ll be a bit more time-consuming upfront, but like most things in life, putting in the work upfront will pay off in the long run.

Copy this prompt at the end of a session where the task finally came out right:

Turn what we just did into a skill called [name]. Include every step in the order we did it, the inputs it needs and where to find them, the checks we ran, and the output format. Add the corrections I made during this session as rules. Leave out anything that only applied to this month. Write the description so it triggers when I ask for [task], and not for anything else. Send me the draft to review before you save it.

That’s it.

Anthropic also has a skill-creator skill that walks you through building and testing a skill step by step.

Simply ask Claude to make sure that skill is installed for you; it’s worth it.

### What does a good skill look like?

Steal my PE Style Format skill below and customize it for how your team formats models. Generally speaking, specificity wins.

> --- name: pe-style-format description: Format any Excel model or output in our house style. Use whenever you build or update an Excel model, schedule or output file. --- # PE Style Format ## Colors - Hardcoded numbers: blue font - Variables and inputs: blue font, yellow fill - Numbers reading from a different sheet: green font - Numbers reading from a different workbook: red font - Numbers equal to a different cell on the same sheet: purple font ## Rules - Every number is fully linked with formulas. No pasted values. - Do not assume, do not guess, do not ever plug in numbers. If an input is missing, stop and ask. - Show input variables and data flow clearly. - Write labels and notes for an executive / BOD audience. ## Before you hand it back - Challenge the output: would this make sense to the BOD? - List any number you could not link with a formula, and why.

### How do you know your skill actually works?

That’s where evals come into play.

If evals are new to you, think of them simply as test cases for your skill. You give Claude a task where you already know what the right output looks like, run the skill, and check whether it gets there. Same idea as tying out a model before it goes to the board.

There are two kinds worth setting up:

Evals that live inside the skill, and separate evals that check the work from the outside.

[image]

#### Evals inside the skill

Evals inside the skill usually are auto-created, especially if you have the skill-creator skill from Claude installed.

In simple words, they test that the setup instructions you gave Claude act like you want them to and make sure these actually work. These are needed but I don’t find that they are sufficient.

#### Separate evals

Evals inside the skill tell you whether the skill follows its own rules.

Separate evals tell you whether the answer is actually right.

Which, for anyone in finance, is paramount.

You can take different approaches.

I generally set up a separate eval.md file and/or an eval.py specific to each task that each skill I create will always check against, and nothing is allowed to be marked as “done” until the eval is passed.

I use py files for any concrete data checks and md files for something less concrete, like that’s more context than matching numbers.

Finally, I also use reviewer agents that live in a separate folder and are completely independent. These are great for larger, more complex tasks as a “second pair of eyes” before you send something out. Since these are agents, they offer judgment and do more than just cross-checking against a set of predetermined variables.

Subscribe to follow along on more in depth eval and reviewer agent set ups

### How do you make your skills better over time?

Remember the Self-Improve section in the Claude.md from the first article? “Self-improve skill in every conversation when corrected.” This is where that line pays off. Every time you correct Claude while it’s running a skill, it updates the skill so you don’t have to make the same correction next month.

That’s the real lever here so over time your work and output will get better.

If you’d rather check the changes yourself, ask Claude this at the end of a session:

Update the [name] skill with the corrections I made in this session. Only add rules that will apply every time, not one-off fixes for this month. Show me exactly what you changed before you save it. Include any one off fixes and anything that looked off this month in your eval.md/py so it won’t happen again.

### What’s next

Stay tuned to read more about setting up your evals, getting started with agents in Claude Code, and using Claude Code for budgeting & forecasting.

Thank you so much for reading,

Hannah

---

# Older samples (September 2026)

---

## Jev for Finance: I Tried It to See If the Hype Is Real
*Learn how to use Jev in Claude Code in ten minutes and run faster and much, much cheaper workflows* (2026-09-28)
If you have been on the internet at all over the past two weeks and are remotely interested in AI, you’ve probably heard the latest hype.

Jev.

A new decision model founded by former OpenAI and Meta researchers.

Since I, like you probably, saw this pop up everywhere, I was curious what exactly it is, what makes it different, and what Jev for finance actually looks like in my daily work.

So I tried it out.

### What the F Is Jev

Jev is a System One model built to be used by machines. It’s built to make faster, more accurate decisions for software. Unlike the LLMs you are probably familiar with, which are chat-based and work through back-and-forth conversation, Jev is a decision model you can use with LLMs.

So, Jev is not an LLM itself. It does not replace Claude or ChatGPT. Instead, you can use it with an LLM of your choice.

It essentially evaluates a state and returns probabilities or typed answers. You don’t, however, chat with it back and forth like you would with Claude.

Instead, Jev skips the back-and-forth writing altogether and speeds up the process exponentially. You ask Jev a question with specific options, and Jev will return a clear decision and confidence level.

Since Jev doesn’t return lines of written rationale or counter questions to review, Jev uses the following primitives to respond.

- Choice — Example: Who should handle this?

- Score — Example: What is the risk on a scale of 1-10**?**

- Noul — Example: Is this a Customer Invoice?

So think any workflow that checks against a schema, a mapping, a decision matrix; that’s where Jev excels in returning clear answers and probabilities. It also is, and that’s really important, around 200x faster and up to 95x cheaper. In fact, it is really cheap.

Here’s an example from Typesafe’s website on example task categories Jev can be used for:

### How can I use Jev in Finance?

Jev can help you review accrual entries faster. Error-check or help with evals of existing workflows. Evaluate invoices. And pretty much anything else you may want to use AI for in Finance. Anywhere a decision has clear options, and you need it made the same way every time, at volume, for almost nothing.

That’s the question I asked myself, mainly to see whether all this hype is actually warranted. And, of course, I was also secretly hoping it would help me run faster, cheaper workflows.

I set out to use Jev on a few pretty standard finance tasks that work with data. So basically 99% on anything in finance.

I used it to evaluate a rev rec for accuracy and anomalies and then also created a skill with Jev that helps me review and categorize my emails.

This newsletter will show you:

- How to install Jev in Claude Code

- How to use Jev for a standard finance task

- How to use Jev to manage your emails better

### How do you install Jev in Claude Code?

If you don't have Claude Code running yet, start with setting up Claude Code and your IDE — this whole walkthrough assumes you're already in the terminal.

1. Install the plugin. In Claude Code, run

/plugin marketplace add typesafe-ai/skills,

/plugin install typesafe@typesafe-ai.

2. Reload and actually check. Run/reload-plugins, then confirm the skill is loaded before you go any further.

3. Create your API key in your TypeSafe account and share with Claude. There’s $5 of free credit to start, which you’ll likely never use up. To get the API, go to typesafe.ai, create a free account, and go to the API key section, where you can create your key.

- Now that you are set up, you can simply use the installed skills to execute workflows in Claude Code.

### How I used Jev to analyze revenue

I used Jev to review and analyze a rev rec file. It was a straightforward but important task, and errors carry downstream implications. For this exercise, I created a dummy dataset to try out different scenarios and see how well Jev works.

Here’s the prompt I started with:

Use the TypeSafe skill to analyze this rev rec file. Return only a detailed HTML dashboard that flags anomalies for each customer. First, create a basis for comparison and classify customer revenue by reviewing 2025 through Q1. Then flag any anomalies that do not fit the historical behavior and classification. Flag customers and score a scale of review urgency. In the dashboard, include what counts as an anomaly and tag for each customer what was detected.

That’s it.

A short and simple prompt. It took Jev less than a minute to return pretty much exactly what I asked for at a cost of $0.0103. So, very cheap.

Here’s what I got back:

- I then could filter through products and anomaly tags to drill down to customers that may require additional review.

One thing I’d do differently next time. I let the model work out the anomaly rules from my prompt, which is fine for a first pass. Next time I’d probably write the main anomaly rules myself, outline the materiality floor, the deviation tests — and let Jev judge only what the arithmetic already found. Then every number is even more auditable.

Is this a task I can do in Claude without Jev?

Of course.

It’s rather simple, but I think Jev did this much cheaper and faster, and I didn’t have to go back and revise anything or chat with Claude to do anything differently.

### How you can use Jev to manage your emails better

Next, I wanted to see how I could use Jev to help me manage my emails better and make my Monday morning dashboard more impactful.

Since Claude is already fully connected to my Outlook and Gmail, I didn’t have to do much here just write a simple prompt that helps me categorize and flag anything urgent:

Use the typesafe skill to go through my unread emails and decide what each email needs from me (choice), if there is a deadline (noul), and score the level of urgency based on the topics you know are important and the deadlines you know I have coming up in the next seven days. Create a self-contained HTML dashboard that flags everything that requires my attention.

You’ll get a detailed dashboard that flags emails that need your immediate attention, sorts out anything delegable or not urgent, and helps you focus on what matters most.

### How you can try out Jev

Try it out for a simple task, something deterministic in nature, anything that involves a clear decision tree. That’s where the model is really powerful and much more cost-effective. You can use it directly in your LLM and sign up on typesafe.ai; it’s free. I'm curious what you’re using Jev for.

Thank you so much for reading,

Hannah



---

## Claude Code Context Management for Finance
*Make Claude Code work for you (without repeating yourself)* (2026-09-22)
Thirty minutes before a board meeting, you ask Claude for one quick number and spend twenty minutes re-explaining the model you walked it through yesterday.

That’s not only highly annoying; it’s also avoidable.

Second in the Claude Code for Finance series — the first article covers setting up Claude Code and your IDE.

- The article covers the setup and installing your IDE

- This article goes through context and workflow management

### What is Context Management in Claude Code?

Context in Claude simply means everything Claude can hold in view within a session

Once you start working in Claude Code, you’ll quickly realize you keep having to repeat yourself.

A lot.

And it’s quite annoying. Especially when you need to do just one quick thing right before a board meeting and after thirty minutes of chatting with Claude are ready to pull your hair out and likely just end up doing the thing manually because who has time for all that.

That’s why context management in Claude, or any AI really, is key.

If you don’t have pre-existing markdown files set up for Claude to read, every session starts empty and fills up as you go. The longer you go, the more your context window fills up, and the less availability remains to do tasks or give you responses that actually make sense. The less available space you have, the more questionable your output becomes and eventually downright unreliable.

This article walks through how to manage context to maintain good output over time in Claude Code, how to manage workflows and subagents, and which documents you can create to give Claude the right context without having to chat through the same things over and over again.

The article covers getting started with context, plus a few practical techniques to manage it and help Claude have the right information at the start of each session.

- Review context window

- Manual Compaction

- Running parallel sessions

- Running Subagents

- Create your Context files

### Review your context window

To work better and improve your output, you need to know the context window Claude is using in the current session. Depending on your setup, you may see a small icon in the lower-left of your chat window in the IDE that shows how much of your context window is still left in your current session.

For a more detailed breakdown of context usage, use the command /context, and Claude will show you the tools, agents, and prompts currently using your context window.

- You can do this throughout a session to track your remaining context. Tasks that require heavy judgment, creativity, or analytical work need more available context for good output.

### Manual Compaction

When your context window fills up, Claude eventually auto-compacts. While that sounds easy, it can happen in the middle of a complex task, which may make you start over at an earlier point. During auto-compact, Claude makes a judgment call on what information is most important to keep. If you prefer to have control over what gets saved and what gets discarded (which I’d highly recommend) you can instead manually compact.

At a good point in your workflow or analysis, tell Claude what is important to save in your current project, then run/compact.

Let’s say you are putting together a budget with Claude and need to auto-compact.

You could include instructions like these:

Keep all input variables we discussed and maintain your MCP connection and inputs you read directly from our ERP. Also keep all R&O we had discussed. You can drop our earlier discussion and the pros and cons we decided not to include. Give me a command I can run with /compact to make sure we can continue working on this project.

The command /compact tells Claude to compact and open a new context window.

### Run parallel sessions

One of the simplest ways to max out context management is simply running parallel sessions. I do that all the time. Let’s say you need to re-run a thirteen-week cash flow forecast, review a new pro forma, but also finalize the board deck. Instead of doing this all in one session, which will likely confuse Claude, decrease the quality of output, and use up your context window, you can run parallel sessions in your IDE by creating a new Claude window for each task. If you are working in completely different folders, you can also open up two IDE windows, each running parallel Claude Code sessions. This lets you to work on several projects simultaneously, each contained in its own context window. This is one of the main advantages of working with Claude Code over Cowork.

### Running Subagents

You can run subagents, or background agents, in Claude. This, as the name suggests, lets Claude agents do tasks in the background while you work on your main project, without impacting your context window. This really is the main advantage of using subagents; they help you manage your context window usage.

For example, let’s say you are working on a complex task that involves rebuilding a long-range model with a variety of variables. You are pulling real-time info from your ERP, feeding Claude info from your last models, and now you also want to run a check on all your emails and Teams or Slack messages from the last six weeks to make sure you are not missing anything material that could change your assumptions. Instead of doing that in the same context window, you can ask Claude to spin up a sub-agent that works in its own context window and then report the results in the main chat.

You don’t need a special command; you can just ask Claude this:

Spin up a subagent to work in its own context window so this one stays clean. Have it search my email and Teams messages from the last six weeks for anything that would change the assumptions in this long-range model: pricing changes, headcount decisions, contract renewals or terminations, supplier cost changes, and anything flagged as a risk to the forecast. Ignore scheduling, approvals and FYI threads. Report back here as a short list only, one line per item with the date, the source, the assumption it affects, and whether the impact is favorable or unfavorable. Don't change anything in the model. Just tell me what's worth a second look.

This keeps your context clean; you keep working on your project, and only if the sub-agent comes back with needed changes can you go back and adjust a few variables.

Anthropic published a quick, easy-to-understand video on subagents here to get you started.

### Create your context files

Now that you know how to manage context in Claude Code, providing the right context from the start makes all of this much more impactful. After all you don’t want to be telling Claude the same thing over and over again. That’s where context files come into play.

The last article already walked you through creating your Claude md file. Assuming you have that set up, this is arguably the most important piece because it gives Claude essential information about what you do, how you want things done, and where Claude can help.

Claude automatically reads this file at the beginning of each conversation.

Now, let’s assume you are working on different projects with Claude Code, and each project has its own context relevant to the work you want Claude to do. It could be budgeting, liquidity planning, pricing analytics or inventory valuation. Any of these tasks likely come with context Claude needs to know. This is where individual context files can be helpful. Not files like the Claude MD that Claude reads in each session, but simply Markdown files saved in the project folder that contain pertinent info Claude needs to know when working on this specific project.

My general recommendation is to have a short context file for each project that pulls updates directly from your email and Teams/Slack messages and refreshes itself weekly. More on that in a later article.

Another important context file for anyone working in finance or ops is a metrics.md

Since I work with calcs of different metrics in different models for different audiences each day, it’s super important that Claude knows how to calculate each of these. As an example, before I created my metrics.md Claude would calculate DSO on a 3-mo rolling basis one day and then, in the next session, for reasons unbeknownst to me, would change it up a bit. Just to keep me guessing, keep my on my toes. And keep it fun. To avoid that debacle, a metrics.md clearly outlines how different metrics should be calculated depending on use case and audience. You can either set this up as a Claude.MD and have Claude read it each time, or simply call Claude to read it whenever it applies to a project.

Copy this prompt to get started with your metrics file:

I want to create a metrics.md that helps me keep all of our various metrics clean and helps you calculate them. Take a look at my last projects, our board deck and our budget files to determine the most important metrics. Categorize them into leading and lagging metrics, by audience and by cadence. Then send me the calculations to review before creating the metrics.md

As a general rule, this may be helpful to create a metrics file that works for you across projects so you don’t have to double-check and question each calc Claude does across projects:

### What you can apply now

This should get you started on context management in Claude Code. You should now know

- What context management in Claude Code is and why it’s important

- How you can manage context better from applying manual compacts to deploying sub-agents

- How to give Claude context files that live locally and help make Claude “smarter” at the start of each session.

### What’s next

The next article will cover the most important plugins and MCP connections for Claude in Finance and how to set them up in a few minutes.

Thank you so much for reading,

Hannah



---

## Claude Code for Finance: A Setup Guide for CFOs
*The analyst and assistant you’ve always wanted.* (2026-09-14)
When I first tried out Claude Code for finance work, I was completely blown away. Like when I discovered and fell in love with Excel, I felt like the opportunities were endless. Imagine having a junior analyst who does everything and asks all the right questions.

Someone who knows exactly how to build the right analyses, can keep track of all sponsor communication, knows when to trust and when to push back, and knows that numbers from Bridget you probably want to triple-check. Oh, and this person also helps you meal plan, remind you of school pick-ups, and date night.

At the press of a button, or in this case, a simple bash command, you can run complex workflows and analyses in a few minutes.

As a non-tech person, the setup felt a bit foreign at first since it was my first time working in a terminal, but within days I was hooked, obsessed, and determined to make it work for me and implement it across my workflows.

This article is the first in a series of Claude Code for Finance. This will e a progressive series for anyone looking to get started with Claude Code in Finance and Ops.

Each article provides you with some functions and key examples for onboarding you with Claude Code to facilitate automation in your work roles, including steps to execute automation for finance and operations functions within your work (with a few examples from life since I am a working parent and by the time I sit down to start my 9-5 I feel like I already worked a half day)

To get started, you’ll need a Claude AI account, a Claude subscription, and a Windows/Mac Computer.

### What is Claude Code?

Claude Code is Anthropic's command-line tool that runs in your terminal. For finance work, that means it reads and writes the files already sitting on your drive instead of asking you to upload them.

### How does Claude Code differ from Claude AI or Cowork

While the environment differs, Claude AI (Chat) and Cowork run on Claude Code - on the same logic. The only difference is the environment and user interface. The intelligence powering all of these tools is the same.

### So why use Claude Code instead of the arguably more intuitive Claude Cowork?

I think, for a lot of us, it comes down to preference. But I’d also argue Claude Code is simply more powerful and more useful for any recurring tasks and workflows. And, once you start working with it and get comfortable you wouldn’t want to go back. With Claude Code, your file structure is your working environment. You don’t need to upload any files, .md files or instructions, everything lives directly in your file folders or on your shared drive. You can build workflows for specific projects, write skills for those projects and keep it all neatly organized.

Here’s an example of what that can look like: imagine each folder holds a project, project-specific skills, agents, and instructions that Claude Code accesses, reads, and can write to.

### How Do I Set Up Claude Code for Finance?

Start by choosing and downloading your IDE. If you are unfamiliar with what an IDE is (as I was in 2025), think of it simply as an interface you can run Claude Code in. It gives you a terminal, editor, and file browser in one window and is much more intuitive than running Claude Code in your computer terminal. You can choose from a few free IDE options. I use Visual Studio Code; it’s free and fairly intuitive, even for people with non-technical backgrounds.

You can download Visual Studio Code here, and once installed, it’ll look like this:

- To the left, you’ll see your folder structure; to the right, you’ll see the Markdown files you are working on and, once installed, your Claude terminal.

Now, to start Claude Code in your IDE, you need to open the Extensions view (Ctrl+Shift+X on Windows) and search for Claude Code by Anthropic. Click Install, and once it’s installed, you’ll see the new Claude icon pop up in the text editor on the right. (If you don’t see it immediately, try first choosing a folder to work in (Upper-left File > Folder). Then click into the text editor, and you’ll be prompted to sign in with Claude and authorize. Once done, voila - you are now using Claude Code.

### What are Markdown files?

You may already be familiar with it, but if not, you’ll see that a lot of working with Claude Code means you’ll work with Markdown files. A Markdown file is a plain text file with .md on the end. That’s really all there is to it. Claude uses that for workflow files, context files, skills, and really anything else.

Your IDE will show you the Markdown file in progress if you are working on a specific project, and all Markdown files will automatically live in the folder that you are working in. That’s an important differentiation from Claude AI and Cowork.

Everything you do in Claude Code is directly in your folder. It lives locally on your machine or on your SharePoint. So if you create a skill in Claude Code for a specific project in a specific folder, that skill file will live there.

The same goes for any Markdown or context files.

To get started, one of the most important files you want to create is a Claude.md file.

Think of it as a short list of instructions and general context about what you work on and what Claude needs to know. Claude will read this file before every session (so don’t make it too long and waste usage). It is also slightly different from other project-specific context files.

For example, I have Context files for various projects, from my monthly reporting to BOD decks, to lender reporting or pricing analytics.

These are all important and live in their respective file folders. I don’t want to pack all that info into my Claude.md. That’d be overwhelming.

Instead, keep your Claude.md file brief and clear. Give Claude enough context without overwhelming it.

As a general rule of thumb, 200-500 words max is a good starting point; focus on bullets and clear instructions.

Steal my Claude.md for finance leaders example below and customize for your organization.

Context

I am the CFO/VP of Finance/ enter position of [Company A]. The company operates across [regions/countries] and primarily [describe business model/ product]. The biggest strategic challenge right now is [], and we are looking at the following growth levers []. The main objective for FY26 is [] and Finance focuses on the following three key objectives: 1[] 2[] 3[]

Plan Mode Default

Enter plan mode for any analysis/ complex model

Write detailed specs upfront.

Always show input variables and data flow clearly

Working Mode

Always be concise; focus on brevity and clarity over long-winded explanations

Challenge your work before shipping it.

Do not assume, do not guess, do not ever plug in numbers

Always ask yourself: “Would this make sense to the BOD?”

Metrics

If you work with metrics, always revert back to metrics.md

When constructing new metrics, always show the calculation and rationale behind it

Self-Improve

Self-improve skill in every conversation when corrected.

Self-improve all context files based on our conversations

Agents and Subagents

Any additional research or tangent tasks should be done by sub- agents

Use subagents to not interrupt a working session

Call out when an agent build is necessary/unnecessary and avoid unnecessary complexity

Context Management

For any task you do, always review context files and if unclear, ask user

Suggest improvements/ addition to context files across all projects based on new findings/ new analyses

Deliverables

Always deliver an Excel output, and in every Excel output, always have all numbers fully linked with formulas.

Always ensure wording and presentation are written for an executive/BOD audience.

In Excel models, follow the general best practices for financial modeling:

Hardcoded numbers are always blue

Variables are always blue, highlighted yellow

Numbers reading from a different sheet are always green

Numbers reading from a different workbook are always red

Numbers equal a different cell on same sheet are always purple.

I have a skill for this, called PE - Style Format. Always revert back to it.

Once you have written your Claude.md file make sure you save it globally so it can be used across all of your projects.

Ask Claude for the exact path on your machine and save it there.

### How do you actually use Claude Code for your work?

Since you are using Claude in an IDE, locally on your computer, Claude Code has access to your local folder structure.

To start, open a folder you want to work in (File> Folder in Visual Studio Code). Then, on the left, you should see all files in that folder. You can switch between folders to work in specific projects. Claude Code will have access to your folder structure so it can pull information from other folders where relevant. You can build across folders and projects and pull in info as needed, while your written skill files and other Markdown files remain local in the folder you are currently working in.

### What the heck are bash commands?

That was my first question when I first started working in Claude Code. As someone with a non-technical background, bash commands were completely new to me, and I found them, quite frankly, highly annoying. Especially the constant approvals I had to give to do something simple.

Bash commands are essentially text commands that interact with your computer. Whenever Claude Code does something like create files, folders, or anything like that, it uses bash commands to do it.

If you don’t want to feel like banging your head against a wall, having to approve bash commands every two seconds when doing a simple thing, you can pre-allow a few commands.

Ask Claude to pre-approve only the essentials, and once you’re more comfortable and you know what else you need to pre-approve, you can expand your list:

Start with the most essential bash commands below.

- Once you get started working on projects, though, you’ll likely start using Python in Claude Code, which will require permissions and has full access to your computer. If you do not want to, you want to be careful to set up concrete constraints or deny overrides that explicitly tell Claude what never to do.

You can change your permissions with /permission in-session and change your bash permissions where needed.

Now that you are fully set up in Claude Code, you can start tinkering around and tackle some easy projects.

I was fascinated by what it could do with surprising speed and precision and started creating some very simple workflows:

- A manual mapping that I really didn’t want to do myself and that would have cost me hours, but it pulled information from three different locations on our drive.

- Or a quick cross-check on variance commentary and how it aligns with what we previously shared out and the latest Teams chats.

That’s just to get started; then you can add in MCPs, plugins, and start building more sophisticated workflows and agents, which I’ll cover later in this series.

If one thing was a game-changer for me in improving Claude’s results, it was focusing on setting up the right context. It's the single most important thing to make your work more valuable and avoid repetitive mistakes and lengthy fixes.

Next week I will cover context management beyond just your Claude.md file to set you up for success.

Thank you so much for reading,

Hannah
