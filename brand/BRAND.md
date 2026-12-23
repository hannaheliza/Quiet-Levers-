# Quiet Levers brand: handoff for Claude Code

Use this file as the single source of truth when making any Quiet Levers visual: Substack headers, LinkedIn graphics, cheat sheets and logos. The reference images in `images/` show the finished look. Match them.

## Brand in one line

Ink and coral on stone or white, with lilac as the highlighter and sky as the light accent on white layouts. It should look modern, senior and editorial, like a premium publication run by someone who builds things. It should not look like a fintech app or a design agency. The brand is **light-led**. The classic layouts sit on stone. The **Lanes** and **Blueprint** layouts sit on white with sky (see **White layouts with sky** below), and can switch to one of two alternative palettes, **Mono** or **Cobalt**. Full-dark pieces are an occasional statement.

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
| stone (surface) | `#E9E3D8` | Ground for the classic layouts, Substack headers and the logo |
| paper (surface-raised) | `#F6F2EA` | Cards, callouts, card frames |
| white | `#FFFFFF` | Panels inside cards and cheat sheets; the ground for the Lanes and Blueprint layouts |
| sky | `#CFE0EE` | **Light accent on white layouts**: the key block (such as the reviewer), header strips. Text on it is ink |
| sky-wash | `#EEF4F9` | Lanes, source chips and soft fills on white |
| sky-line | `#CAD9E6` | 1px borders and dividers on white layouts; grid dots are `#C9D7E5` |
| ink | `#141414` | Headlines, text, wordmark, number squares, terminal panels |
| ink-muted | `#5A554D` | Captions, metadata, series labels |
| dark ground (surface-inverse) | `#1F1E1C` (panel `#2A2926`) | Dark pieces; text on it is stone |
| coral | `#E8643A` | Signature accent: the square mark, the #1 item, one tag or block per graphic. **Fill only** |
| coral-text | `#A33A16` | Coral-family text (links, code headings) where the text must be readable |
| lilac | `#DCD0F5` | **Main highlighter**: key phrase in a headline, callouts, tags, second chart series |
| highlight-yellow | `#E9FF4D` | **Rare highlighter**: at most one phrase per graphic, in about 1 piece in 3 |
| hairline | `#CFC7B8` | 1px rules and card borders on stone |

### Highlight rules
1. Lilac is the default highlight for the key word or phrase of a headline.
2. Yellow is the exception. Use it for the one copy-paste line or rule that matters most.
3. Use one highlight per headline, and never lilac and yellow in the same headline.
4. Highlights are flat rectangular bars with a little horizontal padding (about 8px). No rounded pills and no marker scribbles. Keep a highlighted phrase on one line (`white-space: nowrap`), and keep the period tight against the bar.
5. Text on lilac or yellow is always ink.
6. The Mono palette is the one exception: its highlight is an ink bar with white text.

## White layouts with sky

Added 2026-12-23. These are two lighter layouts for LinkedIn org charts, team structures and system diagrams, alongside the classic stone look. Both use a white ground and swap lilac for **sky** in blocks and fills. Ink, coral and yellow work the same as everywhere else. Templates (1080×1350) are `brand/templates/lanes.html` and `brand/templates/blueprint.html`. They load the fonts from `brand/handoff-extracted/quiet-levers-brand/fonts/`, and every colour is a CSS variable, so a palette swap is a few lines.

**Lanes:** one column per role. Friendlier, and good when each column has its own stack of work.
- **Top strip:** two blocks side by side with an ink arrow between them, both with 6px corners. The person (or owner) is an ink block with white text and a coral letter square. The key agent is a sky block with an ink letter square.
- **Source strip:** a full-width strip between 1.5px ink rules, holding a spaced-caps label, mono chips on sky-wash and an ink "READ ONLY" tag on the right.
- **Lanes:** equal-height sky-wash columns with 6px corners, each holding the following, top to bottom:
  - the header: an ink letter square, the name in Inter Tight 800 at 28px, a muted description, and a sky-line divider
  - the workflows as ink bars
  - a dashed muted line down to the skills, which sit at the bottom of the lane as white cards
  - The skills sit at the bottom on purpose, so they read as the foundation.
- **Closing line:** Inter Tight 800 at 50px, up to three lines, with the yellow highlight on the last line.

**Blueprint:** a technical system diagram. Use it for posts aimed at people building with Claude Code.
- **Ground:** white with a dot grid (1.5px dots in `#C9D7E5` every 27px), drawn as an SVG pattern, not a gradient.
- **Nodes:** white boxes with a 2px ink border and square corners, each with a mono header strip (role on the left, type on the right) above an Inter Tight name and a muted description.
  - The person's strip is ink with white text and a coral square.
  - The key agent's strip is sky.
  - Every other strip is white with a small ink square.
- **Connectors:** 2px ink org lines. The source box uses a 2px dashed ink border, and the lines leaving it are dashed.
- **Spec cards:** white with a 1px sky-line border, holding:
  - mono `workflows/` and `skills/` labels
  - workflows as ink bars
  - skills as a folder tree (`├─` / `└─` in mono, item text in Inter, so long names can wrap)
- **Closing line:** Inter Tight 800 at 37px, two lines, with the yellow highlight on the second.

**Rules for both:**
- Sky is for blocks, lanes, strips and chips, never a full ground. Text on sky is always ink.
- Coral stays limited to the person's square and the one agent tag.
- These layouts carry their own edge inside LinkedIn's white post card: Lanes has the ink block and the sky lanes, and Blueprint has the dot grid. Don't add a frame.
- The yellow highlight stays the single most important line. Headline highlights in other pieces stay lilac.
- Sky was chosen over lilac, sage, peach and grey because it is coral's complement, so the coral marks stand out most against it.

## Alternative palettes: Mono and Cobalt

Added 2026-12-23. Sky is the default for the white layouts. Mono and Cobalt are alternatives for the same layouts (Lanes, Blueprint and other white-ground graphics). Only the colours change: the layout, Inter Tight, Inter, JetBrains Mono, the coral square and the white ground stay the same. Use one palette per graphic and never mix two.

**Mono:** black, white and greys, and coral is the only colour. Use it for editorial or statement posts where the words carry the graphic. It can look stark, so it needs a strong headline.

| Token | Hex | Use |
|---|---|---|
| ink | `#141414` | Text, blocks, bars |
| ink-muted | `#5F5F5B` | Captions, descriptions |
| grey | `#E6E6E3` | The one key block, header strips |
| grey-wash | `#F5F5F4` | Lanes, chips |
| grey-line | `#DEDEDA` | Borders and dividers; grid dots `#D6D6D3` |
| highlight | `#141414` | An ink bar with **white** text (Highlight rule 6) |

**Cobalt:** one electric-blue block per graphic, with everything else ink on white. It is the loudest palette in a feed, so use it for a launch, an announcement or a post that has to stand out, about one graphic in five at most. It sits closest to the fintech-app look the brand avoids, so keep cobalt to the one block.

| Token | Hex | Use |
|---|---|---|
| ink | `#121826` | Text, blocks, bars |
| ink-muted | `#576079` | Captions, descriptions |
| cobalt | `#2F4CF0` | The one key block or header strip. Text on it is **white**. Tags on it are white with cobalt text, never coral |
| cobalt-wash | `#EFF2FF` | Lanes, chips |
| cobalt-line | `#D6DCFB` | Borders and dividers; grid dots `#D3D9FB` |
| highlight | `#E9FF4D` | Yellow, as usual |

**Swapping the palette in a template:** add these lines at the end of the template's `<style>`. The variable names come from the sky default (`--sky` is the key-block colour, and `--yellow` is the highlight).

```css
/* Mono */
:root{--muted:#5F5F5B;--sky:#E6E6E3;--wash:#F5F5F4;--line:#DEDEDA;--yellow:#141414;}
.hl{color:#FFFFFF;}

/* Cobalt */
:root{--ink:#121826;--muted:#576079;--sky:#2F4CF0;--wash:#EFF2FF;--line:#D6DCFB;}
/* Lanes: white text and tags on the cobalt block */
.blk.rev{color:#FFFFFF;} .blk.rev p{color:rgba(255,255,255,.86);}
.blk.rev .sq{background:#FFFFFF;color:#2F4CF0;} .blk.rev .tag.a{background:#FFFFFF;color:#2F4CF0;}
/* Blueprint: white text on the cobalt strip */
.rev .nh{color:#FFFFFF;} .rev .nh i.k{background:#FFFFFF;}
```

For Blueprint, also change the dot colour in the `background-image` SVG (`fill='%23C9D7E5'`) to the palette's grid-dot hex.

**Considered and not adopted (2026-12-23):** Ledger (navy with steel tints and a butter highlight) and Forest (deep green with sage and a peach highlight).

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

- **Layouts:** the five classic types below sit on stone. For org charts, team structures and system diagrams, use **Lanes** or **Blueprint** on white with sky (see **White layouts with sky**).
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
- Use at most one highlight per headline, and never coral text on any ground. Coral is fill only.
- Grounds are stone, white or dark. Sky, grey, cobalt, their washes and lilac are fills for blocks, never a full ground.
- **No employer data, names, logos or real numbers in any public material.**

## How to build

1. Write each graphic as one self-contained HTML file at the exact pixel size, with fonts loaded via `@font-face` from `fonts/`.
2. Render it to PNG with Playwright (Chromium) at `device_scale_factor=2`, using a viewport equal to the graphic size. Playwright isn't installed on this machine. Headless Chrome does the same job with `--headless=new --window-size=1080,1350 --force-device-scale-factor=2 --screenshot=...`.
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
