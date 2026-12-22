# Quiet Levers

The skills behind Quiet Levers, and the files those skills read. A copy of the working project as of 2026-12-21.

## Read first

| Folder | What's in it |
|---|---|
| `Post rules/` | What to post on LinkedIn and Substack Notes: the reach, trust and proof buckets, which guide to attach, and which newsletters to read. **These win over the playbooks, scoring rules and skills.** |
| `Newsletter voice/` | How Hannah sounds, real samples, and the never-use list |
| `inputs/brand/brand.md` | Audience, topics and the hard limits |
| `brand/BRAND.md` | Colours, fonts, logo and graphic sizes. Logos and fonts are in `brand/handoff-extracted/quiet-levers-brand/`; the reference images stay on the computer |
| `inputs/templates/` | Article shapes and the publishing-day checklist |
| `evals/` | Scoring rules for Notes and LinkedIn posts |
| `outputs/analysis/` | The LinkedIn and Notes playbooks |
| `outputs/research/newsletter-ideas.md` | Open post ideas from newsletters |
| `tools/` | The scripts the skills run |
| `Quiet Levers Planning/agent-team/` | The agent org chart page |
| `.claude/`, `CLAUDE.md` | The research agent, the `/new-post` command and the project guide |

## Skills

One folder per skill under `skills/`, each with a `SKILL.md` (plus any supporting files). Where a file says `.claude/skills/<name>`, look in `skills/<name>` here.

| Skill | What it does |
|---|---|
| `am-linkedin-comments` | Morning list of 10 LinkedIn posts to comment on, rotated by author |
| `am-substack-comments` | Morning list of Substack Notes to comment on (niche + Claude/finance), rotated by author |
| `am-substack-notes` | 5 fresh posts to restack, each with drafted commentary |
| `brand-video-cut` | Cuts screen recordings into a short branded video with a thumbnail opener |
| `ql-comment-targets` | 10 Substack Notes to comment on today, each with a ready comment |
| `ql-drafting` | Drafts a post in the Quiet Levers structure and voice |
| `ql-feed-notes` | Weekly batch of 7 Substack Notes in the reach, trust and proof buckets, with a guide attached to each proof Note |
| `ql-linkedin-hooks` | Finds the hook already inside a LinkedIn post (PLACE system) |
| `ql-linkedin-ideas` | The week's LinkedIn ideas and drafts, planned around the reach, trust and proof buckets |
| `ql-morning-brief` | Daily morning run: LinkedIn + Substack numbers, tracked creators, what's trending |
| `ql-notes-scan` | Daily scan for Notes breaking out among followed creators |
| `ql-publish-handoff` | Stages an approved post for timed publishing via Notion + Make |
| `ql-research-dashboard` | Renders the research dashboard of scored topic ideas |
| `ql-seo-check` | Substack SEO check with paste-ready title, subtitle, description, slug |
| `ql-tree-update` | Month-end update of the opportunity tree: subscribers against target, new reader replies |
| `ql-voice` | Rewrites any text into the Quiet Levers voice and strips AI tells |
| `quiet-levers-pipeline-capture` | Captures post/video ideas into the Notion Content Pipeline |
| `quiet-levers-weekly-posting` | Weekly Substack plan: notes, memes and restacks. Older rules: it doesn't use `Post rules/` yet |

Several skills reference Notion databases, Substack and LinkedIn accounts, and local folders by ID or path, so they run as written only with those connected.

Left out on purpose: passwords, drafts, interview answers, daily subscriber records and run logs. A few overall results do appear in the post rules and playbooks.
