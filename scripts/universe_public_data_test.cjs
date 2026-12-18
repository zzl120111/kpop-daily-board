const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {test} = require("node:test");

const root = process.argv[2];
if (!root) throw new Error("Pass the public data repository checkout");
const script = fs.readFileSync(path.join(__dirname,"../universe/public-data.js"), "utf8");
function load(mutate = () => null) {
  const window = {}, seen = [];
  vm.runInNewContext(script, {window, AbortSignal, fetch: async (url) => {
    seen.push(url);
    const name = url.split(/(?:\/main\/|@main\/)/)[1];
    const modified = mutate(name, url);
    if (modified != null) return {ok:true,text:async()=>modified};
    if (!name || name.includes(".enc")) throw Error("Unexpected unpublished data request: " + url);
    return {ok:true, text:async()=>fs.readFileSync(path.join(root,name),"utf8")};
  }});
  return {api:window.KPU_PUBLIC,seen};
}

test("recovers real source-ranked rows, with no generated positions", async () => {
  const {api,seen} = load();
  const m = await api.getManifest();
  const date = m.days.at(-1).date;
  const day = await api.loadDay(date);
  const rows = day.files["melon.json"].rows;
  const original = fs.readFileSync(path.join(root,"observations/archive",date + ".jsonl"),"utf8")
    .trim().split("\n").map(JSON.parse)
    .filter(r=>r.platform_id==="melon" && r.metric==="rank" && (r.status==="verified" || r.status==="provisional"));
  assert.ok(rows.length > 20);
  assert.ok(Object.keys(day.files).length >= 7);
  for (const row of rows) {
    assert.ok(original.some(r=>r.value===row.rank && r.source_url===row.source &&
      r.entity_name===row.title+" — "+row.artist), row.title);
  }
  assert.ok(seen.every(url => !url.includes(".enc")));
});

test("retains public artist members, rank history, and configured generations", async () => {
  const {api} = load();
  const kb = await api.loadKB();
  assert.ok(kb.stats.entities > 400);
  const nmixx = kb.entities.find(e=>e.k==="nmixx");
  assert.ok(nmixx.mem.length >= 6);
  assert.ok(nmixx.songs.length > 0);
  assert.equal(nmixx.g, "四代");
  assert.equal(kb.alias["엔믹스"], "nmixx");
  assert.ok(kb.generations.includes("五代"));
  assert.equal(kb.entities.find(e=>e.k==="a2o").g, "");
});

test("parse error on GitHub retries through the public CDN", async () => {
  const {api,seen} = load((name,url)=>name==="observations/index.json" &&
    url.startsWith("https://raw.") ? "<html>temporary error</html>" : null);
  assert.ok((await api.getManifest()).days.length);
  assert.ok(seen[1].startsWith("https://cdn."));
});
