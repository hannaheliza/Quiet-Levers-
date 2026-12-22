# Quiet Levers brand: handoff for Claude Code

Use this file as the single source of truth when making any Quiet Levers visual: Substack headers, LinkedIn graphics, cheat sheets and logos. The reference images in `images/` show the finished look. Match them.

## Brand in one line

Ink and coral on stone, with lilac as the highlighter. It should look modern, senior and editorial, like a premium publication run by someone who builds things. It should not look like a fintech app or a design agency. The brand is **light-led**: most pieces sit on stone, and full-dark pieces are an occasional statement.

## Audience and voice

- **Primary reader:** senior finance execs (CFO, VP FP&A, PE operating partner). **Secondary reader:** the team member they forward it to. The exec should get the point in 30 seconds, and the team should get something they can use.
- **Lead with utility.** Say what the reader can do. No hype ("AI will change everything").
- **Write as an operator, not a commentator.** Use real builds: what was set up, what broke, what worked.
- **Conclusion first.** Use plain words a CFO would say in a meeting. No exclamation marks, no emoji in headlines, no superlatives.
- **Be risk-aware.** Name the guardrail, the check or the trade-off.
- Yes: "Six things to set up before Claude touches your close." No: "This AI hack will 10x your finance team!!"

## Color tokens

| Token | Hex | Use |
|---|---|---|
| stone (surface) | `#E9E3D8` | Default background |
| paper (surface-raised) | `#F6F2EA` | Cards, callouts, card frames |
| white | `#FFFFFF` | Panels inside cards and cheat sheets |
| ink | `#141414` | Headlines, text, wordmark, number squares, terminal panels |
| ink-muted | `#5A554D` | Captions, metadata, series labels |
| dark ground (surface-inverse) | `#1F1E1C` (panel `#2A2926`) | Dark pieces; text on it is stone |
| coral | `#E8643A` | Signature accent: the square mark, the #1 item, one tag or block per graphic. **Fill only** |
| coral-text | `#A33A16` | Coral-family text (links, code headings) where the text must be readable |
| lilac | `#DCD0F5` | **Main highlighter**: key phrase in a headline, callouts, tags, second chart series |
| highlight-yellow | `#E9FF4D` | **Rare highlighter**: at most one phrase per graphic, in about 1 piece in 3 |
| hairline | `#CFC7B8` | 1px rules and card borders |

### Highlight rules
1. Lilac is the default highlight for the key word or phrase of a headline.
2. Yellow is the exception. Use it for the one copy-paste line or rule that matters most.
3. Use one highlight per headline, and never lilac and yellow in the same headline.
4. Highlights are flat rectangular bars with a little horizontal padding (about 8px). No rounded pills and no marker scribbles. Keep a highlighted phrase on one line (`white-space: nowrap`), and keep the period tight against the bar.
5. Text on lilac or yellow is always ink.

## Type

- **Display:** Inter Tight ExtraBold (800), tracking about -0.04em (for example `letter-spacing: -3px` at 78px). Use it for headlines, the wordmark and big numbers.
- **Text:** Inter (400–700) for body copy, labels and captions. Series labels are spaced capitals, about 20px, weight 700, letter-spacing 3px, in ink-muted.
- **Code:** JetBrains Mono for prompts, file names, commands and folder trees.
- **No serif, italic-serif or handwritten fonts** anywhere.
- The font files are in `fonts/`. Load them with `@font-face` so renders don't depend on the network.

## Shape and layout

- Corners are square by default. Cards may use a small radius (6px max).
- The **coral square** is the brand's punctuation. It closes the wordmark, opens every label row and marks the one key item.
- Use generous margins: 64–72px around social graphics and about 24px inside cards.
- Use borders and rules, not shadows. The only exception is the tilted topic card on Substack headers, which gets a soft shadow.

## Logo

- **Wordmark:** "Quiet Levers" in Inter Tight 800, followed by a small coral square with an ink border, acting as the period. Use `logos/wordmark.svg` on light grounds and `logos/wordmark-reversed.svg` on dark.
- **Square logo:** `logos/logo-square.svg`, a stacked wordmark on stone, for the Substack logo, avatars and favicons. Dark version: `images/logo-dark.png`.
- Never recolor the square, stretch the wordmark, add effects or set it in another font.

## Substack post header (most common job)

Size **1456×816**. Export a PNG at 2x (2912×1632). Reference images: `images/substack-header-*.png`. The latest is `substack-header-deep-dive-metrics-md.png`.

- **Ground:** stone for most posts, lilac for an occasional Deep Dive, dark for Stress Test and Start Here.
- **Padding:** 64px top/bottom, 72px left/right. Flex column with a 32px gap.
- **Top row:** wordmark (36px) on the left. On the right, the series label in spaced caps followed by a small ink pill with stone text (16px, weight 700, letter-spacing 1px, padding 6px 14px) naming the topic, such as `CLAUDE CODE` or `EVALS`.
- **Series labels:** `DEEP DIVE`, `STRESS TEST`, `START HERE`.
- **Left:** the post title in Inter Tight 800 at 78px with 86px line height, at most 4 lines, with **one lilac highlight** on the key phrase.
- **Right:** a 560px **topic card** rotated ±1.2°, with a 14px paper frame and the shadow `0 20px 48px rgba(20,20,20,.28)`. Inside it, use either a real, scrubbed screenshot from the post or a simple drawn UI of the topic: a file such as CLAUDE.md or metrics.md, eval results, a variance table, a folder tree or a reviewer checklist.
  - Drawn file card: a title bar (`#EDE7DC`, coral square, file name in mono 15px), then a white body with mono text at about 17–19px and 30px line height. Use coral-text for `#` headings, bold ink for `##` headings and `#8C877E` for comments and owner lines. Add one lilac tag at the bottom.
- Numbers in drawn cards are illustrative only.

## LinkedIn graphics

Size **1080×1350** (4:5). Reference images: `images/linkedin-*.png`.

- There are five types: checklist, folder tree, before/after compare, big number, and dark statement (use the dark statement for about one post in four).
- **Label row:** coral square plus a spaced-caps label (for example "CLAUDE CODE FOR FINANCE").
- One big headline with one highlight (lilac by default).
- Numbered items use ink squares with stone numerals. The #1 item may use the coral square.
- Mix polished templates with raw real screenshots, roughly one raw post for every polished one.

## Cheat sheets

Size **1080×1400**. These are dense one-page references meant to be saved. Reference images: `images/cheatsheet-*.png`.

- **Header:** a kicker ("QUIET LEVERS · CHEAT SHEET"), a one-line title, a one-line promise and the wordmark at top right.
- **"Which do I use?" section:** decision rows, each an ink question bar → arrow → answer box.
- A lilac callout with the rule of thumb.
- A two-column grid of white panels with numbered coral badges, holding steps, commands, code snippets and checklists.
- **One yellow highlight** on the single most important line.
- **Footer:** a dark bar with the offer and a lilac button.

## Hard rules (don'ts)

- No gradients, glows or decorative shadows. The header topic card is the only shadow.
- No serif or handwritten fonts.
- No stock images of robots, brains or glowing circuits.
- Use at most one highlight per headline, and never coral text on stone.
- **No employer data, names, logos or real numbers in any public material.**

## How to build

1. Write each graphic as one self-contained HTML file at the exact pixel size, with fonts loaded via `@font-face` from `fonts/`.
2. Render it to PNG with Playwright (Chromium) at `device_scale_factor=2`, using a viewport equal to the graphic size.
3. Open the PNG and check it before handing it off:
   - The title fits within its line limit.
   - The highlight doesn't break across lines.
   - The card doesn't overlap the title.
   - Code lines don't wrap.

## Files in this pack

- `logos/`: wordmark.svg, wordmark-reversed.svg, logo-square.svg
- `fonts/`: InterTight.ttf, Inter.ttf, JetBrainsMono.ttf
- `images/`:
  - Logos: logo-light, logo-dark
  - Substack site headers: substack-site-header-light / dark (1456×220)
  - Six Substack post header examples, plus the metrics.md Deep Dive
  - Five LinkedIn post types
  - Three cheat sheets
