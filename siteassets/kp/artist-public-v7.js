(function (scope) {
  "use strict";
  const REF = "9eede94b364778291e349b43baedafe619c54fed";
  const scriptURL=scope?.document?.currentScript?.src;
  const releaseURL=scriptURL?new URL("../../artists/release.json",scriptURL):null;
  async function releaseRef() {
    if(!releaseURL)return REF;
    try {
      const r=await scope.fetch(releaseURL,{cache:"no-store",credentials:"omit"});
      const q=r.ok?await r.json():null;
      if(q?.schema==="k-pulse-public-artist-library-release.v1"&&/^[0-9a-f]{40}$/.test(q.data_commit))return q.data_commit;
    } catch (_) {}
    return REF;
  }
  const basesFor=ref=>[
    `https://raw.githubusercontent.com/zzl120111/kpop-daily-data/${ref}`,
    `https://cdn.jsdelivr.net/gh/zzl120111/kpop-daily-data@${ref}`
  ];
  const TABLES = ["bio", "prof", "ex", "memx", "bk", "naver", "membk", "mchg", "songs", "ambig", "alias"];
  const object = v => !!v && typeof v === "object" && !Array.isArray(v);
  const names = v => Array.isArray(v) ? v.filter(x => typeof x === "string" && x.trim()) : [];
  const distinct = list => [...new Set(list)];
  const safe = k => typeof k === "string" && !!k.trim() && !["__proto__", "constructor", "prototype"].includes(k);
  const norm = k => String(k||"").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu,"");
  const prefixOnly = name => norm(String(name||"").replace(/[（(].*?[)）]/g,""));
  const same = (a,b) => {
    const k = o => Object.keys(o).filter(x=>x!=="keys").sort();
    return JSON.stringify(k(a)) === JSON.stringify(k(b)) && k(a).every(x=>JSON.stringify(a[x])===JSON.stringify(b[x]));
  };
  const cleanUrl = s => {
    try {const u=new URL(s);return u.protocol==="https:"&&!u.username&&!u.password?u.href:"";} catch (_) {return "";}
  };
  // Presentation/lookup label only; never applied to names, dates or source values.
  const typeLabel=s=>String(s??"").replace(/[團組聲隊樂體個藝]/g,c=>({"團":"团","組":"组","聲":"声","隊":"队","樂":"乐","體":"体","個":"个","藝":"艺"})[c]);
  function apply(db, overlay) {
    if(!object(db.bk)||!object(db.prof)||!Array.isArray(db.bio)||!object(db.songs?.s)
       ||overlay?.schema!=="k-pulse-verified-artist-upgrades.v1"||!Array.isArray(overlay.records)) {
      throw Error("公开艺人资料格式不符");
    }
    const generation = [];
    let dedup = 0, upgraded = 0;
    // Hide only rows proven identical; the immutable source remains available.
    for (const set of overlay.duplicate_profiles||[]) {
      if (!safe(set.keep)||!object(db.bk[set.keep])||!cleanUrl(set.source)) continue;
      const keep=db.bk[set.keep];
      for (const key of names(set.aliases)) {
        if(key===set.keep||!safe(key)||!object(db.bk[key])||!same(keep,db.bk[key])) continue;
        keep.keys=distinct([...names(keep.keys),set.keep,...names(db.bk[key].keys),key]);
        delete db.bk[key];
        dedup++;
      }
      generation.push({display_name:set.keep,aliases:names(set.aliases),generation:null});
    }
    for (const rec of overlay.records) {
      if(!safe(rec.profile_key)||!safe(rec.bk_key)||!safe(rec.display_name)
         ||!/^\d{4}(?:-\d{2}-\d{2})?$/.test(rec.date)||typeof rec.note!=="string"
         ||typeof rec.type!=="string"||typeof rec.verified_work!=="string") continue;
      const links=names(rec.sources).map(cleanUrl).filter(Boolean);
      if(!links.length) continue;
      const prior=db.prof[rec.profile_key]||{}, old=db.bk[rec.bk_key]||{};
      const label=["", "一代", "二代", "三代", "四代", "五代"][rec.generation]
        ||(rec.gen_scope==="individual_artist"?"不适用":"待核实");
      const keys=distinct([rec.display_name, ...names(rec.aliases), ...names(old.keys)]);
      const roster=names(rec.official_roster).join(" · ");
      const isDated=rec.date_precision==="day";
      const debit=rec.date_precision==="release"?rec.date+"（发行）":rec.date;
      const fields={deb:debit,debT:rec.verified_work,type:rec.type,verified_source_urls:links,verified_debut_note:rec.note,date_precision:rec.date_precision,gen_scope:rec.gen_scope,gen:label,generation_label:label};
      if(isDated)fields.official_debut_date=rec.date;
      if(rec.company_credit&&!prior.co)fields.co=rec.company_credit;
      const prof={...prior,...fields,site:prior.site||links[0], aka:distinct([...names(prior.aka), ...keys]),src:"官方可核对（出道／作品栏）"};
      prof.verified_works=(Array.isArray(rec.verified_works)?rec.verified_works:[])
        .filter(w=>object(w)&&typeof w.title==="string"&&/^\d{4}(?:-\d{2}-\d{2})?$/.test(w.date)&&links.includes(cleanUrl(w.source)))
        .map(w=>({title:w.title,date:w.date,source:cleanUrl(w.source)}));
      if(roster&&links.includes(cleanUrl(rec.roster_source))){
        prof.roster_source=cleanUrl(rec.roster_source);prof.roster_label=rec.roster_label||"官方名单";
      }
      if(roster&&!prof.mem)prof.mem=roster;
      const lead=rec.id==="kiiikiii"?"Starship Entertainment 旗下女团。"+rec.note:
        (old.lead?old.lead+" "+rec.note:rec.note);
      db.bk[rec.bk_key]={...old,...fields,keys,lead,en:rec.display_name,site:old.site||links[0]};
      if(roster&&!db.bk[rec.bk_key].members) db.bk[rec.bk_key].members=roster;
      db.prof[rec.profile_key]=prof;
      generation.push(rec);
      upgraded++;
    }
    if(!upgraded)throw Error("公开勘误未通過验证");
    return {db,generation,dedup,upgraded};
  }
  function memberNames(db, config) {
    if(config?.schema!=="k-pulse-member-fix.v1"||!object(config.fix)
       ||!object(config.group_rosters)||!object(db.membk)) throw Error("成员勘误格式不符");
    const seen=new Set();
    const byGroup=Object.create(null);
    for(const [id,f] of Object.entries(config.fix)) {
      if (!safe(id)||!safe(f?.group)||!id.endsWith("@"+f.group)
          ||!safe(f?.stage_name)||!/^[A-Za-z][A-Za-z0-9 .'-]*$/.test(f.stage_name)||!cleanUrl(f.source)) continue;
      const old=db.membk[id]||{id,name:id.split("@")[0],g:f.group};
      if(old.g!==f.group)continue;
      const w={...(old.info||{}),"艺名":f.stage_name,"外文名":f.stage_name,"姓名来源":f.source};
      // Legacy Chinese spellings still resolve via stable ID and aliases but are not promoted to verified names.
      delete w["本名"]; delete w["中文名"]; delete w["别名"];
      if(f.native_stage_name)w["原文艺名"]=f.native_stage_name;
      const k=norm(f.stage_name)+"@"+f.group;
      if(seen.has(k))throw Error("同团官方艺名重复");
      seen.add(k);
      (byGroup[f.group]||(byGroup[f.group]=[])).push(f);
      db.membk[id]={...old, id:old.id||id, g:f.group, title:f.stage_name,disp:f.stage_name,
        name_verified:true, lead:f.stage_name+"是 "+f.group.toUpperCase()+" 的成员。", info:w,
        legacy_aliases:distinct([old.name,...names(f.legacy_lookup_aliases)].filter(Boolean))};
    }
    const verifiedGroups=Object.keys(config.group_rosters);
    for(const [group,r] of Object.entries(config.group_rosters)){
      if(!safe(group)||!cleanUrl(r.source))continue;
      const roster=names(r.names);
      if(!roster.length||roster.some(n=>!seen.has(norm(n)+"@"+group)))throw Error("官方名单未通过团体内核对");
      const p=db.prof[group],list=roster.join(" · ");
      if(p){p.mem=list;p.roster_source=r.source;}
      for(const [key,bk] of Object.entries(db.bk)){
        if([key,bk.en,...names(bk.keys)].some(n=>prefixOnly(n)===norm(group))){
          bk.members=list;bk.roster_source=r.source;
        }
      }
      const former=(config.former?.[group]||[]).filter(f=>safe(f.id)&&f.id.endsWith("@"+group)&&cleanUrl(f.source));
      for(const f of former)if(object(db.membk[f.id])&&db.membk[f.id].g===group){
        const m=db.membk[f.id];m.former_verified=true;m.disp=f.stage_name;
        m.info={...(m.info||{}),"艺名":f.stage_name,"原文艺名":f.native_stage_name,"曾属团队":group.toUpperCase(),"离队公告":f.source};
        delete m.info["所属组合"];
      }
    }
    if(!seen.size||!verifiedGroups.length)throw Error("未载入任何成员勘误");
    return {names:seen.size,groups:verifiedGroups.length};
  }
  function setGeneration(map, records) {
    if (!object(map)) return;
    for (const r of records) {
      const key=prefixOnly(r.display_name), aliases=[key,...names(r.aliases).map(prefixOnly)];
      if(!key)continue;
      if(!Number.isInteger(r.generation)) {
        for(const alias of aliases) if(alias) delete map[alias];
        continue;
      }
      const cur={g:"gen"+r.generation,n:r.display_name};
      for(const alias of aliases) if(alias&&Object.hasOwn(map,alias)) map[alias]=cur;
      map[key]=cur;
    }
  }
  async function get(path,bases) {
    let fail;
    for(const base of bases) {
      try {
        const timer=new AbortController();
        const id=setTimeout(()=>timer.abort(),6500);
        try {
          const r=await scope.fetch(base+"/"+path,{signal:timer.signal,credentials:"omit"});
          if(!r.ok)throw Error("公开资料 HTTP "+r.status);
          return await r.json();
        } finally { clearTimeout(id); }
      }catch(e){fail=e;}
    }
    throw fail||Error("公开艺人资料无法读取");
  }
  function indexDiscography(data){
    if(data?.schema!=="kpulse-sourced-discography.v1"||!Array.isArray(data.records)||data.release_count!==data.records.length||
       data.track_count!==data.records.reduce((n,r)=>n+(r?.tracks?.length||0),0))throw Error("Invalid discography manifest");
    const map=Object.create(null), seen=new Set();
    for(const r of data.records){
      const k=[r.artist_id,r.provider,r.provider_release_id].join(":");
      if(!r.artist_id||!r.provider||!r.provider_release_id||!r.album_title||!Array.isArray(r.tracks)||!r.tracks.length||seen.has(k))throw Error("Invalid release record");
      seen.add(k);(map[r.artist_id]??=[]).push(r);
    }
    return {map,releases:data.release_count,tracks:data.track_count};
  }
  async function pull() {
    const ref=await releaseRef(),bases=basesFor(ref);
    // The revision and paths are fixed, so start both public request groups at once.
    // Nothing reaches the renderer until the manifest and all primary counts agree.
    const catalogPending=get("public/artist-library/discography-v1.json",bases).then(indexDiscography).catch(()=>null);
    const pairsPending=Promise.all(TABLES.map(async table=>[table,await get("public/artist-library/"+table+".json",bases)]));
    const [manifest,overlay,nameFix,pairs,discography]=await Promise.all([
      get("public/artist-library.json",bases),get("public/artist-library/verified-artist-upgrades.json",bases),
      get("baike/member_fix.json",bases),pairsPending,catalogPending
    ]);
    if(manifest?.schema_version!==2||manifest.visibility!=="public")throw Error("公开资料清单不符");
    if(TABLES.some(table=>manifest.shards?.[table]!=="public/artist-library/"+table+".json"))
      throw Error("未登记的资料分片");
    const db=Object.fromEntries(pairs);
    const counts={bio:db.bio?.length,prof:Object.keys(db.prof||{}).length,bk:Object.keys(db.bk||{}).length,
       membk:Object.keys(db.membk||{}).length,songs:Object.keys(db.songs?.s||{}).length};
    if(Object.entries(counts).some(([k,n])=>!n||n!==manifest.tables[k]))throw Error("资料分片缺漏或版本不一致");
    db.v=Number(manifest.source_version)||1;
    const result=apply(db,overlay);
    for(const table of ["prof","bk"]) for(const rec of Object.values(result.db[table]||{}))
      if(typeof rec.type==="string")rec.type=typeLabel(rec.type);

    const memberResult=memberNames(result.db,nameFix);
    return {meta:{...manifest,verified_commit:ref,upgraded:result.upgraded,duplicate_profiles_removed:result.dedup,member_names:memberResult.names,member_groups:memberResult.groups},data:result.db,generation:result.generation,discography};
  }
  if(typeof module!=="undefined"&&module.exports)module.exports={apply,pull,setGeneration,memberNames,REF,typeLabel,indexDiscography};
  if(scope.document){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const discLabels={
  "zh-CN":["已核实发行与曲目","仅列已核实的发行版本，不代表艺人全曲库。"],
  "zh-TW":["已查證的發行作品與曲目","僅列已查證的發行版本，不代表藝人的完整曲目。"],
  "zh-HK":["已核實的發行作品與曲目","只列已核實的發行版本，並非藝人的完整作品列表。"],
  "zh-MO":["已核實的發行作品與曲目","僅列已核實的發行版本，不代表藝人的完整作品目錄。"],
  en:["Verified releases and tracks","Only verified editions are shown. This is not a complete discography."],
  ko:["확인된 발매작과 수록곡","확인된 발매판만 표시하며 아티스트의 전체 디스코그래피는 아닙니다."]
};
const discWords=()=>discLabels[document.documentElement.lang]||discLabels["zh-CN"];
const discLabel=i=>'<span data-kp-copy-owned data-kp-disc-label="'+i+'">'+discWords()[i]+'</span>';
document.addEventListener('kp:locale',()=>document.querySelectorAll('[data-kp-disc-label]').forEach(e=>{e.textContent=discWords()[Number(e.dataset.kpDiscLabel)]||'';}));
const discAlias={"에이핑크":"apink","투애니원":"2ne1","에프엑스":"f(x)","김뜻돌":"meaningful-stone","츄":"chuu","효린":"hyolyn","김재환":"kim-jae-hwan","권은비":"kwon-eunbi","엔믹스":"nmixx"};
function discographyHTML(id,name){
  const map=window.KPArtistDiscography?.map;
  const exact=String(name||'').normalize('NFKC').trim().toLowerCase();
  const rows=map?.[id]||map?.[discAlias[exact]||exact]||map?.[exact.replace(/ /g,'-')];
  if(!Array.isArray(rows)||!rows.length)return '';
  const href=s=>{try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password?u:'';}catch(_){return '';}};
  const link=(t,u)=>u?'<a href="'+esc(u.href)+'" target="_blank" rel="noopener noreferrer">'+esc(t)+'</a>':esc(t);
  return '<div data-kp-copy-owned class="kp-verified-discography"><p class="wnote">'+discLabel(1)+'</p>'+rows.slice().sort((a,b)=>
    String(b.release_date||'').localeCompare(String(a.release_date||''))).map(r=>{
      const source=href(r.source);
      return '<details class="disc kp-release-row"><summary><span class="kp-release-summary"><span><strong>'+esc(r.album_title)+'</strong><small>'+esc(r.artist_credit||'')+'</small></span>'
        +'<time'+(/^\d{4}-\d{2}-\d{2}$/.test(r.release_date||'')?' datetime="'+esc(r.release_date)+'"':'')+'>'+esc(r.release_date||'—')+'</time></span></summary>'
        +'<ol>'+r.tracks.map(t=>'<li>'+link(t.title,href(t.url))+(t.credit&&t.credit!==r.artist_credit?'<small> · '+esc(t.credit)+'</small>':'')+'</li>').join('')+'</ol>'
        +(source?'<p class="kp-release-source">'+link(source.hostname,source)+'</p>':'')+'</details>';
    }).join('')+'</div>';
}

    scope.KPDiscographyView={label:discLabel,render:discographyHTML};
  }
  if(!scope?.KPData)return;
  let ready;
  scope.KPData.loadArtDB=function() {
    if(!ready)ready=pull().then(pack=>{
      scope.KPArtistDiscography=pack.discography;
      setGeneration(scope.GENM,pack.generation);
      const badge=scope.document?.getElementById("artist-public-status");
      if(badge)badge.textContent="已加载公开艺人库｜"+pack.meta.upgraded+" 条资料修订，"+pack.meta.member_names+" 个成员姓名已核对";
      return pack;
    }).catch(e=>{
      ready=null;
      const badge=scope.document?.getElementById("artist-public-status");
      if(badge)badge.textContent="公开艺人资料暂时无法读取，原刊榜单不受影响。";
      throw e;
    });
    return ready;
  };
})(typeof window==="object"?window:globalThis);
