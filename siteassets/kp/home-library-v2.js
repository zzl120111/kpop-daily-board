
/* ================= 2.2 · 资料库：全量 + 增删改查 + 联动 + 自检 ================= */
(function(){
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const LB=window.__LIB||{}, BK=LB.BK||{}, PROF=LB.PROF||{}, MEML=LB.MEML||[];
  const STORE='kpulse.lib.v2';
  const BASE={g:new Map(),m:new Map()};
  function buildBase(){
    const _L2=window.__LIB||{}; const BK=_L2.BK||{}, PROF=_L2.PROF||{}, MEML=_L2.MEML||[];
    BASE.g.clear(); BASE.m.clear();

  const _lat=n=>{const m=String(n||'').match(/[A-Za-z][A-Za-z0-9.'&\- ]{1,}/);return m?m[0].trim():'';};
  Object.keys(BK).forEach(k=>{
    const v=BK[k]; if(!v) return;
    const key=artistKey((v.keys&&v.keys[0])||k);
    if(BASE.g.has(key)) return;
    const zh=(v.zh||'').trim()||(/[\u3400-\u9fff]/.test(k)?k:'');
    const en=_lat(v.en)||_lat(k)||k;
    let deb=String(v.deb||'').replace(/年.*$/,'').replace(/\//g,'-').trim();
    if(/^\d{4}$/.test(deb)) deb=deb;
    const keys=[...(v.keys||[]),k,zh,en,_lat(v.en)].filter(Boolean);
    BASE.g.set(key,{key,keys,name:window.KPHomeArtists.known(k)||window.KPHomeArtists.known(v.en)||window.KPHomeArtists.known(zh)||zh||en,en,type:v.type||'',co:v.co||'',deb:deb,mem:v.members||'',fan:v.fan||'',sub:v.sub||'',lead:v.lead||'',src:'百科'});
  });
  Object.keys(PROF).forEach(k=>{
    const p=PROF[k]; if(!p) return;
    const key=artistKey(k);
    const cur=BASE.g.get(key)||{key,keys:[k],name:window.KPHomeArtists.display(k)===k?k.toUpperCase():window.KPHomeArtists.display(k),en:'',type:'',co:'',deb:'',mem:'',fan:'',sub:'',lead:'',src:'档案'};
    cur.type=p.type||cur.type||''; cur.co=p.co||cur.co||''; cur.deb=p.deb||cur.deb||'';
    cur.mem=p.mem||cur.mem||''; cur.gen=p.gen||cur.gen||''; cur.style=p.style||cur.style||'';
    cur.status=p.status||cur.status||'';
    BASE.g.set(key,cur);
  });
  const memberLookup=window.__MEMBK||{};
  const sameId=new Map(Object.entries(memberLookup).map(([id,v])=>[id.toLowerCase(),v]));
  // A generated roster ID may use a stage name rather than the source profile ID.
  // Bridge only within the same group and only on a unique, exact stored name.
  const normIdentity=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  const byRosterName=new Map();
  for(const [id,v] of Object.entries(memberLookup)){
    if(!v)continue;
    const group=artistKey(v.g||id.split('@').pop());
    const aliases=Array.isArray(v.legacy_aliases)?v.legacy_aliases:[];
    for(const name of [v.disp,v.name,v.title,v.info?.['艺名'],...aliases]){
      if(!group||!normIdentity(name))continue;
      const key=JSON.stringify([group,normIdentity(name)]);
      const choices=byRosterName.get(key)||new Set();choices.add(id);byRosterName.set(key,choices);
    }
  }
  MEML.forEach(m=>{
    if(BASE.m.has(m.id))return;
    const group=artistKey(m.group||m.gkey);
    const ids=new Set([m.en,m.zh,m.cn,m.name].flatMap(n=>[...(byRosterName.get(JSON.stringify([group,normIdentity(n)]))||[])]));
    const matchedId=ids.size===1?ids.values().next().value:null;
    const meta=sameId.get(String(m.id).toLowerCase())||(matchedId?memberLookup[matchedId]:null)||{}, info=meta.info||{};
    const split=n=>String(n||'').split(/[、,，／/;；（()）]+/).map(a=>a.trim()).filter(Boolean);
    const originals=[info['原文艺名'],info['本名'],info['外文名'],info['艺名']].flatMap(split);
    const hangul=originals.flatMap(n=>n.match(/[\p{Script=Hangul}]+/gu)||[]).filter(n=>n.length>1);
    const keys=[m.cn,m.zh,m.en,m.name,meta.disp,...originals,...hangul].filter(Boolean);
    BASE.m.set(m.id,{id:m.id,name:(window.dispMemName?window.dispMemName(m,meta):(m.cn||m.zh||m.en)),en:m.en||'',zh:m.zh||'',g:m.group||'',keys,src:'百科'});
  });

  for(const p of window.KPMemberFacts?.membersOf?.('and2ble')||[]){
    if(!BASE.m.has(p.id))BASE.m.set(p.id,{id:p.id,name:p.stage,en:p.stage,g:p.group,keys:[p.native,...(p.aliases||[])].filter(Boolean),src:'团体官网'});
  }

  const TYPEHINT={uniq:'男团','15&':'混声',bestie:'女团',wham:'乐队','back number':'乐队','official hige dandism':'乐队','epik high':'男团','dynamicduo':'男团',akmu:'混声',melomance:'混声',davichi:'女团'};
  (function stubGroups(){
    const haveK=new Set(); BASE.g.forEach(v=>{ (v.keys||[]).forEach(x=>haveK.add(artistKey(x))); haveK.add(v.key); });
    BASE.m.forEach(m=>{
      const g=m.g||''; if(!g) return;
      const gk=artistKey(g);
      if(haveK.has(gk)||haveK.has(artistKey(gDispBase(g)))) return;
      BASE.g.set(gk,{key:gk,keys:[g],name:g,en:/[A-Za-z]/.test(g)?g:'',type:TYPEHINT[gk]||'',co:'',deb:'',mem:'',fan:'',sub:'',lead:'',src:'成员反推'});
      haveK.add(gk);
    });
  })();
  }
  buildBase();
  window.__buildBase=buildBase;

  function gDispBase(n){ const k=artistKey(n); let hit=''; BASE.g.forEach(v=>{ if(!hit&&(v.key===k||(v.keys||[]).some(x=>artistKey(x)===k))) hit=v.name; }); return hit||n; }
  const load=()=>{ try{ return JSON.parse(localStorage.getItem(STORE)||'')||{} }catch(e){ return {} } };
  let OV=Object.assign({g:{},m:{},del:{g:[],m:[]}}, load());
  const save=()=>{ try{ localStorage.setItem(STORE, JSON.stringify(OV)) }catch(e){} };

  /* 7.0 · 待审区与操作记录：任何改动先进临时区，自检通过才并入正式数据 */
  const STG_KEY='kpulse.stage.v1', AUD_KEY='kpulse.audit.v1';
  const _j=(k,fb)=>{ try{ return Object.assign(fb, JSON.parse(localStorage.getItem(k)||'{}')) }catch(e){ return fb } };
  let STG=_j(STG_KEY,{g:{},m:{},del:{g:[],m:[]}});
  if(!STG.del) STG.del={g:[],m:[]};
  let AUD=[]; try{ AUD=JSON.parse(localStorage.getItem(AUD_KEY)||'[]')||[] }catch(e){ AUD=[] }
  const saveSTG=()=>{ try{ localStorage.setItem(STG_KEY, JSON.stringify(STG)) }catch(e){} };
  const saveAUD=()=>{ try{ localStorage.setItem(AUD_KEY, JSON.stringify(AUD.slice(-400))) }catch(e){} };
  const stamp=()=>new Date().toLocaleString('sv-SE');
  function log(act,kind,key,det){
    const who=document.body.classList.contains('maint')?'维护码':'访客';
    AUD.push({ts:stamp(),act,kind,ty:kind,key,det:det||'',who}); saveAUD();
  }
  const stgCount=()=>Object.keys(STG.g).length+Object.keys(STG.m).length+(STG.del.g||[]).length+(STG.del.m||[]).length;

  function groups(){
    const out=[]; const del=new Set(OV.del.g||[]), seen=new Map();
    BASE.g.forEach((v,k)=>{ if(del.has(k)) return;
      const nk=artistKey(v.name);
      if(seen.has(nk)){ const p=out[seen.get(nk)]; p.keys=[...new Set([...(p.keys||[]),...(v.keys||[]),k])]; return; }
      seen.set(nk,out.length); out.push(Object.assign({},v)); });
    Object.keys(OV.g).forEach(k=>{ const idx=out.findIndex(x=>x.key===k); if(idx>=0) out[idx]=Object.assign(out[idx],OV.g[k]); else out.push(Object.assign({key:k},OV.g[k])); });
    (STG.del.g||[]).forEach(k=>{ const i2=out.findIndex(x=>x.key===k); if(i2>=0) out.splice(i2,1); });
    Object.keys(STG.g).forEach(k=>{ const idx=out.findIndex(x=>x.key===k); if(idx<0){out.push(Object.assign({key:k,__stage:1},STG.g[k]));} else out[idx]=Object.assign({},out[idx],STG.g[k],{__stage:1}); });
    return out;
  }
  function members(){
    const out=[]; const del=new Set(OV.del.m||[]);
    BASE.m.forEach((v,k)=>{ if(!del.has(k)) out.push(Object.assign({},v)); });
    Object.keys(OV.m).forEach(k=>{ const idx=out.findIndex(x=>x.id===k); if(idx>=0) out[idx]=Object.assign(out[idx],OV.m[k]); else out.push(Object.assign({id:k},OV.m[k])); });
    (STG.del.m||[]).forEach(id=>{ const i2=out.findIndex(x=>x.id===id); if(i2>=0) out.splice(i2,1); });
    Object.keys(STG.m).forEach(k=>{ const idx=out.findIndex(x=>x.id===k); if(idx<0){out.push(Object.assign({id:k,__stage:1},STG.m[k]));} else out[idx]=Object.assign({},out[idx],STG.m[k],{__stage:1}); });
    return out;
  }
  const gKeys=x=>{ const set=new Set([x.key,...(x.keys||[])]); return [...set].map(k=>artistKey(k)).filter(Boolean); };
  const gDisp=n=>{ const k=artistKey(n); const g=groups().find(x=>gKeys(x).includes(k)); return g?g.name:n; };
  /* 统一模糊索引：所有搜索框共用，含简介、公司、成员、状态 */
  window.__dbFuzzy=(q,lim)=>{
    q=String(q||'').trim(); if(!q) return [];
    const out=[], query=window.KPSearch.query(q), S=window.KPSearch.score,I=window.KPArtistIdentity;
    const regional=I?.matchGroups(query)||[];
    if(query.scope!=='member')for(const g of regional)out.push({name:g.name,key:artistKey(g.name),type:'团体',status:'',why:g.entry.kind==='fan'?'粉丝简称':'已核实别名',score:g.entry.kind==='fan'?88:100});
    if(query.scope!=='member')groups().forEach(g=>{
      const names=localNames(g);
      const info=[g.co,g.mem,g.type,g.status,g.style,g.sub];
      const fan=artistKey(g.name)===artistKey('ENHYPEN')&&/^(符|小符|符人)$/u.test(query.key);
      const sc=Math.max(S(query,names,info),fan?43:0);
      if(sc)out.push({name:g.name,key:g.key,type:window.KPArtistLabels.type(g.type),status:g.status||'',why:fan?'粉丝昵称':sc>=60?'名称':sc>=45?'资料':'近似名称',score:sc});
    });
    const official=window.KPMemberFacts?.all?.()||[];
    const extended=(I?.all()||[]).filter(p=>!window.KPMemberFacts?.get(p.id)).map(p=>({...p,group:p.memberships[0]?.group||'',choice:p}));
    const registered=query.scope==='artist'?[]:[...official,...extended];
    const hitByGroup=new Map(), exactReview=new Set(I?.choices(query.text).map(p=>p.id)||[]);
    const aliasIdentity=value=>String(value??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
    for(const m of registered){
      const reviewed=m.choice||I?.get(m.id);
      const aliases=[...window.KPSearch.memberAliases(m,window.KPDisplayNames?.aliases(m.id)),...(reviewed?.aliases||[])];
      const exact=aliases.map(aliasIdentity);
      const family=artistKey(m.group), map=hitByGroup.get(family)||new Map();
      for(const k of exact){if(!k)continue;map.set(k,new Set([...(map.get(k)||[]),m.id]));}
      hitByGroup.set(family,map);
      const groups=[m.group,...(reviewed?.memberships.map(x=>x.group)||[])].filter(Boolean);
      const sc=S(query,aliases,groups.flatMap(g=>[g,...(window.KPHomeArtists?.aliases(g)||[])]));
      if(sc)out.push({name:window.KPDisplayNames?.get(m.id,document.documentElement.lang)?.name||m.stage,key:family,mid:m.id,type:'成员',status:m.group,why:sc<45?'近似名称':'成员名',score:sc});
    }
    if(query.scope!=='artist')members().forEach(m=>{
      const aliases=localNames(m), group=artistKey(m.g||''), map=hitByGroup.get(group);
      if(I?.byGroup(aliases,m.g||''))return;
      if(map){const ids=new Set(aliases.flatMap(a=>[...(map.get(aliasIdentity(a))||[])]));if(ids.size===1)return;}
      const sc=S(query,aliases,[m.g,...(window.KPHomeArtists?.aliases(m.g||'')||[])]);
      if(sc)out.push({name:m.name,key:group,mid:String(m.id),type:'成员',status:m.g||'',why:sc<45?'近似名称':sc<60?'所属团体':'成员名',score:sc});
    });
    return out.sort((a,b)=>b.score-a.score||Number(exactReview.has(b.mid))-Number(exactReview.has(a.mid))).slice(0,lim||12);
  };

  const memOfGroup=x=>{ const ks=new Set(gKeys(x)); return members().filter(m=>ks.has(artistKey(m.g))||[...ks].some(k=>String(m.id).endsWith('@'+k))); };
  const dirty=()=>(Object.keys(OV.g).length+Object.keys(OV.m).length+(OV.del.g||[]).length+(OV.del.m||[]).length);

  const _hay=x=>Object.keys(x).map(k=>x[k]).filter(v=>typeof v==='string').join(' ');
  const _nm=x=>[x.name,x.en,x.aka,x.fan,x.co,window.KPArtistLabels.type(x.type),x.members,x.g,x.zh,x.cn,x.type,x.status,x.style,x.lead].filter(Boolean).join(' ');
  const localNames=x=>[x.name,x.en,x.zh,x.cn,...(x.keys||[]),...(x.id?[]:(window.KPHomeArtists?.aliases(x.name)||[]))];
  const libraryScore=(x,kw)=>{
    const part=window.KPSearch.query(kw), fan=!x.id&&artistKey(x.name)===artistKey('ENHYPEN')&&/^(符|小符|符人)$/u.test(part.key);
    const sourced=(!x.id&&window.KPArtistIdentity?.matchGroups(part).find(g=>artistKey(g.name)===artistKey(x.name)));
    return Math.max(window.KPSearch.score(part,localNames(x),[_nm(x)]),fan?43:0,sourced?(sourced.entry.kind==='fan'?88:100):0);
  };
  const _hit=(x,kw)=>!kw||libraryScore(x,kw)>0;
  const lib=document.getElementById('lib');
  const grid=lib.querySelector('#libGrid'), cnt=lib.querySelector('#libCnt'), q=lib.querySelector('#libQ');
  const chk=lib.querySelector('#libChk'), dirtyEl=lib.querySelector('#libDirty');
  let mode='group', ty='全部', gFilter='', gName='', gn='all';
  const genOfN=n=>(window.__gen&&window.__gen.genOf)?window.__gen.genOf(n):'';
  const genLabel=(n,alternate)=>{
    const code=genOfN(n)||genOfN(alternate);
    if(code)return window.__gen?.lab?.[code]||code;
    if(!window.__LIBV)return window.__LIBERR?'资料未加载':'代际读取中';
    if(window.isNonK?.(n))return '';
    return '未定世代';
  };
  document.addEventListener('kp:libready',()=>{if(lib.classList.contains('on'))paint();});

  const GDIST=document.getElementById('libGDist');
  function drawDist(){
    if(!GDIST) return;
    if(!window.__LIBV){GDIST.textContent=window.__LIBERR?'资料未加载':'代际读取中…';return;}
    const all=groups(); if(!all.length){ GDIST.innerHTML=''; return; }
    const cnt={gen1:0,gen2:0,gen3:0,gen4:0,gen5:0,none:0};
    all.forEach(x=>{ if(window.isNonK(x.name)) return; const g=genOfN(x.name); cnt[g&&cnt[g]!==undefined?g:'none']++; });
    const totK=all.filter(x=>!isNonK(x.name)).length;
    const tot=totK, lab=window.__gen?window.__gen.lab:{};
    const order=['gen1','gen2','gen3','gen4','gen5','none'];
    const genSeg=order.filter(k=>k!=='none'&&cnt[k]).map(k=>{
      const lb=({gen1:'一',gen2:'二',gen3:'三',gen4:'四',gen5:'五'})[k]||k;
      return `<span class="gs gs${k.slice(3)}${gn===k?' on':''}" data-gnseg="${k}" style="flex:${cnt[k]} 1 0"><i>${lb} ${cnt[k]}</i></span>`;
    }).join('');
    const unSeg=cnt.none?`<span class="gs gsu${gn==='none'?' on':''}" data-gnseg="none" style="flex:0 0 auto"><i>未定 ${cnt.none}</i></span>`:'';
    GDIST.innerHTML=genSeg?`<span class="gtrack">${genSeg}</span>${unSeg}`:unSeg;
  }

  // Localize rendered card summaries as structured UI, not as fragments of legacy biographies.
  const CARD_COPY={
    "zh-CN":["份艺人档案","当前","位成员","出道","粉丝名","成员","未定","自检","上报","记录","维护入口","兄妹二人组","个人歌手"],
    "zh-TW":["份藝人檔案","目前","位成員","出道","粉絲名稱","成員","未定","資料檢查","回報問題","操作紀錄","維護入口","兄妹雙人組","個人歌手"],
    "zh-HK":["份藝人資料","目前","名成員","出道","歌迷名稱","成員","未定","資料檢查","回報問題","操作紀錄","維護入口","兄妹二人組合","個人歌手"],
    "zh-MO":["份藝人檔案","目前","名成員","出道","粉絲名稱","成員","未定","資料檢查","回報問題","操作紀錄","維護入口","兄妹雙人組合","個人歌手"],
    en:["artist profiles","Showing","members","Debut","Fandom","Members","Unassigned","Check data","Report issue","Activity log","Maintenance","Sibling duo","Solo artist"],
    ko:["개 아티스트 프로필","표시","명 멤버","데뷔","팬덤","멤버","미정","데이터 점검","문제 신고","작업 기록","유지 관리","남매 듀오","솔로 가수"]
  };
  const cardLocale=()=>document.documentElement.lang||'zh-CN';
  const cardCopy=()=>CARD_COPY[cardLocale()]||CARD_COPY['zh-CN'];
  const cardType=x=>{
    const t=window.KPArtistLabels.type(x);
    if(/^(兄妹二人[组組]|兄妹雙人組)$/u.test(t))return cardCopy()[11];
    if(/^(个人歌手|個人歌手)$/u.test(t))return cardCopy()[12];
    return (window.KPTW?.ui?.(t,cardLocale())||t);
  };
  const cardCompany=x=>{
    const n=String(x||'').trim();
    if(/^(YG|YNB|JYP|SM)\s*[娱娛]乐(?:\s*[（(](?:原属|原屬)[）)])?$/iu.test(n)){
      const old=/原[属屬]/.test(n),official=n.trim().split(/\s|[娱娛]/u)[0]+' Entertainment';
      return official+(old?({en:' (former)',ko:' (이전 소속)','zh-CN':'（原属）'}[cardLocale()]||'（原屬）'):'');
    }
    return window.KPTW?.ui?.(n,cardLocale())||n;
  };
  const cardActions=()=>['libCheck','libReport','libAudit','libMaint'].forEach((id,i)=>{
    const b=lib.querySelector('#'+id),label=cardCopy()[7+i];
    if(b&&b.textContent!==label)b.textContent=label;
  });
  document.addEventListener('kp:locale',()=>{cardActions();if(lib.classList.contains('on'))paint();});
  cardActions();

  let _repaintT=0,_repaintN=0;
  function paint(){
    if(!groups().length&&!window.__LIBERR&&_repaintN<40){ _repaintN++;
      clearTimeout(_repaintT); _repaintT=setTimeout(()=>{ try{ paint(); }catch(e){} },800); }
    const copy=cardCopy();
    const kw=(q.value||'').trim().toLowerCase();
    const n=dirty(); dirtyEl.textContent=n?`本地改动 ${n} 项`:'';
    if(mode==='group'){
      let a=groups();
      if(ty!=='全部') a=a.filter(x=>window.KPArtistLabels.type(x.type).includes(window.KPArtistLabels.type(ty)));
      if(gn!=='all') a=a.filter(x=>{ if(window.isNonK(x.name)) return false; const g=genOfN(x.name); return gn==='none'?!g:g===gn; });
      if(kw) a=a.filter(x=>_hit(x,kw));
      if(kw){ const sc=x=>{ const n=String(x.name||'').toLowerCase(), e=String(x.en||'').toLowerCase();
          if(n===kw||e===kw) return 0; if(n.startsWith(kw)||e.startsWith(kw)) return 1;
          if(n.includes(kw)||e.includes(kw)) return 2; return 3; };
        a.sort((x,y)=>(kw?libraryScore(y,kw)-libraryScore(x,kw):0)||sc(x)-sc(y)||String(x.name).localeCompare(String(y.name),'zh')); }
      else a.sort((x,y)=>(kw?libraryScore(y,kw)-libraryScore(x,kw):0)||String(x.name).localeCompare(String(y.name),'zh'));
      cnt.innerHTML=(!groups().length&&window.__LIBERR)
        ? '资料库未就绪 · <span class="clink" id="libRetry">重试</span>'
        : (!groups().length? '资料库加载中…' : `${groups().length} ${copy[0]} · ${copy[1]} ${a.length}${gn==='all'?'':' · '+(window.__gen.lab[gn]||'未定世代')}`);
      drawDist();
      grid.innerHTML=(a.length?a.map(x=>{
        const linked=memOfGroup(x),mc=linked.length;
        const roster=linked.slice(0,3).map(m=>window.KPMemberFacts?.get(m.id)?.stage).filter(Boolean).join('、');
        const isLocal=!!OV.g[x.key];
        return `<div class="lcard ${isLocal?'local':''}${x.__stage?' staged':''}" data-g="${esc(x.name)}" data-key="${esc(x.key)}">
          <div class="lops"><span class="lop" data-edit-g="${esc(x.key)}">改</span><span class="lop" data-del-g="${esc(x.key)}">删</span></div>
          <div class="lt"><b>${esc(x.name)}</b>${x.type?`<em>${esc(cardType(x.type))}</em>`:''}${genLabel(x.name,x.key)?`<small class="lgen" data-gen-code="${esc(genOfN(x.name)||genOfN(x.key))}">${esc(genLabel(x.name,x.key))}</small>`:''}</div>
          <div class="le">${esc(x.en||'')}</div>
          <div class="lm">${[cardCompany(x.co),x.deb?(String(x.deb).slice(0,7)+' '+copy[3]):'',roster||(cardLocale()==='zh-CN'?String(x.mem||'').slice(0,38):'')].filter(Boolean).map(esc).join(' · ')}</div>
          <div class="lf">${x.fan?`<span>${esc(copy[4])} ${esc(x.fan)}</span>`:''}${mc?`<span class="lmem" data-lmk="${esc(gKeys(x).join('|'))}" data-lmn="${esc(x.name)}">${esc(copy[5])} ${mc} →</span>`:''}</div>
        </div>`;}).join(''):(groups().length?'<div class="lnone">没有匹配的团体</div>'
          :'<div class="lnone">'+(window.__LIBERR?'资料库未就绪，点上方「重试」':'资料库加载中，稍等…')+'</div>'));
    } else {
      let a=members();
      if(gFilter){ const ks=new Set(gFilter.split('|')); a=a.filter(x=>ks.has(artistKey(x.g))||[...ks].some(k=>String(x.id).endsWith('@'+k))); }
      if(gn!=='all') a=a.filter(x=>{ if(window.isNonK(x.g)||window.isNonK(x.id)) return false; const g=genOfN(x.g)||genOfN(String(x.id).split('@').pop()||''); return gn==='none'?!g:g===gn; });
      if(kw) a=a.filter(x=>_hit(x,kw));
      a.sort((x,y)=>(kw?libraryScore(y,kw)-libraryScore(x,kw):0)||String(x.g).localeCompare(String(y.g),'zh')||String(x.name).localeCompare(String(y.name),'zh'));
      drawDist();
      cnt.textContent=`${members().length} ${copy[2]} · ${copy[1]} ${a.length}${gFilter?(' · 只看 '+gName):''}${gn==='all'?'':' · '+(window.__gen.lab[gn]||'未定世代')}`;
      grid.innerHTML=a.length?a.map(x=>`<div class="lcard ${OV.m[x.id]?'local':''}${x.__stage?' staged':''}" data-m="${esc(x.id)}">
        <div class="lops"><span class="lop" data-edit-m="${esc(x.id)}">改</span><span class="lop" data-del-m="${esc(x.id)}">删</span></div>
        <div class="lt"><b>${esc(x.name||x.en)}</b><em>${esc(copy[5])}</em></div>
        <div class="le">${esc([x.en,x.zh].filter(v=>v&&v!==x.name).join(' · '))}</div>
        <div class="lm">${x.g?`<span class="lmem" data-lg="${esc(gDisp(x.g))}">${esc(gDisp(x.g))} ↗</span>`:''}</div>
      </div>`).join(''):'<div class="lnone">没有匹配的成员</div>';
    }
  }

  lib.addEventListener('click',async e=>{
    if(!e.target.closest||!e.target.closest('#libRetry')) return;
    const t=e.target.closest('#libRetry'); t.textContent='加载中…';
    try{ window.__LIBP=null; await window.__ensureLib(); }catch(err){}
    paint();
  });
  /* 编辑器 */
  const ed=lib.querySelector('#libEdit'), edBody=lib.querySelector('#leBody'), edTitle=lib.querySelector('#leTitle');
  let editing=null;
  const FIELDS={
    group:[['name','中文名/主名','text'],['en','英文名/原文','text'],['type','类型（男团/女团/混声/乐队/企划/个人）','text'],
           ['co','公司/厂牌','text'],['deb','出道日期 YYYY-MM-DD','text'],['mem','成员列表（用 · 分隔）','text'],
           ['fan','粉丝名','text'],['lead','简介','area']],
    member:[['name','姓名（中文）','text'],['en','外文名','text'],['zh','汉字名/备注','text'],['g','所属团体','text']]
  };
  function openEdit(kind,rec){
    editing={kind,rec};
    const f=FIELDS[kind];
    edTitle.textContent=(rec?'编辑':'新增')+(kind==='group'?'团体':'成员');
    edBody.innerHTML=f.map(([k,label,type])=>{
      const v=rec?(rec[k]||''):'';
      return `<div><label>${label}</label>${type==='area'?`<textarea data-f="${k}">${esc(v)}</textarea>`:`<input data-f="${k}" value="${esc(v)}">`}</div>`;
    }).join('');
    ed.classList.add('on');
    setTimeout(()=>edBody.querySelector('input,textarea')?.focus(),60);
  }
  function closeEdit(){ ed.classList.remove('on'); editing=null; }
  function saveEdit(){
    if(!editing) return;
    const {kind,rec}=editing; const obj={};
    edBody.querySelectorAll('[data-f]').forEach(el=>obj[el.dataset.f]=el.value.trim());
    if(!obj.name){ alert('主名不能为空'); return; }
    if(kind==='group'){
      const key=rec?rec.key:artistKey(obj.name);
      const old=groups().find(x=>x.key===key)||{};
      const diff=Object.keys(obj).filter(f=>String(old[f]||'')!==String(obj[f]||''));
      STG.g[key]=Object.assign({},STG.g[key]||{},obj);
      log('修改'+(rec?'':'/新增'),'团体',obj.name,'字段：'+(diff.join('、')||'无'));
    } else {
      const id=rec?rec.id:(obj.name+'@'+artistKey(obj.g||''));
      const old=members().find(x=>x.id===id)||{};
      const diff=Object.keys(obj).filter(f=>String(old[f]||'')!==String(obj[f]||''));
      STG.m[id]=Object.assign({},STG.m[id]||{},obj);
      log('修改'+(rec?'':'/新增'),'成员',obj.name,'字段：'+(diff.join('、')||'无'));
    }
    saveSTG(); stgBadge(); closeEdit(); paint();
  }
  ed.addEventListener('click',e=>{
    if(e.target.closest('#leX')||e.target.closest('#leCancel')||e.target===ed) closeEdit();
    if(e.target.closest('#leSave')) saveEdit();
  });

  /* 交互 */
  lib.addEventListener('click',e=>{
    if(e.target.closest('#libX')||e.target===lib){ closeLib(); return; }
    const eg=e.target.closest('[data-edit-g]'); if(eg){ e.stopPropagation(); const k=eg.dataset.editG; openEdit('group',groups().find(x=>x.key===k)); return; }
    const em=e.target.closest('[data-edit-m]'); if(em){ e.stopPropagation(); const id=em.dataset.editM; openEdit('member',members().find(x=>x.id===id)); return; }
    const dg=e.target.closest('[data-del-g]'); if(dg){ e.stopPropagation(); const k=dg.dataset.delG;
      if(confirm('删除该团体？（先进待审区，自检通过才正式生效）')){ STG.del.g=[...new Set([...(STG.del.g||[]),k])]; delete STG.g[k];
        log('删除','团体',k,'移入待审区'); saveSTG(); stgBadge(); paint(); } return; }
    const dm=e.target.closest('[data-del-m]'); if(dm){ e.stopPropagation(); const id=dm.dataset.delM;
      if(confirm('删除该成员？（先进待审区，自检通过才正式生效）')){ STG.del.m=[...new Set([...(STG.del.m||[]),id])]; delete STG.m[id];
        log('删除','成员',id,'移入待审区'); saveSTG(); stgBadge(); paint(); } return; }
    const gs=e.target.closest('[data-gnseg]'); if(gs){ e.stopPropagation(); gn=gs.dataset.gnseg;
      lib.querySelectorAll('.lchip[data-gn]').forEach(x=>x.classList.toggle('on',x.dataset.gn===gn));
      paint(); return; }
    const lm=e.target.closest('[data-lmk]'); if(lm){ e.stopPropagation(); gFilter=lm.dataset.lmk; gName=lm.dataset.lmn||''; mode='member'; q.value=''; syncMode(); paint(); return; }
    const lg=e.target.closest('[data-lg]'); if(lg){ e.stopPropagation(); gFilter=''; mode='group'; syncMode(); q.value=lg.dataset.lg; paint(); return; }
    const ch=e.target.closest('.lchip'); if(ch){
      const sc=ch.dataset.gn!==undefined?'.lchip[data-gn]':(ch.dataset.ty!==undefined?'.lchip.t':'.lchip[data-mode]');
      lib.querySelectorAll(sc).forEach(x=>x.classList.remove('on')); ch.classList.add('on');
      if(ch.dataset.mode){ mode=ch.dataset.mode; gFilter=''; gName=''; syncMode(); }
      else if(ch.dataset.gn!==undefined){ gn=ch.dataset.gn; }
      else ty=ch.dataset.ty;
      paint(); return;
    }
    const c=e.target.closest('.lcard');
    if(c){
      if(c.dataset.g){ closeLib(); window.openArtist(c.dataset.g); }
      else if(c.dataset.m){ closeLib(); window.__openMember?window.__openMember(c.dataset.m):window.openArtist(c.dataset.m.split('@').pop()); }
    }
  });
  function syncMode(){
    lib.querySelectorAll('.lchip[data-mode]').forEach(x=>x.classList.toggle('on',x.dataset.mode===mode));
    lib.querySelectorAll('.lchip.t').forEach(x=>{ x.style.display=mode==='group'?'':'none'; if(mode!=='group') x.classList.remove('on'); });
    if(mode==='group'){ lib.querySelectorAll('.lchip.t').forEach(x=>x.classList.toggle('on',x.dataset.ty===ty)); }
    lib.querySelectorAll('.lchip[data-gn]').forEach(x=>x.classList.toggle('on',x.dataset.gn===gn));
  }
  q.addEventListener('input',paint);
  const _go=lib.querySelector('#libGo');
  if(_go) _go.addEventListener('click',()=>{ paint(); q.blur(); });
  q.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); paint(); } });
  window.__libPaint=paint;

  /* 自检 */
  function selfCheck(){
    const gs=groups(), ms=members(); const NG=new Set(gs.map(x=>x.key)), issues=[], tips=[], ok=[];
    const seenG=new Map();
    gs.forEach(x=>{
      if(!x.name) issues.push(`团体缺少名称：${x.key}`);
      if(!x.type) issues.push(`${x.name}：缺类型`);
      if(x.deb && !/^\d{4}(-\d{2}(-\d{2})?)?$/.test(x.deb)) issues.push(`${x.name}：出道日期格式异常（${x.deb}）`);
      const k=artistKey(x.name);
      if(seenG.has(k)) issues.push(`团体重名：${x.name} 与 ${seenG.get(k)}`);
      else seenG.set(k,x.name);
      if(/^[\uac00-\ud7a3]/.test(x.name)) tips.push(`${x.name}：主名仍是韩文，暂无官方中文名`);
    });
    const seenM=new Map();
    ms.forEach(x=>{
      if(!x.name) issues.push(`成员缺少姓名：${x.id}`);
      if(!x.g) issues.push(`${x.name}：未填所属团体`);
      else if(!NG.has(artistKey(x.g)) && !gs.some(g=>artistKey(g.name)===artistKey(x.g))) issues.push(`${x.name}：所属团体「${x.g}」不在库中`);
      const k=artistKey(x.name)+'|'+artistKey(x.g||'');
      if(seenM.has(k)) issues.push(`成员重复：${x.name}（${x.g}）`);
      else seenM.set(k,x.name);
    });
    const orphan=gs.filter(g=>!ms.some(m=>artistKey(m.g)===g.key));
    const noLead=gs.filter(g=>!g.lead&&!g.co).length;
    ok.push(`团体 ${gs.length} 组 / 成员 ${ms.length} 位`);
    ok.push(`成员齐全的团体：${gs.length-orphan.length} 组，无成员 ${orphan.length} 组`);
    ok.push(`缺公司或简介：${noLead} 组`);
    ok.push(`本地改动：${dirty()} 项`);
    chk.classList.add('on');
    chk.innerHTML=`<b>自检结果：${issues.length?`<span class="bad">${issues.length} 个问题</span>`:'<span class="good">全部通过</span>'}</b>`
      +ok.map(x=>`<div class="good">· ${esc(x)}</div>`).join('')
      +(issues.length?issues.slice(0,40).map(x=>`<div class="bad">· ${esc(x)}</div>`).join(''):'')
      +(tips.length?`<div class="good" style="opacity:.75;margin-top:6px">提示 ${tips.length} 条（不影响校验）</div>`+tips.slice(0,12).map(x=>`<div style="opacity:.7">· ${esc(x)}</div>`).join(''):'');
    return issues;
  }

  /* 导入导出 */
  lib.querySelector('#libAdd').addEventListener('click',()=>openEdit(mode==='group'?'group':'member',null));
  lib.querySelector('#libCheck').addEventListener('click',selfCheck);
  lib.querySelector('#libExport').addEventListener('click',()=>{
    const blob=new Blob([JSON.stringify(OV,null,1)],{type:'application/json'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob);
    a.download='kpulse_library_overlay_'+new Date().toISOString().slice(0,10)+'.json'; a.click();
  });
  lib.querySelector('#libImport').addEventListener('click',()=>lib.querySelector('#libFile').click());
  lib.querySelector('#libFile').addEventListener('change',async e=>{
    const f=e.target.files[0]; if(!f) return;
    try{ const d=JSON.parse(await f.text());
      OV={g:d.g||{},m:d.m||{},del:{g:(d.del&&d.del.g)||[],m:(d.del&&d.del.m)||[]}};
      save(); paint(); selfCheck();
    }catch(err){ alert('JSON 解析失败：'+err.message); }
    e.target.value='';
  });
  lib.querySelector('#libReset').addEventListener('click',()=>{
    if(!confirm('撤销全部本地增删改，恢复到内置数据？')) return;
    OV={g:{},m:{},del:{g:[],m:[]}}; STG={g:{},m:{},del:{g:[],m:[]}};
    save(); saveSTG(); log('撤销','全部','—','恢复内置数据'); stgBadge(); paint(); chk.classList.remove('on');
  });


  /* ===== 4.1 只读模式 / 维护模式 / 问题清单 ===== */
  /* 只存放摘要，明文不落代码 */
  const MAINT_HASH='f25be343beba9146ff2cff9f942110e2f8b0e4faad536fafa0b49ac07c91df2c';
  async function hashCode(t){
    const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t.trim().toUpperCase()));
    return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
  }
  /* 维护模式：连点版本号 5 次，或地址带 #maint */
  let taps=0,tapT=0;
  async function unlock(){
    const code=prompt('维护码','');
    if(code===null) return;
    let h=''; try{ h=await hashCode(code); }catch(e){ h=''; }
    if(h===MAINT_HASH){
      document.body.classList.add('maint'); sessionStorage.setItem('kpulse.maint','1');
      lib.querySelector('#libMaint').textContent='维护中';
      log('解锁','维护入口','—','维护模式已开启');
    } else { alert('维护码不正确。'); }
  }
  lib.querySelector('#libMaint').addEventListener('click',unlock);
  document.addEventListener('click',e=>{
    if(!e.target.closest('.vbadge,#ver')) return;
    const now=Date.now(); taps = (now-tapT<1200)?taps+1:1; tapT=now;
    if(taps>=5){ taps=0; unlock(); }
  });
  if(sessionStorage.getItem('kpulse.maint')==='1'||location.hash==='#maint') document.body.classList.add('maint');

  /* ===== 7.0 · 待审区 / 操作记录 ===== */
  const stgEl=lib.querySelector('#stgp'), stgBody=lib.querySelector('#stgBody');
  const audEl=lib.querySelector('#audp'), audBody=lib.querySelector('#audBody');
  function stgBadge(){
    const n=stgCount();
    const b=lib.querySelector('#libStageN'); if(b) b.textContent=n;
    const btn=lib.querySelector('#libStage'); if(btn) btn.classList.toggle('hot',n>0);
  }
  function stgRender(){
    const rows=[];
    Object.keys(STG.g).forEach(k=>{ const cur=groups().find(x=>x.key===k)||{}; rows.push({t:OV.g[k]?'修改':'新增',ty:'团体',k,nm:cur.name||k,fs:Object.keys(STG.g[k])}); });
    Object.keys(STG.m).forEach(k=>{ const cur=members().find(x=>x.id===k)||{}; rows.push({t:OV.m[k]?'修改':'新增',ty:'成员',k,nm:cur.name||k,fs:Object.keys(STG.m[k])}); });
    (STG.del.g||[]).forEach(k=>rows.push({t:'删除',ty:'团体',k,nm:k}));
    (STG.del.m||[]).forEach(k=>rows.push({t:'删除',ty:'成员',k,nm:k}));
    stgBody.innerHTML = rows.length ? rows.map(r=>`<div class="sitem"><b>${r.t}</b> ${esc(r.nm)}
      <span class="k">${esc(r.ty)} · ${esc(r.k)}</span>${r.fs?`<br><span class="k">字段：${r.fs.map(esc).join(' · ')}</span>`:''}</div>`).join('')
      : '<div class="aempty">暂无待审改动。维护模式下编辑或删除条目，都会先落到这里，自检通过才并入正式数据。</div>';
  }
  function audRender(){
    const a=AUD.slice().reverse();
    audBody.innerHTML = a.length ? a.map(x=>`<div class="sitem"><b>${esc(x.act)}</b> ${esc(x.ty||'')}
      <span class="k">${esc(x.key||'')}</span><br><span class="k">${esc(x.det||'')}</span>
      <div class="k">${esc(x.ts)} · ${esc(x.who||'')}</div></div>`).join('')
      : '<div class="aempty">暂无操作记录。</div>';
  }
  function approve(){
    const issues=selfCheck();
    if(issues.length){ alert('自检未通过（'+issues.length+' 项），改动仍留在待审区，不并入正式数据。'); return; }
    let n=0;
    Object.keys(STG.g).forEach(k=>{ OV.g[k]=Object.assign({},OV.g[k]||{},STG.g[k]); n++; });
    Object.keys(STG.m).forEach(k=>{ OV.m[k]=Object.assign({},OV.m[k]||{},STG.m[k]); n++; });
    (STG.del.g||[]).forEach(k=>{ if(!(OV.del.g||[]).includes(k)) OV.del.g.push(k); delete OV.g[k]; n++; });
    (STG.del.m||[]).forEach(k=>{ if(!(OV.del.m||[]).includes(k)) OV.del.m.push(k); delete OV.m[k]; n++; });
    log('上架','全部',n+' 项','自检通过后并入正式数据');
    STG={g:{},m:{},del:{g:[],m:[]}};
    save(); saveSTG(); stgBadge(); stgRender(); paint();
  }
  lib.querySelector('#libStage').addEventListener('click',()=>{ stgRender(); stgEl.classList.add('on'); });
  lib.querySelector('#libAudit').addEventListener('click',()=>{ audRender(); audEl.classList.add('on'); });
  stgEl.addEventListener('click',e=>{
    if(e.target.id==='stgX'){ stgEl.classList.remove('on'); return; }
    if(e.target.id==='stgChk'){ selfCheck(); return; }
    if(e.target.id==='stgOk'){ approve(); return; }
    if(e.target.id==='stgDrop'){ if(!confirm('丢弃待审区的全部改动？')) return;
      STG={g:{},m:{},del:{g:[],m:[]}}; saveSTG(); log('丢弃','全部','—','待审改动作废'); stgBadge(); stgRender(); paint(); }
  });
  audEl.addEventListener('click',e=>{ if(e.target.id==='audX'){ audEl.classList.remove('on'); } });

  /* ===== 7.1 · 问题上报：真实通道 + 断点重提 ===== */
  const repEl=lib.querySelector('#repp'), repBody=lib.querySelector('#repBody');
  window.__REPLSNAP={"reports": [{"report_id": "40243df1-1092-454e-8520-dabefb1e7dbf", "related_type": "ui", "related_id": "ymZCwVOCanNO", "issue_type": "其他", "title": "历史测试条目", "description": "", "snapshot": {"legacy_key": "ymZCwVOCanNO", "legacy_kind": "其他"}, "status": "closed", "created_at": "2026-12-11 15:03:22", "last_detected_at": "2026-12-11 15:03:22", "resolved_at": "2026-12-11 15:03:22", "verified_at": "2026-12-11 15:03:22", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 ymZCwVOCanNO）"}], "source": "manual", "dedup_key": "ui|ymzcwvocanno|其他"}, {"report_id": "2e4321d0-acee-4d2f-967a-ede41e0b5941", "related_type": "artist", "related_id": "rmxify6ikmn4h", "issue_type": "翻译错误", "title": "验证通道 · NMIXX", "description": "自动测试:确认上报可入库", "snapshot": {"legacy_key": "rmxify6ikmn4h", "legacy_kind": "名字 / 译名有误"}, "status": "closed", "created_at": "2026-12-11 15:03:22", "last_detected_at": "2026-12-11 15:03:22", "resolved_at": "2026-12-11 15:03:22", "verified_at": "2026-12-11 15:03:22", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxify6ikmn4h）"}], "source": "manual", "dedup_key": "artist|rmxify6ikmn4h|翻译错误"}, {"report_id": "809e3ba5-f930-4845-8044-6c41bece489d", "related_type": "artist", "related_id": "rmxigfcskz3rx", "issue_type": "资料缺失", "title": "A2OLITE", "description": "成员详细页", "snapshot": {"legacy_key": "rmxigfcskz3rx", "legacy_kind": "数据缺失"}, "status": "closed", "created_at": "2026-12-11 15:03:22", "last_detected_at": "2026-12-11 15:03:22", "resolved_at": "2026-12-11 15:03:22", "verified_at": "2026-12-11 15:03:22", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxigfcskz3rx）"}], "source": "manual", "dedup_key": "artist|rmxigfcskz3rx|资料缺失"}, {"report_id": "148c802d-5bbb-4e44-9283-76edaec4241c", "related_type": "artist", "related_id": "rmximv3odr1g8", "issue_type": "其他", "title": "测试增删改查数据库内容（先增加并查询，试修改试查询，后删除，再查询）", "description": "", "snapshot": {"legacy_key": "rmximv3odr1g8", "legacy_kind": "其他"}, "status": "closed", "created_at": "2026-12-11 15:03:22", "last_detected_at": "2026-12-11 15:03:22", "resolved_at": "2026-12-11 15:03:22", "verified_at": "2026-12-11 15:03:22", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmximv3odr1g8）"}], "source": "manual", "dedup_key": "artist|rmximv3odr1g8|其他"}, {"report_id": "5828f033-5013-4cae-abc3-f7cc9e0a5273", "related_type": "artist", "related_id": "rmxiz594zwjt3", "issue_type": "其他", "title": "你是谁", "description": "", "snapshot": {"legacy_key": "rmxiz594zwjt3", "legacy_kind": "其他"}, "status": "rejected", "created_at": "2026-12-11 20:46:03", "last_detected_at": "2026-12-11 20:46:03", "resolved_at": "2026-12-11 20:46:03", "verified_at": null, "history": [{"status": "rejected", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 无充分数据，原键 rmxiz594zwjt3）"}], "source": "manual", "dedup_key": "artist|rmxiz594zwjt3|其他"}, {"report_id": "03a5a789-6669-4713-ac7c-cbf00245ffa9", "related_type": "artist", "related_id": "rmxizl7d1wicn", "issue_type": "资料缺失", "title": "TUIDE", "description": "HYBE旗下新女团", "snapshot": {"legacy_key": "rmxizl7d1wicn", "legacy_kind": "数据缺失"}, "status": "closed", "created_at": "2026-12-11 20:55:45", "last_detected_at": "2026-12-11 20:55:45", "resolved_at": "2026-12-11 20:55:45", "verified_at": "2026-12-11 20:55:45", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxizl7d1wicn）"}], "source": "manual", "dedup_key": "artist|rmxizl7d1wicn|资料缺失"}, {"report_id": "c614f05f-7efe-49d0-9ab3-2acab279d2d0", "related_type": "artist", "related_id": "rmxizz45dct0k", "issue_type": "申请收录", "title": "CLOSE YOUR EYES", "description": "(维护台自测提交,已作废,不建条目)", "snapshot": {"legacy_key": "rmxizz45dct0k", "legacy_kind": "申请收录艺人 / 团体"}, "status": "closed", "created_at": "2026-12-11 21:10:02", "last_detected_at": "2026-12-11 21:10:02", "resolved_at": "2026-12-11 21:10:02", "verified_at": "2026-12-11 21:10:02", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxizz45dct0k）"}], "source": "manual", "dedup_key": "artist|rmxizz45dct0k|申请收录"}, {"report_id": "648a8ea1-e3b4-4af1-8184-61981c52835e", "related_type": "artist", "related_id": "rmxj0160az9cc", "issue_type": "申请收录", "title": "CLOSE YOUR EYES", "description": "(维护台自测提交,已作废,不建条目)", "snapshot": {"legacy_key": "rmxj0160az9cc", "legacy_kind": "申请收录艺人 / 团体"}, "status": "closed", "created_at": "2026-12-11 21:10:02", "last_detected_at": "2026-12-11 21:10:02", "resolved_at": "2026-12-11 21:10:02", "verified_at": "2026-12-11 21:10:02", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxj0160az9cc）"}], "source": "manual", "dedup_key": "artist|rmxj0160az9cc|申请收录"}, {"report_id": "c3c60fe1-b3b6-43f3-8553-081f0a4a091e", "related_type": "artist", "related_id": "rmxj029j8czjv", "issue_type": "申请收录", "title": "CLOSE YOUR EYES", "description": "(维护台自测提交,已作废,不建条目)", "snapshot": {"legacy_key": "rmxj029j8czjv", "legacy_kind": "申请收录艺人 / 团体"}, "status": "closed", "created_at": "2026-12-11 21:10:02", "last_detected_at": "2026-12-11 21:10:02", "resolved_at": "2026-12-11 21:10:02", "verified_at": "2026-12-11 21:10:02", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxj029j8czjv）"}], "source": "manual", "dedup_key": "artist|rmxj029j8czjv|申请收录"}, {"report_id": "412c516c-0ebd-4a8f-8351-81204ddff472", "related_type": "artist", "related_id": "rmxj02b4je9uz", "issue_type": "申请收录", "title": "CLOSE YOUR EYES", "description": "(维护台自测提交,已作废,不建条目)", "snapshot": {"legacy_key": "rmxj02b4je9uz", "legacy_kind": "申请收录艺人 / 团体"}, "status": "closed", "created_at": "2026-12-11 21:10:02", "last_detected_at": "2026-12-11 21:10:02", "resolved_at": "2026-12-11 21:10:02", "verified_at": "2026-12-11 21:10:02", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxj02b4je9uz）"}], "source": "manual", "dedup_key": "artist|rmxj02b4je9uz|申请收录"}, {"report_id": "30ad3636-1a1c-412e-81dc-2bcb7bb1ec8d", "related_type": "artist", "related_id": "rmxj0ec3enav0", "issue_type": "资料缺失", "title": "存在团数据缺失", "description": "可通过团成员的百科去填补团数据的缺口", "snapshot": {"legacy_key": "rmxj0ec3enav0", "legacy_kind": "数据缺失"}, "status": "closed", "created_at": "2026-12-11 21:21:31", "last_detected_at": "2026-12-11 21:21:31", "resolved_at": "2026-12-11 21:21:31", "verified_at": "2026-12-11 21:21:31", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxj0ec3enav0）"}], "source": "manual", "dedup_key": "artist|rmxj0ec3enav0|资料缺失"}, {"report_id": "6bc3cf6d-89f0-4fed-9c1a-980eacc0cb4e", "related_type": "artist", "related_id": "rmxj0fzzshiar", "issue_type": "申请收录", "title": "Cortis", "description": "HYBE", "snapshot": {"legacy_key": "rmxj0fzzshiar", "legacy_kind": "申请收录艺人 / 团体"}, "status": "closed", "created_at": "2026-12-11 21:19:46", "last_detected_at": "2026-12-11 21:19:46", "resolved_at": "2026-12-11 21:19:46", "verified_at": "2026-12-11 21:19:46", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxj0fzzshiar）"}], "source": "manual", "dedup_key": "artist|rmxj0fzzshiar|申请收录"}, {"report_id": "4fcd2d69-f99d-4b70-bd29-2c3fa7537928", "related_type": "ui", "related_id": "t8gAUNZsdIZD", "issue_type": "其他", "title": "历史测试条目", "description": "", "snapshot": {"legacy_key": "t8gAUNZsdIZD", "legacy_kind": "其他"}, "status": "closed", "created_at": "2026-12-12 01:04:00", "last_detected_at": "2026-12-12 01:04:00", "resolved_at": "2026-12-12 01:04:00", "verified_at": "2026-12-12 01:04:00", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 t8gAUNZsdIZD）"}], "source": "manual", "dedup_key": "ui|t8gaunzsdizd|其他"}, {"report_id": "1da4afc6-6195-4d79-af91-84d7120bc69e", "related_type": "ui", "related_id": "1DbfWqGZa8J1", "issue_type": "其他", "title": "历史测试条目", "description": "", "snapshot": {"legacy_key": "1DbfWqGZa8J1", "legacy_kind": "其他"}, "status": "closed", "created_at": "2026-12-12 01:04:00", "last_detected_at": "2026-12-12 01:04:00", "resolved_at": "2026-12-12 01:04:00", "verified_at": "2026-12-12 01:04:00", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 1DbfWqGZa8J1）"}], "source": "manual", "dedup_key": "ui|1dbfwqgza8j1|其他"}, {"report_id": "5b741957-9deb-4929-b559-8f67bd240574", "related_type": "ui", "related_id": "Zlbpx2HoP8wi", "issue_type": "其他", "title": "历史测试条目", "description": "", "snapshot": {"legacy_key": "Zlbpx2HoP8wi", "legacy_kind": "其他"}, "status": "closed", "created_at": "2026-12-12 01:04:00", "last_detected_at": "2026-12-12 01:04:00", "resolved_at": "2026-12-12 01:04:00", "verified_at": "2026-12-12 01:04:00", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 Zlbpx2HoP8wi）"}], "source": "manual", "dedup_key": "ui|zlbpx2hop8wi|其他"}, {"report_id": "89b91fb4-cd66-4fab-a830-b40032940c50", "related_type": "ui", "related_id": "bn4clvTVsZmq", "issue_type": "其他", "title": "历史测试条目", "description": "", "snapshot": {"legacy_key": "bn4clvTVsZmq", "legacy_kind": "其他"}, "status": "closed", "created_at": "2026-12-12 01:04:00", "last_detected_at": "2026-12-12 01:04:00", "resolved_at": "2026-12-12 01:04:00", "verified_at": "2026-12-12 01:04:00", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 bn4clvTVsZmq）"}], "source": "manual", "dedup_key": "ui|bn4clvtvszmq|其他"}, {"report_id": "27199e3b-aa7f-4108-9d37-5dfa07ed2c62", "related_type": "ui", "related_id": "rmxj8b8pxbpo1", "issue_type": "其他", "title": "历史测试条目", "description": "", "snapshot": {"legacy_key": "rmxj8b8pxbpo1", "legacy_kind": "其他"}, "status": "closed", "created_at": "2026-12-12 01:04:00", "last_detected_at": "2026-12-12 01:04:00", "resolved_at": "2026-12-12 01:04:00", "verified_at": "2026-12-12 01:04:00", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxj8b8pxbpo1）"}], "source": "manual", "dedup_key": "ui|rmxj8b8pxbpo1|其他"}, {"report_id": "b8f1e165-d47e-4b8b-9442-26cd554a7cfd", "related_type": "ui", "related_id": "rmxj8c28fvefe", "issue_type": "其他", "title": "历史测试条目", "description": "", "snapshot": {"legacy_key": "rmxj8c28fvefe", "legacy_kind": "其他"}, "status": "closed", "created_at": "2026-12-12 01:04:00", "last_detected_at": "2026-12-12 01:04:00", "resolved_at": "2026-12-12 01:04:00", "verified_at": "2026-12-12 01:04:00", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxj8c28fvefe）"}], "source": "manual", "dedup_key": "ui|rmxj8c28fvefe|其他"}, {"report_id": "7d70d803-de01-4634-84df-628ba5512cb0", "related_type": "ui", "related_id": "rmxj8chon28vp", "issue_type": "其他", "title": "历史测试条目", "description": "", "snapshot": {"legacy_key": "rmxj8chon28vp", "legacy_kind": "其他"}, "status": "closed", "created_at": "2026-12-12 01:04:00", "last_detected_at": "2026-12-12 01:04:00", "resolved_at": "2026-12-12 01:04:00", "verified_at": "2026-12-12 01:04:00", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxj8chon28vp）"}], "source": "manual", "dedup_key": "ui|rmxj8chon28vp|其他"}, {"report_id": "d550c446-1476-45a6-a8e7-f7da40a66aa5", "related_type": "ui", "related_id": "i2tLuW0cxJ34", "issue_type": "其他", "title": "历史测试条目", "description": "", "snapshot": {"legacy_key": "i2tLuW0cxJ34", "legacy_kind": "其他"}, "status": "closed", "created_at": "2026-12-12 01:07:00", "last_detected_at": "2026-12-12 01:07:00", "resolved_at": "2026-12-12 01:07:00", "verified_at": "2026-12-12 01:07:00", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 i2tLuW0cxJ34）"}], "source": "manual", "dedup_key": "ui|i2tluw0cxj34|其他"}, {"report_id": "50452f62-7811-4351-8231-905a8559e48a", "related_type": "ui", "related_id": "rmxj8j92ka1xb", "issue_type": "其他", "title": "历史测试条目", "description": "", "snapshot": {"legacy_key": "rmxj8j92ka1xb", "legacy_kind": "其他"}, "status": "closed", "created_at": "2026-12-12 01:07:00", "last_detected_at": "2026-12-12 01:07:00", "resolved_at": "2026-12-12 01:07:00", "verified_at": "2026-12-12 01:07:00", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxj8j92ka1xb）"}], "source": "manual", "dedup_key": "ui|rmxj8j92ka1xb|其他"}, {"report_id": "c7ef70ff-994f-40fd-a790-7ff3887540d3", "related_type": "ui", "related_id": "rmxjbcoictiy9", "issue_type": "其他", "title": "历史测试条目", "description": "", "snapshot": {"legacy_key": "rmxjbcoictiy9", "legacy_kind": "其他"}, "status": "closed", "created_at": "2026-12-12 03:30:51", "last_detected_at": "2026-12-12 03:30:51", "resolved_at": "2026-12-12 03:30:51", "verified_at": "2026-12-12 03:30:51", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxjbcoictiy9）"}], "source": "manual", "dedup_key": "ui|rmxjbcoictiy9|其他"}, {"report_id": "96855e34-ad88-49dd-a2f5-8a907b3e233d", "related_type": "ui", "related_id": "rmxjbee0mjv1s", "issue_type": "其他", "title": "历史测试条目", "description": "", "snapshot": {"legacy_key": "rmxjbee0mjv1s", "legacy_kind": "其他"}, "status": "closed", "created_at": "2026-12-12 03:30:51", "last_detected_at": "2026-12-12 03:30:51", "resolved_at": "2026-12-12 03:30:51", "verified_at": "2026-12-12 03:30:51", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxjbee0mjv1s）"}], "source": "manual", "dedup_key": "ui|rmxjbee0mjv1s|其他"}, {"report_id": "bf86732b-96da-4c02-a0f8-fb1a66776fbc", "related_type": "ui", "related_id": "rmxkeal8fuevh", "issue_type": "其他", "title": "历史测试条目", "description": "", "snapshot": {"legacy_key": "rmxkeal8fuevh", "legacy_kind": "其他"}, "status": "closed", "created_at": "2026-12-12 21:39:50", "last_detected_at": "2026-12-12 21:39:50", "resolved_at": "2026-12-12 21:39:50", "verified_at": "2026-12-12 21:39:50", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 rmxkeal8fuevh）"}], "source": "manual", "dedup_key": "ui|rmxkeal8fuevh|其他"}, {"report_id": "62c02714-32e1-4366-aab5-8a2030d6e3f0", "related_type": "artist", "related_id": "selftest-2312", "issue_type": "通道自检", "title": "上报通道", "description": "巡检自测消息，确认通道可用", "snapshot": {"legacy_key": "selftest-2312", "legacy_kind": "通道自检"}, "status": "closed", "created_at": "2026-12-15 00:28:46", "last_detected_at": "2026-12-15 00:28:46", "resolved_at": "2026-12-15 00:28:46", "verified_at": "2026-12-15 00:28:46", "history": [{"status": "closed", "time": "2026-12-15 03:08:53", "operator": "迁移脚本", "note": "从旧台账迁移（原状态 已解决，原键 selftest-2312）"}], "source": "manual", "dedup_key": "artist|selftest-2312|通道自检"}, {"report_id": "684d970d-7aa1-4c6e-ae4e-4c6656ad8182", "related_type": "artist", "related_id": "柳智敏（官方翻译刘知珉）", "issue_type": "资料缺失", "title": "柳智敏（官方翻译刘知珉）", "description": "本名等未录入", "snapshot": {"ntfy": "SZmy67shHZUU", "ver": "V 18.0.0(337)", "att": [], "check": {"type": "name_present", "files": ["baike/data.json", "baike/members.json"], "name": "柳智敏（官方翻译刘知珉）"}}, "status": "closed", "created_at": "2026-12-15 16:36:15", "last_detected_at": "2026-12-15 16:39:33", "resolved_at": null, "verified_at": "2026-12-15 16:41:42", "history": [{"status": "pending", "time": "2026-12-15 16:36:15", "operator": "巡检", "note": "新建上报（待核验）"}, {"status": "closed", "time": "2026-12-15 16:41:42", "operator": "维护台", "note": "[兜底强制] 成员页已核验齐全：柳智敏@aespa 本名 유지민（刘知珉）、外文名 유지민／Karina、生日 2000-04-11、队内担当与公司均在档；19.0.0 复测 memberView 正常"}], "source": "user", "dedup_key": "artist|柳智敏（官方翻译刘知珉）|资料缺失"}, {"report_id": "ad7c8b19-1d25-4cc3-9b53-eb2c744b66e9", "related_type": "artist", "related_id": "用户上报系统不应显示其他人的上报结果", "issue_type": "其他", "title": "用户上报系统不应显示其他人的上报结果", "description": "", "snapshot": {"ntfy": "A4SJNhx8ndKZ", "ver": "V 18.0.0(337)", "att": [], "check": {"type": "manual", "reason": "其他需人工确认正确值/外部信息"}}, "status": "closed", "created_at": "2026-12-15 16:36:15", "last_detected_at": "2026-12-15 16:36:15", "resolved_at": null, "verified_at": "2026-12-15 16:41:42", "history": [{"status": "pending", "time": "2026-12-15 16:36:15", "operator": "巡检", "note": "新建上报（待核验）"}, {"status": "pending", "time": "2026-12-15 16:36:15", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "closed", "time": "2026-12-15 16:41:42", "operator": "维护台", "note": "[兜底强制] 19.0.0 已改为默认只显示本机提交，其他用户上报仅在维护码解锁的维护台可见"}], "source": "user", "dedup_key": "artist|用户上报系统不应显示其他人的上报结果|其他"}, {"report_id": "227db68e-757f-499f-a1ee-713ad4ef85af", "related_type": "artist", "related_id": "优化页面刷新，确保不会卡在旧缓存中", "issue_type": "其他", "title": "优化页面刷新，确保不会卡在旧缓存中", "description": "", "snapshot": {"ntfy": "c2gLpOYh72t1", "ver": "V 18.0.0(337)", "att": [], "check": {"type": "manual", "reason": "其他需人工确认正确值/外部信息"}}, "status": "closed", "created_at": "2026-12-15 16:36:15", "last_detected_at": "2026-12-15 16:36:15", "resolved_at": null, "verified_at": "2026-12-15 16:41:42", "history": [{"status": "pending", "time": "2026-12-15 16:36:15", "operator": "巡检", "note": "新建上报（待核验）"}, {"status": "pending", "time": "2026-12-15 16:36:15", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "closed", "time": "2026-12-15 16:41:42", "operator": "维护台", "note": "[兜底强制] 19.0.0 新增「强制刷新（绕过缓存）」按钮：带 ?t= 时间戳重开页面，绕开 CDN 与浏览器缓存"}], "source": "user", "dedup_key": "artist|优化页面刷新，确保不会卡在旧缓存中|其他"}, {"report_id": "38056802-7ed5-4205-8b7b-31d6195f0fc3", "related_type": "artist", "related_id": "继续推行universe", "issue_type": "其他", "title": "继续推行 UNIVERSE", "description": "继续，最好并入巡检内容中", "snapshot": {"ntfy": "br5bGo8zYp1w", "ver": "V 19.0.0(340)", "att": [], "check": {"type": "manual", "reason": "其他需人工确认正确值/外部信息"}}, "status": "closed", "created_at": "2026-12-15 18:22:55", "last_detected_at": "2026-12-15 18:26:04", "resolved_at": null, "verified_at": "2026-12-15 18:26:43", "history": [{"status": "pending", "time": "2026-12-15 18:22:55", "operator": "巡检", "note": "新建上报（待核验）"}, {"status": "pending", "time": "2026-12-15 18:26:04", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "closed", "time": "2026-12-15 18:26:43", "operator": "维护台", "note": "[兜底强制] 已并入巡检：19.1.0 新增 UNIVERSE 层检查与 health/universe.json 清单"}], "source": "user", "dedup_key": "artist|继续推行universe|其他"}, {"report_id": "e1d17f7f-df80-4a4d-8875-70971f3f6938", "related_type": "artist", "related_id": "导航条", "issue_type": "其他", "title": "导航条", "description": "存在分块与实际分块位置不对应问题", "snapshot": {"ntfy": "88jjxOHMVSAj", "ver": "V 20.4.0.0(360)", "att": [], "check": {"type": "manual", "reason": "其他需人工确认正确值/外部信息"}}, "status": "pending", "created_at": "2026-12-16 00:48:11", "last_detected_at": "2026-12-16 12:28:25", "resolved_at": null, "verified_at": null, "history": [{"status": "pending", "time": "2026-12-16 00:48:11", "operator": "巡检", "note": "新建上报（待核验）"}, {"status": "pending", "time": "2026-12-16 00:51:39", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 00:54:56", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 01:20:28", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 01:27:41", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 01:31:09", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 02:21:22", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 03:20:28", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 04:21:24", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 05:22:12", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 05:42:42", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 06:22:58", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 07:48:25", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 08:41:55", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 09:41:51", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 10:20:20", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 11:19:42", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 12:28:25", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}], "source": "user", "dedup_key": "artist|导航条|其他"}, {"report_id": "83a218b9-b753-4de6-9a4c-9ec8c13932d6", "related_type": "artist", "related_id": "字体", "issue_type": "其他", "title": "字体", "description": "字对比度低", "snapshot": {"ntfy": "AD7M9dfljqlY", "ver": "V 21.0.0.0(361)", "att": ["health/reports/rmxoy8lzeoih1_1.jpg"], "check": {"type": "manual", "reason": "其他需人工确认正确值/外部信息"}}, "status": "pending", "created_at": "2026-12-16 01:20:30", "last_detected_at": "2026-12-16 12:28:25", "resolved_at": null, "verified_at": null, "history": [{"status": "pending", "time": "2026-12-16 01:20:30", "operator": "巡检", "note": "新建上报（待核验）"}, {"status": "pending", "time": "2026-12-16 01:27:41", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 01:31:09", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 02:21:22", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 03:20:28", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 04:21:24", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 05:22:12", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 05:42:42", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 06:22:58", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 07:48:25", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 08:41:55", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 09:41:51", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 10:20:20", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 11:19:42", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 12:28:25", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}], "source": "user", "dedup_key": "artist|字体|其他"}, {"report_id": "ef26a645-31c8-4c86-9fa6-de3ebfdafe39", "related_type": "artist", "related_id": "出现不正常跳转，非这个团体却跳转到该团体。2、存在相同团体被区分成多个独立团体", "issue_type": "其他", "title": "出现不正常跳转，非这个团体却跳转到该团体。2、存在相同团体被区分成多个独立团体", "description": "", "snapshot": {"ntfy": "eMtDqRIGOLjT", "ver": "V 21.0.0.0(361)", "att": [], "check": {"type": "manual", "reason": "其他需人工确认正确值/外部信息"}}, "status": "pending", "created_at": "2026-12-16 01:20:30", "last_detected_at": "2026-12-16 12:28:25", "resolved_at": null, "verified_at": null, "history": [{"status": "pending", "time": "2026-12-16 01:20:30", "operator": "巡检", "note": "新建上报（待核验）"}, {"status": "pending", "time": "2026-12-16 01:27:41", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 01:31:09", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 02:21:22", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 03:20:28", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 04:21:24", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 05:22:12", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 05:42:42", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 06:22:58", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 07:48:25", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 08:41:55", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 09:41:51", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 10:20:20", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 11:19:42", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}, {"status": "pending", "time": "2026-12-16 12:28:25", "operator": "巡检", "note": "再次检测到同一异常（幂等更新）"}], "source": "user", "dedup_key": "artist|出现不正常跳转，非这个团体却跳转到该团体。2、存在相同团体被区分成多个独立团体|其他"}], "counts": {"pending": 3, "accepted": 0, "resolved": 0, "closed": 28, "rejected": 1, "exempt": 0}, "updated": "2026-12-16 12:28:25"};
  const REP_KEY='kpulse.reports.v1';
  const RP_EP=(window.KP_REPORT===undefined||window.KP_REPORT==='')
    ? 'https://ntfy.sh/kpulse-7f3a9c2d5e6b8f10' : window.KP_REPORT;
  let REP=[]; try{ REP=JSON.parse(localStorage.getItem(REP_KEY)||'[]')||[] }catch(e){ REP=[] }
  /* 单一可信源：构建注入的六状态 report_list；按稳定 dedup_key 索引，不再用随机/ntfy id 对状态 */
  const SNAP=window.__REPLSNAP||{reports:[],counts:{},updated:''};
  let LIB=SNAP.reports||[];
  const byKey={}; LIB.forEach(r=>{ byKey[r.dedup_key]=r; });
  const RST={pending:'wait',accepted:'no',resolved:'wait',closed:'ok',rejected:'na',exempt:'na'};
  const RLAB={pending:'待核验',accepted:'确认问题',resolved:'已修复待复核',closed:'已结案',rejected:'已驳回',exempt:'已豁免'};
  const normText=s=>String(s==null?'':s).replace(/\s/g,'').toLowerCase();
  const kindMap={'名字 / 译名有误':'翻译错误','数据缺失':'资料缺失','申请收录艺人 / 团体':'申请收录','通道自检':'通道自检'};
  const makeKey=(t,id,it)=>[normText(t),normText(id),normText(it)].join('|');
  let MAINT=false, PATCH_BAG=[];
  /* 运行时拉取数据仓库最新上报索引：构建注入的 SNAP 之外再做一次远端对账，
     修复后即使页面未重新构建，「我的提交」也能显示真实终态 */
  const REP_BASES=['https://cdn.jsdelivr.net/gh/zzl120111/kpop-daily-data@main',
                   'https://fastly.jsdelivr.net/gh/zzl120111/kpop-daily-data@main',
                   'https://raw.githubusercontent.com/zzl120111/kpop-daily-data/main'];
  async function repRefreshRemote(){
    for(const b of REP_BASES){
      try{
        const r=await fetch(b+'/reports/index.json?t='+Date.now(),
                           {cache:'no-store'});
        if(!r.ok) continue;
        const idx=await r.json();
        (idx.rows||[]).forEach(row=>{
          const ex=byKey[row.dedup_key];
          if(ex) Object.assign(ex,row);
          else { LIB.push(row); byKey[row.dedup_key]=row; }
        });
        if(idx.counts) SNAP.counts=idx.counts;
        if(idx.updated) SNAP.updated=idx.updated;
        repRender();
        return true;
      }catch(e){ console.warn('上报索引拉取失败', b, e&&e.message); }
    }
    return false;
  }
  const repSave=()=>{ try{ localStorage.setItem(REP_KEY,JSON.stringify(REP.slice(-200))) }catch(e){} };
  const repVer=()=>{ const t=document.querySelector('.stamp'); const m=t&&t.textContent.match(/V?\s*[\d.]+\([^)]*\)/); return m?m[0]:''; };
  const repPending=()=>REP.filter(x=>!x.ok);
  /* 本地记录状态：优先用 dedup_key 命中权威库；命中即显示真实终态，根治"已修复仍未处理" */
  const statusOf=rec=>{
    const hit=byKey[rec.dedup_key];
    if(hit) return hit.status;
    return rec.ok?'pending':'pending';
  };
  const libRecOf=rec=>byKey[rec.dedup_key]||null;
  /* 输入草稿：面板重绘/回信刷新时不清空，避免选好的类型被打回默认 */
  const IS_BETA=false;
  const DIAG={on:false,events:[],t0:Date.now(),_on:0};
  function diagDesc(el){
    if(!el)return '?';
    if(el===document)return '#document';
    if(el===window)return 'window';
    const d=[el.tagName.toLowerCase()];
    if(el.id)d.push('#'+el.id);
    const cls=(el.className&&typeof el.className==='string')?el.className.split(/\s+/).filter(Boolean).slice(0,2):[];
    cls.forEach(c=>d.push('.'+c));
    if(el.attributes)for(const a of el.attributes){ if(/^data-/.test(a.name))d.push('@'+a.name); }
    let lab=(el.getAttribute&&(el.getAttribute('aria-label')||el.title)||'');
    if(!lab)lab=(el.textContent||'').replace(/\s+/g,' ').trim().slice(0,24);
    return d.join('')+(lab?(' "'+lab+'"'):'');
  }
  function diagPush(k,extra){
    DIAG.events.push(Object.assign({t:Date.now()-DIAG.t0,k},extra||{}));
    if(DIAG.events.length>40)DIAG.events.shift();
  }
  function diagInstall(){
    if(DIAG._on)return; DIAG._on=1;
    document.addEventListener('click',e=>diagPush('click',{el:diagDesc(e.target)}),true);
    window.addEventListener('hashchange',()=>diagPush('hash',{h:location.hash||'/'}));
    document.addEventListener('change',e=>diagPush('input',{id:e.target.id||e.target.name||'',
      v:String(e.target.value||'').slice(0,40)}),true);
  }
  function diagState(){
    const sec=[...document.querySelectorAll('section')].find(s=>{
      const r=s.getBoundingClientRect();return r.top<=80&&r.bottom>80;
    });
    return {events:DIAG.events.slice(-40),
      state:{hash:location.hash||'',section:sec?sec.id:'',scrollY:Math.round(scrollY),
        vp:{w:innerWidth,h:innerHeight},ua:navigator.userAgent.slice(0,120),lang:navigator.language,
        online:navigator.onLine,ts:new Date().toISOString(),ver:repVer(),
        members:(window.__wiki&&window.__wiki.memList?window.__wiki.memList().length:0)}};
  }
  const REPD={kind:'名字 / 译名有误',target:'',note:'',picks:[]};
  const RP_FILES=RP_EP+'-f';   /* 截图走独立通道，避免图片消息混进上报流 */
  function repShrink(f,px){ return new Promise(res=>{ const fr=new FileReader();
    fr.onload=()=>{ const im=new Image(); im.onload=()=>{ let w=im.width,h=im.height;
      const k=Math.min(1,(px||1400)/Math.max(w,h)); w=Math.round(w*k); h=Math.round(h*k);
      const cv=document.createElement('canvas'); cv.width=w; cv.height=h;
      cv.getContext('2d').drawImage(im,0,0,w,h); res(cv.toDataURL('image/jpeg',0.72)); };
      im.onerror=()=>res(''); im.src=fr.result; };
    fr.onerror=()=>res(''); fr.readAsDataURL(f); }); }
  function repBindDraft(){
    const k=lib.querySelector('#repKind'), t=lib.querySelector('#repTarget'), n=lib.querySelector('#repNote');
    if(k){ k.value=REPD.kind||k.options[0].value; k.onchange=()=>{REPD.kind=k.value;repRefreshHint&&repRefreshHint();}; }
    if(t){ t.value=REPD.target||''; t.oninput=()=>{REPD.target=t.value;}; }
    if(n){ n.value=REPD.note||''; n.oninput=()=>{REPD.note=n.value;}; }
    const f=lib.querySelector('#repPick');
    const lab=lib.querySelector('#repPickLab');
    if(f&&lab){
      const openPick=()=>{ try{ f.click(); }catch(e){} };
      lab.onclick=e=>{ e.preventDefault(); e.stopPropagation(); openPick(); };
      lab.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); openPick(); } };
    }
    if(f){ f.onchange=async()=>{
      const files=[...((f.files)||[])].filter(x=>/^image\//.test(x.type||'')).slice(0,Math.max(0,2-REPD.picks.length));
      for(const file of files){ const d=await repShrink(file); if(d) REPD.picks.push(d); }
      f.value=''; repRender();
    };}
    const dg=lib.querySelector('#repDiag');
    if(dg){ dg.checked=DIAG.on; dg.onchange=()=>{ DIAG.on=dg.checked; if(DIAG.on)diagInstall(); }; }
    repRefreshHint&&repRefreshHint();
  }
  function repRender(){
    const pd=repPending().length;
    const c=SNAP.counts||{};
    const statBar=Object.keys(RLAB).map(k=>
      `<span class="rchip ${RST[k]}"><i>${RLAB[k]}</i><b>${c[k]||0}</b></span>`).join('');
    const myList=REP.slice().reverse().map(x=>{
      const st=statusOf(x), L=libRecOf(x);
      return `<div class="sitem"><b>${esc(x.kind)}</b> ${esc(x.target||'—')}
        <span class="rbadge ${RST[st]}">${RLAB[st]}</span><br>
        <span class="k">${esc(x.note||'')}</span>
        ${L?`<div class="k">最后检测 ${esc(L.last_detected_at||'')}${L.verified_at?(' · 复核 '+esc(L.verified_at)):''}</div>`:''}
        ${(!x.ok)?` · <span class="clink" data-rep="${esc(x.id)}">重新提交</span>`:''}
        ${String(x.kind||'').indexOf('申请收录')>=0?` · <span class="clink" data-repnote="${esc(x.id)}">补充说明</span>`:''}
      </div>`;
    }).join('');
    const openLib=LIB.filter(r=>['pending','accepted','resolved'].includes(r.status));
    const openList=openLib.map(r=>{
      const btns=MAINT?`<div class="k" style="margin-top:6px">
        <span class="clink" data-mpatch="${esc(r.report_id)}|accepted">确认问题</span>
        <span class="clink" data-mpatch="${esc(r.report_id)}|resolved">标记修复</span>
        <span class="clink" data-mpatch="${esc(r.report_id)}|rejected">驳回</span>
        <span class="clink" data-mpatch="${esc(r.report_id)}|exempt">豁免</span>
        <span class="clink" data-mpatch="${esc(r.report_id)}|force_close">强制结案</span></div>`:'';
      return `<div class="sitem"><span class="rbadge ${RST[r.status]}">${RLAB[r.status]}</span>
        <b>${esc(r.issue_type)}</b> ${esc(r.title||'')}<br><span class="k">${esc(r.description||'')}</span>
        <div class="k">创建 ${esc(r.created_at||'')} · 最后检测 ${esc(r.last_detected_at||'')}</div>${btns}</div>`;
    }).join('');
    const closed=LIB.filter(r=>['closed','rejected'].includes(r.status));
    const closedList=closed.map(r=>`<div class="sitem"><span class="rbadge ${RST[r.status]}">${RLAB[r.status]}</span>
      <b>${esc(r.issue_type)}</b> ${esc(r.title||'')}<div class="k">${esc(r.verified_at||r.resolved_at||'')}</div></div>`).join('');
    const ex=LIB.filter(r=>r.status==='exempt');
    const exList=ex.map(r=>`<div class="sitem"><span class="rbadge na">已豁免</span><b>${esc(r.issue_type)}</b> ${esc(r.title||'')}</div>`).join('');
    const patchList=PATCH_BAG.map(p=>`<div class="k">${esc(p.report_id.slice(0,8))} → ${esc(p.action)}</div>`).join('');
    repBody.innerHTML=`
      <div style="padding:10px 0 4px">
        <select id="repKind" class="ifield" style="margin-bottom:8px">
          <option>名字 / 译名有误</option><option>团体归属有误</option><option>合作曲误判</option>
          <option>数据缺失</option><option>申请收录艺人 / 团体</option><option>页面显示异常</option><option>其他</option>
        </select>
        <div id="repHint" class="k" style="display:none;margin:-2px 0 8px;line-height:1.65">
          收录申请一律接收，<strong>只填名字也能提交</strong>；补一句说明（所属公司 / 出道年份 / 代表作品 / 来源链接）可避免同名混淆，入库后标「待核实」，可随时补充更正。
        </div>
        <input id="repTarget" class="ifield" placeholder="涉及条目（艺人 / 团体 / 榜单名）">
        <textarea id="repNote" class="ifield" placeholder="具体说明，越细越好（可留空）"></textarea>
        <div class="k" style="margin:8px 0 2px">截图（可选，最多 2 张；自动压缩，勿含个人隐私）</div>
        <div class="repth">${REPD.picks.map((d,i)=>`<span class="rthumb"><img src="${d}" alt="截图${i+1}"><i data-rmpick="${i}" title="移除">×</i></span>`).join('')}</div>
        <span class="lbtn ghost rpick" id="repPickLab" role="button" tabindex="0">+ 添加截图</span>
        <input id="repPick" type="file" accept="image/*" multiple class="pichide">
        ${IS_BETA?`<label class="diagrow"><input type="checkbox" id="repDiag" ${DIAG.on?'checked':''}><span><b>诊断模式（可选）</b>：记录最近页面操作与提交时的展示状态，随上报一起发送，帮助定位问题根源。</span></label>`:''}
      </div>
      <div class="rbar"><span class="rlab">状态统计</span>${statBar}</div>
      <div class="k" style="margin:8px 0 4px">我的提交</div>
      ${myList||'<div class="aempty">还没有提交记录。</div>'}
      ${MAINT?('<div class="k" style="margin:10px 0 4px">待处理（维护台核验）</div>'+(openList||'<div class="aempty">当前无待处理项。</div>')
        +'<details class="k" style="margin:10px 0 4px"><summary>归档历史（结案/驳回 '+closed.length+'）</summary>'+(closedList||'<div class="aempty">无</div>')+'</details>')
        :'<div class="aempty" style="margin-top:10px">其他人的上报只在维护台可见；此处仅显示本机提交。</div>'}
      <details class="k" style="margin:8px 0 4px"><summary>永久豁免（${ex.length}）</summary>${exList||'<div class="aempty">无</div>'}</details>
      <div class="k" style="margin:10px 0 4px">
        <span class="clink" id="repMaint">${MAINT?'维护模式已解锁':'维护码解锁'}</span>
        <span class="clink" id="repPatchDl">下载变更包（${PATCH_BAG.length}）</span></div>
      ${patchList||''}
      <div class="k" style="margin-top:8px">访客提交后由巡检幂等入库（pending），人工确认修复后经自动复核才结案；终态问题不会重复生成。</div>`;
    const _k=lib.querySelector('#repKind'),_h=lib.querySelector('#repHint'),_n=lib.querySelector('#repNote');
    if(_k&&_h){
      const _up=_k.value.indexOf('申请收录')>=0;
      _h.style.display=_up?'block':'none';
      if(_n)_n.placeholder=_up?'建议说明：所属公司 · 出道年份 · 代表作品 · 来源链接（可留空）':'具体说明，越细越好（可留空）';
    }
    repBindDraft();
    const rb=lib.querySelector('#repRetry');
    if(rb) rb.textContent=pd?('重新提交全部（'+pd+'）'):'无待提交';
  }
  async function repUpload(rec){
    if(!rec.picks||!rec.picks.length) return rec.att||[];
    if(rec.att&&rec.att.length===rec.picks.length) return rec.att;
    const att=[];
    for(let i=0;i<rec.picks.length;i++){
      const blob=await (await fetch(rec.picks[i])).blob();
      const ext=(blob.type==='image/png'?'.png':'.jpg');
      const r=await fetch(RP_FILES,{method:'PUT',
        headers:{'Filename':'rep-'+rec.id+'-'+(i+1)+ext,'Message':rec.id,'Content-Type':blob.type||'image/jpeg'},
        body:blob});
      if(!r.ok) throw new Error('附件 HTTP '+r.status);
      const j=await r.json(); const a=j.attachment||{};
      att.push({url:a.url||'',name:a.name||'',size:a.size||blob.size,type:a.type||blob.type,mid:j.id||''});
    }
    rec.att=att; return att;
  }
  async function repPush(rec,ask){
    if(ask && !confirm('允许联网，把这条上报提交到维护数据库吗？\n（选「取消」则只存本机，稍后可点「重新提交」）')){
      rec.status='本地（未联网）'; repSave(); repRender(); return false;
    }
    rec.status='提交中…'; repRender();
    try{
      let att=[]; let aerr='';
      try{ att=await repUpload(rec); }
      catch(e){ aerr=String(e.message||'附件上传失败').slice(0,28); }
      const body=JSON.stringify({id:rec.id,ts:rec.ts,kind:rec.kind,target:rec.target,note:rec.note,
        related_type:rec.related_type,related_id:rec.related_id,issue_type:rec.issue_type,
        dedup_key:rec.dedup_key,
        page:location.href.slice(0,140),ver:repVer(),att:att,diag:rec.diag||null});
      const r=await fetch(RP_EP,{method:'POST',headers:{'Content-Type':'text/plain'},body});
      if(!r.ok) throw new Error('HTTP '+r.status);
      const j=await r.json().catch(()=>({}));
      rec.ok=1; rec.rid=j.id||'';
      rec.status='已上报'+(att.length?(' · 截图 '+att.length+' 张'):'')+(aerr?(' · 截图未传：'+aerr):'');
    }catch(e){ rec.ok=0; rec.status='待上报（'+String(e.message||'网络不可用').slice(0,36)+'）'; }
    repSave(); repRender();
    return !!rec.ok;
  }
  async function repSend(){
    const kind=lib.querySelector('#repKind').value;
    const target=(lib.querySelector('#repTarget').value||'').trim();
    const _noteRaw=(lib.querySelector('#repNote').value||'').trim();
    const _isUp=String(kind).indexOf('申请收录')>=0;
    if(!target){ alert('请填写要收录的艺人 / 团体名称。'); return; }
    const note=(_isUp&&!_noteRaw.replace(/\s/g,''))?'（先提交名称 · 说明待补，可日后补充）':_noteRaw;
    if(!target&&!note){ alert('至少写一句说明。'); return; }
    REPD.kind=kind; REPD.target=target; REPD.note=note;
    const issue=kindMap[kind]||'其他';
    const rtype=target?'artist':'ui';
    const relId=normText(target);
    const dkey=makeKey(rtype,relId,issue);
    const rec={id:'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),
      ts:new Date().toLocaleString('sv-SE'),kind,target,note,status:'本地',ok:0,rid:'',
      related_type:rtype,related_id:relId,issue_type:issue,dedup_key:dkey,
      picks:(REPD.picks||[]).slice(0,2),
      diag:(IS_BETA&&DIAG.on)?diagState():null};
    REP.push(rec); repSave();
    await repPush(rec,true);
    if(rec.ok){ REPD.picks=[]; }
    alert(rec.ok?('已上报，编号 '+rec.rid+'\n'+(rec.att&&rec.att.length?'已附 '+rec.att.length+' 张截图，维护台可直接查看。':'维护台可直接读取这条记录。'))
      :'已存在本机：'+rec.status+'\n可在下面点「重新提交」。');
  }
  async function repRetryAll(){
    const p=repPending(); if(!p.length){ alert('没有待提交的上报。'); return; }
    if(!confirm('现在联网，重新提交 '+p.length+' 条待上报？')) return;
    let ok=0; for(const x of p){ if(await repPush(x,false)) ok++; }
    alert('重新提交完成：成功 '+ok+' 条，失败 '+(p.length-ok)+' 条（仍留在本机，可再试）。');
  }
  lib.addEventListener('change',e=>{ if(e.target&&e.target.id==='repKind') repRender&&repRefreshHint(); });
  function repRefreshHint(){
    const k=lib.querySelector('#repKind'), h=lib.querySelector('#repHint'), n=lib.querySelector('#repNote');
    if(!k||!h) return;
    const up=k.value.indexOf('申请收录')>=0;
    h.style.display=up?'block':'none';
    if(n) n.placeholder=up?'建议说明：所属公司 · 出道年份 · 代表作品 · 来源链接（可留空）':'具体说明，越细越好（可留空）';
  }
  lib.querySelector('#libReport').addEventListener('click',()=>{
    repRender(); repRefreshHint(); repEl.classList.add('on');
    repRefreshRemote().catch(()=>{});
  });
  repEl.addEventListener('click',e=>{
    if(e.target.id==='repX'){ repEl.classList.remove('on'); return; }
    if(e.target.id==='repSend'){ repSend(); return; }
    if(e.target.id==='repRetry'){ repRetryAll(); return; }
    if(e.target.id==='repMaint'){
      const code=(prompt('维护码：')||'').trim(); if(!code) return;
      crypto.subtle.digest('SHA-256',new TextEncoder().encode(code.toUpperCase())).then(buf=>{
        const h=[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
        if(h==='f25be343beba9146ff2cff9f942110e2f8b0e4faad536fafa0b49ac07c91df2c'){
          MAINT=true; repRender();
        } else alert('维护码不正确。');
      });
      return;
    }
    if(e.target.id==='repPatchDl'){
      const blob=new Blob([JSON.stringify({operator:'维护台',issued:new Date().toISOString(),
        patches:PATCH_BAG},null,1)],{type:'application/json'});
      const a=document.createElement('a'); a.href=URL.createObjectURL(blob);
      a.download='report_patch.json'; a.click(); URL.revokeObjectURL(a.href); return;
    }
    const mp=e.target.closest('[data-mpatch]');
    if(mp){
      const [rid,action]=mp.getAttribute('data-mpatch').split('|');
      const promptMsg=action==='force_close'
        ?'强制结案兜底理由（必填，永久留痕）：':'变更备注（可留空）：';
      const note=(prompt(promptMsg)||'').slice(0,120);
      if(action==='force_close'&&!note){ alert('强制结案必须写明兜底理由。'); return; }
      if(!PATCH_BAG.some(p=>p.report_id===rid&&p.action===action)){
        PATCH_BAG.push({report_id:rid,action,note,time:new Date().toISOString()});
      }
      repRender(); return;
    }
    const rn=e.target.closest('[data-repnote]');
    if(rn){
      const it=REP.find(v=>v.id===rn.getAttribute('data-repnote'));
      if(it){
        const k=lib.querySelector('#repKind'), t=lib.querySelector('#repTarget'), n=lib.querySelector('#repNote');
        if(k) k.value=String(it.kind||'').indexOf('申请收录')>=0?it.kind:'申请收录艺人 / 团体';
        if(t) t.value=it.target||'';
        if(n){ n.value=''; n.focus(); }
        repRefreshHint();
        try{ lib.querySelector('#repBody').scrollIntoView({block:'start',behavior:'smooth'}); }catch(_){}
      }
      return;
    }
    const r=e.target.closest('[data-rep]');
    if(r){ const rec=REP.find(x=>x.id===r.dataset.rep); if(rec) repPush(rec,true); return; }
    const rm=e.target.closest('[data-rmpick]');
    if(rm){ REPD.picks.splice(parseInt(rm.dataset.rmpick,10),1); repRender(); return; }
    if(e.target.id==='repCopy'){
      const t=REP.map((x,i)=>`${i+1}. [${x.kind}] ${x.target||'—'}｜${x.note||''}｜${x.ts}｜${x.status}${x.rid?'｜'+x.rid:''}`).join('\n');
      const ta=document.createElement('textarea'); ta.value=t; document.body.appendChild(ta); ta.select();
      try{ document.execCommand('copy'); alert('已复制，可直接粘给维护者。'); }catch(err){ alert(t); }
      ta.remove();
    }
  });

  function openLib(){ lib.classList.add('on'); stgBadge(); document.documentElement.style.overflow='hidden';
    if(!window.__LIBV&&window.__ensureLib){ try{ window.__ensureLib().catch(()=>{}); }catch(e){} }
    paint(); syncMode(); setTimeout(()=>q.focus(),80);
    if(!window.__LIBV){
      setTimeout(()=>{ try{ paint(); }catch(e){} },1500);
      setTimeout(()=>{ if(!window.__LIBV&&!window.__LIBERR){ window.__LIBERR='资料库加载超时，点重试'; } try{ paint(); }catch(e){} },26000);
    } }
  function closeLib(){ lib.classList.remove('on'); document.documentElement.style.overflow=''; }
  window.openLib=openLib; window.closeLib=closeLib;
  document.getElementById('libf').addEventListener('click',openLib);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      if(repEl&&repEl.classList.contains('on')) repEl.classList.remove('on');
      else if(stgEl&&stgEl.classList.contains('on')) stgEl.classList.remove('on');
      else if(audEl&&audEl.classList.contains('on')) audEl.classList.remove('on');
      else if(ed.classList.contains('on')) closeEdit();
      else if(lib.classList.contains('on')) closeLib();
    }
  });
})();
