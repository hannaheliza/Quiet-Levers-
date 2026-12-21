"""Build inputs/substack-stats/ql-conversions.xlsx from the daily log + item tags.

    python -I tools/py/build_conversions.py        (run from quiet-levers/)

Regenerated from scratch every run, so don't edit the workbook by hand: tags and
forecast overrides live in inputs/substack-stats/item-tags.csv.

Forecast method (honest, out-of-sample):
  For each item, look only at items of the same kind (Note vs post) posted at least
  MATURE_DAYS before it. Forecast = shrunk average of its group:
      (sum of capped subs in group + K * average of all prior items) / (n in group + K)
  where the group is the archetype (Notes) or the series (posts), and subs are capped at
  CAP so one viral Note doesn't set every forecast. So the forecast for a Note posted on
  Oct 1 only uses what was known by Sep 24. Same formula as the "Forecast model" tab,
  which shows today's model for the next Note or post.
  A value in item-tags.csv `forecast_subs` overrides the model (e.g. a forecast set at
  planning time) and is labelled "Set at planning".
"""
import csv, datetime as dt, glob, json, os, sys, tempfile
from collections import defaultdict
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill, Border, Side
from openpyxl.utils import get_column_letter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
STATS = os.path.join(ROOT, "inputs", "substack-stats")
OUT = os.path.join(STATS, "ql-conversions.xlsx")
CAP, K_NOTE, K_POST, MATURE_DAYS = 10, 5, 3, 7

ARCH = {
    "GR": ("Great-read endorsement", "CONVERT"), "C1": ("C1 Build in public", "CONVERT"),
    "C2": ("C2 Save-this list", "CONVERT"), "TIP": ("Tip / how-to", "CONVERT"),
    "SI": ("Sharp insight / one-liner", "REACH"), "R1": ("R1 Milestone", "REACH"),
    "R2": ("R2 Call for your people", "REACH"), "R3": ("R3 Relatable", "REACH"),
    "R4": ("R4 Joke / image", "REACH"), "R5": ("R5 Confession", "REACH"),
    "T1": ("T1 React-now (news)", "REACH"), "CV": ("Conversation (question)", "REPLIES"),
    "EV": ("Event / webinar", "CONVERT"), "PP": ("Post promo", "CONVERT"),
    "RS": ("Plain restack", "REACH"), "CM": ("Reply / comment", "REACH"),
    "FT": ("Feature try-out / demo", "REACH"),  # added 2026-11-27: split out of T1
    "POST": ("Article", "CONVERT"),
}

# ---------- load ----------
snaps = sorted(glob.glob(os.path.join(STATS, "daily", "*.json")))
if not snaps:
    sys.exit("no snapshots in inputs/substack-stats/daily/ - run tools/substack-snapshot.mjs first")
latest = json.load(open(snaps[-1], encoding="utf-8"))
today = dt.date.fromisoformat(latest["date"])

def snap_on_or_before(day):
    best = None
    for p in snaps:
        d = dt.date.fromisoformat(os.path.basename(p)[:10])
        if d <= day: best = p
    return json.load(open(best, encoding="utf-8")) if best else None

week_ago = snap_on_or_before(today - dt.timedelta(days=7))
week_ago_subs = {i["id"]: i["subs"] for i in week_ago["items"]} if week_ago and week_ago["date"] != latest["date"] else None

tags = {}
tag_path = os.path.join(STATS, "item-tags.csv")
if os.path.exists(tag_path):
    with open(tag_path, encoding="utf-8-sig") as f:
        tags = {r["item_id"]: r for r in csv.DictReader(f)}

items = []
for i in latest["items"]:
    t = tags.get(i["id"], {})
    code = t.get("archetype") or ""
    kind = "post" if i["id"].startswith("p-") else "note"
    posted = dt.date.fromisoformat(i["posted"]) if i.get("posted") else None
    group = (t.get("series") or "Unassigned") if kind == "post" else (code or "UNTAGGED")
    items.append({**i, "kind": kind, "code": code, "group": group,
                  "arch": ARCH.get(code, ("Untagged", ""))[0] if kind == "note" else (t.get("series") or "Unassigned"),
                  "job": ARCH.get(code, ("", ""))[1], "lane": t.get("lane", ""), "posted_d": posted,
                  "override": t.get("forecast_subs") or "", "override_on": t.get("forecast_set_on") or "",
                  "new7": (i["subs"] - week_ago_subs.get(i["id"], 0)) if week_ago_subs is not None else None})

# ---------- forecast ----------
def model(pool, k):
    """pool: list of items already mature. Returns (prior, {group: stats})."""
    capped = [min(x["subs"], CAP) for x in pool]
    prior = sum(capped) / len(capped) if capped else None
    g = defaultdict(list)
    for x in pool: g[x["group"]].append(x)
    stats = {}
    for name, xs in g.items():
        c = [min(x["subs"], CAP) for x in xs]
        fc = (sum(c) + k * prior) / (len(c) + k) if prior is not None else None
        stats[name] = {"n": len(xs), "hits": sum(1 for x in xs if x["subs"] > 0), "total": sum(x["subs"] for x in xs),
                       "mean": sum(x["subs"] for x in xs) / len(xs), "capped_mean": sum(c) / len(c), "forecast": fc}
    return prior, stats

def forecast_for(item, as_of):
    k = K_POST if item["kind"] == "post" else K_NOTE
    pool = [x for x in items if x["kind"] == item["kind"] and x["posted_d"] and x is not item
            and x["posted_d"] <= as_of - dt.timedelta(days=MATURE_DAYS)]
    prior, stats = model(pool, k)
    if prior is None: return None, 0
    s = stats.get(item["group"])
    return (s["forecast"] if s else prior), (s["n"] if s else 0)

for x in items:
    if x["override"] not in ("", None):
        x["forecast"], x["basis"] = float(x["override"]), f"Set at planning {x['override_on']}".strip()
    elif x["posted_d"]:
        fc, n = forecast_for(x, x["posted_d"])
        x["forecast"] = fc
        x["basis"] = "No history yet" if fc is None else (f"Model as of posting ({n} similar)" if n else "Model as of posting (no similar yet: overall avg)")
    else:
        x["forecast"], x["basis"] = None, "No posted date"
    x["variance"] = (x["subs"] - x["forecast"]) if x["forecast"] is not None else None
    x["young"] = bool(x["posted_d"] and (today - x["posted_d"]).days < MATURE_DAYS)

mature = lambda kind: [x for x in items if x["kind"] == kind and x["posted_d"] and (today - x["posted_d"]).days >= MATURE_DAYS]
note_prior, note_model = model(mature("note"), K_NOTE)
post_prior, post_model = model(mature("post"), K_POST)

# ---------- workbook ----------
wb = Workbook()
INK, MUTED, LINE, HEAD, GOOD, BAD, SOFT = "1F2937", "6B7280", "D1D5DB", "F3F4F6", "1E7B4F", "B42318", "FAFAF9"
hfont, bfont = Font(bold=True, color=INK), Font(color=INK)
thin = Border(bottom=Side(style="thin", color=LINE))
def title(ws, text, sub):
    ws["A1"] = text; ws["A1"].font = Font(bold=True, size=16, color=INK)
    ws["A2"] = sub; ws["A2"].font = Font(italic=True, color=MUTED)
def table(ws, r0, headers, rows, widths=None, fmts=None):
    for j, h in enumerate(headers, 1):
        c = ws.cell(r0, j, h); c.font = hfont; c.fill = PatternFill("solid", fgColor=HEAD); c.border = thin
        c.alignment = Alignment(wrap_text=True, vertical="bottom")
    for i, row in enumerate(rows, r0 + 1):
        for j, v in enumerate(row, 1):
            c = ws.cell(i, j, v); c.font = bfont
            if fmts and fmts.get(j): c.number_format = fmts[j]
    if widths:
        for j, w in enumerate(widths, 1): ws.column_dimensions[get_column_letter(j)].width = w
    return r0 + len(rows)
def color_variance(ws, col, r1, r2):
    for r in range(r1, r2 + 1):
        c = ws.cell(r, col)
        if isinstance(c.value, (int, float)):
            c.font = Font(color=GOOD if c.value > 0.05 else BAD if c.value < -0.05 else MUTED)

pub = latest["publication"]
F1, F0, PCT = "0.0", "0", "0.0%"

# Dashboard
ws = wb.active; ws.title = "Dashboard"
title(ws, "Quiet Levers: conversions vs forecast", f"Snapshot {latest['date']} · rebuilt daily from Substack · forecasts use only what was known before each item was posted")
kpis = [("All subscribers (all sources)", pub["subscribers_all_sources"]), ("Email subscribers", pub["email_subscribers"]),
        ("Paid subscribers", pub["paid_subscribers"]), ("Profile followers", pub["followers"]),
        ("Subscribers credited to Notes", sum(x["subs"] for x in items if x["kind"] == "note")),
        ("Signups credited to posts", sum(x["subs"] for x in items if x["kind"] == "post"))]
table(ws, 4, ["Headline", "Value"], kpis)

r = 12
ws.cell(r, 1, "By week posted: actual vs forecast").font = Font(bold=True, size=12, color=INK)
weeks = defaultdict(lambda: {"n": 0, "act": 0, "fc": 0.0, "notes": 0, "posts": 0, "young": False})
for x in items:
    if not x["posted_d"] or x["forecast"] is None: continue
    wk = x["posted_d"] - dt.timedelta(days=x["posted_d"].weekday())
    w = weeks[wk]; w["n"] += 1; w["act"] += x["subs"]; w["fc"] += x["forecast"]
    w["notes" if x["kind"] == "note" else "posts"] += 1; w["young"] |= x["young"]
wrows = [[wk.isoformat(), w["notes"], w["posts"], w["act"], round(w["fc"], 1), round(w["act"] - w["fc"], 1),
          (w["act"] / w["fc"]) if w["fc"] else None, "Still maturing" if w["young"] else ""]
         for wk, w in sorted(weeks.items(), reverse=True)]
end = table(ws, r + 1, ["Week of (Mon)", "Notes", "Posts", "Actual subs", "Forecast subs", "Actual − forecast", "Actual ÷ forecast", ""],
            wrows, [34, 10, 10, 13, 14, 16, 16, 16], {5: F1, 6: F1, 7: PCT})
color_variance(ws, 6, r + 2, end)

r = end + 3
ws.cell(r, 1, "Top 10 converters (all time)").font = Font(bold=True, size=12, color=INK)
top = sorted(items, key=lambda x: -x["subs"])[:10]
end = table(ws, r + 1, ["Item", "Type", "Posted", "Subs", "Forecast", "Actual − forecast"],
            [[(x.get("text") or "")[:90], x["arch"], x["posted_d"], x["subs"], x["forecast"], x["variance"]] for x in top],
            None, {3: "yyyy-mm-dd", 5: F1, 6: F1})
color_variance(ws, 6, r + 2, end)
ws.freeze_panes = "A4"

# Notes
ws = wb.create_sheet("Notes")
title(ws, "Every Note and reply", "Subs = subscribers Substack credits to the Note, all time. Forecast = what the model would have said on the day it was posted.")
nrows = []
for x in sorted([x for x in items if x["kind"] == "note"], key=lambda x: (x["posted_d"] or dt.date.min), reverse=True):
    nrows.append([x["id"], x["posted_d"], x["arch"], x["job"], x["lane"], (x.get("text") or "")[:300], x.get("likes"), x.get("restacks"),
                  x.get("replies"), x["subs"], x["forecast"], x["variance"], x["new7"], x["basis"] + (" · still maturing" if x["young"] else ""), x.get("url")])
end = table(ws, 4, ["ID", "Posted", "Format (archetype)", "Job", "Lane", "Text", "Likes", "Restacks", "Replies", "Subs (actual)",
                    "Forecast", "Actual − forecast", "New subs last 7d", "Forecast basis", "URL"], nrows,
            [14, 11, 24, 10, 6, 60, 7, 9, 8, 10, 10, 12, 11, 34, 18], {2: "yyyy-mm-dd", 11: F1, 12: F1})
color_variance(ws, 12, 5, end)
ws.freeze_panes = "C5"; ws.auto_filter.ref = f"A4:O{end}"

# Posts
ws = wb.create_sheet("Posts")
title(ws, "Every post", "Subs = Substack's post signups (lifetime). 'Via Notes' = subscribers credited to the post appearing in the Notes feed.")
prow = []
for x in sorted([x for x in items if x["kind"] == "post"], key=lambda x: (x["posted_d"] or dt.date.min), reverse=True):
    prow.append([x["id"], x["posted_d"], x.get("text"), x["arch"], x.get("views"), x.get("opens"), x.get("open_rate"), x.get("likes"),
                 x.get("comments"), x.get("shares"), x["subs"], x.get("subs_via_notes"), x.get("paid_subscribes"), x["forecast"], x["variance"], x["new7"],
                 x["basis"] + (" · still maturing" if x["young"] else ""), x.get("url")])
end = table(ws, 4, ["ID", "Posted", "Title", "Series", "Views", "Opens", "Open rate", "Likes", "Comments", "Shares", "Subs (signups)",
                    "Via Notes", "Paid", "Forecast", "Actual − forecast", "New subs last 7d", "Forecast basis", "URL"], prow,
            [14, 11, 50, 22, 8, 8, 9, 7, 9, 8, 10, 9, 6, 10, 12, 11, 34, 18], {2: "yyyy-mm-dd", 7: PCT, 14: F1, 15: F1})
color_variance(ws, 15, 5, end)
ws.freeze_panes = "D5"; ws.auto_filter.ref = f"A4:R{end}"

# Forecast model
ws = wb.create_sheet("Forecast model")
title(ws, "What the next Note or post should bring (today's model)",
      f"Items at least {MATURE_DAYS} days old. Subs capped at {CAP} per item before averaging, then shrunk toward the overall average (K={K_NOTE} Notes, K={K_POST} posts).")
def conf(n): return "Low (n<5)" if n < 5 else "Medium" if n < 15 else "OK"
mrows = sorted([[ARCH.get(g, (g, ""))[0], ARCH.get(g, ("", ""))[1], s["n"], s["hits"], s["hits"] / s["n"], s["total"], s["mean"], s["capped_mean"], s["forecast"], conf(s["n"])]
                for g, s in note_model.items()], key=lambda r: -(r[8] or 0))
end = table(ws, 4, ["Note format", "Job", "Notes", "Brought ≥1 sub", "Hit rate", "Total subs", "Avg subs", f"Avg (capped at {CAP})", "Forecast per Note", "Confidence"],
            mrows, [30, 10, 8, 12, 9, 10, 9, 13, 14, 12], {5: PCT, 7: "0.00", 8: "0.00", 9: "0.00"})
ws.cell(end + 1, 1, f"All Notes (prior)").font = hfont; ws.cell(end + 1, 9, note_prior).number_format = "0.00"
r = end + 4
ws.cell(r - 1, 1, "Posts by series").font = Font(bold=True, size=12, color=INK)
prow = sorted([[g, "", s["n"], s["hits"], s["hits"] / s["n"], s["total"], s["mean"], s["capped_mean"], s["forecast"], conf(s["n"])]
               for g, s in post_model.items()], key=lambda r: -(r[8] or 0))
end = table(ws, r, ["Post series", "", "Posts", "Brought ≥1 sub", "Hit rate", "Total signups", "Avg", f"Avg (capped at {CAP})", "Forecast per post", "Confidence"],
            prow, None, {5: PCT, 7: "0.00", 8: "0.00", 9: "0.00"})
ws.cell(end + 1, 1, "All posts (prior)").font = hfont; ws.cell(end + 1, 9, post_prior).number_format = "0.00"

# Sources
ws = wb.create_sheet("Sources")
title(ws, "Where subscribers come from (all time)", "Substack's own attribution. Each subscriber is credited to one source.")
table(ws, 4, ["Source", "Subscribers", "Traffic"], [[s["source"], s["subs"], s["traffic"]] for s in latest["sources"]], [48, 12, 10])

# Daily totals
ws = wb.create_sheet("Daily totals")
title(ws, "Growth by day", "One row per snapshot.")
drows = []
for p in snaps:
    s = json.load(open(p, encoding="utf-8"))["publication"]
    drows.append([os.path.basename(p)[:10], s["subscribers_all_sources"], s["email_subscribers"], s["paid_subscribers"], s["followers"]])
table(ws, 4, ["Date", "All subscribers", "Email", "Paid", "Followers"], drows, [12, 15, 10, 8, 10])

# About
ws = wb.create_sheet("About")
about = [
    "How this workbook works",
    "",
    "• Rebuilt every morning at 7:00 by Windows Task Scheduler (task 'Quiet Levers Substack snapshot'). Don't edit it by hand: changes are overwritten.",
    "• Data: tools/substack-snapshot.mjs reads Substack (read-only) into inputs/substack-stats/daily/ and daily-log.csv.",
    "• Tags (format, lane, series) and planning forecasts live in inputs/substack-stats/item-tags.csv. ql-feed-notes Step 0 tags new items weekly.",
    "• Untagged items are forecast with the overall average until they're tagged.",
    "• Forecasts are out-of-sample: each one uses only items posted at least 7 days before it.",
    "• 'Still maturing' = posted under 7 days ago. Most Note conversions land in the first week, so judge those later.",
    "• Small numbers: at ~220 subscribers, one viral Note moves everything. Treat formats with n<5 as hunches.",
    "• If the data stops updating, check inputs/substack-stats/COOKIE-EXPIRED.txt: the Substack login cookie needs re-pasting into .env.",
]
for i, line in enumerate(about, 1):
    ws.cell(i, 1, line).font = Font(bold=(i == 1), size=14 if i == 1 else 11, color=INK)
ws.column_dimensions["A"].width = 140

for s in wb.worksheets:
    s.sheet_view.showGridLines = False

fd, tmp = tempfile.mkstemp(suffix=".xlsx", dir=STATS); os.close(fd)
wb.save(tmp)
try:
    os.replace(tmp, OUT)
except PermissionError:
    os.remove(tmp)
    sys.exit("ql-conversions.xlsx is open in Excel, so it wasn't updated. Close it and re-run (or wait for tomorrow's run).")
print(f"built {os.path.relpath(OUT, ROOT)}: {sum(1 for x in items if x['kind']=='note')} Notes, {sum(1 for x in items if x['kind']=='post')} posts, snapshot {latest['date']}")
