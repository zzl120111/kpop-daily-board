const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

const script = fs.readFileSync(path.join(__dirname, "../v2/assets/app.js"),"utf8");
const context = vm.createContext({});
const from = script.indexOf("function entityKind");
const to = script.indexOf("function entityField", from);
assert.ok(from >= 0 && to > from);
vm.runInContext(script.slice(from, to),context);
const build = db => context.buildEncyclopedia(db);
const names = entity => Array.from(entity.songs, r => r.t);

test("V does not inherit IVE songs or a matching title alias", () => {
 const results = build({prof:{V:{name:"V",type:"solo"},IVE:{name:"IVE",type:"group"}},
  songs:{s:{a:{t:"IVE song",ar:["IVE"]},b:{t:"V song",ar:["V"]},c:{t:"Title alias only",ar:["Other"],al:["V"]}}}});
 assert.deepEqual(names(results.find(e=>e.name==="V")),["V song"]);
 assert.deepEqual(names(results.find(e=>e.name==="IVE")),["IVE song"]);
});

test("two Jiwoo profiles with distinct debuts stay separate; an ambiguous credit links to neither", () => {
 const results = build({bk:{a:{name:"Jiwoo",deb:"2017-08-13",co:"Label A",type:"solo"}},prof:{b:{name:"Jiwoo",deb:"2022-02-22",co:"Label B",type:"solo"}},
  songs:{s:{a:{t:"Ambiguous",ar:["Jiwoo"]},b:{t:"Explicit credit",artist_id:"kp:prof:b"}}}});
 assert.equal(results.length,2);
 assert.deepEqual(names(results.find(e=>e.id==="kp:bk:a")),[]);
 assert.deepEqual(names(results.find(e=>e.id==="kp:prof:b")),["Explicit credit"]);
});

test("aliases and matching dates still join known public artist records", () => {
 const results = build({bk:{nmixx:{name:"NMIXX",deb:"2022-02-22",type:"group",keys:["엔믹스"]}},prof:{nmixx:{name:"NMIXX",deb:"2022",type:"group"}},
  songs:{s:{a:{t:"Linked",ar:["엔믹스"]}}}});
 assert.equal(results.length,1);
 assert.deepEqual(names(results[0]),["Linked"]);
});

test("conflicting date records alone do not split an established artist alias", () => {
 const results = build({bk:{nmixx:{name:"NMIXX",deb:"2022-02-22",type:"group",co:"JYP Entertainment"}},
  prof:{nmixx:{name:"NMIXX",deb:"2022-02-21",type:"group",co:"JYP 娛樂"}}});
 assert.equal(results.length,1);
});

const mergeContext=vm.createContext({});
vm.runInContext(script.slice(script.indexOf("function chartCopyKey"),script.indexOf("async function loadChart",script.indexOf("function chartCopyKey"))),mergeContext);
test("archived rank suppresses an identical legacy copy, but not alternate ranks or official observations",()=>{
 const base={platform_id:"circle_global",metric:"rank",event_date:"2026-12-18",value:5,entity_name:"Song — Artist"};
 const row=(id,fields)=>({...base,observation_id:id,entity_id:id,...fields});
 const parts=[{path:"archive/2026-12-18.jsonl",rows:[row("archive:a"),row("archive:a",{value:175,chart_entry_id:"slotB"})]},
 {path:"2026/12/circle_global.jsonl",rows:[row("legacy:copy"),row("legacy:alternate",{value:7}),row("official:distinct")]}];
 const joined=mergeContext.joinObservationPartitions(parts);
 assert.equal(joined.suppressed,1);
 assert.deepEqual(Array.from(joined.rows,row=>row.value),[5,175,7,5]);
});
