---
name: "brand-video-cut"
description: "Cut Hannah's screen recordings into a polished ≤10s branded video (single or side-by-side) with a thumbnail opener, for Quiet Levers or a neutral feature brand."
---

# Brand video cut

Turns one or more uploaded screen recordings (.mp4) into a short, professional promo clip for her newsletter or socials. Not for making videos from scratch.

## Defaults (Hannah's standing choices)
- Max 10 seconds. Silent, but with a silent AAC track (some uploaders reject video-only files).
- Opens on the thumbnail (held ~0.7s, then a 0.3s crossfade), because Substack/LinkedIn use the first frame. Also embed the thumbnail as cover art and deliver it as a separate PNG.
- For comparisons/races the thumbnail is a TEASER: never show the result on the first screen. Use early frames, a question subline ("Which one costs more?"), and "FINAL COST: ?" chips. Reveal results only at the end.
- No green end card unless she asks for one.
- No footer tagline text (just a thin rule).
- Font: Geist (headlines) + Geist Mono (labels, slash-command chips). She dislikes the Fraunces serif ("looks like AI").
- Slash commands (/tokens, /fguard) go in a lilac mono chip, not in the headline font.
- Encode H.264 High, yuv420p, -movflags +faststart. Never ship yuv444p (won't play in QuickTime/Windows/phones). Verify with ffprobe.

## Brands
- **Quiet Levers**: eyebrow "QUIET LEVERS · <TOPIC>" with a neon-yellow dot. Palette: ground #F5F0E8, ink #1A3D2B, ink_soft #4A6455, ink_faint #7C8F84, rule #D5CBB7, lilac #C0ADE8 (card shadow + chips), volt #C8D400 (dot).
- **Neutral / feature brand** (e.g. "Claude Code Mods for Finance"): same palette and layout, but NO mention of Quiet Levers anywhere — eyebrow, end card, footer, AND inside the footage (her Windows user folder is named "Quiet Levers", so crop out any chat/Bash paths).

## Workflow
1. `ffprobe` each upload (duration, size). Check for duplicate uploads with `md5sum`.
2. Make timestamped contact sheets (`fps=N/dur, drawtext %{pts\:hms}, tile`) and read them to learn the story. Then sample the key region second-by-second to pin exact moments (when a pane opens, when a number changes, the final value). Make sure the final frame is clean (no dropdowns/popovers covering it) and the numbers are final.
3. Pick 3–4 beats. Crop each to the readable region (UI panes, not the whole screen): aim for ≥1x zoom; screen text gets unreadable below ~0.8x. Keep one crop aspect per card.
4. Write short headlines per beat (≤5 words, period at end). Don't repeat a word the next scene uses. Ask her for the feature's official name if unsure.
5. Canvas: 1080×1080 for single-panel beats; 1920×1080 for side-by-side comparisons (cards are too small side-by-side in a square).
6. Render backgrounds with PIL (eyebrow, headline, card with lilac offset shadow + ink border, rounded mask). Render EACH video segment to its own file, then join with `xfade` — one giant filtergraph with looped inputs + split OOMs the 8GB box.
7. Side-by-side races: compress each run to the same duration (setpts) so both finish together, then hold a final still with result chips (e.g. "$1.17 · 940K TOKENS"). If one recording started mid-run, don't imply a real-time race. Prefer cost/tokens over runtime counters (they keep ticking after the run ends).
8. Look at a frame grid of the output before sending. Deliver the .mp4 + thumbnail PNG with SendUserFile, versioned names (_v2, _v3) on revisions.

## Fonts
```
mkdir -p ~/fonts && cd ~/fonts
curl -sSfLO "https://raw.githubusercontent.com/google/fonts/main/ofl/geist/Geist%5Bwght%5D.ttf"
curl -sSfLO "https://raw.githubusercontent.com/google/fonts/main/ofl/geistmono/GeistMono%5Bwght%5D.ttf"
```
Variable fonts: `f.set_variation_by_axes([weight])`.

## Builder script (side-by-side or N panels)
Save as `brandcut.py`, run `python3 brandcut.py config.json`.

Example config:
```json
{
 "out": "/home/claude/out/quiet_levers_opus_vs_fable.mp4",
 "canvas": [1920, 1080],
 "brand": {"sans": "/home/claude/fonts/Geist%5Bwght%5D.ttf", "mono": "/home/claude/fonts/GeistMono%5Bwght%5D.ttf",
   "ground": "#F5F0E8", "ink": "#1A3D2B", "ink_soft": "#4A6455", "ink_faint": "#7C8F84",
   "rule": "#D5CBB7", "shadow": "#C0ADE8", "chip": "#C0ADE8", "accent": "#C8D400"},
 "eyebrow": "QUIET LEVERS  ·  TOKEN RACE",
 "eyebrow_right": "SAME PROMPT  ·  OCTOBER CLOSE COMMENTARY",
 "headline": "Same prompt. Two models.",
 "subline": "One finance task, run once on each model, with a live cost meter.",
 "thumb_headline": "Opus 5.5 vs Fable 5.2",
 "thumb_subline": "Same finance prompt. Which one costs more?",
 "thumb_seconds": 1.0, "race_seconds": 7.0, "hold_seconds": 1.6,
 "panels": [
  {"src": "/mnt/user-data/uploads/opus.mp4", "start": 0, "end": 133, "crop": [570, 360, 1394, 160],
   "label": "Opus 5.5", "status": "RUNNING", "thumb_info": "FINAL COST: ?", "final": "$1.17  ·  940K TOKENS"},
  {"src": "/mnt/user-data/uploads/fable.mp4", "start": 0, "end": 190, "final_offset": 7, "thumb_time": 18,
   "crop": [570, 360, 1394, 253], "label": "Fable 5.2", "status": "RUNNING", "thumb_info": "FINAL COST: ?",
   "final": "$2.51  ·  878K TOKENS"}
 ]
}
```
(`crop` is [w, h, x, y] in source pixels; `final_offset` = seconds after `end` to grab a clean final frame; `thumb_time` = source second for the teaser frame, default `start`.)

```python
#!/usr/bin/env python3
import json, subprocess, sys, os
from PIL import Image, ImageDraw, ImageFont

cfg = json.load(open(sys.argv[1]))
W, H = cfg["canvas"]; B = cfg["brand"]
WORK = os.path.splitext(cfg["out"])[0] + "_work"; os.makedirs(WORK, exist_ok=True)

def font(path, size, wght):
    f = ImageFont.truetype(path, size)
    try: f.set_variation_by_axes([wght])
    except Exception: pass
    return f

SANS, MONO = B["sans"], B["mono"]
M, GAP, CARD_Y = 90, 60, 300
n = len(cfg["panels"])
cw = (W - 2 * M - GAP * (n - 1)) // n
p0 = cfg["panels"][0]["crop"]
ch = round(cw * p0[1] / p0[0]); ch -= ch % 2; cw -= cw % 2
cards = [(M + i * (cw + GAP), CARD_Y) for i in range(n)]

def chrome(d, headline, subline, final, thumb=False):
    m = font(MONO, 24, 500)
    d.ellipse((M, 78, M + 16, 94), fill=B["accent"], outline=B["ink"], width=2)
    d.text((M + 30, 72), cfg["eyebrow"], font=m, fill=B["ink_soft"])
    if cfg.get("eyebrow_right"):
        t = cfg["eyebrow_right"]; d.text((W - M - d.textlength(t, font=m), 72), t, font=m, fill=B["ink_faint"])
    d.text((M - 2, 118), headline, font=font(SANS, 76, 650), fill=B["ink"])
    if subline: d.text((M, 214), subline, font=font(SANS, 32, 450), fill=B["ink_soft"])
    for (x, y), p in zip(cards, cfg["panels"]):
        d.rounded_rectangle((x + 12, y + 12, x + cw + 12, y + ch + 12), 22, fill=B["shadow"])
        d.rounded_rectangle((x - 3, y - 3, x + cw + 3, y + ch + 3), 24, fill=B["ink"])
        ly = y + ch + 40
        d.text((x, ly), p["label"], font=font(SANS, 44, 650), fill=B["ink"])
        info = p.get("thumb_info", "?") if thumb else (p["final"] if final else p.get("status", ""))
        chip = final or thumb
        if info:
            mf = font(MONO, 26, 600 if chip else 500); tw = d.textlength(info, font=mf)
            if chip:
                d.rounded_rectangle((x + cw - tw - 28, ly + 4, x + cw, ly + 54), 8, fill=B["chip"])
                d.text((x + cw - tw - 14, ly + 13), info, font=mf, fill=B["ink"])
            else:
                d.text((x + cw - tw, ly + 13), info, font=mf, fill=B["ink_faint"])
    d.line((M, H - 70, W - M, H - 70), fill=B["rule"], width=2)

def bg(name, headline, subline, final, thumb=False):
    img = Image.new("RGB", (W, H), B["ground"]); chrome(ImageDraw.Draw(img), headline, subline, final, thumb)
    img.save(f"{WORK}/{name}.png")

bg("race", cfg["headline"], cfg.get("subline"), False)
bg("final", cfg["headline"], cfg.get("subline"), True)
bg("thumb", cfg["thumb_headline"], cfg.get("thumb_subline"), False, thumb=True)
mask = Image.new("L", (cw, ch), 0)
ImageDraw.Draw(mask).rounded_rectangle((0, 0, cw - 1, ch - 1), 20, fill=255)
mask.save(f"{WORK}/mask.png")

def ff(*a): subprocess.run(["ffmpeg", "-v", "error", "-y", *a], check=True)

for i, p in enumerate(cfg["panels"]):
    w, h, x, y = p["crop"]
    vf = f"crop={w}:{h}:{x}:{y},scale={cw}:{ch}:flags=lanczos"
    ff("-ss", str(p["end"] + p.get("final_offset", 0.5)), "-i", p["src"], "-frames:v", "1", "-vf", vf, f"{WORK}/end{i}.png")
    ff("-ss", str(p.get("thumb_time", p["start"])), "-i", p["src"], "-frames:v", "1", "-vf", vf, f"{WORK}/start{i}.png")
for name, pre in (("final", "end"), ("thumb", "start")):
    img = Image.open(f"{WORK}/{name}.png")
    for i, (cx, cy) in enumerate(cards):
        img.paste(Image.open(f"{WORK}/{pre}{i}.png"), (cx, cy), mask)
    img.save(f"{WORK}/{name}_full.png")

R = cfg["race_seconds"]
ins = ["-loop", "1", "-i", f"{WORK}/race.png", "-loop", "1", "-i", f"{WORK}/mask.png"]
fc = [f"[1:v]format=gray,split={n}" + "".join(f"[m{i}]" for i in range(n))]
last = "0:v"
for i, p in enumerate(cfg["panels"]):
    w, h, x, y = p["crop"]; dur = p["end"] - p["start"]
    ins += ["-ss", str(p["start"]), "-t", str(dur), "-i", p["src"]]
    fc.append(f"[{i+2}:v]setpts=(PTS-STARTPTS)*{R/dur:.5f},fps=30,crop={w}:{h}:{x}:{y},"
              f"scale={cw}:{ch}:flags=lanczos,format=rgba,tpad=stop_mode=clone:stop_duration=2[v{i}]")
    fc.append(f"[v{i}][m{i}]alphamerge[k{i}]")
    fc.append(f"[{last}][k{i}]overlay={cards[i][0]}:{cards[i][1]}[o{i}]"); last = f"o{i}"
fc.append(f"[{last}]fps=30,format=yuv420p,setsar=1[out]")
ff(*ins, "-filter_complex", ";".join(fc), "-map", "[out]", "-t", str(R), "-an",
   "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", "-pix_fmt", "yuv420p", f"{WORK}/race.mp4")

T, Hd, X = cfg["thumb_seconds"], cfg["hold_seconds"], 0.3
ff("-loop", "1", "-t", str(T), "-framerate", "30", "-i", f"{WORK}/thumb_full.png",
   "-i", f"{WORK}/race.mp4",
   "-loop", "1", "-t", str(Hd), "-framerate", "30", "-i", f"{WORK}/final_full.png",
   "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo",
   "-filter_complex",
   "[0:v]format=yuv420p,setsar=1,fps=30,settb=AVTB[t];[1:v]settb=AVTB[r];"
   "[2:v]format=yuv420p,setsar=1,fps=30,settb=AVTB[f];"
   f"[t][r]xfade=transition=fade:duration={X}:offset={T-X}[a];"
   f"[a][f]xfade=transition=fade:duration={X}:offset={T+R-2*X},format=yuv420p[v]",
   "-map", "[v]", "-map", "3:a", "-shortest", "-c:v", "libx264", "-preset", "veryfast", "-crf", "16",
   "-pix_fmt", "yuv420p", "-profile:v", "high", "-level", "4.1", "-c:a", "aac", "-b:a", "128k",
   f"{WORK}/joined.mp4")
ff("-i", f"{WORK}/joined.mp4", "-i", f"{WORK}/thumb_full.png", "-map", "0", "-map", "1", "-c", "copy",
   "-c:v:1", "png", "-disposition:v:1", "attached_pic", "-movflags", "+faststart", cfg["out"])
Image.open(f"{WORK}/thumb_full.png").save(os.path.splitext(cfg["out"])[0] + "_thumbnail.png")
print("wrote", cfg["out"])
```

## Sequential (single-panel) cuts
For a walkthrough of one feature (e.g. the Claude Code Mods video): 1080×1080, one card 900×718 at (90, 262), one background PNG per beat with its own headline, each beat rendered to its own segment file (trim → crop → scale → alphamerge mask → overlay on bg), then thumbnail → beats joined with 0.3s fades. Typical beats: 2.0–2.5s each, 4 beats + 1s thumbnail ≈ 9–10s.

## Cover/thumbnail
Build a dedicated cover rather than a raw frame: big headline, optional command chips, and the 1–2 most telling panes (e.g. the token meter and the formula guard side by side). Then put it first in the video and embed it as cover art. For comparisons, keep it a teaser (see Defaults).