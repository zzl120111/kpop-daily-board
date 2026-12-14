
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
    BASE.g.set(key,{key,keys,name:zh||en,en,type:v.type||'',co:v.co||'',deb:deb,mem:v.members||'',fan:v.fan||'',sub:v.sub||'',lead:v.lead||'',src:'百科'});
  });
  Object.keys(PROF).forEach(k=>{
    const p=PROF[k]; if(!p) return;
    const key=artistKey(k);
    const cur=BASE.g.get(key)||{key,keys:[k],name:k.toUpperCase(),en:'',type:'',co:'',deb:'',mem:'',fan:'',sub:'',lead:'',src:'档案'};
    cur.type=p.type||cur.type||''; cur.co=p.co||cur.co||''; cur.deb=p.deb||cur.deb||'';
    cur.mem=p.mem||cur.mem||''; cur.gen=p.gen||cur.gen||''; cur.style=p.style||cur.style||'';
    cur.status=p.status||cur.status||'';
    BASE.g.set(key,cur);
  });
  MEML.forEach(m=>{ if(!BASE.m.has(m.id)) BASE.m.set(m.id,{id:m.id,name:m.cn||m.zh||m.en,en:m.en||'',zh:m.zh||'',g:m.group||'',src:'百科'}); });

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
    const out=[]; let bioFn=null;
    try{ bioFn=window.bioOf||bioOf; }catch(e){}
    groups().forEach(g=>{
      let sc=0, why='';
      const N=x=>String(x==null?'':x).normalize('NFKC').toLowerCase().replace(/[\s\u00b7\-_.,'"“”‘’()\[\]{}（）【】·・\/]+/g,'');
      const nq=N(q);
      const nm=[g.name,g.en,(g.keys||[]).join(' ')].join(' ');
      const info=[g.co,g.mem,g.type,g.status,g.style,g.sub].join(' ');
      if(nq&&N(nm).includes(nq)){ sc=3; why='名称'; }
      else if(nq&&N(info).includes(nq)){ sc=2; why='资料'; }
      else if(q.length>=4&&window.__fz(nm,q)>=2){ sc=2.6; why='模糊'; }
      else { try{ const b=bioFn?bioFn(g.name):''; if(nq&&b&&N(b).includes(nq)){ sc=1.6; why='简介'; } }catch(e){} }
      if(sc) out.push({name:g.name,key:g.key,type:g.type||'',status:g.status||'',why,score:sc});
    });
    const NQ=String(q).normalize('NFKC').toLowerCase().replace(/\s+/g,'');
    members().forEach(m=>{
      const body=[m.name,m.en,m.zh,m.g].join(' ').normalize('NFKC').toLowerCase().replace(/\s+/g,'');
      if(NQ&&body.includes(NQ))
        out.push({name:(m.zh||m.name||m.en),key:artistKey(m.g||m.name),mid:String(m.id),type:'成员',status:m.g||'',why:'成员 '+(m.name||m.en),score:2.4});
    });
    return out.sort((a,b)=>b.score-a.score).slice(0,lim||12);
  };

  const memOfGroup=x=>{ const ks=new Set(gKeys(x)); return members().filter(m=>ks.has(artistKey(m.g))||[...ks].some(k=>String(m.id).endsWith('@'+k))); };
  const dirty=()=>(Object.keys(OV.g).length+Object.keys(OV.m).length+(OV.del.g||[]).length+(OV.del.m||[]).length);

  const _hay=x=>Object.keys(x).map(k=>x[k]).filter(v=>typeof v==='string').join(' ');
  const _nm=x=>[x.name,x.en,x.aka,x.fan,x.co,x.members,x.g,x.zh,x.cn,x.type,x.status,x.style,x.lead].filter(Boolean).join(' ');
  const _hit=(x,kw)=>{ if(!kw) return true; return window.__fz(_nm(x),kw)>=2 || window.__fz(_hay(x),kw)===3; };
  const lib=document.getElementById('lib');
  const grid=lib.querySelector('#libGrid'), cnt=lib.querySelector('#libCnt'), q=lib.querySelector('#libQ');
  const chk=lib.querySelector('#libChk'), dirtyEl=lib.querySelector('#libDirty');
  let mode='group', ty='全部', gFilter='', gName='';

  let _repaintT=0,_repaintN=0;
  function paint(){
    if(!groups().length&&!window.__LIBERR&&_repaintN<40){ _repaintN++;
      clearTimeout(_repaintT); _repaintT=setTimeout(()=>{ try{ paint(); }catch(e){} },800); }
    const kw=(q.value||'').trim().toLowerCase();
    const n=dirty(); dirtyEl.textContent=n?`本地改动 ${n} 项`:'';
    if(mode==='group'){
      let a=groups();
      if(ty!=='全部') a=a.filter(x=>String(x.type).includes(ty));
      if(kw) a=a.filter(x=>_hit(x,kw));
      if(kw){ const sc=x=>{ const n=String(x.name||'').toLowerCase(), e=String(x.en||'').toLowerCase();
          if(n===kw||e===kw) return 0; if(n.startsWith(kw)||e.startsWith(kw)) return 1;
          if(n.includes(kw)||e.includes(kw)) return 2; return 3; };
        a.sort((x,y)=>sc(x)-sc(y)||String(x.name).localeCompare(String(y.name),'zh')); }
      else a.sort((x,y)=>String(x.name).localeCompare(String(y.name),'zh'));
      cnt.innerHTML=(!groups().length&&window.__LIBERR)
        ? '资料库未就绪 · <span class="clink" id="libRetry">重试</span>'
        : (!groups().length? '资料库加载中…' : `${groups().length} 组 · 当前 ${a.length}`);
      grid.innerHTML=(a.length?a.map(x=>{
        const mc=memOfGroup(x).length;
        const isLocal=!!OV.g[x.key];
        return `<div class="lcard ${isLocal?'local':''}${x.__stage?' staged':''}" data-g="${esc(x.name)}" data-key="${esc(x.key)}">
          <div class="lops"><span class="lop" data-edit-g="${esc(x.key)}">改</span><span class="lop" data-del-g="${esc(x.key)}">删</span></div>
          <div class="lt"><b>${esc(x.name)}</b>${x.type?`<em>${esc(x.type)}</em>`:''}</div>
          <div class="le">${esc(x.en||'')}</div>
          <div class="lm">${esc(x.co||'')}${x.deb?(' · '+esc(String(x.deb).slice(0,7))+' 出道'):''}${x.mem?(' · '+esc(String(x.mem).slice(0,38))):''}</div>
          <div class="lf">${x.fan?`<span>粉丝名 ${esc(x.fan)}</span>`:''}${mc?`<span class="lmem" data-lmk="${esc(gKeys(x).join('|'))}" data-lmn="${esc(x.name)}">成员 ${mc} →</span>`:''}</div>
        </div>`;}).join(''):(groups().length?'<div class="lnone">没有匹配的团体</div>'
          :'<div class="lnone">'+(window.__LIBERR?'资料库未就绪，点上方「重试」':'资料库加载中，稍等…')+'</div>'));
    } else {
      let a=members();
      if(gFilter){ const ks=new Set(gFilter.split('|')); a=a.filter(x=>ks.has(artistKey(x.g))||[...ks].some(k=>String(x.id).endsWith('@'+k))); }
      if(kw) a=a.filter(x=>_hit(x,kw));
      a.sort((x,y)=>String(x.g).localeCompare(String(y.g),'zh')||String(x.name).localeCompare(String(y.name),'zh'));
      cnt.textContent=`${members().length} 位 · 当前 ${a.length}${gFilter?(' · 只看 '+gName):''}`;
      grid.innerHTML=a.length?a.map(x=>`<div class="lcard ${OV.m[x.id]?'local':''}${x.__stage?' staged':''}" data-m="${esc(x.id)}">
        <div class="lops"><span class="lop" data-edit-m="${esc(x.id)}">改</span><span class="lop" data-del-m="${esc(x.id)}">删</span></div>
        <div class="lt"><b>${esc(x.name||x.en)}</b><em>成员</em></div>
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
    const lm=e.target.closest('[data-lmk]'); if(lm){ e.stopPropagation(); gFilter=lm.dataset.lmk; gName=lm.dataset.lmn||''; mode='member'; q.value=''; syncMode(); paint(); return; }
    const lg=e.target.closest('[data-lg]'); if(lg){ e.stopPropagation(); gFilter=''; mode='group'; syncMode(); q.value=lg.dataset.lg; paint(); return; }
    const ch=e.target.closest('.lchip'); if(ch){
      lib.querySelectorAll('.lchip').forEach(x=>x.classList.remove('on')); ch.classList.add('on');
      if(ch.dataset.mode){ mode=ch.dataset.mode; gFilter=''; gName=''; syncMode(); }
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
  window.__REPLSNAP={"items": {"ymZCwVOCanNO": {"id": "ymZCwVOCanNO", "kind": "其他", "target": "", "note": "", "ver": "", "ts": "", "status": "已解决", "reply": "空包测试消息", "at": "2026-12-11 15:03:22", "by": "维护台"}, "rmxify6ikmn4h": {"id": "rmxify6ikmn4h", "kind": "名字 / 译名有误", "target": "验证通道 · NMIXX", "note": "自动测试:确认上报可入库", "ver": "", "ts": "2026-12-11 11:43:27", "status": "已解决", "reply": "通道连通性自测，确认上报可入库", "at": "2026-12-11 15:03:22", "by": "维护台", "risk": 0, "hits": [], "quarantine": false}, "rmxigfcskz3rx": {"id": "rmxigfcskz3rx", "kind": "数据缺失", "target": "A2OLITE", "note": "成员详细页", "ver": "", "ts": "2026-12-11 11:56:48", "status": "已解决", "reply": "成员索引已并入百科成员名单，A2O LITE 9 名成员均可打开成员页", "at": "2026-12-11 15:03:22", "by": "维护台"}, "rmximv3odr1g8": {"id": "rmximv3odr1g8", "kind": "其他", "target": "测试增删改查数据库内容（先增加并查询，试修改试查询，后删除，再查询）", "note": "", "ver": "V 26.12.11(84)", "ts": "2026-12-11 14:57:01", "status": "已解决", "reply": "维护台增删查改自测，功能正常", "at": "2026-12-11 15:03:22", "by": "维护台"}, "rmxiz594zwjt3": {"id": "rmxiz594zwjt3", "kind": "其他", "target": "你是谁", "note": "", "ver": "V 11.11.7(156)", "ts": "2026-12-11 20:40:50", "status": "无充分数据", "reply": "", "at": "2026-12-11 20:46:03", "by": "维护台"}, "rmxizl7d1wicn": {"id": "rmxizl7d1wicn", "kind": "数据缺失", "target": "TUIDE", "note": "HYBE旗下新女团", "ver": "V 12.3.1(173)", "ts": "2026-12-11 20:53:14", "status": "已解决", "reply": "已补档案：TUIDE 为 HYBE 旗下 ABD 首个女团（7 人），2026-08-24 迷你一辑《TUNE & PLAY》出道，含公司/出道/成员页/荣誉/作品年表", "at": "2026-12-11 20:55:45", "by": "维护台"}, "rmxizz45dct0k": {"id": "rmxizz45dct0k", "kind": "申请收录艺人 / 团体", "target": "CLOSE YOUR EYES", "note": "(维护台自测提交,已作废,不建条目)", "ver": "12.3.6", "ts": "2026-12-11 21:10:02", "status": "已解决", "reply": "已收录，标「待核实」；说明已展示在艺人页。", "at": "2026-12-11 21:10:02", "risk": 0, "hits": [], "quarantine": false}, "rmxj0160az9cc": {"id": "rmxj0160az9cc", "kind": "申请收录艺人 / 团体", "target": "CLOSE YOUR EYES", "note": "(维护台自测提交,已作废,不建条目)", "ver": "12.3.6", "ts": "2026-12-11 21:10:02", "status": "已解决", "reply": "维护台自测记录，已作废，未建条目。", "at": "2026-12-11 21:10:02", "risk": 0, "hits": [], "quarantine": false}, "rmxj029j8czjv": {"id": "rmxj029j8czjv", "kind": "申请收录艺人 / 团体", "target": "CLOSE YOUR EYES", "note": "(维护台自测提交,已作废,不建条目)", "ver": "12.3.6", "ts": "2026-12-11 21:10:02", "status": "已解决", "reply": "维护台自测记录，已作废，未建条目。", "at": "2026-12-11 21:10:02", "risk": 0, "hits": [], "quarantine": false}, "rmxj02b4je9uz": {"id": "rmxj02b4je9uz", "kind": "申请收录艺人 / 团体", "target": "CLOSE YOUR EYES", "note": "(维护台自测提交,已作废,不建条目)", "ver": "12.3.6", "ts": "2026-12-11 21:10:02", "status": "已解决", "reply": "维护台自测记录，已作废，未建条目。", "at": "2026-12-11 21:10:02", "risk": 0, "hits": [], "quarantine": false}, "rmxj0ec3enav0": {"id": "rmxj0ec3enav0", "kind": "数据缺失", "target": "存在团数据缺失", "note": "可通过团成员的百科去填补团数据的缺口", "ver": "V 12.4.0(186)", "ts": "2026-12-11 21:15:53", "risk": 0, "hits": [], "quarantine": false, "status": "已解决", "reply": "已核对：目前 505 条档案里有 275 条缺荣誉/专辑块，已排入回填队列，按每批 5 个团（先补成员百科能对上的团）逐批补，补完在日志里标批号。", "at": "2026-12-11 21:21:31", "by": "维护台"}, "rmxj0fzzshiar": {"id": "rmxj0fzzshiar", "kind": "申请收录艺人 / 团体", "target": "Cortis", "note": "HYBE", "ver": "V 12.4.0(186)", "ts": "2026-12-11 21:17:11", "risk": 0, "hits": [], "quarantine": false, "status": "已解决", "reply": "已先收录（仅名称）。补一句公司/出道年/代表作品，就能和同名艺人区分开。", "at": "2026-12-11 21:19:46", "by": ""}, "t8gAUNZsdIZD": {"status": "已解决", "reply": "内部链路自测记录，非真实问题上报。", "at": "2026-12-12 01:04:00"}, "1DbfWqGZa8J1": {"status": "已解决", "reply": "内部链路自测记录，非真实问题上报。", "at": "2026-12-12 01:04:00"}, "Zlbpx2HoP8wi": {"status": "已解决", "reply": "内部链路自测记录，非真实问题上报。", "at": "2026-12-12 01:04:00"}, "bn4clvTVsZmq": {"status": "已解决", "reply": "内部链路自测记录，非真实问题上报。", "at": "2026-12-12 01:04:00"}, "rmxj8b8pxbpo1": {"status": "已解决", "reply": "内部链路自测记录，非真实问题上报。", "at": "2026-12-12 01:04:00"}, "rmxj8c28fvefe": {"status": "已解决", "reply": "内部链路自测记录，非真实问题上报。", "at": "2026-12-12 01:04:00"}, "rmxj8chon28vp": {"status": "已解决", "reply": "内部链路自测记录，非真实问题上报。", "at": "2026-12-12 01:04:00"}, "i2tLuW0cxJ34": {"status": "已解决", "reply": "内部链路自测记录，非真实问题上报。", "at": "2026-12-12 01:07:00"}, "rmxj8j92ka1xb": {"status": "已解决", "reply": "内部链路自测记录，非真实问题上报。", "at": "2026-12-12 01:07:00"}, "rmxjbcoictiy9": {"status": "已解决", "reply": "V 13.3.2 修复：截图入口原先只做了样式、没有绑定事件，文件选择框从未被唤起；现点击/回车即唤起系统相册，多选与自动压缩不变。", "at": "2026-12-12 03:30:51"}, "rmxjbee0mjv1s": {"status": "已解决", "reply": "V 13.3.2 修复：深色主题下导航滑块已改为近乎透明的薄膜，选中项却仍按白底黑字渲染而看不清；改为亮字加微光，浅色主题保持紫字。", "at": "2026-12-12 03:30:51"}, "rmxkeal8fuevh": {"status": "已解决", "reply": "V 13.3.8 修复：导航条本体背景渐变在 46% 处有硬色阶，真机深色模式合成时显示为横向白缝；已去掉中间硬停止、改为上下平滑渐变。", "at": "2026-12-12 21:39:50"}, "selftest-2312": {"id": "selftest-2312", "kind": "通道自检", "target": "上报通道", "note": "巡检自测消息，确认通道可用", "ver": "14.1.0(309)", "ts": "2026-12-14 23:40:00", "status": "已解决", "reply": "运维自检消息：ntfy 预检/消息/截图三条链路均返回 200，通道正常，无需处理", "at": "2026-12-15 00:28:46", "by": "维护台"}}, "updated": "2026-12-15 00:28:46"};
  const REP_KEY='kpulse.reports.v1';
  const RP_EP=(window.KP_REPORT===undefined||window.KP_REPORT==='')
    ? 'https://ntfy.sh/kpulse-7f3a9c2d5e6b8f10' : window.KP_REPORT;
  let REP=[]; try{ REP=JSON.parse(localStorage.getItem(REP_KEY)||'[]')||[] }catch(e){ REP=[] }
  /* 回信台账：rid -> {status, reply, at} ；页面只读，维护台用 reports.py 写入 */
  let REPL={}, REPL_AT='';
  try{ if(window.__REPLSNAP&&window.__REPLSNAP.items){ REPL=window.__REPLSNAP.items; REPL_AT=window.__REPLSNAP.updated||''; } }catch(e){}
  const RST={'已解决':'ok','无充分数据':'na','未解决':'no','待处理':'wait'};
  const rstOf=rec=>{ const it=REPL[rec.rid||rec.id]||REPL[rec.id]; return (it&&it.status)||'待处理'; };
  const repOf=rec=>{ const it=REPL[rec.rid||rec.id]||REPL[rec.id]; return (it&&it.reply)||''; };
  async function loadRepl(){
    try{ const o=await window.KPData.loadReports(); const fresh=(o&&o.items)||{};
      if(Object.keys(fresh).length){ REPL=fresh; REPL_AT=(o&&o.updated)||''; }   /* 拉到新数据才覆盖内置快照 */
    }
    catch(e){ REPL=REPL||{}; }
    return REPL;
  }
  const repSave=()=>{ try{ localStorage.setItem(REP_KEY,JSON.stringify(REP.slice(-200))) }catch(e){} };
  const repVer=()=>{ const t=document.querySelector('.stamp'); const m=t&&t.textContent.match(/V?\s*[\d.]+\([^)]*\)/); return m?m[0]:''; };
  const repPending=()=>REP.filter(x=>!x.ok);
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
        ${IS_BETA?`<label class="diagrow"><input type="checkbox" id="repDiag" ${DIAG.on?'checked':''}><span><b>诊断模式（可选）</b>：记录最近页面操作与提交时的展示状态，随上报一起发送，帮助定位问题根源；不记录输入框内容以外的个人信息。</span></label>`:''}
        <div class="k" style="margin-top:8px">离线也能记；点「提交」会先问你允许联网与否。没成功的会留在这里，可随时「重新提交」。截图会上传到公开通道，3 小时后自动过期，巡检时会下载留存。</div>
      </div>`
      + (()=>{
          const cnt={'已解决':0,'无充分数据':0,'未解决':0,'待处理':0};
          REP.forEach(x=>{ const st=rstOf(x); cnt[st]=(cnt[st]||0)+1; });
          const bar=REP.length?`<div class="rbar">
            <span class="rlab">回信状态</span>
            ${Object.keys(cnt).map(k=>`<span class="rchip ${RST[k]}"><i>${k}</i><b>${cnt[k]}</b></span>`).join('')}
            <span class="sp"></span><span class="rwhen">${REPL_AT?'更新于 '+esc(REPL_AT):'尚未同步'}</span>
          </div>`:'';
          const list=REP.slice().reverse().map(x=>{
            const st=rstOf(x), rp=repOf(x);
            return `<div class="sitem"><b>${esc(x.kind)}</b> ${esc(x.target||'—')}
              <span class="rbadge ${RST[st]}">${esc(st)}</span>
              <span class="k">${esc(x.status)}</span><br><span class="k">${esc(x.note||'')}</span>
              ${rp?`<div class="rreply"><i>维护台回信</i>${esc(rp)}</div>`:''}
              ${(x.att&&x.att.length)?`<div class="repth">${x.att.map((a,i)=>`<a class="rthumb" href="${esc(a.url)}" target="_blank" rel="noopener" title="截图${i+1}（3 小时内有效，巡检已下载留存）"><img src="${esc(a.url)}" alt="截图${i+1}" loading="lazy"></a>`).join('')}</div>`:''}
              <div class="k">${esc(x.ts)}${x.rid?' · '+esc(x.rid):''}
                ${x.ok?'':` · <span class="clink" data-rep="${esc(x.id)}">重新提交</span>`}
                ${String(x.kind||'').indexOf('申请收录')>=0?` · <span class="clink" data-repnote="${esc(x.id)}">补充说明</span>`:''}</div></div>`;
          }).join('');
          return bar+(REP.length?list:'<div class="aempty">还没有上报记录。</div>');
        })();
    const _k=lib.querySelector('#repKind'), _h=lib.querySelector('#repHint'), _n=lib.querySelector('#repNote');
    if(_k&&_h){
      const _up=_k.value.indexOf('申请收录')>=0;
      _h.style.display=_up?'block':'none';
      if(_n) _n.placeholder=_up?'建议说明：所属公司 · 出道年份 · 代表作品 · 来源链接（可留空）':'具体说明，越细越好（可留空）';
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
        page:location.href.slice(0,140),ver:repVer(),att:att,diag:rec.diag||null});
      const r=await fetch(RP_EP,{method:'POST',headers:{'Content-Type':'text/plain'},body});
      if(!r.ok) throw new Error('HTTP '+r.status);
      const j=await r.json().catch(()=>({}));
      rec.ok=1; rec.rid=j.id||'';
      rec.status='已上报'+(att.length?(' · 截图 '+att.length+' 张'):'')+(aerr?(' · 截图未传：'+aerr):'');
    }catch(e){ rec.ok=0; rec.status='待上报（'+String(e.message||'网络不可用').slice(0,36)+'）'; }
    repSave(); repRender();
    if(rec.ok){ await loadRepl(); repRender(); }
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
    const rec={id:'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),
      ts:new Date().toLocaleString('sv-SE'),kind,target,note,status:'本地',ok:0,rid:'',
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
  lib.querySelector('#libReport').addEventListener('click',async()=>{
    repRender(); repRefreshHint(); repEl.classList.add('on');
    await loadRepl(); repRender();
  });
  repEl.addEventListener('click',e=>{
    if(e.target.id==='repX'){ repEl.classList.remove('on'); return; }
    if(e.target.id==='repSend'){ repSend(); return; }
    if(e.target.id==='repRetry'){ repRetryAll(); return; }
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
