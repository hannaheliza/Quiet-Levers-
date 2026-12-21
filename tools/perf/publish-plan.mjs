// publish-plan.mjs: which dashboard datasets changed since they were last uploaded.
//
//   node tools/perf/publish-plan.mjs                 prints a JSON list of datasets to publish
//   node tools/perf/publish-plan.mjs --record '<json>'  saves what was published
//
// The morning run calls this after build-datasets.mjs. For each listed dataset it uploads the
// file with upload_asset, points datasets/<id> at the new /_blob/ url with db_write, then deletes
// old_asset_id with delete_asset, and finally records [{dataset, asset_id, rows_sha}, ...].
// State lives in tools/perf/dashboard.json. Local files only; no network.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const STATE = path.join(ROOT, "tools", "perf", "dashboard.json");
const MAN = path.join(ROOT, "outputs", "dashboard", "data", "_manifest.json");
const state = JSON.parse(fs.readFileSync(STATE, "utf8"));
const i = process.argv.indexOf("--record");
if (i > -1) {
  const done = JSON.parse(process.argv[i + 1]);
  for (const d of done) state.datasets[d.dataset] = { asset_id: d.asset_id, rows_sha: d.rows_sha, published: new Date().toISOString() };
  fs.writeFileSync(STATE, JSON.stringify(state, null, 1));
  console.log(`recorded ${done.length}`);
} else {
  const man = JSON.parse(fs.readFileSync(MAN, "utf8"));
  const plan = Object.entries(man)
    .filter(([id, m]) => !state.datasets[id] || state.datasets[id].rows_sha !== m.rows_sha)
    .map(([id, m]) => ({ dataset: id, path: path.join(ROOT, m.file), name: `${id}.json`, rows: m.rows, rows_sha: m.rows_sha, old_asset_id: state.datasets[id]?.asset_id || null }));
  console.log(JSON.stringify({ slug: state.slug, plan }, null, 1));
}
