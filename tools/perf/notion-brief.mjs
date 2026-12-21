// notion-brief.mjs: builds the Notion page for one morning briefing.
//
//   node tools/perf/notion-brief.mjs [YYYY-MM-DD]
//
// Reads outputs/briefings/<day>.md and outputs/briefings/hot-topics.json, writes
// outputs/briefings/<day>.notion.md and prints {title, parent_page_id, content_path} as JSON.
// The morning run passes that file's text, unchanged, to notion-create-pages as a child page of
// "Morning briefs" (Quiet levers in Notion). Nothing here calls Notion.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const dir = path.join(root, "outputs", "briefings");
const PARENT = "438cd26c-8c4e-8119-80f2-e2143a8a114f"; // Morning briefs
const DASHBOARD = "https://claude.ai/artifact/U8aWSJ5hHu8mSWGBotoaer";

const day = process.argv[2] || new Date().toLocaleDateString("en-CA");
if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) throw new Error(`bad day ${day}`);
const [y, m, d] = day.split("-").map(Number);
const date = new Date(y, m - 1, d);
const title = `${date.toLocaleDateString("en-US", { weekday: "short" })} ${d} ${date.toLocaleDateString("en-US", { month: "short" })} ${y}`;

const mdPath = path.join(dir, `${day}.md`);
if (!fs.existsSync(mdPath)) throw new Error(`no briefing at ${mdPath}`);
const body = fs.readFileSync(mdPath, "utf8").replace(/^﻿/, "").replace(/^# .*\r?\n+/, "").trim();

const FORMATS = {
  F1: "Build and give away", F2: "Release explainer", F3: "Pain hook + release", F4: "Exec news with numbers",
  F5: "Two news items, one question", F6: "Tested on a real task", F7: "Stat + controls list", F8: "Comment magnet",
  F9: "Ask-this list", F10: "Context + worked example",
  N1: "Reaction to a rising article", N2: "One-liner", N3: "Save-this list", N4: "Build story", N5: "Hot take",
  N6: "Promo of own post", N7: "Personal", N8: "Question",
};
const cell = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();
const week = (iso) => {
  if (!iso) return "";
  const [a, b, c] = iso.split("-").map(Number);
  return new Date(a, b - 1, c).toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

let table = "";
const hotPath = path.join(dir, "hot-topics.json");
if (fs.existsSync(hotPath)) {
  const raw = JSON.parse(fs.readFileSync(hotPath, "utf8"));
  const rows = (Array.isArray(raw) ? raw : raw.rows || raw.topics || raw.items || [])
    .filter((r) => !["dropped", "used"].includes(r.status))
    .sort((a, b) => (b.heat ?? 0) - (a.heat ?? 0) || String(a.target_week).localeCompare(String(b.target_week)));
  if (rows.length) {
    table = [
      "## Hot topics for the next two weeks",
      "",
      "| Heat | Topic | Where | Format | Week of | Angle |",
      "| --- | --- | --- | --- | --- | --- |",
      ...rows.map((r) => `| ${cell(r.heat)} | ${cell(r.topic)} | ${cell(r.bucket ? `${r.platform}, ${r.bucket}` : r.platform)} | ${cell(FORMATS[r.format] ? `${r.format} ${FORMATS[r.format]}` : r.format)} | ${cell(week(r.target_week))} | ${cell(r.angle)} |`),
    ].join("\n");
  }
}

const content = [body, table, `Charts, the 20-creator benchmark and the sources for each topic: [performance dashboard](${DASHBOARD}).`]
  .filter(Boolean)
  .join("\n\n")
  // Notion reads $…$ as inline math: escape every bare dollar sign.
  .replace(/(?<!\\)\$/g, "\\$") + "\n";
const out = path.join(dir, `${day}.notion.md`);
fs.writeFileSync(out, content, "utf8");
console.log(JSON.stringify({ title, parent_page_id: PARENT, content_path: out, chars: content.length }, null, 1));
