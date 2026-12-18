/* Read only published data. Adapt its shape without assigning new ranks or generations. */
(function () {
  "use strict";
  const raw = "https://raw.githubusercontent.com/zzl120111/kpop-daily-data/main/";
  const cdn = "https://cdn.jsdelivr.net/gh/zzl120111/kpop-daily-data@main/";
  const dateRE = /^\d{4}-\d{2}-\d{2}$/;
  const archiveRE = /^archive\/(\d{4}-\d{2}-\d{2})\.jsonl$/;
  const platforms = {apple_music_kr:"apple_kr",circle_chart:"circle_kr",youtube_asia:"youtube_rank"};
  const dict = () => Object.create(null);
  const norm = value => String(value ?? "").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  const entries = value => Object.entries(value || {});
  const own = (value, key) => Object.prototype.hasOwnProperty.call(value, key);
  const httpUrl = value => typeof value === "string" && /^https?:\/\//i.test(value) ? value : "";

  async function read(path, parse) {
    let error;
    for (const base of [raw, cdn]) {
      try {
        const response = await fetch(base + path, {signal: AbortSignal.timeout(12000)});
        if (!response.ok) throw Error("HTTP " + response.status);
        return parse(await response.text());
      } catch (e) { error = e; }
    }
    throw Error(path + ": " + error.message);
  }
  const json = path => read(path, JSON.parse);
  let manifestPromise, kbPromise;
  const dayPromises = new Map();
  function getManifest() {
    if (!manifestPromise) manifestPromise = json("observations/index.json").then(index => {
      if (!Array.isArray(index.files)) throw Error("无有效公开观测清单");
      const dates = [...new Set(index.files.map(f => archiveRE.exec(f.path)?.[1]).filter(Boolean))].sort();
      return {days: dates.map(date => ({date})), updated: index.updated_at || ""};
    }).catch(e => { manifestPromise = null; throw e; });
    return manifestPromise;
  }
  function parseDay(text, date) {
    const files = dict();
    for (const line of text.split(/\r?\n/)) {
      if (!line.trim()) continue;
      const r = JSON.parse(line);
      if (r.metric !== "rank" || r.event_date !== date || !r.source_url || !Number.isInteger(r.value) || r.value < 1 ||
          !/^[a-z0-9_]+$/.test(r.platform_id || "") || !["verified", "provisional"].includes(r.status)) continue;
      const field = typeof r.entity_name === "string" ? r.entity_name.lastIndexOf(" — ") : -1;
      if (field <= 0) continue;
      const title = r.entity_name.slice(0, field).trim(), artist = r.entity_name.slice(field + 3).trim();
      if (!title || !artist) continue;
      const key = (own(platforms, r.platform_id) ? platforms[r.platform_id] : r.platform_id) + ".json";
      const p = files[key] || (files[key] = {rows:[], sources: new Set(), labels: new Set(), ids: new Set()});
      if (p.ids.has(r.entity_id)) continue;
      p.ids.add(r.entity_id);
      const source = httpUrl(r.source_url);
      if (source) p.sources.add(source);
      if (r.source) p.labels.add(r.source);
      p.rows.push({rank:r.value,title,artist,status:r.status,source});
    }
    for (const p of Object.values(files)) {
      p.rows.sort((a,b) => a.rank - b.rank);
      p.sources = [...p.sources];
      p.chain = [...p.labels].join(" / ");
      delete p.labels;
      delete p.ids;
    }
    if (!Object.keys(files).length) throw Error("公开归档无可用排名：" + date);
    return {files};
  }
  function loadDay(date) {
    if (!dateRE.test(date || "")) return Promise.reject(Error("没有可用公开归档日期"));
    if (!dayPromises.has(date)) dayPromises.set(date,
      read("observations/archive/" + date + ".jsonl", text => parseDay(text, date))
        .catch(e => { dayPromises.delete(date); throw e; }));
    return dayPromises.get(date);
  }

  function buildKB(data, policy) {
    const byKey = dict(), candidate = new Map(), sources = dict();
    const register = (name, key) => {
      const id = norm(name);
      if (!id) return;
      const ids = candidate.get(id) || new Set();
      ids.add(key);
      candidate.set(id, ids);
    };
    const profiles = entries(data.prof);
    for (const [name, row] of profiles) {
      if (!row || typeof row !== "object") continue;
      const key = String(row.id || name).trim();
      if (!key || own(byKey, key)) continue;
      const names = [name, row.name, row.en, row.zh, ...(Array.isArray(row.keys) ? row.keys : [])].filter(x => typeof x === "string" && x.trim());
      const explicit = row.generation_label || row.gen;
      const group = row.gen_scope === "kpop_group" && row.generation_status !== "review_required";
      const memberNames = typeof row.mem === "string" ? row.mem.split(/[、，,·]/) : [];
      byKey[key] = {k:key, n:names[1] || name, a:[...new Set(names)], t:row.type || "", co:row.co || "", deb:row.deb || "",
        g:group && explicit !== "待核实" && explicit !== "不适用" ? explicit || "" : "",
        bio:"", meta:"", mem:memberNames.map(name => ({name:name.trim()})).filter(x => x.name),
        site:httpUrl(row.site), tl:Array.isArray(row.tl) ? row.tl.filter(Array.isArray) : [],
        al:Array.isArray(row.al) ? row.al.filter(Array.isArray) : [], songs:[], nSongs:0, src:[]};
      sources[key] = new Set(["公开艺人库 · prof"]);
      for (const n of names) register(n,key);
    }
    const resolve = name => {
      const ids = candidate.get(norm(name));
      return ids?.size === 1 ? [...ids][0] : null;
    };
    for (const [name,target] of entries(data.alias)) {
      const key = typeof target === "string" ? resolve(target) : null;
      if (key) register(name,key);
    }
    const ambiguous = new Set(Object.keys(data.ambig || {}).map(norm));
    for (const [name,row] of entries(data.bk)) {
      if (!row || !Array.isArray(row.keys)) continue;
      const key = resolve(name);
      if (!key || ambiguous.has(norm(name))) continue;
      const entity = byKey[key];
      if (row.deb && entity.deb && row.deb !== entity.deb) continue;
      const names = [...row.keys, ...(typeof row.en === "string" ? row.en.split("、") : [])]
        .filter(x => typeof x === "string" && x.trim() && !ambiguous.has(norm(x)));
      entity.a = [...new Set([...entity.a,...names])];
      for (const alias of names) register(alias,key);
    }
    const alias = dict();
    for (const [name,keys] of candidate) if (keys.size === 1 && !ambiguous.has(name)) alias[name] = [...keys][0];
    const find = name => alias[norm(name)];
    for (const row of Array.isArray(data.bio) ? data.bio : []) {
      const keys = new Set((Array.isArray(row.keys) ? row.keys : []).map(find).filter(Boolean));
      if (keys.size !== 1) continue;
      const key = [...keys][0], entity = byKey[key];
      if (typeof row.txt === "string" && !entity.bio) {
        entity.bio = row.txt;
        entity.meta = typeof row.meta === "string" ? row.meta : "";
        sources[key].add("公开艺人库 · bio");
      }
    }
    const members = new Map();
    for (const [,row] of entries(data.membk)) {
      if (!row || typeof row !== "object" || !row.name) continue;
      const key = find(row.g);
      if (!key) continue;
      const list = members.get(key) || new Map();
      list.set(norm(row.name), {name:row.name,title:row.title || "",bio:row.lead || ""});
      members.set(key,list);
    }
    for (const [key,list] of members) {
      const entity = byKey[key];
      const existing = new Map(entity.mem.map(m => [norm(m.name),m]));
      for (const [name,record] of list) existing.set(name,record);
      entity.mem = [...existing.values()];
      sources[key].add("公开艺人库 · membk");
    }
    for (const [,row] of entries(data.songs?.s)) {
      if (typeof row.t !== "string" || !Number.isInteger(row.b) || row.b < 1 || !Array.isArray(row.ar)) continue;
      for (const key of new Set(row.ar.map(find).filter(Boolean))) {
        const s = {t:row.t,b:row.b,bp:row.bp || "",d:Number.isInteger(row.d) ? row.d : 0,
          h:Array.isArray(row.h) ? row.h.filter(h => Array.isArray(h) && h.length >= 3 && h.every(Number.isInteger)) : []};
        byKey[key].songs.push(s);
        sources[key].add("公开艺人库 · songs");
      }
    }
    const entities = Object.values(byKey);
    for (const e of entities) {
      e.songs.sort((a,b) => a.b - b.b || a.t.localeCompare(b.t));
      e.nSongs = e.songs.length;
      e.best = e.songs[0]?.b || null;
      e.src = [...sources[e.k]];
    }
    if (!entities.length) throw Error("公开艺人库没有可用档案");
    const stats = {entities:entities.length,withBio:entities.filter(e=>e.bio).length,
      aliasCount:Object.keys(alias).length,withSongs:entities.filter(e=>e.nSongs).length,withGen:entities.filter(e=>e.g).length};
    const generations = (Array.isArray(policy?.generations) ? policy.generations : [])
      .filter(g=>g && Number.isInteger(g.number) && typeof g.label === "string" && dateRE.test(g.start || ""))
      .sort((a,b)=>a.number-b.number).map(g=>g.label);
    return {entities, alias, stats, generations, dates:data.songs?.meta?.dates || [], plats:data.songs?.meta?.plats || []};
  }
  function loadKB() {
    if (!kbPromise) kbPromise = json("public/artist-library.json").then(async manifest => {
      const tables = ["prof", "alias", "ambig", "bk", "bio", "membk", "songs"];
      const data = dict();
      await Promise.all(tables.map(async name => {
        const path = "public/artist-library/" + name + ".json";
        if (manifest.shards?.[name] !== path) throw Error("公开艺人库清单缺少 " + name);
        data[name] = await json(path);
      }));
      return buildKB(data, manifest.generation_policy);
    }).catch(e => { kbPromise = null; throw e; });
    return kbPromise;
  }
  const embedded = window.KPU_EMBEDDED;
  window.KPU_PUBLIC = embedded ? {
    norm,
    getManifest: () => Promise.resolve(embedded.manifest),
    loadKB: () => Promise.resolve(embedded.kb),
    loadDay: date => own(embedded.archive,date) ? Promise.resolve(embedded.archive[date]) :
      Promise.reject(Error("此離線版本無該日公開快照"))
  } : {getManifest,loadDay,loadKB,norm};
})();
