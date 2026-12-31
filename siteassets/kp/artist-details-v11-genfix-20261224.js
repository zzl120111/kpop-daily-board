
/* ==== 艺人 / 单曲详情抽屉 ==== */
(function(){
  const NM=s=>String(s||'').toLowerCase().trim();
/* Exact source positions inside the existing official artist/song drawer.
   No new artist/song records are inferred; weekly and reference evidence stay distinct. */
  const archiveRankContexts=new Map(), archiveDailyCache=new Map();
  let archiveRankSerial=0;
  const archiveKey=s=>String(s??'').normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ');
  const archivePeriod=t=>String(t.sub||t.period||t.period_note||t.sourceObservedAt||'来源未注明榜期');
  const archiveLabel=t=>t.weeklyReference?'官方周榜 · 参考':t.referenceOnly?(t.provisionalActual?'暂定实际 · 参考':'参考快照'):t.id==='flo'||/rolling/.test(t.kind||'')?'午夜滚动观察':'正式榜源';
  const archiveShortPeriod=t=>{
    const dates=archivePeriod(t).match(/\d{4}-\d{2}-\d{2}/g)||[];
    if(t.weeklyReference&&dates.length>=2)return dates[0]+' — '+dates[1];
    return dates[0]||'见原始榜期';
  };
  const archiveArtistMatch=name=>{
    const keys=keySetOf(name), key=artistKey(name);
    return row=>creditsOf(row.artist).some(c=>{
      if(key==='a2o'||key==='a2o lite')return artistKey(c)===key;
      return homeRankSameIdentity(c,name)||keys.has(artistKey(c));
    });
  };
  const archiveCollabMatch=names=>{
    const key=[...new Set(names.map(artistKey))].sort().join('|');
    return row=>{const cr=creditsOf(row.artist);return cr.length>1&&[...new Set(cr.map(artistKey))].sort().join('|')===key;};
  };
  const archiveCollect=match=>S.tabs.flatMap(t=>t.rows.filter(r=>match(r,t)).map(r=>({t,r})));
  const archiveDateSeries=(date,days=1)=>{
    if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return [];
    const end=Date.parse(date+'T12:00:00Z');if(!Number.isFinite(end))return [];
    return Array.from({length:7},(_,i)=>new Date(end-(6-i)*days*86400000).toISOString().slice(0,10));
  };
  const archivePlatformId=t=>t.key||t.id||({'melon':'melon','genie':'genie','bugs':'bugs','flo':'flo','vibe':'vibe','spotify kr':'spotify_kr','apple music kr':'apple_kr','hanteo digital':'hanteo_digital','youtube music kr':'youtube_music_kr'}[archiveKey(t.platform||t.name)]||'');
  function archiveDailySource(day,id){
    if(!day)return null;
    const official=(day.platforms||[]).find(t=>archivePlatformId(t)===id&&t.rows?.length&&!t.weeklyReference);
    if(official)return {...official,id,sub:official.period||official.evidence||'',referenceOnly:!!official.referenceOnly};
    const ref=(day.reference_charts||[]).find(t=>archivePlatformId(t)===id&&t.rows?.length&&t.include_in_current_period!==false&&t.chart_date===day.report_date);
    return ref?{...ref,id,sub:ref.period_note||ref.source_header||'',referenceOnly:true}:null;
  }
  function archiveLoadDay(date){
    if(archiveDailyCache.has(date))return archiveDailyCache.get(date);
    const req=(async()=>{
      try{
        const endpoint=new URL('daily/'+date+'.json',document.baseURI);
        if(endpoint.origin!==location.origin)return null;
        const res=await fetch(endpoint.href,{credentials:'omit',signal:AbortSignal.timeout(9000)});
        if(!res.ok)return null;
        const day=await res.json();
        if(day.report_date!==date)return null;
        return {report_date:date,platforms:day.platforms||[],reference_charts:day.reference_charts||[]};
      }catch(_){return null;}
    })();
    if(archiveDailyCache.size>=14)archiveDailyCache.delete(archiveDailyCache.keys().next().value);
    archiveDailyCache.set(date,req);
    return req;
  }
  function archivePoint(date,tab,ctx,id){
    if(!tab||tab.weeklyReference||!tab.rows?.length)return {date,rank:null};
    let matched=tab.rows.filter(r=>ctx.match(r,tab,id,date));
    if(ctx.single&&matched.length!==1)return {date,rank:null};
    const ranks=matched.map(r=>Number(r.rank)).filter(n=>Number.isInteger(n)&&n>0);
    if(!ranks.length)return {date,rank:null};
    const scope=tab.referenceOnly?'reference':id==='flo'||/rolling/.test(tab.kind||'')?'rolling':'official';
    return {date,rank:Math.min(...ranks),scope,period:archivePeriod(tab)};
  }
  async function archiveHistoricalSeries(ctx,id){
    const current=S.tabs.find(t=>t.id===id);
    if(current?.weeklyReference){
      const end=archiveShortPeriod(current).match(/\d{4}-\d{2}-\d{2}/g)?.at(-1),dates=archiveDateSeries(end||'',7);
      const points=await Promise.all(dates.map(async date=>{
        let tab=current,scope='official';
        if(date!==end){
          try{const res=await fetch(new URL('ytm-kr-'+date+'.json',document.baseURI),{credentials:'omit',signal:AbortSignal.timeout(9000)});if(!res.ok)return {date,rank:null};const a=await res.json();if(a.periodEnd!==date||a.platform!==current.name||a.region!=='KR'||a.rows?.length!==100)return {date,rank:null};tab={...current,rows:a.rows,sub:a.periodStart+' — '+a.periodEnd};scope=a.referenceOnly?'reference':'official';}catch{return {date,rank:null}}
        }
        const matched=tab.rows.filter(r=>ctx.match(r,tab,id,date===end?S.date:date));if(ctx.single&&matched.length!==1)return {date,rank:null};
        const r=matched.sort((a,b)=>a.rank-b.rank)[0];return r?{date,rank:r.rank,scope,row:r,period:archivePeriod(tab)}:{date,rank:null};
      }));
      if(ctx.single)for(let i=points.length-1;i>0;i--){const p=points[i],n=p.row?.lastWeek;if(Number.isInteger(n)&&n>0&&(!Number.isInteger(points[i-1].rank)||(p.scope==='official'&&points[i-1].scope==='reference'&&points[i-1].rank===n)))points[i-1]={date:dates[i-1],rank:n,scope:p.scope,previousEvidence:true};}
      return points;
    }
    const dates=archiveDateSeries(S.date);
    return Promise.all(dates.map(async date=>{
      const t=date===S.date?current:archiveDailySource(await archiveLoadDay(date),id);
      return archivePoint(date,t,ctx,id);
    }));
  }
  function archiveSpark(points,weekly=false){
    const observed=points.filter(p=>Number.isInteger(p.rank));
    if(!observed.length)return '<p class="wnote">对应榜期暂未取得同榜同口径的可核位次；不补数、不连线。</p>';
    const W=340,H=118, left=32,right=12,top=10,bottom=24, max=Math.max(10,...observed.map(p=>p.rank));
    const x=i=>left+i*(W-left-right)/6, y=r=>top+(r-1)*(H-top-bottom)/Math.max(1,max-1);
    const colors={official:'#9f91ff',reference:'#ffc777',rolling:'#75d7c8'};
    let lines='',dots='';
    points.forEach((p,i)=>{
      if(!Number.isInteger(p.rank))return;
      const c=colors[p.scope]||colors.official,q=points[i-1];
      if(q&&Number.isInteger(q.rank)&&q.scope===p.scope)lines+='<line x1="'+x(i-1)+'" y1="'+y(q.rank)+'" x2="'+x(i)+'" y2="'+y(p.rank)+'" stroke="'+c+'" stroke-width="2.5"'+(p.scope==='reference'?' stroke-dasharray="4 3"':'')+'/>';
      dots+='<circle cx="'+x(i)+'" cy="'+y(p.rank)+'" r="3.6" fill="'+c+'"><title>'+esc(p.date)+' · #'+p.rank+' · '+esc(p.scope==='reference'?'参考':p.scope==='rolling'?'午夜观察':'正式')+'</title></circle>';
    });
    const labels=points.map((p,i)=>'<text x="'+x(i)+'" y="'+(H-5)+'" text-anchor="middle" fill="currentColor" opacity=".7" font-size="9">'+esc(p.date.slice(5))+'</text>').join('');
    const dates=points.map(p=>'<span style="display:inline-block;white-space:nowrap;margin-right:9px">'+esc(p.date.slice(5))+' <b>'+(Number.isInteger(p.rank)?'#'+p.rank+' <small>'+esc(p.scope==='reference'?'参考':p.scope==='rolling'?'观察':'')+'</small>':'—')+'</b></span>').join('');
    return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="'+(weekly?'最近7周':'最近7天')+'同平台位次，缺失断线"><path d="M'+left+' '+top+'V'+(H-bottom)+'H'+(W-right)+'" fill="none" stroke="currentColor" opacity=".25"/><text x="2" y="'+(top+4)+'" font-size="10" fill="currentColor">#1</text><text x="2" y="'+(H-bottom)+'" font-size="10" fill="currentColor">#'+max+'</text>'+lines+dots+labels+'</svg><div class="wnote" aria-label="榜期位次数值">'+dates+'</div>';
  }
  function wireArchiveRankTrends(root){
    root.querySelectorAll('[data-kp-rank-trend]').forEach(details=>{
      const context=archiveRankContexts.get(details.dataset.kpRankTrend),select=details.querySelector('select'),output=details.querySelector('[data-kp-rank-plot]');
      if(!context||!select||!output)return;
      let seq=0,loaded='';
      const draw=async()=>{
        if(!details.open||loaded===select.value)return;
        const id=select.value,tag=++seq;loaded=id;
        output.textContent='正在读取对应日期的原始榜单…';
        const points=await archiveHistoricalSeries(context,id);
        if(tag!==seq||!details.isConnected)return;
        output.innerHTML=archiveSpark(points,!!S.tabs.find(t=>t.id===id)?.weeklyReference);
      };
      details.addEventListener('toggle',draw);select.addEventListener('change',draw);if(details.open)draw();
    });
  }
  function archiveRankView(entries,ctx){
    const grouped=new Map();
    for(const {t,r} of entries){
      if(!grouped.has(t.id))grouped.set(t.id,{t,rows:[]});
      grouped.get(t.id).rows.push(r);
    }
    const groups=[...grouped.values()].map(g=>({...g,rows:g.rows.slice().sort((a,b)=>a.rank-b.rank)}));
    const names=S.tabs;
    const choices=names;
    const prefer=groups.find(g=>!g.t.weeklyReference&&!g.t.referenceOnly)||groups.find(g=>!g.t.weeklyReference)||groups[0];
    const key=String(++archiveRankSerial);
    if(archiveRankContexts.size>=64)archiveRankContexts.delete(archiveRankContexts.keys().next().value);
    archiveRankContexts.set(key,ctx);
    const compact=groups.map(({t,rows})=>'<div class="rc"><em>'+esc(t.name)+'</em><b style="color:'+esc(t.color)+'">#'+rows[0].rank+'</b><small class="kp-platform-credit">'+esc(archiveShortPeriod(t))+' · '+esc(archiveLabel(t))+(rows.length>1?' · '+rows.length+' 条':'')+'</small></div>').join('');
    const full=groups.map(({t,rows})=>'<details class="kp-archive-position"><summary>'+esc(t.name)+' · '+esc(archiveShortPeriod(t))+' · '+rows.length+' 条</summary><p class="wnote">'+esc(archivePeriod(t))+'</p><div class="songs">'+rows.map(r=>{
      const metric=t.weeklyReference?' · 上周 '+esc(r.lastWeek??'—')+' · 在榜 '+esc(r.weeks??'—')+' 周 · 周观看量 '+(Number.isFinite(r.views)?r.views.toLocaleString('zh-CN'):'—'):Number.isFinite(r.digitalIndex)?' · 数字指数 '+r.digitalIndex.toLocaleString('zh-CN',{minimumFractionDigits:2,maximumFractionDigits:2}):'';
      const m=moveVal(r,t);return '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:5px 0"><span class="wsl" data-t="'+esc(r.title)+'" data-a="'+esc(r.artist)+'" data-board="'+esc(t.id)+'" data-rank="'+r.rank+'">'+esc(r.title)+' <small>'+esc(r.artist)+'</small></span><button type="button" data-jump="'+esc(t.id)+'" data-rank="'+r.rank+'" style="white-space:normal">#'+r.rank+dchg(m)+metric+'</button></div>';
    }).join('')+'</div></details>').join('');
    const trend=choices.length?'<details data-kp-rank-trend="'+key+'"><summary>日榜近7天 / 周榜近7周折线</summary><label>平台 <select aria-label="选择历史榜单">'+choices.map(t=>'<option value="'+esc(t.id)+'"'+(t.id===prefer?.t.id?' selected':'')+'>'+esc(t.name)+'</option>').join('')+'</select></label><div data-kp-rank-plot class="wnote" aria-live="polite">展开后加载原始对应榜期。</div><p class="wnote">固定7个刊期；缺失断线，正式／午夜滚动／参考不混合连线；周榜以真实周结束日为横轴。</p></details>':'';
    return '<div data-kp-archive-ranks><div class="rgrid">'+(compact||'<div class="rc na"><em>本期未核得位次记录</em><b>—</b></div>')+'</div>'+(full?'<details><summary>全部 '+entries.length+' 条原始位次与榜期</summary>'+full+'</details>':'')+trend+'</div>';
  }

  const PLAT={
    melon:{n:'Melon',c:'#00cd3c',k:'M',u:q=>'https://www.melon.com/search/total/index.htm?q='+encodeURIComponent(q)},
    genie:{n:'Genie',c:'#4b6ef5',k:'G',u:q=>'https://www.genie.co.kr/search/searchMain?search_text='+encodeURIComponent(q)},
    bugs:{n:'Bugs',c:'#ff5a1f',k:'B',u:q=>'https://music.bugs.co.kr/search/integrated?q='+encodeURIComponent(q)},
    flo:{n:'FLO',c:'#7a5cff',k:'F',u:q=>'https://www.music-flo.com/search?keyword='+encodeURIComponent(q)},
    vibe:{n:'VIBE',c:'#ff3b57',k:'V',u:q=>'https://vibe.naver.com/search?query='+encodeURIComponent(q)},
    spotify_kr:{n:'Spotify',c:'#1ed760',k:'S',u:q=>'https://open.spotify.com/search/'+encodeURIComponent(q)},
    apple_kr:{n:'Apple Music',c:'#fa2d48',k:'A',u:q=>'https://music.apple.com/kr/search?term='+encodeURIComponent(q)},
    youtube:{n:'YouTube',c:'#ff2f45',k:'▶',u:q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q)},
    wiki:{n:'维基百科',c:'#c9d1e6',k:'W',u:q=>'https://zh.wikipedia.org/w/index.php?search='+encodeURIComponent(q)},
    baike:{n:'百度百科',c:'#2b6ef2',k:'百',u:q=>'https://baike.baidu.com/search?word='+encodeURIComponent(q)}
  };
  const ORDER=['melon','genie','bugs','flo','vibe','spotify_kr','apple_kr','youtube','wiki'];
  const pane=document.createElement('aside');pane.className='dpane';pane.id='dpane';
  pane.innerHTML='<div class="dhead"><button id="dpBack" type="button" aria-label="返回" style="display:none">←</button>'+
    '<div class="dt" id="dpCrumb">详情</div><button id="dpFav" type="button" title="关注此艺人" aria-pressed="false"><span class="sv">☆</span><em>关注</em></button><button id="dpBlack" type="button" title="不感兴趣：拉黑后不再出现在专题首页与提醒" aria-pressed="false"><em>不感兴趣</em></button><button id="dpClose" type="button" aria-label="关闭" title="关闭"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.9 2.9l6.2 6.2M9.1 2.9L2.9 9.1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button></div><div class="dbody" id="dpBody"></div>';
  document.body.appendChild(pane);
  const mask=document.createElement('div');mask.className='dmask';document.body.appendChild(mask);
  const BODY=pane.querySelector('#dpBody'),CR=pane.querySelector('#dpCrumb'),BACK=pane.querySelector('#dpBack');
  let stack=[];

  function render(view,crumb){
    stack[stack.length-1]={view,crumb};
    delete BODY.dataset.kpSongToken;
    BODY.innerHTML=view;
    wireArchiveRankTrends(BODY);
    BODY.querySelectorAll('.wsec').forEach((el,i)=>el.style.setProperty('--wi',Math.min(i,9)));
    BODY.scrollTop=0;
    CR.textContent=crumb||'详情';
    BACK.style.display=stack.length>1?'grid':'none';
    pane.classList.add('on'); mask.classList.add('on');
    BACK.style.display=stack.length>1?'block':'none';
    if(window.__syncFav) window.__syncFav();
    setTimeout(()=>{ if(window.__syncFav) window.__syncFav(); },150);
  }
  let favName='';
  let blackBtn=pane.querySelector('#dpBlack');
  function syncFav(){
    const btn=pane.querySelector('#dpFav'); if(!btn) return;
    blackBtn=pane.querySelector('#dpBlack');
    const cur=stack[stack.length-1]||{};
    const crumb=String(cur.crumb||CR.textContent||'');
    const nm=crumb.replace(/^艺人\s*·\s*/,'');
    const isArtist=/^艺人\s*·\s*/.test(crumb)&&nm;
    favName=isArtist?nm:'';
    if(!favName){ btn.style.display='none'; if(blackBtn)blackBtn.style.display='none'; return; }
    btn.style.display='inline-flex'; blackBtn.style.display='inline-flex';
    const on=window.__followAPI?window.__followAPI.has(favName):false;
    btn.classList.toggle('on',on);
    btn.setAttribute('aria-pressed',on?'true':'false');
    btn.querySelector('.sv').textContent=on?'★':'☆';
    btn.querySelector('em').textContent=on?'已关注':'关注';
    const bl=window.__followAPI?window.__followAPI.hasBlack(favName):false;
    blackBtn.classList.toggle('on',bl);
    blackBtn.setAttribute('aria-pressed',bl?'true':'false');
    blackBtn.querySelector('em').textContent=bl?'已拉黑':'不感兴趣';
  }
  window.__syncFav=syncFav;
  document.addEventListener('click',e=>{
    const f=e.target.closest&&e.target.closest('#dpFav');
    const bk=e.target.closest&&e.target.closest('#dpBlack');
    if(f){ if(!favName)return; window.__followAPI.toggle(favName); syncFav(); }
    else if(bk){ if(!favName)return; window.__followAPI.toggleBlack(favName); syncFav(); }
  });
  function close(){
    pane.classList.remove('on');mask.classList.remove('on');stack=[];
    setTimeout(()=>{ if(!pane.classList.contains('on')) BODY.innerHTML=''; },420);
  }
  function back(){
    if(stack.length<=1){ close(); return; }
    stack.pop();
    const prev=stack[stack.length-1];
    render(prev.view,prev.crumb);
  }
  function open(view,crumb){ stack=[{view,crumb}]; render(view,crumb); }
  function push(view,crumb){ stack.push({view,crumb}); render(view,crumb); }

  const lg=(id,q)=>{
    const p=PLAT[id];
    return `<a class="lg" href="${p.u(q)}" target="_blank" rel="noopener"><i style="--c:${p.c}">${p.k}</i>${p.n}<span class="ar">↗</span></a>`;
  };
  const lgRow=q=>ORDER.map(id=>lg(id,q)).join('');

  function mvOf(title,artist){
    const al=new Set(aliasesOf(artist)), TQ=NM(title);
    if(!TQ)return null;
    return (S.yt||[]).find(v=>al.has(artistKey(v.group))&&NM(v.title).includes(TQ))||null;
  }

/* ---------- 详情页公共件 ---------- */
  let BK={};
  const BKM=new Map();
  (function(){
    const put=(t,v)=>{ const k=_exk(t); if(k&&!BKM.has(k)) BKM.set(k,v); };
    Object.keys(BK).forEach(k=>{ const v=BK[k]; if(!v) return;
      put(k,v); put(v.zh,v); put(v.en,v);
      (v.keys||[]).forEach(x=>{ if(String(x).length>=2) put(x,v); });
      String(v.aka||'').split(/[\/、,，·;；]+/).forEach(x=>{ if(x.length>=2) put(x,v); });
    });
  })();
  const bkOf=n=>BKM.get(_exk(n))||null;
  const CANON=new Map();
  Object.keys(BK).forEach(k=>{const v=BK[k];if(!v)return;
    let disp=/[A-Za-z]/.test(k)?String(k).trim():(ALIAS[_exk(k)]||'').trim();
    if(!disp){const lat=String(v.en||'').match(/[A-Za-z][A-Za-z0-9 .&'!\-]*/); disp=lat?lat[0].trim():String(v.zh||k).trim();}
    [k,v.zh,v.en].concat(v.keys||[]).forEach(x=>{if(x)CANON.set(_exk(x),disp);});});
  Object.keys(ALIAS||{}).forEach(a=>{const c=CANON.get(_exk(ALIAS[a]));if(c)CANON.set(_exk(a),c);});
  let NAVER={};
const NVI=(()=>{const m=new Map();Object.keys(NAVER||{}).forEach(k=>{const kk=String(k).toLowerCase().replace(/\s+/g,' ').trim();if(!m.has(kk))m.set(kk,NAVER[k]);});return m;})();
const NVLAB={ '출생':'出生','데뷔':'出道','소속사':'所属公司','소속그룹':'所属团体','멤버':'成员','직업':'职业','수상':'获奖','학력':'学历','키':'身高','혈액형':'血型','활동기간':'活动期间','장르':'类型' };
function nvOf(n){const k=String(n||'').toLowerCase().replace(/\s+/g,' ').trim();let v=NVI.get(k);if(v)return v;for(const a in ALIAS){if(String(ALIAS[a]).toLowerCase().replace(/\s+/g,' ').trim()===k){v=NVI.get(String(a).toLowerCase());if(v)return v;}}return null;}
function nvRows(n,skip){const v=nvOf(n);if(!v)return '';const f=v.f||{};let out='';Object.keys(NVLAB).forEach(k=>{if(skip&&skip.indexOf(k)>=0)return;const val=f[k];if(!val)return;out+='<div class="ir"><span>'+NVLAB[k]+'</span><b>'+String(val).replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</b></div>';});return out;}
let MEMBK={};
  const MEMBKM=new Map(),MEMBKN=new Map();
  Object.keys(MEMBK).forEach(k=>{const v=MEMBK[k];if(!v)return;MEMBKM.set(k.toLowerCase(),v);
    if(v.name){MEMBKM.set((v.name+'@'+v.g).toLowerCase(),v);
      try{MEMBKM.set((v.name+'@'+artistKey(v.g)).toLowerCase(),v);}catch(e){}}
    if(v.name){const nk=String(v.name).toLowerCase();MEMBKN.set(nk,MEMBKN.has(nk)?'*':v);}});
  const mbkOf=m=>{ if(!m) return null;
    let hit=MEMBKM.get(String(m.id).toLowerCase())||MEMBKM.get(((m.zh||m.en)+'@'+m.gkey).toLowerCase());
    if(!hit){try{hit=MEMBKM.get(((m.zh||m.en)+'@'+artistKey(m.gkey)).toLowerCase());}catch(e){}}
    if(hit) return hit;
    const byName=MEMBKN.get(String(m.zh||m.en||'').toLowerCase());
    return (byName&&byName!=='*'&&artistKey(byName.g||'')===artistKey(m.gkey||m.group||''))?byName:null; };
  const PROFM=new Map();
  Object.keys(PROF).forEach(k=>{ const v=PROF[k]; if(v&&Object.keys(v).length){ const e=_exk(k); PROFM.set(e,v); const ns=e.replace(/\s+/g,''); if(ns!==e) PROFM.set(ns,v); } });
  const profOf=n=>{
    const _pf=x=>PROFM.get(_exk(x))||PROFM.get(_exk(x).replace(/\s+/g,''));
    const p=_pf(n), k=bkOf(n);
    if(!k) return p;
    if(!p) return {type:k.type||'',co:k.co||'',deb:k.deb||'',debT:k.debT||'',fan:k.fan||'',aka:k.aka?[k.aka]:[],lead:k.lead||'',site:k.site||''};
    const mk=(a,b)=>{a=String(a||'').trim();b=String(b||'').trim();if(!a)return b;if(!b)return a;return b.length>a.length?b:a;};
    return Object.assign({},p,{type:mk(p.type,k.type),co:mk(p.co,k.co),deb:mk(p.deb,k.deb),debT:mk(p.debT,k.debT),
      fan:mk(p.fan,k.fan),lead:k.lead||p.lead,aka:k.aka?[k.aka].concat(p.aka||[]):p.aka});
  };
  const memxOf=m=>MEMX[String((m&&m.en)||'').toLowerCase()]||MEMX[String((m&&m.zh)||'')]||null;
  const SHORT={melon:'Melon',genie:'Genie',bugs:'Bugs',flo:'FLO',vibe:'VIBE',spotify_kr:'Spotify',apple_kr:'Apple'};
  const gapTxt=()=>{const a=S.prevDate,b=S.date;if(!a||a==='—')return'无前一快照';const g=Math.round((new Date(b)-new Date(a))/86400000);return a+' → '+b+'（间隔 '+g+' 天）';};
  const dchg=d=>typeof d!=='number'||d===0?'':(d>0?'<span class="chgU">▲'+d+'</span>':'<span class="chgD">▼'+(-d)+'</span>');
  const _tn=s=>String(s||'').toLowerCase().replace(/\([^)]*\)/g,' ').replace(/[^0-9a-z\uac00-\ud7a3\u4e00-\u9fff]/g,'');
  const _ALIASM=new Map();
  (function(){ Object.keys(SONG_AL).forEach(k=>{ const arr=SONG_AL[k]||[]; _ALIASM.set(_tn(k),k); arr.forEach(a=>_ALIASM.set(_tn(a),k)); }); })();
  /* 括号里的并列名：只在「纯曲名」时参与归并；feat./w/、Remix、Ver.、PROD. 等署名与版本词一律不归并 */
  const _QUAL=new Set(['feat','ft','prod','with','w','by','remix','remixed','rmx','ver','version','inst','instrumental','acoustic','live','band','edit','mix','sped','slowed','remaster','demo','single','radio','extended','mr','ar','ost','from','tribute','cover','orchestra','piano']);
  const _innerOf=r=>(String(r||'').match(/\(([^)]+)\)/)||[])[1]||'';
  const _meanInner=inner=>{
    const raw=String(inner||''); if(!raw) return '';
    const toks=raw.toLowerCase().split(/[^0-9a-z\uac00-\ud7a3]+/).filter(Boolean);
    if(!toks.length||toks.some(x=>_QUAL.has(x))) return '';
    const t=_tn(raw);
    return t.length>=3?t:'';
  };
  const _INNER2BASE=new Map();
  S.tabs.forEach(t=>t.rows.forEach(r=>{
    const b=_tn(String(r.title).replace(/\([^)]*\)/g,''))||_tn(r.title);
    const inK=_meanInner(_innerOf(r.title));
    if(b&&inK&&!_INNER2BASE.has(inK)) _INNER2BASE.set(inK,b);
    if(b&&inK&&!/[\uac00-\ud7a3]/.test(b)&&/[\uac00-\ud7a3]/.test(_tn(_innerOf(r.title)))) _INNER2BASE.set(b,_tn(_innerOf(r.title)));
  }));
  const canonTitle=raw=>{
    const r=String(raw||''), inner=_meanInner(_innerOf(r));
    const base=_tn(r.replace(/\([^)]*\)/g,''))||_tn(r);
    const a=_ALIASM.get(_tn(r))||_ALIASM.get(base)||(inner?_ALIASM.get(inner):'');
    if(a) return a;
    if(inner&&_INNER2BASE.has(inner)) return _INNER2BASE.get(inner);
    if(base&&_INNER2BASE.has(base)) return _INNER2BASE.get(base);
    return base||inner;
  };
  const _titleScore=s=>{
    const t=String(s||'');
    let n=0;
    if(/[\uac00-\ud7a3]/.test(t)) n+=4;
    if(/[A-Za-z]/.test(t)) n+=2;
    if(/[（(]/.test(t)) n+=2;
    return n*100+Math.min(t.length,60);
  };
  const _songTitles={};
  S.tabs.forEach(t=>t.rows.forEach(r=>{const k=canonTitle(r.title);(_songTitles[k]=_songTitles[k]||new Set()).add(r.title);}));
  const songDisp=t=>{
    const k=canonTitle(t), al=(SONG_AL[k]||[]).filter(a=>/[A-Za-z]/.test(a));
    const seen=_songTitles[k]?[..._songTitles[k]]:[];
    const live=al.filter(a=>seen.some(x=>_tn(x)===_tn(a)));
    const alt=(live[0]||al[0]||'');
    const hasK=/[\uac00-\ud7a3]/.test(t);
    if(hasK && alt && _tn(alt)!==_tn(t)) return t+' ('+alt+')';
    const hasL=/[A-Za-z]/.test(t);
    if(!hasK && hasL && /[\uac00-\ud7a3]/.test(k)) return k+' ('+t+')';
    return t;
  };
  const keySetOf=name=>{ const s=new Set([artistKey(name)]); aliasesOf(name).forEach(a=>s.add(artistKey(a))); return s; };
  const songMapOf=(name)=>{
    const m=new Map(), ks=keySetOf(name);
    S.tabs.forEach(t=>t.rows.forEach(r=>{
      const cr=creditsOf(r.artist);
      if(!cr.some(c=>ks.has(artistKey(c)))) return;
      const k=canonTitle(r.title);
      if(!m.has(k)) m.set(k,{title:r.title,artist:r.artist,cnt:{},rk:{},dl:{},cred:cr});
      const s=m.get(k);
      s.cnt[r.title]=(s.cnt[r.title]||0)+1;
      if(_titleScore(r.title)>_titleScore(s.title)) s.title=r.title;
      s.rk[t.id]=r.rank; s.dl[t.id]=r.d;
    }));
    return m;
  };
  const bestOf=arr=>arr.length?Math.min(...arr.map(s=>Math.min(...Object.values(s.rk)))):null;
  function newsListOf(name,title){
    const al=new Set(aliasesOf(name)), tq=title?NM(title).replace(/\s+/g,' '):'';
    const out=[];
    document.querySelectorAll('#news .news').forEach((el,i)=>{
      const s=el.textContent.toLowerCase().replace(/\s+/g,' ');
      const ok=[...al].some(k=>String(k).length>1&&s.includes(String(k).toLowerCase()))||(tq.length>2&&s.includes(tq));
      if(!ok) return;
      const t=(el.querySelector('.nttl')||{}).textContent||'';
      const tag=(el.querySelector('.tag')||{}).textContent||'';
      const tm=(el.querySelector('.time')||{}).textContent||'';
      out.push({i,tag:tag.trim(),tm:tm.trim(),title:t.trim()});
    });
    return out;
  }
  function jumpNewsEl(i){
    const els=[...document.querySelectorAll('#news .news')], el=els[+i];
    if(!el) return;
    els.forEach(x=>x.classList.remove('hit','dim'));
    els.forEach(x=>x.classList.add(x===el?'hit':'dim'));
    const f=document.getElementById('newsFilter');
    if(f){ f.classList.add('on'); f.innerHTML='<span>已定位到相关新闻</span><button data-nfclear>清除筛选</button>'; }
    close();
    el.closest('section.reveal')?.classList.add('in');
    setTimeout(()=>{ const y=el.getBoundingClientRect().top+window.scrollY-88; window.scrollTo({top:Math.max(0,y),behavior:'smooth'}); },120);
  }
  function newsBox(name,title,lim){
    const ns=newsListOf(name,title); if(!ns.length) return '';
    const shown=ns.slice(0,lim||6);
    return '<div class="nlist">'+shown.map(n=>
      `<button class="nit" data-gni="${n.i}"><span class="ntag">${esc(n.tag||'资讯')}</span><span class="ntxt">${esc(n.title)}</span><span class="ntm">${esc(n.tm.replace(' KST',''))}</span></button>`
    ).join('')+'</div>'+(ns.length>shown.length?'<p class="wnote">另有 '+(ns.length-shown.length)+' 条相关新闻，可在新闻区检索。</p>':'');
  }

  /* ===== 成员索引（由团体档案生成，可双向跳转） ===== */
  const MEMZH={tiffany:'黄美英',danielle:'丹妮尔',hanni:'范玉欣',giselle:'内永枝利',jake:'沈载伦',lisa:'拉莉莎',rosé:'朴彩英','ni-ki':'西村力',sunoo:'金善禹',sunghoon:'朴成训',jungwon:'梁祯元',jay:'朴综星',heeseung:'李羲承',jimin:'朴智旻',v:'金泰亨',rm:'金南俊',jin:'金硕珍',suga:'闵玧其','j-hope':'郑号锡'};
  const _zh2en=()=>{ if(_Z2E) return _Z2E; const m={}; Object.keys(MEMZH).forEach(k=>{ if(MEMZH[k]&&!m[MEMZH[k]]) m[MEMZH[k]]=k; }); return (_Z2E=m); };
  let _Z2E=null;
  const MEML=[], MEMM=new Map();
  /* 组键归一：成员串可能挂在韩文键（엔하이픈）或英文键（ENHYPEN）上，同一组合必须归一到同一 key，否则会被拆成两套成员 */
  const _kpg=gname=>{
    try{
      const al=(window.GALIAS||{});
      if(al[gname]) gname=al[gname];
      else { const k=Object.keys(al).find(x=>x.toLowerCase()===String(gname||'').toLowerCase()); if(k) gname=al[k]; }
    }catch(_e){}
    try{ const v=(typeof BKM!=='undefined'&&BKM)?BKM.get(_exk(gname)):null;
      if(v){ const ks=[].concat(v.keys||[],[v.zh||'',v.en||'']).map(String).filter(Boolean);
        const lat=ks.find(x=>/^[A-Za-z]/.test(x)); if(lat) return artistKey(lat); } }catch(_e){}
    return artistKey(gname);
  };
  const _memDedup=(gk,en,zh)=>{ let ex=null;
    const _en=String(en||(_zh2en()[zh]||'')).toLowerCase();
    MEMM.forEach(mm=>{ if(ex||mm.gkey!==gk) return;
      const a=String(mm.en||'').toLowerCase(); const z=String(mm.zh||'');
      if(_en&&a&&a===_en) ex=mm;
      else if(!_en&&zh&&z===zh) ex=mm; });
    if(ex){ if(!ex.zh&&zh){ ex.zh=zh; ex.cn=zh; } if(!ex.en&&en) ex.en=en; return ex; } return null; };
  (function buildMem(){
    const add=(members,gname)=>{
      if(!members) return;
      if(/一人|虚构|企划/.test(members)) return;
      const gk=_kpg(gname);
      const list=String(members).split(/[、·,，\/]/).map(x=>x.trim()).filter(Boolean);
      if(list.length<2) return;
      list.forEach(tok=>{
        const clean=tok.replace(/（[^）]*）/g,'').trim();
        let en='', zh='';
        const m=clean.match(/^([^\u3400-\u9fff]+?)\s+([\u3400-\u9fff·]+)$/);
        if(m){ en=m[1].trim(); zh=m[2].trim(); }
        else if(/^[\u3400-\u9fff]/.test(clean)){ zh=clean; }
        else { en=clean; }
        if(!en&&!zh) return;
        if(_memDedup(gk,en,zh)) return;
        const rec={id:(zh||en)+'@'+gk, en, zh, cn:(zh||MEMZH[(en||'').toLowerCase()]||''), group:gname, gkey:gk};
        if(MEMM.has(rec.id)) return;
        MEML.push(rec); MEMM.set(rec.id,rec);
      });
    };
    BIO_RAW.forEach(b=>{ if(b.members) add(b.members, String((b.keys&&b.keys[0])||'')); });
    /* 只有百科成员名单、没有 bio 词条的团体（如 A2O LITE）也要能开成员页 */
    Object.keys(BK).forEach(k=>{
      const v=BK[k]; if(!v||!v.members) return;
      const gname=String((v.keys&&v.keys[0])||k);
      let has=false; MEMM.forEach(mm=>{ if(!has&&mm.gkey===artistKey(gname)) has=true; });
      if(!has) add(v.members, gname);
    });
    window.__memAdd=add;
    /* 资料库到达后按团体档案的成员串重建名单，补上榜单外的上报收录条目 */
    window.__memSync=function(src){
      const P=src||PROF||{};
      MEML.splice(0,MEML.length); MEMM.clear();
      BIO_RAW.forEach(b=>{ if(b&&b.members) add(b.members, String((b.keys&&b.keys[0])||'')); });
      Object.keys(P).forEach(k=>{ const pp=P[k]; if(pp&&pp.mem) add(pp.mem, k); });
      Object.keys(BK||{}).forEach(k=>{ const v=BK[k]; if(!v||!v.members) return;
        const gname=String((v.keys&&v.keys[0])||k);
        let has=false; MEMM.forEach(mm=>{ if(!has&&mm.gkey===artistKey(gname)) has=true; });
        if(!has) add(v.members, gname); });
    };
  })();
  /* 同一个人只留一张页面：先按成员反查，命中就走成员页（个人成绩并入成员页） */
  /* 同一个人只留一张页面：先按成员反查（含艺名/本名/外文名/韩文名），命中就走成员页 */
  let _MAL=null, _MALV=-1;
  function _memAliasMap(){
    if(_MAL && _MALV===(window.__LIBV||0)) return _MAL;
    const bag=new Map();                      /* 一个写法可能对上多人，冲突就不归并 */
    const addKey=(k,rec)=>{ if(!k||k.length<2) return; if(!bag.has(k)) bag.set(k,new Set()); bag.get(k).add(rec); };
    const putWhole=(n,rec)=>{                       /* 全名整串登记：外文名里常夹韩文/括号，拆开逐段登记 */
      String(n==null?'':n).replace(/[（(][^）)]*[）)]/g,' ').split(/[\/／、,，;；]+/).forEach(seg=>{
        const a=_exk(seg); addKey(a,rec);
        const lat=_exk(seg.replace(/[\uac00-\ud7a3]+/g,' ')); if(lat!==a) addKey(lat,rec);
      });};
    const put=(n,rec)=>_tok(n).forEach(t=>{
      const k=_exk(t); if(!k||k.length<2) return;
      if(!bag.has(k)) bag.set(k,new Set());
      bag.get(k).add(rec);
    });
    const _tok=x=>String(x==null?'':x).replace(/[（(]/g,'|').replace(/[)）]/g,'|')
      .split(/[\/／、,，;；·|\s]+/).map(t=>t.trim()).filter(t=>t.length>=2);
    MEML.forEach(rec=>{[rec.en,rec.zh,rec.cn,rec.name].forEach(n=>{put(n,rec);putWhole(n,rec);});});
    Object.keys(MEMBK).forEach(id=>{const v=MEMBK[id]||{};const inf=v.info||{};
      put(v.name,v);put(v.title,v); (v.legacy_aliases||[]).forEach(n=>{put(n,v);putWhole(n,v);});
      const _whole=x=>String(x==null?'':x).replace(/[（(][^）)]*[）)]/g,' ').replace(/\s+/g,' ').trim();
      ['艺名','本名','外文名','别名'].forEach(f=>{put(inf[f],v);putWhole(inf[f],v);});
      /* 韩文本名去掉姓，登记「只叫名」的写法（如 박지민 → 지민），冲突时自动作废 */
      _tok(inf['本名']).filter(t=>/^[\uac00-\ud7a3]{3,4}$/.test(t)).forEach(t=>put(t.slice(1),v));
    });
    const m=new Map();
    bag.forEach((set,k)=>{ if(set.size===1) m.set(k,[...set][0]); });
    _MAL=m;_MALV=(window.__LIBV||0);return m;
  }
  let _MSIG=null,_MSIGV=-1;
  function _memSig(){
    if(_MSIG&&_MSIGV===(window.__LIBV||0)) return _MSIG;
    const m=new Map(), put=(n,rec)=>{
      String(n==null?'':n).replace(/[（(][^）)]*[）)]/g,' ').split(/[\/／、,，;；|・]+/).forEach(seg=>{
        const k=_exk(seg).replace(/\s+/g,''); if(k.length<2) return;
        if(!m.has(k)) m.set(k,rec); else if(m.get(k)!==rec) m.set(k,'*');
      });};
    MEML.forEach(rec=>{[rec.en,rec.zh,rec.cn,rec.name].forEach(n=>put(n,rec));});
    Object.keys(MEMBK).forEach(id=>{const v=MEMBK[id]||{};const inf=v.info||{};
      put(v.name,v); put(v.title,v);
      ['艺名','本名','外文名','别名'].forEach(f=>put(inf[f],v));});
    _MSIG=m;_MSIGV=(window.__LIBV||0);return m;
  }
  // All exact hits vote before routing. A unique hit in one legacy index must not
  // veto a conflicting hit in another. Never infer aliases by dropping surnames.
  function memberCandidates(name){
    const raw=String(name??'').trim();
    if(!raw||/[,&＆+\/]|\bfeat\b|\sx\s/i.test(raw))return [];
    const k=shareKey(raw);
    if(!k)return [];
    const split=v=>String(v??'').split(/[、／/;；,，]/u).flatMap(x=>[x.trim(),x.replace(/[（(][^）)]*[）)]/gu,'').trim()]).filter(Boolean);
    const ids=new Map();
    const accept=(v)=>{
      if(!v?.id)return;
      const profile=MEMM.get(v.id)||v, g=profile.group||profile.g||v.g||'';
      const info=v.info||{};
      const fields=[profile.en,profile.zh,profile.cn,profile.name,v.name,v.title,v.disp,...(Array.isArray(v.legacy_aliases)?v.legacy_aliases:[]),info['艺名'],info['本名'],info['外文名'],info['别名']];
      const forms=fields.flatMap(split);
      if(!forms.some(q=>shareKey(q)===k))return;
      const known=sharedIdentityOf(profile,forms,g);
      const id=known||profile.id;
      if(!ids.has(id))ids.set(id,{id,profile,group:g,legacy:!known});
    };
    MEML.forEach(accept);Object.values(MEMBK).forEach(accept);
    for(const person of window.KPArtistIdentity?.choices(raw)||[])ids.set(person.id,{id:person.id,profile:person,group:person.memberships[0]?.group||'',legacy:false});
    return [...ids.values()];
  }
  function sharedIdentityOf(m,names,group){
    // Same group AND explicitly attested name. One first-hit alias is not enough.
    if(window.KPMemberFacts?.get(m.id))return m.id;
    const ordinary=shareMemberRecord(m)?.[0];
    const supported=window.KPArtistIdentity?.byGroup(names,group);
    return supported||ordinary||'';
  }
  function memberByName(name){
    const raw=String(name??'').trim();
    if(!raw||window.__AMBIG?.[artistKey(raw)])return null;
    const p=profOf(name);
    if(p&&/团|組|组|乐队|樂隊/.test(p.type||''))return null;
    const b=bioOf(name);
    if(b&&b.members&&String(b.members).split(/[、·,\/]/).length>1)return null;
    const exact=MEMM.get(raw)||MEMM.get(raw.toLowerCase());
    if(exact)return exact; // already a stored roster ID
    const options=memberCandidates(raw);
    if(options.length!==1)return null;
    return options[0].profile;
  }
  const _mbInfo=id=>window.KPArtistLabels.fields((window.__MEMBK||{})[id]?.info);
  function memEN(o){
    if(o&&o.en) return o.en;
    const t=String(_mbInfo(o&&o.id)['外文名']||'').match(/[A-Za-z][A-Za-z .'\-]*/);
    return t?t[0].trim():'';
  }
  /* 统一成员显示名：外文官方名（拉丁艺名/罗马音）优先；无拉丁活动名则回退中文名 */
  function _latinOf(s){
    if(!s) return '';
    const t=String(s).replace(/[（(][^）)]*[）)]/g,' ');
    const segs=(t.match(/[A-Za-z][A-Za-z .'\-]{1,}/g)||[]).map(x=>x.trim()).filter(x=>x.length>=2);
    return segs.join(' ');
  }
  function dispMemName(mem, mbk){
    const bk=mbk||(mem&&window.__MEMBK?window.__MEMBK[mem.id]:null)||null;
    if(bk&&bk.disp) return bk.disp;
    if(bk){
      const i=window.KPArtistLabels.fields(bk.info);
      const off=_latinOf(i['艺名'])||_latinOf(i['外文名']);
      if(off) return off;
      if(bk.name) return bk.name;
    }
    if(mem){ if(mem.en) return mem.en; return mem.zh||mem.cn||''; }
    return '';
  }
  window.dispMemName=dispMemName; window._latinOf=_latinOf;
  function memPOS(o){
    const x=memxOf(o)||{};
    return x.pos||String(_mbInfo(o&&o.id)['队内职务']||'');
  }
  function rosterView(list){
    const seen=new Set();
    return list.filter(m=>{
      const a=mbkOf(m);
      if(a?.former_verified)return false;
      if(!a?.name_verified)return true;
      const k=m.gkey+'|'+String(a.disp||'').toLowerCase();
      if(seen.has(k))return false;seen.add(k);return true;
    });
  }
  function memChips(gname,lim){
    const gk=_kpg(gname);
    let ms=rosterView(MEML.filter(m=>m.gkey===gk));
    if(lim) ms=ms.slice(0,lim);
    if(!ms.length) return '';
    return '<div class="mlist">'+ms.map(m=>{
      const mbk=mbkOf(m), disp=dispMemName(m,mbk), zh=mbk?.name_verified?'':(m.zh||m.cn||'');
      const sub=(zh&&disp!==zh)?'<s>'+esc(zh)+'</s>':'';
      return '<span class="mchip" data-member="'+esc(m.id)+'">'+esc(disp)+sub+'</span>';
    }).join('')+'</div>';
  }
  function prettyName(n){
    const _raw=String(n==null?'':n).trim();
    if(/^[a-z]/.test(_raw)) return _raw;
    const _k=_aliasKey(n), _c=ALIAS[_k]||ALIASREV.get(_k); if(_c) return _c;
    const vs=nameVariants(n).filter(v=>/[A-Za-z]/.test(v)&&/[A-Z]/.test(v));
    if(!vs.length) return n;
    const isCap=v=>/^[A-Z0-9\s'&.!\-]+$/.test(v);
    return vs.sort((a,b)=>(isCap(a)-isCap(b))||(b.length-a.length))[0];
  }
  const SOLOBYNAME=(()=>{
    const m=new Map();
    BIO_RAW.forEach(b=>{ if(b.belong && b.zh) m.set(b.zh, String((b.keys&&b.keys[0])||'')); });
    return m;
  })();
  const _COSPLIT=n=>String(n).split(/\s*(?:,|、|&|＆|\+|\sx\s|feat\.?|Feat\.?)\s*/).map(s=>s.trim()).filter(s=>s.length>1);
  const _artExists=n=>{
    const k=artistKey(n);
    if(bioOf(n)) return true;
    return S.tabs.some(t=>t.rows.some(r=>artistKey(r.artist)===k));
  };
  function groupFan(belong){
    if(!belong) return '';
    const g=bioOf(belong); return (g&&g.fan)||'';
  }

  /* ---------- 艺人页 ---------- */
function collabView(name,cr){
    const tgt=[...new Set(cr.map(c=>artistKey(c)))].sort().join('|');
    const rankMatch=archiveCollabMatch(cr),rankEntries=archiveCollect(rankMatch);
    const songs=[];
    S.tabs.forEach(t=>t.rows.forEach(r=>{
      const rc=creditsOf(r.artist);
      if(rc.length<2) return;
      if([...new Set(rc.map(c=>artistKey(c)))].sort().join('|')!==tgt) return;
      const k=canonTitle(r.title);
      let s=songs.find(x=>canonTitle(x.title)===k);
      if(!s){ s={title:r.title,rk:{},dl:{},cred:rc}; songs.push(s); }
      else if(_titleScore(r.title)>_titleScore(s.title)) s.title=r.title;
      s.rk[t.id]=r.rank; s.dl[t.id]=r.d;
    }));
    songs.sort((a,b)=>Math.min(...Object.values(a.rk))-Math.min(...Object.values(b.rk)));
    const best=songs.length?Math.min(...songs.map(s=>Math.min(...Object.values(s.rk)))):null;
    const boards=S.tabs.filter(t=>songs.some(s=>s.rk[t.id])).length;
    const TOC=[],SEC=[];let idx=0;
    const add=(id,label,html)=>{idx++;TOC.push('<a data-toc="w-'+id+'">'+label+'</a>');SEC.push('<section class="wsec" id="w-'+id+'"><h3><i>'+idx+'</i>'+label+'</h3>'+html+'</section>');};
    add('who','参与艺人','<div class="wrel kp-collab-credits">'+cr.map(c=>'<a data-artist="'+esc(c)+'">'+esc(c)+' →</a>').join('')+'</div>'
      +'<p class="wnote">此处保留平台列出的 '+cr.length+' 个原始署名。点击名称打开对应档案；共同署名不代表同一团体。</p>');
    add('stat','合作曲目榜位与榜期',archiveRankView(rankEntries,{match:rankMatch,single:false}));
    const nb=(newsListOf(cr[0],songs[0]&&songs[0].title).length||newsListOf(cr[1],songs[0]&&songs[0].title).length)?newsBox(cr[0],songs[0]&&songs[0].title,5):'';
    if(nb) add('news','相关新闻（页内直达）',nb);
    return '<h1 class="wtitle">'+esc(name)+'</h1>'
      +'<div class="wmeta">合作演出 · '+cr.length+' 位艺人 · 今日 '+songs.length+' 首在榜</div>'
      +'<div class="wlead">'+esc(cr.join(' 与 '))+' 共同署名的作品汇总页：包含合作曲已核榜位及榜期、逐日变化，以及每位参与者的独立介绍页入口。'+'</div>'
      +'<nav class="wtoc">'+TOC.join('')+'</nav>'+SEC.join('')
      +'<p class="wnote">合作判定口径：先对各平台署名做「韩文/英文/中文写法 + 重音符号（ROSÉ/ROSE）+ 空格与括号」归并，再比较艺人集合；归并后仍为 2 位及以上不同艺人（如 PLAVE &amp; RIIZE、ROSÉ &amp; Bruno Mars）才建合作页。同一人以不同语言或写法出现（에픽하이 / EPIK HIGH、버즈 / BUZZ、Michael Bublé / Buble）已合并为同一页，不再被误判为合作。部分平台漏写 feat. 时，按最完整的一版署名归位。</p>';
  }

/* 已退团成员：仅收录可核实的公开事实（在团期间 / 退团时间 / 客观原因），用于成员名单的历史记录 */
let MCHG_D={items:[],updated:''};
const GENM=window.GENM=({"악뮤": {"g": "gen3", "n": "악뮤"}, "blackpink": {"g": "gen3", "n": "BLACKPINK"}, "정승환": {"g": "gen3", "n": "정승환"}, "jannabi": {"g": "gen3", "n": "JANNABI"}, "bestie": {"g": "gen3", "n": "BESTie"}, "ive": {"g": "gen4", "n": "IVE"}, "got7": {"g": "gen3", "n": "GOT7"}, "도경수": {"g": "gen4", "n": "도경수"}, "베스티": {"g": "gen3", "n": "베스티"}, "로이킴": {"g": "gen3", "n": "로이킴"}, "강다니엘": {"g": "gen4", "n": "강다니엘"}, "멜로망스": {"g": "gen3", "n": "멜로망스"}, "tws": {"g": "gen5", "n": "TWS"}, "yerinbaek": {"g": "gen3", "n": "Yerin Baek"}, "볼빨간사춘기": {"g": "gen3", "n": "볼빨간사춘기"}, "뉴진스": {"g": "gen4", "n": "뉴진스"}, "dynamicduo": {"g": "gen2", "n": "Dynamicduo"}, "aespa": {"g": "gen4", "n": "aespa"}, "jungseunghwan": {"g": "gen3", "n": "Jung Seung Hwan"}, "다비치": {"g": "gen2", "n": "다비치"}, "에픽하이": {"g": "gen2", "n": "에픽하이"}, "hearts2hearts": {"g": "gen5", "n": "Hearts2Hearts"}, "아이오아이": {"g": "gen3", "n": "아이오아이"}, "ateez": {"g": "gen4", "n": "ATEEZ"}, "lesserafim": {"g": "gen4", "n": "LE SSERAFIM"}, "투모로우바이투게더": {"g": "gen4", "n": "투모로우바이투게더"}, "jimin": {"g": "gen4", "n": "Jimin"}, "a2olite": {"g": "gen5", "n": "A2O LITE"}, "boynextdoor": {"g": "gen4", "n": "BOYNEXTDOOR"}, "성시경": {"g": "gen1", "n": "성시경"}, "bignaughty": {"g": "gen4", "n": "BIG Naughty"}, "임영웅": {"g": "gen3", "n": "임영웅"}, "hwasa": {"g": "gen4", "n": "HWASA"}, "exo": {"g": "gen3", "n": "EXO"}, "코드쿤스트": {"g": "gen3", "n": "코드 쿤스트"}, "엔하이픈": {"g": "gen4", "n": "엔하이픈"}, "잔나비": {"g": "gen3", "n": "잔나비"}, "cortis": {"g": "gen5", "n": "CORTIS"}, "헤이즈": {"g": "gen3", "n": "헤이즈"}, "김나영": {"g": "gen3", "n": "김나영"}, "newjeans": {"g": "gen4", "n": "NewJeans"}, "jungkook": {"g": "gen4", "n": "Jung Kook"}, "bigbang": {"g": "gen2", "n": "BIGBANG"}, "이무진": {"g": "gen4", "n": "이무진"}, "키키": {"g": "gen5", "n": "키키"}, "아이유": {"g": "gen2", "n": "아이유"}, "아일릿": {"g": "gen5", "n": "아일릿"}, "plave": {"g": "gen4", "n": "PLAVE"}, "10cm": {"g": "gen2", "n": "10CM"}, "leellamarz": {"g": "gen3", "n": "Leellamarz"}, "crush": {"g": "gen3", "n": "Crush"}, "kiiikiii": {"g": "gen5", "n": "KiiiKiii"}, "태연": {"g": "gen2", "n": "태연"}, "akmu": {"g": "gen3", "n": "AKMU"}, "tomorrowxtogether": {"g": "gen4", "n": "TOMORROW X TOGETHER"}, "heize": {"g": "gen3", "n": "Heize"}, "day6": {"g": "gen3", "n": "DAY6"}, "woodz": {"g": "gen4", "n": "WOODZ"}, "에이티즈": {"g": "gen4", "n": "에이티즈"}, "nmixx": {"g": "gen4", "n": "NMIXX"}, "허각": {"g": "gen2", "n": "허각"}, "코르티스": {"g": "gen5", "n": "코르티스"}, "gdragon": {"g": "gen2", "n": "G-DRAGON"}, "화사": {"g": "gen3", "n": "화사"}, "katseye": {"g": "gen5", "n": "KATSEYE"}, "방탄소년단": {"g": "gen3", "n": "방탄소년단"}, "bts": {"g": "gen3", "n": "BTS"}, "먼데이키즈": {"g": "gen2", "n": "먼데이 키즈"}, "illit": {"g": "gen5", "n": "ILLIT"}, "epikhigh": {"g": "gen2", "n": "Epik High"}, "리센느": {"g": "gen5", "n": "리센느"}, "ziont": {"g": "gen2", "n": "Zion.T"}, "enhypen": {"g": "gen4", "n": "ENHYPEN"}, "taeyeon": {"g": "gen3", "n": "TAEYEON"}, "rescene": {"g": "gen5", "n": "RESCENE"}, "mamamoo": {"g": "gen3", "n": "mamamoo"}, "girlsgeneration": {"g": "gen2", "n": "girls' generation"}, "idle": {"g": "gen4", "n": "i-dle"}, "iu": {"g": "gen2", "n": "iu"}, "jennie": {"g": "gen4", "n": "jennie"}, "ros": {"g": "gen4", "n": "rosé"}, "soyeon": {"g": "gen4", "n": "soyeon"}, "최유리": {"g": "gen4", "n": "최유리"}, "카더가든": {"g": "gen3", "n": "카더가든"}, "박재정": {"g": "gen3", "n": "박재정"}, "김호중": {"g": "gen4", "n": "김호중"}, "황가람": {"g": "gen2", "n": "황가람"}, "폴킴": {"g": "gen3", "n": "폴킴"}, "nerdconnection": {"g": "gen3", "n": "nerd connection"}, "codekunst": {"g": "gen3", "n": "code kunst"}, "uniq": {"g": "gen3", "n": "UNIQ"}, "b1a4": {"g": "gen2", "n": "b1a4"}, "한로로": {"g": "gen4", "n": "한로로"}, "소녀시대효리수": {"g": "gen2", "n": "소녀시대-효리수"}, "경서예지": {"g": "gen4", "n": "경서예지"}, "튜이드": {"g": "gen5", "n": "튜이드"}, "tuide": {"g": "gen5", "n": "tuide"}, "paulkim": {"g": "gen3", "n": "paul kim"}, "theblackskirts": {"g": "gen2", "n": "the black skirts"}}||{});
const GENPAGES=window.GENPAGES=({"cfg": [{"code": "gen1", "label": "第一世代", "en": "1st Generation", "start": 1996, "end": 2002, "status": "settled", "tags": ["偶像工业化", "初代韩流"], "note": "H.O.T、神话、g.o.d、S.E.S、FIN.K.L、水晶男孩"}, {"code": "gen2", "label": "第二世代", "en": "2nd Generation", "start": 2003, "end": 2011, "status": "settled", "tags": ["二代韩流", "音源体系成型"], "note": "东方神起、BIGBANG、少女时代、Super Junior、2NE1、Wonder Girls、SHINee、2PM、KARA"}, {"code": "gen3", "label": "第三世代", "en": "3rd Generation", "start": 2012, "end": 2017, "status": "settled", "tags": ["全球扩张", "实体专辑高峰"], "note": "EXO、BTS、TWICE、BLACKPINK、Red Velvet、SEVENTEEN、GOT7、Wanna One、NCT早期"}, {"code": "gen4", "label": "第四世代", "en": "4th Generation", "start": 2018, "end": 2023, "status": "settled", "tags": ["四代混战", "全球流媒体", "概念团"], "note": "Stray Kids、ITZY、aespa、IVE、NewJeans、TXT、ENHYPEN、LE SSERAFIM、NCT、ATEEZ"}, {"code": "gen5", "label": "第五世代", "en": "5th Generation", "start": 2024, "end": 2099, "status": "open", "tags": ["五代", "超本地化", "新交互"], "note": "ILLIT、BABYMONSTER、TWS、KATSEYE、izna、ALLDAY PROJECT、CORTIS；开口代，六代共识形成后拆分"}, {"code": "gen6", "label": "第六世代", "en": "6th Generation", "start": null, "end": null, "status": "reserved", "tags": [], "note": "预留位，仅改配置即可启用"}, {"code": "gen7", "label": "第七世代", "en": "7th Generation", "start": null, "end": null, "status": "reserved", "tags": [], "note": "预留位"}, {"code": "gen8", "label": "第八世代", "en": "8th Generation", "start": null, "end": null, "status": "reserved", "tags": [], "note": "预留位"}, {"code": "gen9", "label": "第九世代", "en": "9th Generation", "start": null, "end": null, "status": "reserved", "tags": [], "note": "预留位"}, {"code": "gen10", "label": "第十世代", "en": "10th Generation", "start": null, "end": null, "status": "reserved", "tags": [], "note": "预留位"}], "pages": {"gen3": {"n": 36, "rows": [{"n": "Crush", "co": "P Nation", "deb": "", "t": "个人歌手", "y": 2012, "c": "high", "s": "debut 2012", "d": false, "sp": "boundary"}, {"n": "EXO", "co": "韩国SM娱乐有限公司", "deb": "2012-04", "t": "男团", "y": 2012, "c": "high", "s": "debut 2012", "d": false, "sp": "boundary"}, {"n": "Yerin Baek", "co": "Blue Vinyl", "deb": "", "t": "个人歌手", "y": 2012, "c": "high", "s": "debut 2012", "d": false, "sp": "boundary"}, {"n": "김나영", "co": "GOODMAN STORY", "deb": "", "t": "个人歌手", "y": 2012, "c": "high", "s": "debut 2012", "d": false, "sp": "boundary"}, {"n": "로이킴", "co": "Wake One Entertainment", "deb": "", "t": "个人歌手", "y": 2012, "c": "high", "s": "debut 2012", "d": false, "sp": "boundary"}, {"n": "BESTie", "co": "YNB Entertainment", "deb": "", "t": "女团", "y": 2013, "c": "high", "s": "debut 2013", "d": false, "sp": "inner"}, {"n": "BTS", "co": "BIGHIT MUSIC", "deb": "2013-06", "t": "男团", "y": 2013, "c": "high", "s": "debut 2013", "d": false, "sp": "inner"}, {"n": "code kunst", "co": "", "deb": "", "t": "", "y": 2013, "c": "high", "s": "debut 2013", "d": false, "sp": "inner"}, {"n": "박재정", "co": "", "deb": "", "t": "", "y": 2013, "c": "high", "s": "debut 2013", "d": false, "sp": "inner"}, {"n": "방탄소년단", "co": "BIGHIT MUSIC", "deb": "2013-06", "t": "男团", "y": 2013, "c": "high", "s": "debut 2013", "d": false, "sp": "inner"}, {"n": "베스티(BESTie)", "co": "YNB Entertainment", "deb": "", "t": "女团", "y": 2013, "c": "high", "s": "debut 2013", "d": false, "sp": "inner"}, {"n": "카더가든", "co": "", "deb": "", "t": "", "y": 2013, "c": "high", "s": "debut 2013", "d": false, "sp": "inner"}, {"n": "코드 쿤스트 (CODE KUNST)", "co": "Doover娱乐", "deb": "", "t": "个人歌手", "y": 2013, "c": "high", "s": "debut 2013", "d": false, "sp": "inner"}, {"n": "AKMU", "co": "", "deb": "", "t": "团体", "y": 2014, "c": "high", "s": "debut 2014", "d": false, "sp": "inner"}, {"n": "GOT7", "co": "", "deb": "2014年", "t": "男团", "y": 2014, "c": "high", "s": "debut 2014", "d": false, "sp": "inner"}, {"n": "Heize", "co": "P NATION", "deb": "", "t": "个人歌手", "y": 2014, "c": "high", "s": "debut 2014", "d": false, "sp": "inner"}, {"n": "JANNABI", "co": "Peponi Music", "deb": "2014-04", "t": "男团", "y": 2014, "c": "high", "s": "debut 2014", "d": false, "sp": "inner"}, {"n": "UNIQ", "co": "", "deb": "", "t": "", "y": 2014, "c": "high", "s": "debut 2014", "d": false, "sp": "inner"}, {"n": "mamamoo", "co": "", "deb": "", "t": "", "y": 2014, "c": "high", "s": "debut 2014", "d": false, "sp": "inner"}, {"n": "paul kim", "co": "", "deb": "", "t": "", "y": 2014, "c": "high", "s": "debut 2014", "d": false, "sp": "inner"}, {"n": "볼빨간사춘기", "co": "Shofar Music", "deb": "", "t": "女团", "y": 2014, "c": "high", "s": "debut 2014", "d": false, "sp": "inner"}, {"n": "악뮤", "co": "", "deb": "", "t": "团体", "y": 2014, "c": "high", "s": "debut 2014", "d": false, "sp": "inner"}, {"n": "잔나비", "co": "Peponi Music", "deb": "2014-04", "t": "男团", "y": 2014, "c": "high", "s": "debut 2014", "d": false, "sp": "inner"}, {"n": "폴킴", "co": "", "deb": "", "t": "", "y": 2014, "c": "high", "s": "debut 2014", "d": false, "sp": "inner"}, {"n": "헤이즈", "co": "P NATION", "deb": "", "t": "个人歌手", "y": 2014, "c": "high", "s": "debut 2014", "d": false, "sp": "inner"}, {"n": "화사(HWASA)", "co": "P Nation", "deb": "", "t": "个人歌手", "y": 2014, "c": "high", "s": "debut 2014", "d": false, "sp": "inner"}, {"n": "DAY6(데이식스)", "co": "JYP Entertainment", "deb": "2015-09", "t": "男团", "y": 2015, "c": "high", "s": "debut 2015", "d": false, "sp": "inner"}, {"n": "TAEYEON", "co": "韩国SM娱乐有限公司", "deb": "", "t": "个人歌手", "y": 2015, "c": "high", "s": "debut 2015", "d": false, "sp": "inner"}, {"n": "멜로망스", "co": "光合作用", "deb": "2015-03", "t": "男团", "y": 2015, "c": "high", "s": "debut 2015", "d": false, "sp": "inner"}, {"n": "BLACKPINK", "co": "YG Entertainment", "deb": "2016-08", "t": "女团", "y": 2016, "c": "high", "s": "debut 2016", "d": false, "sp": "inner"}, {"n": "Jung Seung Hwan", "co": "Antenna Music", "deb": "", "t": "个人歌手", "y": 2016, "c": "high", "s": "debut 2016", "d": false, "sp": "inner"}, {"n": "아이오아이(I.O.I)", "co": "YMC Entertainment", "deb": "2016-05", "t": "女团", "y": 2016, "c": "high", "s": "debut 2016", "d": false, "sp": "inner"}, {"n": "임영웅", "co": "鱼音乐（Mulgogi Music）", "deb": "", "t": "个人歌手", "y": 2016, "c": "high", "s": "debut 2016", "d": false, "sp": "inner"}, {"n": "정승환", "co": "Antenna Music", "deb": "", "t": "个人歌手", "y": 2016, "c": "high", "s": "debut 2016", "d": false, "sp": "inner"}, {"n": "Leellamarz", "co": "", "deb": "", "t": "个人歌手", "y": 2017, "c": "high", "s": "debut 2017", "d": false, "sp": "boundary"}, {"n": "nerd connection", "co": "", "deb": "", "t": "", "y": 2017, "c": "high", "s": "debut 2017", "d": false, "sp": "boundary"}], "years": [2012, 2013, 2014, 2015, 2016, 2017]}, "gen4": {"n": 30, "rows": [{"n": "ATEEZ(에이티즈)", "co": "KQ Entertainment", "deb": "2018-10", "t": "男团", "y": 2018, "c": "high", "s": "debut 2018", "d": false, "sp": "boundary"}, {"n": "i-dle", "co": "", "deb": "", "t": "", "y": 2018, "c": "high", "s": "debut 2018", "d": false, "sp": "boundary"}, {"n": "jennie", "co": "", "deb": "", "t": "", "y": 2018, "c": "high", "s": "debut 2018", "d": false, "sp": "boundary"}, {"n": "soyeon", "co": "", "deb": "", "t": "", "y": 2018, "c": "high", "s": "debut 2018", "d": false, "sp": "boundary"}, {"n": "에이티즈", "co": "KQ Entertainment", "deb": "2018-10", "t": "男团", "y": 2018, "c": "high", "s": "debut 2018", "d": false, "sp": "boundary"}, {"n": "BIG Naughty", "co": "H1GHR MUSIC", "deb": "", "t": "个人歌手", "y": 2019, "c": "high", "s": "debut 2019", "d": false, "sp": "inner"}, {"n": "HWASA", "co": "P Nation", "deb": "", "t": "个人歌手", "y": 2019, "c": "high", "s": "debut 2019", "d": false, "sp": "inner"}, {"n": "TOMORROW X TOGETHER", "co": "HYBE旗下BIGHIT MUSIC（原Big Hit Entertainment）", "deb": "2019-03", "t": "男团", "y": 2019, "c": "high", "s": "debut 2019", "d": false, "sp": "inner"}, {"n": "강다니엘(KANG DANIEL)", "co": "AAA娱乐 、日本华纳音乐", "deb": "", "t": "个人歌手", "y": 2019, "c": "high", "s": "debut 2019", "d": false, "sp": "inner"}, {"n": "투모로우바이투게더", "co": "HYBE旗下BIGHIT MUSIC（原Big Hit Entertainment）", "deb": "2019-03", "t": "男团", "y": 2019, "c": "high", "s": "debut 2019", "d": false, "sp": "inner"}, {"n": "ENHYPEN", "co": "BELIFT LAB", "deb": "2020-09", "t": "男团", "y": 2020, "c": "high", "s": "debut 2020", "d": false, "sp": "inner"}, {"n": "WOODZ", "co": "EDAM ENTERTAINMENT", "deb": "", "t": "个人歌手", "y": 2020, "c": "high", "s": "debut 2020", "d": false, "sp": "inner"}, {"n": "aespa", "co": "韩国SM娱乐有限公司（韩国）华纳唱片（美国）", "deb": "2020-11", "t": "女团", "y": 2020, "c": "high", "s": "debut 2020", "d": false, "sp": "inner"}, {"n": "경서예지", "co": "", "deb": "", "t": "", "y": 2020, "c": "high", "s": "debut 2020", "d": false, "sp": "inner"}, {"n": "김호중", "co": "", "deb": "", "t": "", "y": 2020, "c": "high", "s": "debut 2020", "d": false, "sp": "inner"}, {"n": "엔하이픈", "co": "BELIFT LAB", "deb": "2020-09", "t": "男团", "y": 2020, "c": "high", "s": "debut 2020", "d": false, "sp": "inner"}, {"n": "최유리", "co": "", "deb": "", "t": "", "y": 2020, "c": "high", "s": "debut 2020", "d": false, "sp": "inner"}, {"n": "IVE", "co": "Starship Entertainment", "deb": "2021-12", "t": "女团", "y": 2021, "c": "high", "s": "debut 2021", "d": false, "sp": "inner"}, {"n": "rosé", "co": "", "deb": "", "t": "", "y": 2021, "c": "high", "s": "debut 2021", "d": false, "sp": "inner"}, {"n": "도경수(D.O.)", "co": "Blitzway", "deb": "", "t": "个人歌手", "y": 2021, "c": "high", "s": "debut 2021", "d": false, "sp": "inner"}, {"n": "이무진", "co": "Big Planet Made（BPM）", "deb": "", "t": "个人歌手", "y": 2021, "c": "high", "s": "debut 2021", "d": false, "sp": "inner"}, {"n": "LE SSERAFIM", "co": "SOURCE MUSIC", "deb": "2022-05", "t": "女团", "y": 2022, "c": "high", "s": "debut 2022", "d": false, "sp": "inner"}, {"n": "NMIXX", "co": "JYP Entertainment", "deb": "2022-02", "t": "女团", "y": 2022, "c": "high", "s": "debut 2022", "d": false, "sp": "inner"}, {"n": "NewJeans", "co": "ADOR", "deb": "2022-07", "t": "女团", "y": 2022, "c": "high", "s": "debut 2022", "d": false, "sp": "inner"}, {"n": "뉴진스", "co": "ADOR", "deb": "2022-07", "t": "女团", "y": 2022, "c": "high", "s": "debut 2022", "d": false, "sp": "inner"}, {"n": "한로로", "co": "", "deb": "", "t": "", "y": 2022, "c": "high", "s": "debut 2022", "d": false, "sp": "inner"}, {"n": "BOYNEXTDOOR", "co": "KOZ ENTERTAINMENT", "deb": "2023-05", "t": "男团", "y": 2023, "c": "high", "s": "debut 2023", "d": false, "sp": "boundary"}, {"n": "Jimin", "co": "HYBE旗下BIGHIT MUSIC （原Big Hit Entertainment ）", "deb": "", "t": "个人歌手", "y": 2023, "c": "high", "s": "debut 2023", "d": false, "sp": "boundary"}, {"n": "Jung Kook", "co": "HYBE旗下BIGHIT MUSIC （原Big Hit Entertainment ）", "deb": "", "t": "个人歌手", "y": 2023, "c": "high", "s": "debut 2023", "d": false, "sp": "boundary"}, {"n": "PLAVE", "co": "VLAST", "deb": "2023-03", "t": "男团", "y": 2023, "c": "high", "s": "debut 2023", "d": false, "sp": "boundary"}], "years": [2018, 2019, 2020, 2021, 2022, 2023]}, "gen5": {"n": 14, "rows": [{"n": "ILLIT", "co": "BELIFT LAB", "deb": "2024-03", "t": "女团", "y": 2024, "c": "high", "s": "debut 2024", "d": false, "sp": "boundary"}, {"n": "KATSEYE", "co": "HYBE x Geffen唱片", "deb": "", "t": "女团", "y": 2024, "c": "high", "s": "debut 2024", "d": false, "sp": "boundary"}, {"n": "RESCENE", "co": "The Muse娱乐公司", "deb": "2024-03", "t": "女团", "y": 2024, "c": "high", "s": "debut 2024", "d": false, "sp": "boundary"}, {"n": "TWS (투어스)", "co": "PLEDIS Entertainment", "deb": "2024-01", "t": "男团", "y": 2024, "c": "high", "s": "debut 2024", "d": false, "sp": "boundary"}, {"n": "리센느", "co": "The Muse娱乐公司", "deb": "2024-03", "t": "女团", "y": 2024, "c": "high", "s": "debut 2024", "d": false, "sp": "boundary"}, {"n": "아일릿", "co": "BELIFT LAB", "deb": "2024-03", "t": "女团", "y": 2024, "c": "high", "s": "debut 2024", "d": false, "sp": "boundary"}, {"n": "CORTIS", "co": "BIGHIT MUSIC", "deb": "2025-08", "t": "男团", "y": 2025, "c": "high", "s": "debut 2025", "d": false, "sp": "inner"}, {"n": "Hearts2Hearts", "co": "韩国SM娱乐有限公司", "deb": "2025-02", "t": "女团", "y": 2025, "c": "high", "s": "debut 2025", "d": false, "sp": "inner"}, {"n": "KiiiKiii", "co": "STARSHIP Entertainment", "deb": "2025-02", "t": "女团", "y": 2025, "c": "high", "s": "debut 2025", "d": false, "sp": "inner"}, {"n": "코르티스", "co": "BIGHIT MUSIC", "deb": "2025-08", "t": "男团", "y": 2025, "c": "high", "s": "debut 2025", "d": false, "sp": "inner"}, {"n": "키키", "co": "STARSHIP Entertainment", "deb": "2025-02", "t": "女团", "y": 2025, "c": "high", "s": "debut 2025", "d": false, "sp": "inner"}, {"n": "A2O LITE", "co": "A2O Entertainment", "deb": "2026-10", "t": "女团", "y": 2026, "c": "high", "s": "debut 2026", "d": false, "sp": "inner"}, {"n": "tuide (튜이드)", "co": "", "deb": "", "t": "", "y": 2026, "c": "high", "s": "debut 2026", "d": false, "sp": "inner"}, {"n": "튜이드", "co": "", "deb": "", "t": "", "y": 2026, "c": "high", "s": "debut 2026", "d": false, "sp": "inner"}], "years": [2024, 2025, 2026]}, "gen2": {"n": 18, "rows": [{"n": "소녀시대-효리수 (girls' generation-hrs)", "co": "", "deb": "", "t": "", "y": null, "c": "mid", "s": "subunit 显式映射→girls' generation", "d": false, "sp": ""}, {"n": "Epik High", "co": "OURS Company（韩国）、WME（海外）", "deb": "2003-10", "t": "团体", "y": 2003, "c": "high", "s": "debut 2003", "d": false, "sp": "boundary"}, {"n": "에픽하이", "co": "OURS Company（韩国）、WME（海外）", "deb": "2003-10", "t": "团体", "y": 2003, "c": "high", "s": "debut 2003", "d": false, "sp": "boundary"}, {"n": "Dynamicduo", "co": "", "deb": "", "t": "团体", "y": 2004, "c": "high", "s": "debut 2004", "d": false, "sp": "inner"}, {"n": "먼데이 키즈", "co": "CAN Entertainment", "deb": "2005年", "t": "乐队", "y": 2005, "c": "high", "s": "debut 2005", "d": false, "sp": "inner"}, {"n": "BIGBANG", "co": "YG娱乐公司", "deb": "2006-08", "t": "男团", "y": 2006, "c": "high", "s": "debut 2006", "d": false, "sp": "inner"}, {"n": "girls' generation", "co": "", "deb": "", "t": "", "y": 2007, "c": "high", "s": "debut 2007", "d": false, "sp": "inner"}, {"n": "태연", "co": "韩国SM娱乐有限公司", "deb": "", "t": "个人歌手", "y": 2007, "c": "high", "s": "debut 2007", "d": false, "sp": "inner"}, {"n": "iu", "co": "", "deb": "", "t": "", "y": 2008, "c": "high", "s": "debut 2008", "d": false, "sp": "inner"}, {"n": "the black skirts", "co": "", "deb": "", "t": "", "y": 2008, "c": "high", "s": "debut 2008", "d": false, "sp": "inner"}, {"n": "다비치", "co": "Wake One Entertainment", "deb": "2008年", "t": "女团", "y": 2008, "c": "high", "s": "debut 2008", "d": false, "sp": "inner"}, {"n": "아이유", "co": "EDAM Entertainment", "deb": "", "t": "个人歌手", "y": 2008, "c": "high", "s": "debut 2008", "d": false, "sp": "inner"}, {"n": "G-DRAGON", "co": "Galaxy Corporation", "deb": "", "t": "个人歌手", "y": 2009, "c": "high", "s": "debut 2009", "d": false, "sp": "inner"}, {"n": "10CM", "co": "매직스트로베리사운드", "deb": "2010-04", "t": "乐队", "y": 2010, "c": "high", "s": "debut 2010", "d": false, "sp": "inner"}, {"n": "허각", "co": "BPM", "deb": "2010-11", "t": "个人歌手", "y": 2010, "c": "high", "s": "debut 2010", "d": false, "sp": "inner"}, {"n": "Zion.T", "co": "YG娱乐", "deb": "", "t": "个人歌手", "y": 2011, "c": "high", "s": "debut 2011", "d": false, "sp": "boundary"}, {"n": "b1a4", "co": "", "deb": "", "t": "", "y": 2011, "c": "high", "s": "debut 2011", "d": false, "sp": "boundary"}, {"n": "황가람", "co": "", "deb": "", "t": "", "y": 2011, "c": "high", "s": "debut 2011", "d": false, "sp": "boundary"}], "years": [2003, 2004, 2005, 2006, 2007, 2008, 2009, 2010, 2011]}, "gen1": {"n": 1, "rows": [{"n": "성시경", "co": "Jellyfish Entertainment、CJ E&M", "deb": "", "t": "个人歌手", "y": 2001, "c": "high", "s": "debut 2001", "d": false, "sp": "inner"}], "years": [2001]}}, "dist": {"gen3": 36, "gen4": 30, "gen5": 14, "gen2": 18, "gen1": 1}, "unknown": 68, "kpop": 168, "nonk": 362, "timeline": {"2014": 13, "2016": 5, "2013": 8, "2021": 4, "2012": 5, "2019": 5, "2015": 3, "2024": 6, "2022": 5, "2004": 1, "2020": 7, "2008": 4, "2003": 2, "2025": 5, "2018": 5, "2023": 4, "2026": 3, "2001": 1, "2006": 1, "2010": 2, "2017": 2, "2007": 2, "2009": 1, "2005": 1, "2011": 3, "1993": 1}, "log": [{"ts": "2026-12-15 18:50:00", "rule_version": "gen-rules-2.0", "change": "代际体系改为配置驱动 v2：五代改为开口代（2024–2099），预留 gen6–gen10，reserved 世代不参与判定", "reason": "粉圈尚未形成六代共识，保留拆分位，避免新人被硬塞进空代", "src": ["韩媒世代综述", "粉圈代际讨论聚合"]}, {"ts": "2026-12-15 18:50:00", "rule_version": "gen-rules-2.0", "change": "新增代际置信度与争议字段（conf / disputed），override 必须带理由留痕", "reason": "同代判定需要可审计，争议条目只列依据不下结论", "src": ["内部口径"]}, {"ts": "2026-12-24 18:00:00", "rule_version": "gen-rules-2.0", "change": "移除李昌燮个人身份及머무르 AI项目的第五世代团体判定", "reason": "经纪公司说明及项目制作团队采访确认：独立个人歌手和AI音乐企划不归入偶像团体代际；原曲目和平台榜位不变。", "src": ["https://fantagiosms.cafe24.com/news/release/?p=344711", "https://www.hankyung.com/article/202610231638H"]}], "rule_version": "gen-rules-2.0", "schema": 2, "disputes": [], "reserved": ["gen6", "gen7", "gen8", "gen9", "gen10"], "unknown_members": 35, "members_total": 171, "classification_corrections": [{"name": "이창섭", "kind": "个人歌手", "label": "LEE CHANGSUB / 李昌燮（BTOB成员，2018年开始个人活动）", "source": "https://fantagiosms.cafe24.com/news/release/?p=344711"}, {"name": "머무르", "kind": "AI音乐企划", "label": "머무르（Glorywave制作团队AI项目，不是偶像团体）", "source": "https://www.hankyung.com/article/202610231638H"}]}||{});
const QUALITY=window.QUALITY=({"generated": "2026-12-18 12:11:58", "entities": {"group": {"n": 125, "full": 46, "rate": 36.8, "fields": 8}, "member": {"n": 200, "full": 161, "rate": 80.5, "fields": 6}, "artist": {"n": 510, "full": 144, "rate": 28.2, "fields": 2}, "person_card": {"n": 335, "full": 335, "rate": 100.0, "fields": 2}}, "total": 1170, "full": 686, "coverage": 58.6, "trace_rate": 13.7, "missing": [["artist:deb", 363], ["artist:co", 349], ["group:members", 70], ["group:deb", 66], ["member:所属组合", 20], ["member:出生日期", 15], ["group:co", 14], ["member:国籍", 5], ["group:en", 4]], "verify": {"aggregate": 147, "official": 13, "unverified": 1010}, "schema": {"group": {"core": ["en", "co", "deb", "type", "sub", "members", "lead", "u"], "ext": ["fan", "genre_tags", "era_tags", "agency_history", "debut_context", "social_links", "verify_level"], "required": ["co", "deb", "type"]}, "member": {"core": ["本名", "外文名", "国籍", "出生日期", "职业", "所属组合"], "ext": ["队内职务", "出道日期", "MBTI", "社交账号", "verify_level"], "required": ["本名", "外文名"]}, "artist": {"core": ["deb", "co"], "ext": ["membk", "nat", "aliases", "verify_level"], "required": ["deb"]}, "person_card": {"core": ["q", "kind"], "ext": ["ctx", "zh", "others"], "required": ["found"]}}, "tiers": [{"tier": 1, "name": "官方公告", "weight": 100}, {"tier": 2, "name": "官方榜单", "weight": 95}, {"tier": 3, "name": "主流韩媒", "weight": 80}, {"tier": 4, "name": "正规娱乐媒体", "weight": 65}, {"tier": 5, "name": "垂直 KPOP 媒体", "weight": 50}, {"tier": 6, "name": "粉丝自媒体", "weight": 30}], "pending": 409, "rule": "覆盖=核心字段全齐实体占比；溯源=有 1–4 级来源链接的实体占比；缺字段一律 —，不插值"}||{});
const INDEX=window.INDEX=({"generated": "2026-12-18 12:11:58", "total": 1170, "kinds": {"group": 125, "member": 200, "artist": 510, "person_card": 335}, "graph": {"nodes": 428, "edges": 595, "hubs": [{"n": "IVE(아이브)", "d": 27}, {"n": "Hearts2Hearts (하츠투하츠)", "d": 26}, {"n": "ATEEZ(에이티즈)", "d": 26}, {"n": "RESCENE (리센느)", "d": 23}, {"n": "EXO", "d": 19}, {"n": "CORTIS (코르티스)", "d": 17}, {"n": "KiiiKiii", "d": 17}, {"n": "BTS", "d": 15}, {"n": "GOT7", "d": 14}, {"n": "DAY6 (데이식스)", "d": 14}, {"n": "TWS (투어스)", "d": 13}, {"n": "BOYNEXTDOOR", "d": 13}]}, "heat": {"day": "2026-12-18", "days": 5, "covered": 529, "plats": ["apple_kr", "bugs", "circle_global", "circle_kr", "flo", "genie", "melon", "spotify_global", "spotify_kr", "vibe"], "top": [{"n": "RESCENE (리센느)", "s": 100, "b": 4, "p": 7, "k": "rescene"}, {"n": "아일릿", "s": 42, "b": 2, "p": 7, "k": "아일릿"}, {"n": "AKMU(악뮤)", "s": 41, "b": 19, "p": 7, "k": "akmu"}, {"n": "임영웅", "s": 41, "b": 17, "p": 4, "k": "임영웅"}, {"n": "Hearts2Hearts", "s": 40, "b": 12, "p": 9, "k": "hearts2hearts"}, {"n": "aespa", "s": 37, "b": 3, "p": 9, "k": "aespa"}, {"n": "한로로", "s": 36, "b": 14, "p": 7, "k": "한로로"}, {"n": "IVE (아이브)", "s": 30, "b": 14, "p": 7, "k": "ive"}, {"n": "PLAVE", "s": 28, "b": 3, "p": 5, "k": "plave"}, {"n": "NMIXX", "s": 24, "b": 10, "p": 7, "k": "nmixx"}, {"n": "BIGBANG (빅뱅)", "s": 24, "b": 11, "p": 7, "k": "bigbang"}, {"n": "이무진", "s": 23, "b": 40, "p": 7, "k": "이무진"}]}, "trend": {"days": ["2026-12-14", "2026-12-15", "2026-12-16", "2026-12-17", "2026-12-18"], "series": [{"n": "RESCENE (리센느)", "v": [100, 100, 100, 100, 100]}, {"n": "아일릿", "v": [41, 43, 41, 42, 42]}, {"n": "AKMU(악뮤)", "v": [35, 34, 34, 36, 41]}, {"n": "임영웅", "v": [82, 82, 81, 77, 41]}, {"n": "Hearts2Hearts", "v": [37, 40, 37, 39, 40]}, {"n": "aespa", "v": [32, 34, 32, 34, 37]}]}, "companies": [{"n": "BIGHIT MUSIC", "d": 10}, {"n": "韩国SM娱乐有限公司", "d": 7}, {"n": "Starship Entertainment", "d": 6}, {"n": "P Nation", "d": 6}, {"n": "BELIFT LAB", "d": 5}, {"n": "The Muse娱乐公司", "d": 4}, {"n": "YG Entertainment", "d": 4}, {"n": "YMC Entertainment", "d": 3}, {"n": "YNB Entertainment", "d": 3}, {"n": "Wake One Entertainment", "d": 3}, {"n": "EDAM Entertainment", "d": 3}, {"n": "OURS Company（韩国）、WME（海外）", "d": 3}], "gen": {"gen3": 32, "unknown": 11, "gen4": 31, "gen5": 12, "gen2": 20, "gen1": 1}}||{});
const SOUND=window.SOUND=({"generated": "2026-12-18 12:12:28", "days": ["2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14", "2026-12-15", "2026-12-16", "2026-12-17", "2026-12-18"], "latest": "2026-12-18", "prev": "2026-12-17", "total": 408, "plats": ["Melon", "Genie", "Bugs", "FLO", "VIBE", "Apple KR", "Spotify KR", "Circle KR"], "records": [{"kick": "LONGEST", "label": "最长在榜", "value": "11", "unit": "日", "note": "체포하겠어 · 最高 1 位（Apple KR）"}, {"kick": "NO.1", "label": "一位曲最多", "value": "2", "unit": "首", "note": "머무르 · 在榜 2 首，最高 1 位"}, {"kick": "WIDEST", "label": "跨榜最广", "value": "8", "unit": "榜", "note": "RUDE! · 最高 10 位"}, {"kick": "NEW", "label": "今日最强新曲", "value": "#39", "unit": "", "note": "벌써 일년 · 今日新进 1 首"}, {"kick": "JUMP", "label": "单日最大跃升", "value": "+49", "unit": "位", "note": "Still With You · Spotify KR 189→140"}], "moves": {"up": [{"t": "Still With You", "ar": "Jung Kook", "p": "spotify_kr", "from": 189, "to": 140, "d": 49}, {"t": "첫 눈", "ar": "EXO", "p": "bugs", "from": 73, "to": 25, "d": 48}, {"t": "Moonride", "ar": "Hearts2Hearts", "p": "spotify_kr", "from": 192, "to": 148, "d": 44}, {"t": "Moise", "ar": "Lim Young Woong", "p": "spotify_kr", "from": 194, "to": 151, "d": 43}, {"t": "소문의 낙원", "ar": "AKMU", "p": "bugs", "from": 62, "to": 21, "d": 41}, {"t": "Miniskirt", "ar": "AOA", "p": "spotify_kr", "from": 142, "to": 101, "d": 41}], "down": [{"t": "instagram", "ar": "DEAN", "p": "spotify_kr", "from": 134, "to": 180, "d": 46}, {"t": "OMG", "ar": "NewJeans", "p": "spotify_kr", "from": 147, "to": 190, "d": 43}, {"t": "NOT CUTE ANYMORE", "ar": "ILLIT", "p": "spotify_kr", "from": 71, "to": 113, "d": 42}, {"t": "like JENNIE", "ar": "제니", "p": "bugs", "from": 47, "to": 88, "d": 41}, {"t": "Paradise of Rumors", "ar": "AKMU", "p": "spotify_kr", "from": 103, "to": 143, "d": 40}, {"t": "우리들의 블루스", "ar": "임영웅", "p": "genie", "from": 8, "to": 47, "d": 39}]}, "rare": [{"t": "STYLE", "ar": "Hearts2Hearts", "pk": 51, "p": "apple_kr", "npl": 2, "d": 11}, {"t": "헤어지자 말해요", "ar": "박재정", "pk": 55, "p": "vibe", "npl": 4, "d": 11}, {"t": "에피소드", "ar": "이무진", "pk": 55, "p": "bugs", "npl": 2, "d": 11}, {"t": "Love Love Love (feat. 융진)", "ar": "에픽하이", "pk": 59, "p": "apple_kr", "npl": 2, "d": 11}, {"t": "Love wins all", "ar": "아이유", "pk": 67, "p": "melon", "npl": 3, "d": 11}, {"t": "눈사람", "ar": "정승환", "pk": 69, "p": "apple_kr", "npl": 3, "d": 11}, {"t": "청혼하지 않을 이유를 못 찾았어", "ar": "이무진", "pk": 69, "p": "melon", "npl": 2, "d": 11}, {"t": "떠나가요, 떠나지마요 : 시대를 초월한 마음", "ar": "순순희", "pk": 71, "p": "vibe", "npl": 2, "d": 11}], "rare_total": 11, "radar": {"axes": ["在榜曲数", "榜一位", "最佳位次", "跨榜数", "在榜天数", "综合分"], "groups": [{"ar": "RESCENE", "songs": 11, "one": 0, "best": 3, "npl": 7, "days": 11, "score": 26627.499999999996, "axes": [73.3, 0.0, 98.0, 87.5, 100.0, 100.0], "note": "最高 3 位 · 11 首在榜 · 7 榜"}, {"ar": "임영웅", "songs": 15, "one": 0, "best": 3, "npl": 4, "days": 11, "score": 18734.6, "axes": [100.0, 0.0, 98.0, 50.0, 100.0, 70.4], "note": "最高 3 位 · 15 首在榜 · 4 榜"}, {"ar": "아일릿", "songs": 7, "one": 1, "best": 1, "npl": 7, "days": 11, "score": 10666.2, "axes": [46.7, 100.0, 100.0, 87.5, 100.0, 40.1], "note": "最高 1 位 · 7 首在榜 · 7 榜"}, {"ar": "PLAVE", "songs": 11, "one": 0, "best": 2, "npl": 4, "days": 11, "score": 9489.9, "axes": [73.3, 0.0, 99.0, 50.0, 100.0, 35.6], "note": "最高 2 位 · 11 首在榜 · 4 榜"}, {"ar": "AKMU", "songs": 9, "one": 0, "best": 18, "npl": 6, "days": 11, "score": 7867.2, "axes": [60.0, 0.0, 83.0, 75.0, 100.0, 29.5], "note": "最高 18 位 · 9 首在榜 · 6 榜"}, {"ar": "한로로", "songs": 3, "one": 0, "best": 14, "npl": 7, "days": 11, "score": 7775.9, "axes": [20.0, 0.0, 87.0, 87.5, 100.0, 29.2], "note": "最高 14 位 · 3 首在榜 · 7 榜"}]}, "coverage": [{"p": "melon", "zh": "Melon", "n": 111}, {"p": "genie", "zh": "Genie", "n": 69}, {"p": "bugs", "zh": "Bugs", "n": 107}, {"p": "flo", "zh": "FLO", "n": 94}, {"p": "vibe", "zh": "VIBE", "n": 91}, {"p": "apple_kr", "zh": "Apple KR", "n": 99}, {"p": "spotify_kr", "zh": "Spotify KR", "n": 151}, {"p": "circle_kr", "zh": "Circle KR", "n": 182}], "artists": [{"ar": "RESCENE", "songs": 11, "one": 0, "best": 3, "npl": 7, "days": 11, "score": 26627.5}, {"ar": "임영웅", "songs": 15, "one": 0, "best": 3, "npl": 4, "days": 11, "score": 18734.6}, {"ar": "아일릿", "songs": 7, "one": 1, "best": 1, "npl": 7, "days": 11, "score": 10666.2}, {"ar": "PLAVE", "songs": 11, "one": 0, "best": 2, "npl": 4, "days": 11, "score": 9489.9}, {"ar": "AKMU", "songs": 9, "one": 0, "best": 18, "npl": 6, "days": 11, "score": 7867.2}, {"ar": "한로로", "songs": 3, "one": 0, "best": 14, "npl": 7, "days": 11, "score": 7775.9}, {"ar": "Hearts2Hearts", "songs": 7, "one": 0, "best": 10, "npl": 8, "days": 11, "score": 6778.3}, {"ar": "aespa", "songs": 5, "one": 0, "best": 5, "npl": 8, "days": 11, "score": 6185.9}, {"ar": "IVE", "songs": 4, "one": 0, "best": 13, "npl": 7, "days": 11, "score": 5982.5}, {"ar": "머무르", "songs": 2, "one": 2, "best": 1, "npl": 7, "days": 11, "score": 5960.2}, {"ar": "ATEEZ", "songs": 2, "one": 0, "best": 6, "npl": 7, "days": 11, "score": 5892.7}, {"ar": "BIGBANG", "songs": 8, "one": 0, "best": 5, "npl": 6, "days": 11, "score": 5387.7}, {"ar": "NMIXX", "songs": 4, "one": 0, "best": 8, "npl": 7, "days": 11, "score": 4995.8}, {"ar": "최유리", "songs": 3, "one": 0, "best": 5, "npl": 7, "days": 11, "score": 4625.1}, {"ar": "베스티", "songs": 2, "one": 1, "best": 1, "npl": 5, "days": 11, "score": 4485.6}, {"ar": "CORTIS", "songs": 2, "one": 0, "best": 6, "npl": 7, "days": 11, "score": 4448.1}, {"ar": "태연", "songs": 3, "one": 0, "best": 11, "npl": 6, "days": 11, "score": 4264.5}, {"ar": "WOODZ", "songs": 1, "one": 0, "best": 8, "npl": 7, "days": 11, "score": 4223.1}, {"ar": "YENA", "songs": 4, "one": 0, "best": 21, "npl": 6, "days": 11, "score": 3910.5}, {"ar": "A2O", "songs": 2, "one": 0, "best": 2, "npl": 5, "days": 11, "score": 3798.4}, {"ar": "아이오아이", "songs": 1, "one": 0, "best": 9, "npl": 6, "days": 11, "score": 3711.6}, {"ar": "진영", "songs": 1, "one": 0, "best": 5, "npl": 7, "days": 11, "score": 3660.2}, {"ar": "Crush", "songs": 2, "one": 0, "best": 10, "npl": 6, "days": 11, "score": 3208.4}, {"ar": "KiiiKiii", "songs": 2, "one": 0, "best": 33, "npl": 6, "days": 11, "score": 3201.6}, {"ar": "화사", "songs": 1, "one": 0, "best": 13, "npl": 6, "days": 11, "score": 3159.9}, {"ar": "이무진", "songs": 5, "one": 0, "best": 31, "npl": 5, "days": 11, "score": 3118.3}, {"ar": "로이킴", "songs": 2, "one": 0, "best": 19, "npl": 6, "days": 11, "score": 3090.4}, {"ar": "코드 쿤스트", "songs": 7, "one": 0, "best": 3, "npl": 4, "days": 11, "score": 3033.5}, {"ar": "성시경", "songs": 5, "one": 0, "best": 23, "npl": 6, "days": 11, "score": 2897.0}, {"ar": "DAY6", "songs": 6, "one": 0, "best": 39, "npl": 4, "days": 11, "score": 2635.4}, {"ar": "김나영", "songs": 1, "one": 0, "best": 18, "npl": 6, "days": 11, "score": 2564.4}, {"ar": "도경수", "songs": 2, "one": 0, "best": 21, "npl": 6, "days": 11, "score": 2534.9}, {"ar": "리센느", "songs": 6, "one": 0, "best": 5, "npl": 1, "days": 11, "score": 2261.4}, {"ar": "BIG Naughty", "songs": 4, "one": 0, "best": 35, "npl": 5, "days": 11, "score": 2228.0}, {"ar": "EXO", "songs": 2, "one": 0, "best": 25, "npl": 5, "days": 11, "score": 2164.0}, {"ar": "김호중", "songs": 7, "one": 0, "best": 45, "npl": 2, "days": 11, "score": 2160.0}, {"ar": "조선힙합", "songs": 3, "one": 0, "best": 6, "npl": 3, "days": 11, "score": 2117.3}, {"ar": "다비치", "songs": 1, "one": 0, "best": 22, "npl": 6, "days": 11, "score": 1998.5}, {"ar": "로제", "songs": 2, "one": 0, "best": 26, "npl": 6, "days": 11, "score": 1943.3}, {"ar": "ILLIT", "songs": 7, "one": 1, "best": 1, "npl": 1, "days": 11, "score": 1855.7}, {"ar": "ALLDAY PROJECT", "songs": 2, "one": 0, "best": 30, "npl": 7, "days": 11, "score": 1735.7}, {"ar": "검정치마", "songs": 5, "one": 0, "best": 14, "npl": 1, "days": 11, "score": 1648.2}, {"ar": "투모로우바이투게더", "songs": 1, "one": 0, "best": 11, "npl": 4, "days": 11, "score": 1637.0}, {"ar": "조째즈", "songs": 1, "one": 0, "best": 23, "npl": 6, "days": 11, "score": 1626.0}, {"ar": "이창섭", "songs": 2, "one": 0, "best": 36, "npl": 5, "days": 11, "score": 1618.4}, {"ar": "잔나비", "songs": 1, "one": 0, "best": 29, "npl": 5, "days": 11, "score": 1491.0}, {"ar": "방탄소년단", "songs": 4, "one": 0, "best": 47, "npl": 2, "days": 11, "score": 1451.2}, {"ar": "Nerd Connection", "songs": 5, "one": 0, "best": 11, "npl": 1, "days": 11, "score": 1384.0}, {"ar": "아이유", "songs": 4, "one": 0, "best": 33, "npl": 3, "days": 11, "score": 1372.4}, {"ar": "이찬혁", "songs": 1, "one": 0, "best": 36, "npl": 6, "days": 11, "score": 1324.8}, {"ar": "카더가든", "songs": 3, "one": 0, "best": 33, "npl": 5, "days": 11, "score": 1314.7}, {"ar": "뉴진스", "songs": 5, "one": 0, "best": 36, "npl": 1, "days": 11, "score": 1254.0}, {"ar": "폴킴", "songs": 1, "one": 0, "best": 26, "npl": 3, "days": 11, "score": 1240.9}, {"ar": "NewJeans", "songs": 8, "one": 0, "best": 22, "npl": 2, "days": 11, "score": 1206.7}, {"ar": "식케이 & 릴 모쉬핏", "songs": 8, "one": 0, "best": 2, "npl": 1, "days": 8, "score": 1185.6}, {"ar": "10CM", "songs": 2, "one": 0, "best": 39, "npl": 6, "days": 11, "score": 1104.3}, {"ar": "G-DRAGON", "songs": 2, "one": 0, "best": 32, "npl": 4, "days": 11, "score": 1094.8}, {"ar": "CODE KUNST", "songs": 4, "one": 0, "best": 3, "npl": 2, "days": 11, "score": 1089.1}, {"ar": "황가람", "songs": 2, "one": 0, "best": 37, "npl": 5, "days": 11, "score": 1077.8}, {"ar": "코드 쿤스트 & 정국", "songs": 1, "one": 0, "best": 2, "npl": 2, "days": 11, "score": 1045.4}, {"ar": "이클립스", "songs": 1, "one": 0, "best": 49, "npl": 4, "days": 11, "score": 1023.6}, {"ar": "에픽하이", "songs": 3, "one": 0, "best": 11, "npl": 2, "days": 11, "score": 1005.7}, {"ar": "박재정", "songs": 2, "one": 0, "best": 55, "npl": 4, "days": 11, "score": 903.9}, {"ar": "BLACKPINK", "songs": 3, "one": 0, "best": 39, "npl": 5, "days": 11, "score": 847.8}, {"ar": "GOT7", "songs": 2, "one": 0, "best": 13, "npl": 2, "days": 11, "score": 790.2}, {"ar": "키키", "songs": 2, "one": 0, "best": 29, "npl": 1, "days": 11, "score": 788.4}, {"ar": "Jimin", "songs": 2, "one": 0, "best": 6, "npl": 1, "days": 11, "score": 720.3}, {"ar": "Jung Kook", "songs": 4, "one": 0, "best": 6, "npl": 1, "days": 11, "score": 696.5}, {"ar": "리도어", "songs": 1, "one": 0, "best": 27, "npl": 2, "days": 11, "score": 690.4}, {"ar": "제니", "songs": 2, "one": 0, "best": 38, "npl": 5, "days": 11, "score": 668.2}, {"ar": "The Black Skirts", "songs": 5, "one": 0, "best": 27, "npl": 1, "days": 11, "score": 664.3}, {"ar": "양홍원", "songs": 2, "one": 0, "best": 22, "npl": 1, "days": 11, "score": 647.4}, {"ar": "팀", "songs": 2, "one": 0, "best": 11, "npl": 1, "days": 11, "score": 639.6}, {"ar": "A2O LITE", "songs": 1, "one": 0, "best": 3, "npl": 1, "days": 11, "score": 639.6}, {"ar": "BESTie", "songs": 1, "one": 1, "best": 1, "npl": 1, "days": 9, "score": 622.3}, {"ar": "코르티스", "songs": 1, "one": 0, "best": 8, "npl": 1, "days": 11, "score": 609.0}, {"ar": "정국", "songs": 1, "one": 0, "best": 40, "npl": 1, "days": 11, "score": 585.0}, {"ar": "코드 쿤스트 & DPR IAN", "songs": 1, "one": 0, "best": 11, "npl": 1, "days": 11, "score": 577.8}, {"ar": "SOYEON", "songs": 1, "one": 0, "best": 22, "npl": 1, "days": 11, "score": 577.5}, {"ar": "Sik-K", "songs": 10, "one": 0, "best": 9, "npl": 1, "days": 5, "score": 573.3}, {"ar": "소녀시대-효리수", "songs": 1, "one": 0, "best": 48, "npl": 4, "days": 11, "score": 553.2}, {"ar": "릴러말즈", "songs": 2, "one": 0, "best": 38, "npl": 1, "days": 11, "score": 539.4}, {"ar": "이세계아이돌", "songs": 1, "one": 0, "best": 35, "npl": 1, "days": 10, "score": 518.0}, {"ar": "순순희", "songs": 3, "one": 0, "best": 69, "npl": 2, "days": 11, "score": 516.8}, {"ar": "튜이드", "songs": 1, "one": 0, "best": 19, "npl": 1, "days": 11, "score": 501.0}, {"ar": "하데스", "songs": 4, "one": 0, "best": 7, "npl": 2, "days": 8, "score": 497.8}, {"ar": "에이티즈", "songs": 2, "one": 0, "best": 27, "npl": 1, "days": 11, "score": 487.2}, {"ar": "데이먼스 이어 Damons year", "songs": 1, "one": 0, "best": 34, "npl": 1, "days": 11, "score": 479.5}, {"ar": "TOMORROW X TOGETHER", "songs": 1, "one": 0, "best": 28, "npl": 1, "days": 11, "score": 469.0}, {"ar": "JANNABI", "songs": 2, "one": 0, "best": 33, "npl": 1, "days": 11, "score": 465.5}, {"ar": "경서예지", "songs": 1, "one": 0, "best": 73, "npl": 3, "days": 11, "score": 454.8}, {"ar": "TWS", "songs": 1, "one": 0, "best": 35, "npl": 3, "days": 11, "score": 449.6}, {"ar": "I.O.I", "songs": 1, "one": 0, "best": 34, "npl": 1, "days": 11, "score": 443.1}, {"ar": "LEE MU JIN", "songs": 4, "one": 0, "best": 29, "npl": 1, "days": 11, "score": 434.7}, {"ar": "코드 쿤스트 & DIMO REX", "songs": 1, "one": 0, "best": 25, "npl": 1, "days": 11, "score": 426.6}, {"ar": "최정철", "songs": 1, "one": 0, "best": 19, "npl": 1, "days": 11, "score": 420.6}, {"ar": "ENHYPEN", "songs": 1, "one": 0, "best": 27, "npl": 1, "days": 8, "score": 414.4}, {"ar": "멜로망스", "songs": 1, "one": 0, "best": 47, "npl": 3, "days": 11, "score": 403.8}, {"ar": "볼빨간사춘기", "songs": 2, "one": 0, "best": 42, "npl": 2, "days": 11, "score": 369.3}, {"ar": "Epik High", "songs": 2, "one": 0, "best": 56, "npl": 1, "days": 11, "score": 368.9}, {"ar": "임현정", "songs": 1, "one": 0, "best": 34, "npl": 2, "days": 11, "score": 363.6}, {"ar": "Leellamarz", "songs": 2, "one": 0, "best": 53, "npl": 1, "days": 11, "score": 333.2}, {"ar": "코드 쿤스트 & Crush", "songs": 1, "one": 0, "best": 35, "npl": 1, "days": 11, "score": 329.4}, {"ar": "izna", "songs": 2, "one": 0, "best": 62, "npl": 1, "days": 11, "score": 315.7}, {"ar": "빈첸", "songs": 1, "one": 0, "best": 52, "npl": 1, "days": 11, "score": 302.4}, {"ar": "에일리", "songs": 1, "one": 0, "best": 45, "npl": 1, "days": 11, "score": 289.5}, {"ar": "헤이즈", "songs": 1, "one": 0, "best": 52, "npl": 1, "days": 11, "score": 278.4}, {"ar": "Lim Young Woong", "songs": 11, "one": 0, "best": 53, "npl": 1, "days": 11, "score": 273.0}, {"ar": "Jung Seung Hwan", "songs": 1, "one": 0, "best": 55, "npl": 1, "days": 11, "score": 265.3}, {"ar": "BTS", "songs": 2, "one": 0, "best": 41, "npl": 2, "days": 11, "score": 258.6}, {"ar": "데이먼스 이어", "songs": 1, "one": 0, "best": 56, "npl": 1, "days": 11, "score": 244.8}, {"ar": "백 넘버", "songs": 1, "one": 0, "best": 57, "npl": 1, "days": 11, "score": 237.6}, {"ar": "정승환", "songs": 2, "one": 0, "best": 69, "npl": 3, "days": 11, "score": 215.6}, {"ar": "허각", "songs": 1, "one": 0, "best": 49, "npl": 1, "days": 11, "score": 215.0}, {"ar": "임재현", "songs": 1, "one": 0, "best": 54, "npl": 1, "days": 11, "score": 213.5}, {"ar": "오반", "songs": 1, "one": 0, "best": 63, "npl": 1, "days": 11, "score": 202.8}, {"ar": "나우아임영 & Royal 44", "songs": 1, "one": 0, "best": 64, "npl": 1, "days": 11, "score": 198.0}, {"ar": "이수현", "songs": 1, "one": 0, "best": 64, "npl": 1, "days": 11, "score": 178.0}, {"ar": "한요한", "songs": 1, "one": 0, "best": 70, "npl": 1, "days": 11, "score": 168.0}, {"ar": "Brown Eyes", "songs": 1, "one": 0, "best": 60, "npl": 1, "days": 11, "score": 153.3}, {"ar": "키마", "songs": 2, "one": 0, "best": 35, "npl": 1, "days": 2, "score": 152.0}, {"ar": "범진", "songs": 1, "one": 0, "best": 75, "npl": 1, "days": 11, "score": 148.2}, {"ar": "백예린", "songs": 1, "one": 0, "best": 75, "npl": 1, "days": 11, "score": 146.4}, {"ar": "아샤트리", "songs": 1, "one": 0, "best": 71, "npl": 1, "days": 11, "score": 139.5}, {"ar": "Heize", "songs": 1, "one": 0, "best": 68, "npl": 1, "days": 11, "score": 139.3}, {"ar": "김형중", "songs": 1, "one": 0, "best": 73, "npl": 1, "days": 11, "score": 121.8}, {"ar": "이소라", "songs": 1, "one": 0, "best": 37, "npl": 1, "days": 11, "score": 121.8}, {"ar": "먼데이 키즈", "songs": 1, "one": 0, "best": 75, "npl": 1, "days": 11, "score": 121.0}, {"ar": "BOYNEXTDOOR", "songs": 1, "one": 0, "best": 90, "npl": 2, "days": 11, "score": 114.6}, {"ar": "온앤오프", "songs": 1, "one": 0, "best": 53, "npl": 1, "days": 6, "score": 93.1}, {"ar": "씨야", "songs": 1, "one": 0, "best": 80, "npl": 1, "days": 11, "score": 86.5}, {"ar": "악뮤", "songs": 1, "one": 0, "best": 83, "npl": 1, "days": 11, "score": 83.4}, {"ar": "TAEYEON", "songs": 2, "one": 0, "best": 66, "npl": 1, "days": 11, "score": 79.8}, {"ar": "이예은", "songs": 1, "one": 0, "best": 81, "npl": 1, "days": 11, "score": 78.5}, {"ar": "강다니엘", "songs": 5, "one": 0, "best": 65, "npl": 1, "days": 1, "score": 77.7}, {"ar": "Zion.T", "songs": 1, "one": 0, "best": 77, "npl": 1, "days": 11, "score": 66.5}, {"ar": "Paul Kim", "songs": 1, "one": 0, "best": 76, "npl": 1, "days": 11, "score": 65.8}, {"ar": "Christopher", "songs": 2, "one": 0, "best": 92, "npl": 1, "days": 10, "score": 54.0}, {"ar": "브라운 아이즈", "songs": 1, "one": 0, "best": 39, "npl": 1, "days": 1, "score": 49.6}, {"ar": "QWER", "songs": 1, "one": 0, "best": 77, "npl": 1, "days": 8, "score": 49.0}, {"ar": "엔하이픈", "songs": 1, "one": 0, "best": 87, "npl": 1, "days": 9, "score": 36.0}, {"ar": "코드 쿤스트 & WOODZ", "songs": 1, "one": 0, "best": 82, "npl": 1, "days": 4, "score": 32.4}, {"ar": "Dynamicduo", "songs": 1, "one": 0, "best": 85, "npl": 1, "days": 10, "score": 30.1}, {"ar": "Yerin Baek", "songs": 1, "one": 0, "best": 77, "npl": 1, "days": 11, "score": 27.3}, {"ar": "i-dle", "songs": 1, "one": 0, "best": 94, "npl": 1, "days": 11, "score": 17.0}, {"ar": "Roy Kim", "songs": 1, "one": 0, "best": 91, "npl": 1, "days": 11, "score": 11.9}, {"ar": "DEAN", "songs": 2, "one": 0, "best": 92, "npl": 1, "days": 11, "score": 11.9}, {"ar": "코드 쿤스트 & 김민하", "songs": 1, "one": 0, "best": 94, "npl": 1, "days": 3, "score": 9.0}, {"ar": "SG 워너비", "songs": 2, "one": 0, "best": 97, "npl": 2, "days": 10, "score": 7.4}, {"ar": "서도아[Do-A]", "songs": 2, "one": 0, "best": 94, "npl": 1, "days": 1, "score": 5.6}, {"ar": "ROSÉ", "songs": 1, "one": 0, "best": 112, "npl": 0, "days": 11, "score": 0.0}, {"ar": "AOA", "songs": 1, "one": 0, "best": 101, "npl": 0, "days": 11, "score": 0.0}, {"ar": "일기예보", "songs": 1, "one": 0, "best": 177, "npl": 0, "days": 2, "score": 0.0}, {"ar": "NOWIMYOUNG", "songs": 1, "one": 0, "best": 186, "npl": 0, "days": 11, "score": 0.0}, {"ar": "NCT WISH", "songs": 1, "one": 0, "best": 145, "npl": 0, "days": 10, "score": 0.0}, {"ar": "KATSEYE", "songs": 1, "one": 0, "best": 163, "npl": 0, "days": 8, "score": 0.0}, {"ar": "TUIDE", "songs": 1, "one": 0, "best": 107, "npl": 0, "days": 10, "score": 0.0}, {"ar": "NCT DREAM", "songs": 1, "one": 0, "best": 112, "npl": 0, "days": 8, "score": 0.0}, {"ar": "우원재", "songs": 1, "one": 0, "best": 113, "npl": 0, "days": 10, "score": 0.0}, {"ar": "더 넛츠", "songs": 1, "one": 0, "best": 136, "npl": 0, "days": 10, "score": 0.0}, {"ar": "김진표", "songs": 1, "one": 0, "best": 127, "npl": 0, "days": 10, "score": 0.0}, {"ar": "나윤권", "songs": 1, "one": 0, "best": 152, "npl": 0, "days": 10, "score": 0.0}, {"ar": "다이나믹 듀오", "songs": 1, "one": 0, "best": 154, "npl": 0, "days": 10, "score": 0.0}, {"ar": "엠씨더맥스", "songs": 2, "one": 0, "best": 156, "npl": 0, "days": 10, "score": 0.0}, {"ar": "윤종신", "songs": 1, "one": 0, "best": 181, "npl": 0, "days": 10, "score": 0.0}, {"ar": "프라이머리", "songs": 1, "one": 0, "best": 182, "npl": 0, "days": 10, "score": 0.0}, {"ar": "버즈", "songs": 1, "one": 0, "best": 204, "npl": 0, "days": 8, "score": 0.0}, {"ar": "HWASA", "songs": 1, "one": 0, "best": 105, "npl": 0, "days": 4, "score": 0.0}, {"ar": "TWICE", "songs": 1, "one": 0, "best": 143, "npl": 0, "days": 4, "score": 0.0}]}||{});
const CMP=window.CMP=({"aliases": {"악뮤": "AKMU", "Epik High": "에픽하이", "Lim Young Woong": "임영웅", "코르티스": "CORTIS", "키키": "KiiiKiii", "아일릿": "ILLIT", "BTS": "방탄소년단", "리센느": "RESCENE", "폴킴": "paul kim"}, "generated": "2026-12-18 12:12:28", "latest": "2026-12-18", "prev": "2026-12-17", "axes": ["档案完整度", "成员规模", "在榜曲数", "榜一位", "最佳位次", "跨榜数", "在榜天数"], "mx": {"doc": 100.0, "members": 8, "songs": 15, "npl": 8, "days": 11}, "total": 36, "sets": [{"id": "임영웅", "name": "임영웅", "gen": "gen3", "genLabel": "第三世代", "disputed": false, "members": 0, "doc": 75.0, "docHit": 6, "docAll": 8, "songs": 15, "one": 0, "best": 3, "npl": 4, "days": 11, "score": 19007.6, "deb": "2016", "co": "물고기뮤직", "mem": "", "typ": "Trot 歌手"}, {"id": "RESCENE", "name": "RESCENE", "gen": "gen5", "genLabel": "第五世代", "disputed": false, "members": 5, "doc": 100.0, "docHit": 8, "docAll": 8, "songs": 11, "one": 0, "best": 3, "npl": 7, "days": 11, "score": 28888.9, "deb": "2024-03-26", "co": "THE MUZE 娱乐", "mem": "郑沅伊、陈京恩、伊藤南美、李睿彬、金柯咏", "typ": "女团"}, {"id": "PLAVE", "name": "PLAVE", "gen": "gen4", "genLabel": "第四世代", "disputed": false, "members": 5, "doc": 87.5, "docHit": 7, "docAll": 8, "songs": 11, "one": 0, "best": 2, "npl": 4, "days": 11, "score": 9489.9, "deb": "2023-03-12", "co": "VLAST", "mem": "南艺俊（队长）、韩诺亚、蔡丰玖、都银虎、柳河玟", "typ": "虚拟男团"}, {"id": "AKMU", "name": "AKMU", "gen": "gen3", "genLabel": "第三世代", "disputed": false, "members": 2, "doc": 87.5, "docHit": 7, "docAll": 8, "songs": 9, "one": 0, "best": 18, "npl": 6, "days": 11, "score": 7950.6, "deb": "2014-04-07", "co": "YG 娱乐", "mem": "李灿赫、李秀贤", "typ": "兄妹二人组"}, {"id": "BIGBANG", "name": "BIGBANG", "gen": "gen2", "genLabel": "第二世代", "disputed": false, "members": 3, "doc": 100.0, "docHit": 8, "docAll": 8, "songs": 8, "one": 0, "best": 5, "npl": 6, "days": 11, "score": 5387.7, "deb": "2006-08-19", "co": "YG 娱乐", "mem": "G-DRAGON、TAEYANG、DAESUNG", "typ": "男团"}, {"id": "NewJeans", "name": "NewJeans", "gen": "gen4", "genLabel": "第四世代", "disputed": false, "members": 5, "doc": 87.5, "docHit": 7, "docAll": 8, "songs": 8, "one": 0, "best": 22, "npl": 2, "days": 11, "score": 1206.7, "deb": "2022-07-22", "co": "HYBE · ADOR", "mem": "Minji 金敏智 · Hanni 范玉欣 · Danielle 丹妮尔 · Haerin 姜谐潾 · Hyein 李惠仁", "typ": "女团"}, {"id": "식케이 & 릴 모쉬핏", "name": "식케이 & 릴 모쉬핏", "gen": "unknown", "genLabel": "未定世代", "disputed": false, "members": 0, "doc": 12.5, "docHit": 1, "docAll": 8, "songs": 8, "one": 0, "best": 2, "npl": 1, "days": 8, "score": 1185.6, "deb": "", "co": "", "mem": "", "typ": "个人歌手"}, {"id": "ILLIT", "name": "ILLIT", "gen": "gen5", "genLabel": "第五世代", "disputed": false, "members": 5, "doc": 100.0, "docHit": 8, "docAll": 8, "songs": 7, "one": 1, "best": 1, "npl": 7, "days": 11, "score": 12521.9, "deb": "2024-03-25", "co": "HYBE · BELIFT LAB", "mem": "卢玧我、朴慜柱、境萌花、李沅禧、外园彩羽", "typ": "女团"}, {"id": "Hearts2Hearts", "name": "Hearts2Hearts", "gen": "gen5", "genLabel": "第五世代", "disputed": false, "members": 8, "doc": 100.0, "docHit": 8, "docAll": 8, "songs": 7, "one": 0, "best": 10, "npl": 8, "days": 11, "score": 6778.3, "deb": "2025-02-24", "co": "SM 娱乐", "mem": "崔志宇（队长）、CARMEN、柳河览、金多绚、金主恩、卢惟那、郑伊安、金奈延", "typ": "女团"}, {"id": "김호중", "name": "김호중", "gen": "gen4", "genLabel": "第四世代", "disputed": false, "members": 0, "doc": 87.5, "docHit": 7, "docAll": 8, "songs": 7, "one": 0, "best": 45, "npl": 2, "days": 11, "score": 2160.0, "deb": "2020", "co": "생각엔터테인먼트", "mem": "", "typ": "Trot 歌手"}, {"id": "코드 쿤스트 (CODE KUNST)", "name": "코드 쿤스트", "gen": "gen3", "genLabel": "第三世代", "disputed": false, "members": 0, "doc": 0.0, "docHit": 0, "docAll": 8, "songs": 7, "one": 0, "best": 3, "npl": 4, "days": 11, "score": 3033.5, "deb": "", "co": "", "mem": "", "typ": ""}, {"id": "DAY6(데이식스)", "name": "DAY6", "gen": "gen3", "genLabel": "第三世代", "disputed": false, "members": 4, "doc": 87.5, "docHit": 7, "docAll": 8, "songs": 6, "one": 0, "best": 39, "npl": 4, "days": 11, "score": 2635.4, "deb": "2015-09-07", "co": "JYP 娱乐", "mem": "尹度云 · 朴晟镇 · 姜永晛 · 金元弼", "typ": "乐队"}, {"id": "aespa", "name": "aespa", "gen": "gen4", "genLabel": "第四世代", "disputed": false, "members": 4, "doc": 100.0, "docHit": 8, "docAll": 8, "songs": 5, "one": 0, "best": 5, "npl": 8, "days": 11, "score": 6185.9, "deb": "2020-11-17", "co": "SM 娱乐", "mem": "刘知珉（KARINA）、内永枝利（GISELLE）、金旼炡（WINTER）、宁艺卓（NINGNING）", "typ": "女团"}, {"id": "the black skirts", "name": "the black skirts", "gen": "gen2", "genLabel": "第二世代", "disputed": false, "members": 0, "doc": 87.5, "docHit": 7, "docAll": 8, "songs": 5, "one": 0, "best": 27, "npl": 1, "days": 11, "score": 664.3, "deb": "2008", "co": "BESPOK", "mem": "조휴일", "typ": "个人歌手"}, {"id": "강다니엘(KANG DANIEL)", "name": "강다니엘", "gen": "gen4", "genLabel": "第四世代", "disputed": false, "members": 0, "doc": 75.0, "docHit": 6, "docAll": 8, "songs": 5, "one": 0, "best": 65, "npl": 1, "days": 1, "score": 77.7, "deb": "2019-07-25", "co": "ARA 娱乐", "mem": "", "typ": "个人歌手"}, {"id": "성시경", "name": "성시경", "gen": "gen1", "genLabel": "第一世代", "disputed": false, "members": 0, "doc": 75.0, "docHit": 6, "docAll": 8, "songs": 5, "one": 0, "best": 23, "npl": 6, "days": 11, "score": 2897.0, "deb": "2001-04", "co": "Jellyfish 娱乐", "mem": "", "typ": "个人歌手"}, {"id": "이무진", "name": "이무진", "gen": "gen4", "genLabel": "第四世代", "disputed": false, "members": 0, "doc": 75.0, "docHit": 6, "docAll": 8, "songs": 5, "one": 0, "best": 31, "npl": 5, "days": 11, "score": 3118.3, "deb": "2021-05", "co": "BPM 娱乐", "mem": "", "typ": "个人歌手"}, {"id": "nerd connection", "name": "nerd connection", "gen": "gen3", "genLabel": "第三世代", "disputed": false, "members": 0, "doc": 37.5, "docHit": 3, "docAll": 8, "songs": 5, "one": 0, "best": 11, "npl": 1, "days": 11, "score": 1384.0, "deb": "", "co": "", "mem": "서영주 · 최승원 · 박재현 · 신연태", "typ": "乐队"}, {"id": "검정치마", "name": "검정치마", "gen": "unknown", "genLabel": "未定世代", "disputed": false, "members": 0, "doc": 12.5, "docHit": 1, "docAll": 8, "songs": 5, "one": 0, "best": 14, "npl": 1, "days": 11, "score": 1648.2, "deb": "", "co": "", "mem": "", "typ": "个人企划"}, {"id": "뉴진스", "name": "뉴진스", "gen": "gen4", "genLabel": "第四世代", "disputed": false, "members": 0, "doc": 0.0, "docHit": 0, "docAll": 8, "songs": 5, "one": 0, "best": 36, "npl": 1, "days": 11, "score": 1254.0, "deb": "", "co": "", "mem": "", "typ": ""}, {"id": "방탄소년단", "name": "방탄소년단", "gen": "gen3", "genLabel": "第三世代", "disputed": false, "members": 7, "doc": 100.0, "docHit": 8, "docAll": 8, "songs": 4, "one": 0, "best": 41, "npl": 2, "days": 11, "score": 1709.8, "deb": "", "co": "", "mem": "", "typ": ""}, {"id": "IVE", "name": "IVE", "gen": "gen4", "genLabel": "第四世代", "disputed": false, "members": 6, "doc": 100.0, "docHit": 8, "docAll": 8, "songs": 4, "one": 0, "best": 13, "npl": 7, "days": 11, "score": 5982.5, "deb": "2021-12-01", "co": "Starship 娱乐", "mem": "安俞真、金秋天、张员瑛、金志垣、直井怜、李贤瑞", "typ": "女团"}, {"id": "NMIXX", "name": "NMIXX", "gen": "gen4", "genLabel": "第四世代", "disputed": false, "members": 6, "doc": 87.5, "docHit": 7, "docAll": 8, "songs": 4, "one": 0, "best": 8, "npl": 7, "days": 11, "score": 4995.8, "deb": "2022-02-22", "co": "JYP 娱乐", "mem": "朴珍、吴海嫄、薛仑娥、裴真率、金智友、张圭珍", "typ": "女团"}, {"id": "BIG Naughty", "name": "BIG Naughty", "gen": "gen4", "genLabel": "第四世代", "disputed": false, "members": 0, "doc": 87.5, "docHit": 7, "docAll": 8, "songs": 4, "one": 0, "best": 35, "npl": 5, "days": 11, "score": 2228.0, "deb": "2019", "co": "H1GHR MUSIC", "mem": "", "typ": "个人歌手"}, {"id": "Jung Kook", "name": "Jung Kook", "gen": "gen4", "genLabel": "第四世代", "disputed": false, "members": 0, "doc": 87.5, "docHit": 7, "docAll": 8, "songs": 4, "one": 0, "best": 6, "npl": 1, "days": 11, "score": 696.5, "deb": "2023-07-14", "co": "HYBE · BIGHIT MUSIC", "mem": "", "typ": "个人歌手"}, {"id": "LEE MU JIN", "name": "LEE MU JIN", "gen": "unknown", "genLabel": "未定世代", "disputed": false, "members": 0, "doc": 62.5, "docHit": 5, "docAll": 8, "songs": 4, "one": 0, "best": 29, "npl": 1, "days": 11, "score": 434.7, "deb": "", "co": "물음표（Mystic Story 系）", "mem": "本名 이무진", "typ": "个人歌手"}, {"id": "code kunst", "name": "code kunst", "gen": "gen3", "genLabel": "第三世代", "disputed": false, "members": 0, "doc": 37.5, "docHit": 3, "docAll": 8, "songs": 4, "one": 0, "best": 3, "npl": 2, "days": 11, "score": 1089.1, "deb": "", "co": "", "mem": "", "typ": "个人歌手"}, {"id": "하데스(hades)", "name": "하데스", "gen": "unknown", "genLabel": "未定世代", "disputed": false, "members": 0, "doc": 25.0, "docHit": 2, "docAll": 8, "songs": 4, "one": 0, "best": 7, "npl": 2, "days": 8, "score": 497.8, "deb": "", "co": "", "mem": "", "typ": "艺人"}, {"id": "아이유", "name": "아이유", "gen": "gen2", "genLabel": "第二世代", "disputed": false, "members": 0, "doc": 0.0, "docHit": 0, "docAll": 8, "songs": 4, "one": 0, "best": 33, "npl": 3, "days": 11, "score": 1372.4, "deb": "", "co": "", "mem": "", "typ": ""}, {"id": "BLACKPINK", "name": "BLACKPINK", "gen": "gen3", "genLabel": "第三世代", "disputed": false, "members": 4, "doc": 100.0, "docHit": 8, "docAll": 8, "songs": 3, "one": 0, "best": 39, "npl": 5, "days": 11, "score": 847.8, "deb": "2016-08-08", "co": "YG 娱乐", "mem": "金智秀、金珍妮、朴彩英、LISA", "typ": "女团"}, {"id": "최유리", "name": "최유리", "gen": "gen4", "genLabel": "第四世代", "disputed": false, "members": 0, "doc": 87.5, "docHit": 7, "docAll": 8, "songs": 3, "one": 0, "best": 5, "npl": 7, "days": 11, "score": 4625.1, "deb": "2020", "co": "이니셜뮤직", "mem": "", "typ": "个人歌手"}, {"id": "에픽하이", "name": "에픽하이", "gen": "gen2", "genLabel": "第二世代", "disputed": false, "members": 3, "doc": 75.0, "docHit": 6, "docAll": 8, "songs": 3, "one": 0, "best": 11, "npl": 2, "days": 11, "score": 1374.6, "deb": "", "co": "", "mem": "", "typ": ""}, {"id": "카더가든", "name": "카더가든", "gen": "gen3", "genLabel": "第三世代", "disputed": false, "members": 0, "doc": 75.0, "docHit": 6, "docAll": 8, "songs": 3, "one": 0, "best": 33, "npl": 5, "days": 11, "score": 1314.7, "deb": "2013", "co": "어뮤즈", "mem": "", "typ": "个人歌手"}, {"id": "한로로", "name": "한로로", "gen": "gen4", "genLabel": "第四世代", "disputed": false, "members": 0, "doc": 75.0, "docHit": 6, "docAll": 8, "songs": 3, "one": 0, "best": 14, "npl": 7, "days": 11, "score": 7775.9, "deb": "2022-03-14", "co": "authentic", "mem": "", "typ": "个人歌手"}, {"id": "순순희(기태)", "name": "순순희", "gen": "unknown", "genLabel": "未定世代", "disputed": false, "members": 0, "doc": 12.5, "docHit": 1, "docAll": 8, "songs": 3, "one": 0, "best": 69, "npl": 2, "days": 11, "score": 516.8, "deb": "", "co": "", "mem": "", "typ": "个人歌手"}, {"id": "조선힙합", "name": "조선힙합", "gen": "unknown", "genLabel": "未定世代", "disputed": false, "members": 0, "doc": 12.5, "docHit": 1, "docAll": 8, "songs": 3, "one": 0, "best": 6, "npl": 3, "days": 11, "score": 2117.3, "deb": "", "co": "", "mem": "", "typ": "个人歌手"}], "rule": "档案完整度=8 个核心字段实填比例；音源指标同 data/sound.json，只认真实上榜日，缺榜不计，不插值"}||{});
const GALIAS=window.GALIAS=({"악뮤": "AKMU", "Epik High": "에픽하이", "Lim Young Woong": "임영웅", "코르티스": "CORTIS", "키키": "KiiiKiii", "아일릿": "ILLIT", "BTS": "방탄소년단", "리센느": "RESCENE", "폴킴": "paul kim"}||{});
const NONK=window.NONK=new Set(["15", "2ne1", "2pm", "a2o", "a2oa2olite", "a2osoul", "acdc", "adamlevine", "adela", "adla", "aha", "aitomioka", "alessiacara", "alexwarren", "alldayproject", "andrewridgeleywham", "andygrammer", "andywilliams", "annemarie", "anuelaa", "aoa", "apink", "arcticmonkeys", "arianagrande", "arianagrandejustinbieber", "ashe", "astro", "avamax", "avicii", "ayumuimazu", "ba", "babymonster", "backnumber", "badbunny", "baeka", "bandaid", "bank", "beast", "beberexha", "beenzino", "bensonboone", "bibi", "billieeilish", "bingcrosby", "bleachers", "bobbyhelms", "bol4", "boohwal", "brendalee", "britneyspears", "brunomars", "brunomarsandersonpaaksilksonic", "btob", "bumjin", "buskerbusker", "buzz", "chaeryeong", "charlieputh", "charlieputhwizkhalifa", "choijungchul", "choqmay", "chrisrea", "christinaperri", "christopher", "chuckberry", "cigarettesaftersex", "closeyoureyes", "cnblue", "coldplay", "cool", "cravity", "d4vd", "danielcaesar", "dannyocean", "danshayjustinbieber", "darlenelove", "dave", "davichi", "dean", "deanmartin", "delispice", "dgebatidostronda", "dhack", "dhruv", "djo", "djsnake", "dominicfike", "dontoliver", "dprlive", "drake", "dualipa", "eagles", "earthakitt", "edsheeran", "edsheeraneltonjohn", "elbogueto", "ellalangley", "eltonjohn", "elvispresley", "emmanuelcortes", "etham", "evanescence", "f", "faouzia", "felipeerodrigo", "finneas", "fleetwoodmac", "frankocean", "franksinatra", "freestyle", "frenchmontana", "fromis9", "ftisland", "fuerzaregida", "fujiikaze", "gdee", "george", "georgemichaelwham", "gfriend", "gigiperez", "giveon", "gorillaz", "gracieabrams", "greenday", "gunsnroses", "gwenstefani", "gyeongseoyeji", "halliecogginsrosawalton", "hamo", "hamzamalik", "hanroro", "haon", "harrystyles", "highlight", "hitsujibungaku", "hoobastank", "hotelugly", "hugel", "huntrx", "huntrxejaeaudreynunareiamikpopdemonhunterscast", "hyukoh", "imaginedragons", "imase", "infinite", "ioi", "itzy", "izi", "izna", "izone", "jamiemiller", "jaz", "jenniferlopez", "jin", "johnlegend", "johnlennon", "johnnystimson", "jonasbrothers", "joogustavoemurilo", "josfeliciano", "justice", "justicetameimpalasza", "justinbieber", "kanaboon", "kanyewest", "kara", "karolg", "katyperry", "keane", "kellyclarkson", "kellyclarksonarianagrande", "kendricklamar", "kenshiyonezu", "kenshiyonezuutadahikaru", "kep1er", "keyshiacole", "kimdongryul", "kimhyungjoong", "kimnayoung", "kinggnu", "kissoflife", "ladygaga", "ladygagabrunomars", "lanadelrey", "laufey", "lauv", "leechangsub", "leechanhyuk", "limhyunjung", "limjaehyun", "linkinpark", "lisa", "loco", "lordhuron", "lukasgraham", "macklemoreryanlewis", "macmiller", "malcolmtodd", "maneskin", "marcatlas", "mariahcarey", "markronson", "maroon5", "mazzystar", "mcthemax", "meovv", "michaelbubl", "michaelbuble", "michaeljackson", "miguel", "mitski", "monstax", "mrsgreenapple", "mykoladmytrovychleontovych", "natkingcole", "natori", "naul", "nayoonkwon", "nct127", "nctdream", "nctwish", "nell", "netonvega", "nirvana", "noahkahan", "novelbright", "nowimyoung", "oasis", "officialhigedandism", "ohhyuk", "ohmygirl", "oliviadean", "oliviarodrigo", "onedirection", "onerepublic", "oscarmaydon", "panicatthedisco", "parcjaejung", "parkhyoshin", "paulmccartney", "pederelias", "pentatonix", "perrycomo", "ph1", "pinksweatdonnyhathaway", "plaveriize", "pnk", "postmalone", "postmaloneswaelee", "primary", "psy", "qwer", "radiohead", "ravynlenae", "raye", "redoor", "redvelvet", "reyquinto", "rihanna", "riize", "ritoriba", "rokudenashi", "ruel", "sabrinacarpenter", "samfender", "samsmith", "sandeul", "sashaalexsloan", "season25", "seventeen", "sgwannabe", "shakinstevens", "shakira", "shawnmendes", "shean", "shehim", "shinee", "sia", "siennaspiro", "sikk", "sistar", "sombr", "sondia", "spapa", "spyair", "staceyryan", "standingegg", "stayc", "stellalefty", "stephensanchez", "stevelacy", "steviewonderandraday", "straightnochaser", "straykids", "sungsikyung", "superjunior", "systemseoul", "sza", "tameimpala", "tara", "tatemcrae", "tatsuyakitani", "taylorswift", "tempercity", "the1975", "thebeachboys", "theboyz", "thechainsmokers", "thechainsmokerscoldplay", "thecranberries", "thegoogoodolls", "thekidlaroi", "thekidlaroijustinbieber", "thekillers", "themaras", "theneighbourhood", "thenuts", "thepogues", "thepolice", "theronettes", "thescript", "thewalters", "theweeknd", "tim", "tlc", "tomodell", "tonesandi", "torikelly", "travisscott", "treasure", "tuki", "tvxq", "twice", "tylerthecreator", "vancejoy", "vaundy", "vibe", "vinxen", "viviz", "vixx", "wannaone", "wavetoearth", "wham", "winner", "woo", "woody", "xg", "yanghongwon", "yena", "yesuki", "yoasobi", "yoondohyun", "yoonjongshin", "yorushika", "yuika", "yungkai", "yuuri", "zacefronzendaya", "zaralarsson", "zerobaseone", "zico", "zozazz", "俞琏静ioi", "全昭弥ioi", "周洁琼ioi", "奈子izone", "姜惠元izone", "姜美娜ioi", "宫胁咲良izone", "小岛和也backnumber", "小笹大辅officialhigedandism", "崔有情ioi", "崔睿娜izone", "张元英izone", "曹柔理izone", "本田仁美izone", "权恩妃izone", "李彩演izone", "松浦匡希officialhigedandism", "林娜荣ioi", "栗原寿backnumber", "楢崎诚officialhigedandism", "清水依与吏backnumber", "藤原聪officialhigedandism", "郑彩妍ioi", "金世正ioi", "金度延ioi", "金珉周izone", "金素慧ioi", "金请夏ioi", "金采源izone"]||[]);
function isNonK(n){return NONK.has(_gnk(n));}
window.isNonK=isNonK;
const GENG_LAB=(function(){const o={gen1:'第一世代',gen2:'第二世代',gen3:'第三世代',gen4:'第四世代',gen5:'第五世代'};
  ((window.GENPAGES||{}).cfg||[]).forEach(function(g){if(g&&g.code&&g.label) o[g.code]=g.label;});return o;})();
function _gnk(s){return String(s||'').replace(/[（(].*?[)）]/g,'').toLowerCase().replace(/[^0-9a-z\u4e00-\u9fff\uac00-\ud7a3]/g,'');}
function genOf(name,belong){
  const known=n=>window.KPHomeArtists?.known(n);
  for(const n of [name,known(name),belong,known(belong)]){
    const k=_gnk(n);if(k&&GENM[k])return GENM[k].g;
  }
  return '';
}
function genPeers(code,selfName){
  if(!code) return [];
  const self=_gnk(selfName), out=[];
  for(const k in GENM){ if(GENM[k].g===code&&k!==self&&GENM[k].n) out.push(GENM[k].n); }
  const kp=window.KPHomeArtists;
  return kp ? kp.distinct(out).filter(n=>kp.display(n)!==kp.display(selfName)) : out;
}
let FORMER={};
function buildFormer(src){const m={};((src&&src.items)||[]).forEach(it=>{
  const ks=(it.keys&&it.keys.length?it.keys:[it.group||'']);
  ks.forEach(k=>{const kk=String(k).toLowerCase().trim(); if(!kk) return;
    (m[kk]=m[kk]||[]).push({n:it.member,zh:it.zh,from:it.from,to:it.to,r:it.role,why:it.why,type:it.type||'退团',src:it.src||'',group:it.group});});
});
  Object.keys(m).forEach(k=>m[k].sort((x,y)=>String(y.to).localeCompare(String(x.to))));
  return m;}
/* ---------- 档案证据层：可信度 / 完整度 / 同名待核 ---------- */

  function confOf(p){
    if(!p) return null;
    const src=String(p.src||'');
    if(/人工核对|人工复核/.test(src)) return {lv:'高',tag:'人工核对',c:'ok'};
    if(/melon\+naver|naver\+melon/.test(src)) return {lv:'较高',tag:'Melon·Naver',c:'ok'};
    if(/melon|naver/.test(src)) return {lv:'中',tag:'单源采集',c:'mid'};
    if(/待补全|待核/.test(src)) return {lv:'待核',tag:'简介派生',c:'low',rated:false};
    if(/自动建档/.test(src)) return {lv:'低',tag:'榜单快照',c:'low'};
    return {lv:'未标',tag:'来源未标',c:'low',rated:false};
  }
  function scoreOf(p,b){
    const t=(p&&p.tl)||[], aw=(p&&p.aw)||[], al=(p&&p.al)||[], txt=String((b&&b.txt)||'');
    const items=[['公司',!!(p&&p.co)],['出道',!!(p&&p.deb)],['风格',!!(p&&p.style)],['年表',t.length>=3],
                 ['荣誉',aw.length>=2],['作品',al.length>=2],['简介',txt.length>=180],['阵容',!!(p&&p.mem)]];
    const hit=items.filter(x=>x[1]).length;
    return {pct:Math.round(hit/items.length*100),miss:items.filter(x=>!x[1]).map(x=>x[0])};
  }
  function evidenceBar(p,b){
    const c=confOf(p); if(!c) return '';
    const sc=scoreOf(p,b);
    const sources=[...new Set([...(Array.isArray(p.verified_source_urls)?p.verified_source_urls:[]),...(Array.isArray(b?.verified_source_urls)?b.verified_source_urls:[])])]
      .filter(raw=>{try{const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password;}catch(_){return false;}});
    const rated=c.rated!==false;
    const state=sources.length?(rated?'source-and-rating':'source-only'):(rated?'rating-only':'pending');
    const status={ 'source-and-rating':'来源已标注 · 已评级','source-only':'来源已标注 · 待评级','rating-only':'已评级 · 待补来源',pending:'待补来源与评级' }[state];
    const evidence=String(sources.length);
    return '<div class="evbar" data-kp-evidence-state="'+state+'" data-kp-source-count="'+evidence+'" data-kp-confidence="'+(rated?c.lv:'')+'">'
      +'<span class="evc ev-'+(sources.length&&rated?c.c:sources.length?'mid':'low')+'"><span data-kp-evidence-label>'+status+'</span>'
      +(rated?' <span data-kp-confidence-label>可信度'+esc(c.lv)+'</span>':'')+'</span>'
      +(sources.length?'<a class="evs" data-kp-evidence-link href="'+esc(sources[0])+'" target="_blank" rel="noopener noreferrer">查看来源</a>':'')
      +'<span class="evs"><span data-kp-completeness-label>字段完整度</span> <b>'+sc.pct+'%</b><i class="evt"><u style="width:'+sc.pct+'%"></u></i></span>'
      +(sc.miss.length?'<span class="evm" data-kp-missing-fields>待补：'+esc(sc.miss.slice(0,4).join('·'))+'</span>':'')
      +'</div>';
  }
/* ---------- 榜单时序：艺人多日走势（来自曲目档案库） ---------- */
  function artistSeries(name){
    const ak=_saMain(name)||_skey(name);
    const D=(SONGSMETA.dates||[]);
    if(!ak||!D.length) return null;
    const plats=(SONGSMETA.plats||[]), PB={}, CNT={};
    Object.keys(SONGS).forEach(k=>{
      const s=SONGS[k]; if(!s) return;
      const hit=(s.ar||[]).some(a=>_saMain(a)===ak) || k.split('@')[1]===ak;
      if(!hit) return;
      (s.h||[]).forEach(h=>{
        const di=h[0], pl=plats[h[1]], rk=h[2];
        if(String((SONGSMETA.dates||[])[di]||'')>String(S.date||'9999')) return;
        if(!pl||!Number.isInteger(di)||!D[di]||!Number.isInteger(rk)||rk<1) return;
        const m=PB[pl]||(PB[pl]={});
        m[di]=Math.min(m[di]==null?999:m[di], rk);
        CNT[di]=(CNT[di]||0)+1;
      });
    });
    const idx=Object.keys(CNT).map(Number).sort((a,b)=>a-b);
    if(!idx.length) return null;
    const plPeak={}, plDays={};
    Object.keys(PB).forEach(pl=>{
      plPeak[pl]=Math.min(...Object.values(PB[pl]));
      plDays[pl]=Object.keys(PB[pl]).length;
    });
    return {dates:D, idx, PB, plPeak, plDays, span:idx.length,
            peak:Math.min(...Object.values(plPeak)), plD:D.length};
  }
  function plSeriesPts(series, pl){
    const m=(series&&series.PB&&series.PB[pl])||null;
    if(!m) return [];
    return Object.keys(m).map(Number).sort((a,b)=>a-b).map(i=>[series.dates[i], m[i]]);
  }
  const TREG={};
  function _plzh(pl){const i=(SONGSMETA.plats||[]).indexOf(pl);return (SONGSMETA.platsZh||[])[i]||pl;}
  const snapshotDates=()=> (SONGSMETA.dates||[]).filter(d=>typeof d==='string' && d<=String(S.date||'9999'));
  const rankDraw=(points,dates,pl)=>'<kp-rank-chart data-points="'+esc(JSON.stringify(points))+'" data-dates="'
    +esc(JSON.stringify(dates))+'" data-platform="'+esc(_plzh(pl))+'"></kp-rank-chart>';
  function tBlock(id,plats,getPts,pref){
    if(!plats||!plats.length) return '';
    const cur=plats.includes(pref)?pref:plats[0];
    const dates=snapshotDates();
    TREG[id]={plats,getPts,dates};
    return '<div class="kp-rank-panel"><div class="kr-tabs" role="group" aria-label="切换榜单平台" id="tp-'+id+'">'
      +plats.map(p=>'<button type="button" data-tp="'+id+'" data-pl="'+esc(p)+'" aria-pressed="'+(p===cur)+'" aria-controls="tb-'+id+'">'+esc(_plzh(p))+'</button>').join('')+'</div>'
      +'<div id="tb-'+id+'">'+rankDraw(getPts(cur),dates,cur)+'</div>'
      +'<p class="kr-foot">每格为一个归档快照。缺少名次或中间无连续快照时，线条断开；可悬停、点击或用方向键查看日期。</p></div>';
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button[data-tp]'); if(!b)return;
    const id=b.dataset.tp, pl=b.dataset.pl, r=TREG[id];
    if(!r?.plats.includes(pl))return;
    const box=document.getElementById('tb-'+id);
    if(box)box.innerHTML=rankDraw(r.getPts(pl),r.dates,pl);
    document.getElementById('tp-'+id)?.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  });
  const SHAREABLE_MEMBERS=[{"a":["AND2BLE","앤더블","and2ble"],"r":[["and2ble-zhang-hao","ZHANG HAO","장하오","章昊"],["and2ble-yoo-seungeon","YOO SEUNGEON","유승언"],["and2ble-ricky","RICKY","리키"],["and2ble-kim-gyuvin","KIM GYUVIN","김규빈"],["and2ble-han-yujin","HAN YUJIN","한유진"]]},{"a":["NMIXX","엔믹스","nmixx"],"r":[["nmixx-lily","LILY","릴리"],["nmixx-haewon","HAEWON","해원"],["nmixx-sullyoon","SULLYOON","설윤"],["nmixx-bae","BAE","배이"],["nmixx-jiwoo","JIWOO","지우"],["nmixx-kyujin","KYUJIN","규진"]]},{"a":["IVE","아이브","ive"],"r":[["ive-anyujin","ANYUJIN","안유진"],["ive-gaeul","GAEUL","가을"],["ive-rei","REI","레이"],["ive-jangwonyoung","JANGWONYOUNG","장원영"],["ive-liz","LIZ","리즈"],["ive-leeseo","LEESEO","이서"]]},{"a":["ILLIT","아일릿","illit"],"r":[["illit-yunah","YUNAH","윤아"],["illit-minju","MINJU","민주"],["illit-moka","MOKA","모카"],["illit-wonhee","WONHEE","원희"],["illit-iroha","IROHA","이로하"]]},{"a":["KiiiKiii","키키","KiiKii","kiiikiii"],"r":[["kiiikiii-jiyu","JIYU","지유"],["kiiikiii-leesol","LEESOL","이솔"],["kiiikiii-sui","SUI","수이"],["kiiikiii-haum","HAUM","하음"],["kiiikiii-kya","KYA","키야"]]},{"a":["AHOF","아홉","ahof"],"r":[["ahof-steven","STEVEN","스티븐"],["ahof-jeongwoo","JEONGWOO","서정우"],["ahof-woongki","WOONGKI","차웅기"],["ahof-shuaibo","SHUAIBO","장슈아이보"],["ahof-han","HAN","박한"],["ahof-jl","JL","제이엘"],["ahof-juwon","JUWON","박주원"],["ahof-chihen","CHIHEN","즈언"],["ahof-daisuke","DAISUKE","다이스케"]]},{"a":["xikers","싸이커스","xikers"],"r":[["xikers-minjae","MINJAE","민재"],["xikers-junmin","JUNMIN","준민"],["xikers-sumin","SUMIN","수민"],["xikers-jinsik","JINSIK","진식"],["xikers-hyunwoo","HYUNWOO","현우"],["xikers-junghoon","JUNGHOON","정훈"],["xikers-seeun","SEEUN","세은"],["xikers-yujun","YUJUN","유준"],["xikers-hunter","HUNTER","헌터"],["xikers-yechan","YECHAN","예찬"]]},{"a":["Baby DONT Cry","베이비돈크라이","Baby Don't Cry","baby-dont-cry"],"r":[["baby-dont-cry-yihyun","Yihyun","이현"],["baby-dont-cry-kumi","Kumi","쿠미"],["baby-dont-cry-mia","Mia","미아"],["baby-dont-cry-beni","Beni","베니"]]},{"a":["WJSN","우주소녀","Cosmic Girls","宇宙少女","wjsn"],"r":[["wjsn-exy","엑시","엑시"],["wjsn-seola","설아","설아"],["wjsn-bona","보나","보나"],["wjsn-soobin","수빈","수빈"],["wjsn-eunseo","은서","은서"],["wjsn-yeoreum","여름","여름"],["wjsn-dayoung","다영","다영"],["wjsn-yeonjung","연정","연정"]]},{"a":["KickFlip","킥플립","kickflip"],"r":[["kickflip-kyehoon","Kyehoon","계훈"],["kickflip-amaru","Amaru","아마루"],["kickflip-donghwa","Donghwa","동화"],["kickflip-juwang","Juwang","주왕"],["kickflip-minje","Minje","민제"],["kickflip-keiju","Keiju","케이주"],["kickflip-donghyeon","Donghyeon","동현"]]},{"a":["ENHYPEN","엔하이픈","enhypen"],"r":[["enhypen-jungwon","JUNGWON","정원"],["enhypen-jay","JAY","제이"],["enhypen-jake","JAKE","제이크"],["enhypen-sunghoon","SUNGHOON","성훈"],["enhypen-sunoo","SUNOO","선우"],["enhypen-ni-ki","NI-KI","니키"]]},{"a":["BABYMONSTER","베이비몬스터","babymonster"],"r":[["babymonster-ruka","RUKA",""],["babymonster-pharita","PHARITA",""],["babymonster-asa","ASA",""],["babymonster-ahyeon","AHYEON",""],["babymonster-rami","RAMI",""],["babymonster-rora","RORA",""],["babymonster-chiquita","CHIQUITA",""]]},{"a":["CORTIS","코르티스","cortis"],"r":[["cortis-martin","MARTIN",""],["cortis-james","JAMES",""],["cortis-juhoon","JUHOON",""],["cortis-seonghyeon","SEONGHYEON",""],["cortis-keonho","KEONHO",""]]},{"a":["RESCENE","리센느","rescene"],"r":[["rescene-woni","Woni","원이"],["rescene-liv","Liv","리브"],["rescene-minami","Minami","미나미"],["rescene-may","May","메이"],["rescene-zena","Zena","제나"]]}];
  const BOARD_HOME=new URL('../../',document.currentScript?.src||location.href);
  const shareKey=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  const shareGroup=(...names)=>{const keys=new Set(names.map(shareKey).filter(Boolean));return SHAREABLE_MEMBERS.find(g=>g.a.some(n=>keys.has(shareKey(n))));};
  const shareMemberRecord=m=>{
    const row=shareGroup(m.group,m.gkey);
    const candidate=new Set([m.en,m.zh,m.cn,dispMemName(m)].map(shareKey).filter(Boolean));
    const matches=row?.r.filter(p=>p.slice(1).some(n=>n&&candidate.has(shareKey(n))))||[];
    return matches.length===1?matches[0]:null;
  };
  const roleRef=(e)=>esc(e.position)+' · <a href="'+esc(e.source)+'" target="_blank" rel="noopener noreferrer">'+esc(e.label)+'</a>';
  const shareHref=id=>{
    const url=new URL(BOARD_HOME);
    url.searchParams.set('view','dashboard');
    url.searchParams.set('member',id);
    const language=document.documentElement.lang;
    if(['zh-CN','zh-TW','zh-HK','zh-MO','en','ko'].includes(language))url.searchParams.set('lang',language);
    return url.href;
  };

function verifiedEventsOf(...names){
 const chron=window.KPVerifiedChronology;
 for(const name of names){if(chron?.get(name))return '<ul class="wxline kp-chronology">'+chron.list(name)+'</ul>';}
 return "";
}
const discLabel=(i)=>window.KPDiscographyView?.label(i)||"";
const discographyHTML=(id,name)=>window.KPDiscographyView?.render(id,name)||"";
function artistView(name){
    const _cn=/^a2o(?:[. ]|$)/i.test(name)?null:CANON.get(_exk(name)); if(_cn) name=_cn;
    const _cr=creditsOf(name);
    if(_cr.length>1) return collabView(name,_cr);
    const AK=artistKey(name), b=bioOf(name), p=profOf(name), bk=bkOf(name);
    const isA2OProject=AK==='a2o';
    const arr=[...songMapOf(AK).values()].sort((x,y)=>Math.min(...Object.values(x.rk))-Math.min(...Object.values(y.rk)));
    const best=bestOf(arr);
    const boards=S.tabs.filter(t=>arr.some(s=>s.rk[t.id]));
    const rankMatch=archiveArtistMatch(name), rankEntries=archiveCollect(rankMatch);
    const mvs=mvHits(name), mvTot=mvs.reduce((a,v)=>a+(+v.total||0),0);
    const GKS=new Set([AK]); if(b&&b.keys) b.keys.forEach(k=>GKS.add(artistKey(k)));
    const mems=rosterView(MEML.filter(m=>GKS.has(m.gkey)));
    const _fm=FORMER[AK]||[];
    const _clM=x=>String(x||'').replace(/[（(].*?[)）]/g,'').toLowerCase().replace(/[^0-9a-z\u4e00-\u9fff\uac00-\ud7a3]/g,'');
    const _fmKeys=_fm.filter(f=>f.type==='退团').flatMap(f=>[_clM(f.n),_clM(f.zh)]).filter(Boolean);
    const aMems=mems.filter(m=>{const ks=[m&&m.en,m&&m.zh,m&&m.cn,m&&m.name].map(_clM).filter(Boolean);return !ks.some(k=>_fmKeys.indexOf(k)>=0);});
    const fmHTML=_fm.length?('<div class="fmwrap"><div class="fmh">阵容变动 <em>'+_fm.length+' 条 · 已核实</em></div>'
      +_fm.map(f=>'<div class="fmr"><div class="fmh1"><b>'+esc(f.n)+(f.type&&f.type!=='退团'?'<i class="fmk jin">'+esc(f.type)+'</i>':'<i class="fmk">退团</i>')+'</b>'
        +'<span class="fmz">'+esc(f.zh||'—')+'</span><span class="fmp">'+esc(f.from+'–'+f.to)+'</span>'
        +(f.src&&/^https?:/.test(f.src)?'<a class="fms" href="'+esc(f.src)+'" target="_blank" rel="noopener">来源</a>':'')+'</div>'
        +'<p class="fmwhy">'+esc((f.r?f.r+' · ':'')+(f.why||''))+'</p></div>').join('')
      +'<p class="fmnote">口径：仅收录官方公告或主流媒体可核实的变动，网传未证实者不入表；台账核对至 '+(MCHG_D.updated||'—')+'。</p></div>'):'';
    const _memRaw=String((p?.roster_source&&p.mem)||(bk?.roster_source&&bk.members)||(b&&b.members)||(p&&p.mem)||'');
    const memNote=(_memRaw.match(/（[^）]*）/g)||[]).map(x=>x.replace(/^（|）$/g,'')).join('；');
    const _memCore=_memRaw.replace(/（[^）]*）/g,'').replace(/^\s*·\s*|\s*·\s*$/g,'');
    const memNames=_memCore?_memCore.split(/[、·,，\/]/).map(s=>s.trim()).filter(Boolean):[];
    const aNames=(memNames||[]).filter(n=>{const k=_clM(n);if(!k)return true;return !_fmKeys.includes(k);});
    const isGroup=(p&&/团|组|乐队/.test(window.KPArtistLabels.type(p.type)))||mems.length>1||memNames.length>2;
    const kind=window.KPArtistLabels.type(p?.type)||(isGroup?'K-POP 团体':(b&&b.belong?'个人歌手':'K-POP 艺人'));
    const _gen=genOf(name,b&&b.belong), genTxt=_gen?(GENG_LAB[_gen]||''):'';
    const fan=(b&&b.fan)||(p&&p.fan)||'', gfan=groupFan(b&&b.belong), fanShow=fan||gfan;
    const akaTxt=b&&(b.aka||[]).length?b.aka.join(' · '):'';
    const variants=(()=>{const seen=new Set([String(name).toLowerCase().trim()]),out=[]
      ;nameVariants(name).forEach(v=>{const k=String(v).toLowerCase().trim();if(!k||seen.has(k))return;seen.add(k);out.push(v);});return out;})();
    const _bl=String((bk&&bk.lead)||''), _bt=String((b&&b.txt)||'');
    const _namesOfficial=(p?.roster_source||bk?.roster_source)?String(p?.mem||bk?.members||''):'';
    const description=(isA2OProject?'A2O 是 A2O Entertainment 的音乐企划及统一发行署名，A2O LITE、A2O SOUL 和 A2O MAY 是各自独立的团体。':(_namesOfficial?name+' 的成员名单按官方艺名显示：'+_namesOfficial+'。':(_bt.length>_bl.length?_bt:_bl)))
    ;
    const lead=`截至 ${esc(S.date)} 刊期，${isA2OProject?'以该企划署名':isGroup?'该团体':''}共 ${rankEntries.length} 条可核榜位，覆盖 ${new Set(rankEntries.map(x=>x.t.id)).size} 个榜源${rankEntries.length?`，最高位次 #${Math.min(...rankEntries.map(x=>x.r.rank))}`:''}`
      +(mvs.length?`；MV 累计播放 ${fN(mvTot)} 次。`:'。');
    const TOC=[],SEC=[];let idx=0;
    const add=(id,label,html)=>{idx++;TOC.push('<a data-toc="w-'+id+'">'+label+'</a>');SEC.push('<section class="wsec" id="w-'+id+'"><h3><i>'+idx+'</i>'+label+'</h3>'+html+'</section>');};
    const verifiedEvents=verifiedEventsOf(AK,name);
    if(verifiedEvents)add('verified-timeline','已核实时间线',verifiedEvents);
    const addFold=(id,label,html,meta,open)=>{idx++;TOC.push('<a data-toc="w-'+id+'">'+label+'</a>');
      SEC.push('<section class="wsec fold'+(open?' open':'')+'" id="w-'+id+'"><h3 class="fh" data-fold><i>'+idx+'</i>'+label
        +(meta?'<em class="fmeta">'+meta+'</em>':'')+'<span class="fchev">›</span></h3><div class="fbody"><div class="finn">'+html+'</div></div></section>');};
    const awParse=a=>{const s=String(a||'').trim();let name=s,det='';
      const m=s.match(/^([^（(·]+)[（(](.+?)[)）]$/);
      if(m){name=m[1].trim();det=m[2].trim();}
      else{const i=s.indexOf('·');if(i>0){name=s.slice(0,i).trim();det=s.slice(i+1).trim();}}
      return {name:name||s,det};};
    const ir=(k,v)=>v?'<div class="ir"'+(k==="中文名"?" data-kp-chinese-name data-kp-name-optional":"")+'><b>'+k+'</b><span>'+v+'</span></div>':'';

    const platBest=S.tabs.map(t=>{
      const rs=arr.map(s=>s.rk[t.id]).filter(Boolean);
      if(!rs.length) return null;
      const s=arr.filter(x=>x.rk[t.id]).sort((a,c)=>a.rk[t.id]-c.rk[t.id])[0];
      return {t,r:Math.min(...rs),song:s.title,d:s.dl[t.id]};
    }).filter(Boolean);


    if(Array.isArray(p?.verified_source_urls)&&p.verified_source_urls.length){
      const ownUrl=u=>{try{const x=new URL(u);return x.protocol==='https:'&&!x.username&&!x.password?x.href:'';}catch(_){return '';}};
      const link=(url,label)=>{const u=ownUrl(url);return u?'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(label||new URL(u).hostname)+'</a>':'';};
      const works=Array.isArray(p.verified_works)?p.verified_works:[];
      const where=p.date_precision==='day'?'已核实出道日':p.date_precision==='year'?'已核实年份':'已核实早期发行';
      const table=works.length?'<ol class="disc">'+works.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(w=>'<li><time>'+esc(w.date)+'</time> · '+link(w.source,w.title)+'</li>').join('')+'</ol>':
        '<p>'+esc(p.debT||'暂未核实作品年表')+'</p>';
      const period=p.generation_label||'暂未分代';
      const roster=p.roster_source?'<p><strong>名单：</strong>'+esc(p.mem||'')+' · '+link(p.roster_source,p.roster_label||'官方名单')+'</p>':'';
      add('official-facts','核验资料与作品',
        '<p><strong>'+esc(where)+'：</strong>'+esc(p.deb||'—')+' · <strong>项目代际：</strong>'+esc(period)+'</p>'
        +roster
        +'<p class="wnote">'+esc(p.verified_debut_note||'发行日期、公开演出和正式出道分别处理。')+'</p>'
        +'<h4>已核验作品年表</h4>'+table+'<h4>来源</h4><ul>'
        +p.verified_source_urls.map(u=>link(u)).filter(Boolean).map(l=>'<li>'+l+'</li>').join('')+'</ul>');
    }
    if(isA2OProject||AK==='a2o lite'){
      add('a2o-scope','企划与团体',isA2OProject
        ? '<p>A2O 是音乐企划，不是 A2O LITE。这里只统计榜单原始署名含 A2O 的作品，不汇总各团的 MV 或历史名次。 <a href="https://www.melon.com/artist/detail.htm?artistId=4531271" target="_blank" rel="noopener">Melon：A2O</a></p>'
        : '<p>A2O LITE 是独立女团，2026 年 10 月 13 日以《NEON》出道。该发行在 Melon 同时保留 A2O 和 A2O LITE 两个署名。 <a href="https://www.melon.com/artist/detail.htm?artistId=5217450" target="_blank" rel="noopener">Melon：A2O LITE</a> · <a href="https://www.melon.com/album/detail.htm?albumId=14644795" target="_blank" rel="noopener">发行署名</a></p>');
    }
    const catalogHTML=discographyHTML(null,name)||discographyHTML(null,AK);
    if(catalogHTML)add('verified-discography',discLabel(0),catalogHTML);
    const publicMembers=shareGroup(name,AK,bk&&bk.en);
    if(publicMembers){
      const mainGroup=window.KPMemberFacts?.group(window.KPMemberFacts?.get(publicMembers.r[0]?.[0])?.group_id);
      if(mainGroup?.works?.length){
        const refs=mainGroup.works.filter(w=>w&&/^https:\/\//.test(w.source||''));
        if(refs.length)add('group-editions','团体发行资料','<ul>'+refs.map(w=>'<li>'+esc(w.date||'')+' · <a href="'+esc(w.source)+'" target="_blank" rel="noopener noreferrer">'+esc(w.title)+'</a></li>').join('')+'</ul>');
      }
      add('member-links','成员个人档案','<div class="mlist">'
        +publicMembers.r.map(([id,stage])=>'<a class="public-member-card" data-member-route="'+esc(id)+'" style="display:inline-flex;align-items:center;min-height:44px;padding:4px 12px;text-decoration:underline;color:inherit" href="'+esc(shareHref(id))+'">'+esc(stage)+'</a>').join('')
        +'</div><p class="wnote">点成员进入独立公开档案。只列有可靠来源的成员资料。</p>');
    }
    if(p&&p.up){
      const _ups=Array.isArray(p.userrep)?p.userrep:[{note:p.note||'',ts:p.upt||''}];
      const _pend=(p.type==='待核实');
      add('userrep','上报收录','<div class="urep"><div class="urh"><span class="ubadge">'
        +(_pend?'用户上报 · 待核实':'用户上报 · 已并入档案')+'</span>'
        +'<em>'+(_pend?'不在榜单内也可收录，说明用于区分同名艺人':'读者上报的说明已并入本页，用于区分同名')+'</em></div>'
        +_ups.slice(-4).map(u=>'<div class="uri"'+(u.quarantine?' data-q="1"':'')+'>'+(u.quarantine?'<span class="uq">已隔离 · 含指令性片段</span>':'')+'<p>'+esc(u.note||'（未填写说明）')+'</p>'
          +'<div class="k">'+[u.ts?'上报于 '+esc(u.ts):'',u.rid?'编号 '+esc(u.rid):''].filter(Boolean).join(' · ')+'</div></div>').join('')
        +'<p class="wnote">'+(_pend?'本条为读者上报补录，尚未与官方资料核对；核对后会补全公司、出道年与作品。':'上报说明仅用于区分同名，档案内容取自榜单与官方资料。')+'</p></div>');
    }
    add('stat','榜位与榜期',
      '<div class="dstats"><div>原始榜位<b>'+rankEntries.length+'</b></div><div>最高位次<b>'+(rankEntries.length?'#'+Math.min(...rankEntries.map(x=>x.r.rank)):'—')+'</b></div><div>已收录榜源<b>'+new Set(rankEntries.map(x=>x.t.id)).size+'</b></div><div>MV 累计<b>'+(mvTot?fN(mvTot):'—')+'</b></div></div>'
      +archiveRankView(rankEntries,{match:rankMatch,single:false}));
    if(genTxt&&!isA2OProject){
      const _peers=genPeers(_gen,name);
      add('gen','代际定位',
        '<div class="dstats"><div>世代<b>'+esc(genTxt)+'</b></div><div>同世代已收录<b>'+_peers.length+'</b></div></div>'
        +(_peers.length?'<div style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0">'+_peers.slice(0,24).map(n=>'<a class="clink" data-artist="'+esc(n)+'" style="padding:4px 9px;border-radius:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);font-size:12px">'+esc(n)+'</a>').join('')
          +(_peers.length>24?'<span class="wnote" style="margin:0 0 0 6px">等 '+_peers.length+' 个</span>':'')+'</div>':'')
        +'<p class="wnote">代际按出道年份闭区间判定，规则存于数据配置并可迭代重算；无法确认出道年份的团体不参与，不做推测。</p>');
    }

    const HS=isA2OProject?null:artistSeries(name);
    if(HS&&HS.span>=2){
      const dfull=snapshotDates().length, firstI=HS.idx[0], lastI=HS.idx[HS.idx.length-1];
      const seenAll=HS.span===dfull;
      const pls=Object.keys(HS.PB||{}).sort((a,b)=>HS.plPeak[a]-HS.plPeak[b]);
      const plRows=Object.keys(HS.plPeak||{}).sort((a,b)=>HS.plPeak[a]-HS.plPeak[b]).map(pl=>{
        const zh=(SONGSMETA.platsZh||[])[(SONGSMETA.plats||[]).indexOf(pl)]||pl;
        return '<div class="rc"><em>'+esc(zh)+'</em><b style="color:#c9b8ff">#'+HS.plPeak[pl]+'</b></div>';
      }).join('');
      add('hist','多日在榜走势（'+HS.span+'/'+dfull+' 天）',
        '<div class="dstats"><div>在榜天数<b>'+HS.span+'/'+dfull+'</b></div><div>区间最好<b>#'+HS.peak+'</b></div>'
        +'<div>时间窗<b>'+String(HS.dates[firstI]||'').slice(5)+' → '+String(HS.dates[lastI]||'').slice(5)+'</b></div>'
        +'<div>快照覆盖<b>'+(seenAll?'全窗在榜':('缺 '+(dfull-HS.span)+' 个快照'))+'</b></div></div>'
        +'<div>'
        +tBlock('a'+String(name||'').replace(/[^0-9a-zA-Z\uac00-\ud7a3]/g,'').slice(0,10),pls,pl=>plSeriesPts(HS,pl),'melon')+'</div>'
        +(plRows?'<div class="rgrid">'+plRows+'</div>':'')
        +'<p class="wnote">时序口径：按曲目档案库中该艺人在同一平台的在榜曲目按日取最好名次；未在榜的日期留空不插值。共 '+dfull+' 个快照日。</p>');
    }

    if(p&&(p.tl||[]).length){
      addFold('career','生涯年表','<ol class="tl">'+p.tl.map(x=>'<li><em>'+esc(x[0])+'</em><span>'+esc(x[1])+'</span></li>').join('')+'</ol>',
        p.tl.length+' 个节点',true);
    }
    if(!isA2OProject&&p&&(p.aw||[]).length){
      addFold('honor','荣誉', '<div class="awa">'+p.aw.map(a=>{const q=awParse(a);
        return '<div class="awr"><b>'+esc(q.name)+'</b><span>'+(q.det?esc(q.det):'获奖 / 提名记录')+'</span></div>';}).join('')+'</div>'
        +'<p class="wnote">按公开资料归集，仅列可核实的颁奖机构与奖项名；条目按原始资料顺序排列，不等同于完整获奖史。</p>',
        p.aw.length+' 项',false);
    }
    if(p&&(p.al||[]).length){
      addFold('disc','音乐作品年表','<div class="disc">'+p.al.map(a=>
        '<div class="dr"><em>'+esc(a[0])+'</em><span class="dty">'+esc(a[1])+'</span><b>'+esc(a[2])+'</b><s>'+esc(a[3]||'')+'</s></div>').join('')+'</div>',
        p.al.length+' 张',true);
    }

    /* 团体成员年龄结构（真实生日计算，缺生日不计入年龄） */
    const _gsKeys=[AK];
    if(b&&b.belong) _gsKeys.push(artistKey(b.belong));
    const _gs=_gsKeys.map(k=>(GSTAT.groups||{})[k]).find(x=>x&&x.n);
    if(_gs&&_gs.with_birth>0){
      const ageNumber=(value,max)=>value==null?'—':'<span data-kp-age-value="'+esc(value)+'"'+(max!=null?' data-kp-age-max="'+esc(max)+'"':'')+'>'+esc(value)+(max!=null?'–'+esc(max):'')+' 岁</span>';
      const ageTxt=ageNumber(_gs.age_avg),rangeTxt=ageNumber(_gs.age_min,_gs.age_max);
      const groupId=artistKey(_gs.g||name);
      const facts=(window.KPMemberFacts?.all?.()||[]).filter(p=>artistKey(p.group)===groupId&&p.birthday&&p.stage);
      const known=new Map(facts.map(p=>[p.birthday,p]));
      const byAge=(_gs.members||[]).filter(x=>x.age!=null).sort((x,y)=>x.age-y.age);
      // Use independently published roster names only when the full date set matches this group.
      const verified=facts.length===byAge.length&&known.size===byAge.length&&new Set(byAge.map(x=>x.dob)).size===byAge.length&&byAge.every(x=>known.has(x.dob));
      const chips=byAge.map(x=>{
        const p=verified?known.get(x.dob):null;
        const nameHtml=p?'<b data-kp-age-name="'+esc(p.stage)+'" data-kp-age-hangul="'+esc(p.native||p.stage)+'">'+esc(p.stage)+'</b>':'<b>'+esc(x.name)+'</b>';
        return '<span class="mchip">'+nameHtml+'<u>'+ageNumber(x.age)+'</u></span>';
      }).join('');
      add('age','成员年龄结构',
        '<div class="dstats"><div><span data-kp-age-label="members">成员</span><b>'+_gs.n+'</b></div><div><span data-kp-age-label="birthdays">有生日</span><b>'+_gs.with_birth+'</b></div>'
        +'<div><span data-kp-age-label="mean">平均年龄</span><b>'+ageTxt+'</b></div><div><span data-kp-age-label="range">年龄区间</span><b>'+rangeTxt+'</b></div></div>'
        +(chips?'<div class="mlist mflex" style="margin-top:12px">'+chips+'</div>':'')
        +'<p class="wnote">年龄按 '+esc(S.date)+' 当日周岁计算，仅采用有公开出生日期的成员；未公开生日者不计入平均与区间。</p>');
    }

    if(mems.length){
      const _cl=_clM;
      const nmAct=aMems.length||aNames.length;
      const _ended=/(解散|已结束|活动结束|限定)/.test(String((p&&(p.type||''))+((p&&p.debT)||'')));
      const hasDet=mems.some(m=>{const x=memxOf(m);return x&&(x.b||x.pos||x.nat||x.zh);});
      if(!hasDet){
        add('mem','成员（'+(_ended?'曾 '+nmAct+' 人':'现役 '+nmAct+' 人')+( _fm.length?' · 退团 '+_fm.length+' 人':'')+'）',memChips(name)
          +fmHTML
          +'<p class="wnote">该团体成员的生平与队内担当暂未取得可靠公开来源，仅列出署名；点击名字可进入成员页查看团体成绩与同团跳转。</p>');
      }else{
      const rows=aMems.map(m=>{
        const x=memxOf(m)||{};
        const y=window.KPArtistLabels.fields((mbkOf(m)||{}).info);
        const bkl=bk&&bk.members?String(bk.members).split(/[、,，]/).map(s=>s.trim()):[];
        const zhm=mbkOf(m)?.name_verified?'':(m.zh||m.cn||x.zh||y['中文名']||'');
        const found=window.KPRoleEvidence?.get(shareMemberRecord(m)?.[0])||null;
        const prior=x.pos||y['队内职务']||'';
        const publicId=shareMemberRecord(m)?.[0]||'';
        return '<tr><td><span class="wsl" data-kp-roster-stage="'+esc(publicId)+'" data-member="'+esc(m.id)+'">'+esc(m.en||m.zh)+'</span></td>'
          +'<td data-kp-chinese-name data-kp-member-locale=+esc(publicId)+>'+esc(zhm||'—')+'</td><td>'+esc(x.b||y['出生日期']||'—')+'</td><td>'+(found?roleRef(found):prior?esc(prior)+' · 旧档案待复核':'—')+'</td><td>'+esc(x.nat||y['国籍']||'—')+'</td></tr>';
      }).join('');
      const _cands=m=>[m.en,m.zh,m.cn,m.name].map(_cl).filter(x=>x&&x.length>2);
      const extra=aNames.filter(n=>{const k=_cl(n);if(!k)return false;
        if(_fmKeys.includes(k)) return false;
        return !aMems.some(m=>_cands(m).some(c=>k===c));});
      add('mem','成员（'+(_ended?'曾 '+nmAct+' 人':'现役 '+nmAct+' 人')+( _fm.length?' · 退团 '+_fm.length+' 人':'')+'）','<div class="twrap"><table class="wtab mtab"><thead><tr><th>艺名</th><th data-kp-chinese-name>中文名</th><th>生日</th><th>队内担当</th><th>国籍</th></tr></thead><tbody>'+rows+'</tbody></table></div>'
        +(extra.length?'<p class="wnote">团体条目另列 '+extra.length+' 位成员（暂无独立简介）：'+extra.map(esc).join('、')+'</p>':'')
        +fmHTML
        +'<p class="wnote">点击艺名进入成员页；生日与担当以公开资料为准，未核实项以「—」标注。'+( _fm.length?'上表仅列现役阵容，已退团成员单列于下方并以「退团」标注，不计入现役人数。':'')+'</p>');
      }
    }else if(memNames.length>2){
      add('mem','成员构成',(memChips(name)||('<div class="mlist">'+memNames.map(x=>'<span class="mchip">'+esc(x)+'</span>').join('')+'</div>')
        +(memNote?'<p class="wnote mnote">'+esc(memNote)+'</p>':'')));
    }

    if(mvs.length){
      add('mv','MV 播放（'+mvs.length+' 支）','<div class="mvlist">'+mvs.slice(0,8).map(v=>{
        const d=(v.vals||[]).slice(-16);
        return '<div class="mvi"><div class="mvb"><div class="mvt">'+esc(String(v.title).replace(/\s*[\(\[]?Official.*$/i,''))+'</div>'
          +'<div class="mvsp">'+(d.length>1?mini(d,'#ff8fb8'):'')+'</div></div>'
          +'<div class="mvv"><b>'+fN(v.last||0)+'</b><s>单日</s></div>'
          +'<div class="mvv"><b>'+fN(v.total||0)+'</b><s>累计</s></div></div>';
      }).join('')+'</div>');
    }

    const nb=newsBox(name,null,5);
    if(nb) add('news','相关新闻（页内直达）',nb);

    const rel=[];
    if(isGroup&&mems.length) rel.push('<button data-gomember="'+esc(name)+'">成员一览 '+(aMems.length||aNames.length)+' 人 →</button>');
    if(b&&b.belong&&_artExists(b.belong)) rel.push('<a data-artist="'+esc(b.belong)+'">所属团体 '+esc(prettyName(b.belong))+' →</a>');
    if(!isGroup){
      const own=MEML.filter(m=>m.gkey===AK||(b&&b.belong&&m.gkey===artistKey(b.belong)));
      if(own.length) rel.push('<button data-gomember="'+esc((b&&b.belong)||name)+'">同团成员 →</button>');
    }
    if(!bioOf(name)){
      const parts2=_COSPLIT(name).filter(x=>x!==name&&_artExists(x));
      parts2.forEach(pp=>rel.push('<a data-artist="'+esc(pp)+'">'+esc(pp)+' →</a>'));
    }
    if(isA2OProject){['A2O SOUL','A2O LITE','A2O MAY'].forEach(u=>rel.push('<a data-artist="'+esc(u)+'">'+esc(u)+' · 旗下团体 →</a>'));}
    if(AK==='a2o soul'||AK==='a2o lite') rel.push('<a data-artist="A2O">A2O 企划总览 →</a>');
    rel.push('<button data-gonews="'+esc(name)+'">今日新闻 →</button>');
    if(mvs.length) rel.push('<button data-gomv="'+esc(name)+'">MV 排行榜 →</button>');
    if(S.matrix&&S.matrix.some(m=>artistKey(m.name)===AK)) rel.push('<button data-gofocus="'+esc(name)+'">单团聚焦位次线 →</button>');
    rel.push('<button data-goboard="'+esc(name)+'">在分榜里检索 →</button>');
    add('rel','关联入口','<div class="wrel">'+rel.join('')+'</div>'
      +'<div class="lgs" style="margin-top:10px">'+lgRow(name)+'</div>'
      +(p&&p.site?'<p class="wnote">官方站点：<a href="'+p.site+'" target="_blank" rel="noopener" style="color:#9fb6ff">'+esc(p.site.replace(/^https?:\/\//,''))+'</a></p>':''));

    return '<h1 class="wtitle" data-kp-artist-key="'+esc(AK)+'">'+esc(prettyName(name))+(((b&&b.zh)||(bk&&bk.zh))?'<em data-kp-chinese-name data-kp-name-optional>'+esc((b&&b.zh)||bk.zh)+'</em>':'')+'</h1>'
      +'<div class="wmeta">'+esc(kind)+(!isA2OProject&&p&&p.deb?' · '+(p.date_precision==='release'?'早期发行 ':p.date_precision==='year'?'年份 ':'出道 ')+esc(p.deb):'')
      +(genTxt?' · <b class="genbadge" style="display:inline-block;font-weight:600;padding:2px 8px;border-radius:7px;background:rgba(122,168,255,.14);color:#7aa8ff;letter-spacing:.02em">'+genTxt+'</b>':'')+'</div>'
      +evidenceBar(p,b)
      +((window.__AMBIG||{})[artistKey(name)]?'<p class="ambw">⚠ '+esc((window.__AMBIG||{})[artistKey(name)])+'</p>':'')
      +'<div class="wlead">'+(description?'<span class="kp-artist-source-copy">'+esc(description)+'</span> ':'')+'<span class="kp-artist-snapshot-copy">'+esc(lead)+'</span></div>'
      +'<nav class="wtoc">'+TOC.join('')+'</nav>'
      +'<div class="wgrid"><div class="winfobox"><div class="ih">基本资料</div>'
      +ir('类型',esc(kind))
      +ir('世代',genTxt?esc(genTxt):'')
      +ir('状态',p&&p.status?esc(p.status):'')
      +ir('原文名',esc(name))
      +ir('中文名',((b&&b.zh)||(bk&&bk.zh))?esc((b&&b.zh)||bk.zh):'')
      +ir('其他写法',variants.length?variants.slice(0,5).map(esc).join(' · '):'')
      +ir('别称',(akaTxt||(bk&&bk.aka))?esc(akaTxt||bk.aka):'')
      +ir('粉丝名',fanShow?esc(fanShow)+(fan?'':'（团体粉丝名）'):'')
      +ir('国籍',(bk&&bk.nat)?esc(bk.nat):'')
      +ir('组合成员',(bk&&bk.members)?esc(bk.members):'')
      +(p?.co?'<div class="ir" data-kp-org-unscoped><b data-kp-copy-owned data-kp-org-word="unscoped">公司记录（关系待核）</b><span>'+esc(p.co)+'</span></div>':'')
      +ir(isA2OProject?'关联展示会':p?.date_precision==='release'?'早期发行':p?.date_precision==='year'?'核实年份':'出道',p&&p.deb?esc(p.deb):'')
      +ir(isA2OProject?'展示会名称':p?.date_precision==='release'||p?.date_precision==='year'?'早期作品':'出道作品',p&&p.debT?esc(p.debT):'')
      +ir('世代',p&&p.gen?esc(p.gen):'')
      +ir('音乐类型',p&&p.style?esc(p.style):'')
      +nvRows(name,['소속사','데뷔','멤버'])
      +ir(isA2OProject?'旗下团体':'成员数',isA2OProject?esc(memNames.join(' · ')):(mems.length?mems.length+' 人':(memNames.length>2?memNames.length+' 人':'')))
      +ir('今日最好',best?'#'+best:'')
      +ir('在榜曲目',arr.length?arr.length+' 首':'')
      +'</div></div>'
      +SEC.join('')+(window.KPArtistIdentity?.aliasPanel(name)||'');
  }

/* ---------- 成员页 ---------- */
  const kpSoloWork=id=>id==='and2ble-zhang-hao'?'<a href="https://music.apple.com/us/song/1726127048" target="_blank" rel="noopener noreferrer">I WANNA KNOW</a> · 2024-01-19':'';
  function memberView(id){
    const verified=MEMBK[id];
    const m=MEMM.get(id)||(verified?.name_verified?{id,en:verified.disp,group:verified.g.toUpperCase(),gkey:verified.g}:null);
    if(!m) return artistView(id);
    const gk=m.gkey, gbio=bioOf(m.group), gp=profOf(m.group), x=memxOf(m)||{}, mbk=mbkOf(m)||{};
    const mi=window.KPArtistLabels.fields(mbk.info);
    const preProfile=shareMemberRecord(m);
    const shared=window.KPMemberFacts?.get(preProfile?.[0]);
    const gsongs=[...songMapOf(gk).values()].sort((a,b)=>Math.min(...Object.values(a.rk))-Math.min(...Object.values(b.rk)));
    const gbest=bestOf(gsongs);
    const gks=new Set([gk]); if(gbio&&gbio.keys) gbio.keys.forEach(k=>gks.add(artistKey(k)));
    const others=rosterView(MEML.filter(o=>gks.has(o.gkey)&&o.id!==id));
    /* 个人身份与团体身份合并到这一页：不再另开一张「个人歌手」页 */
    const soloNames=[...new Set([m.en,m.zh,m.cn,mi['艺名'],String(mi['本名']||'').replace(/（[^）]*）/g,''),String(mi['外文名']||'').replace(/（[^）]*）/g,'')]
      .map(x=>String(x||'').split(/[\/、,，]/)).reduce((a,b)=>a.concat(b),[]).map(x=>x.trim()).filter(x=>x&&x.length>=2))];
    const identity=window.KPArtistIdentity;
    const verifiedId=sharedIdentityOf(m,soloNames,m.group);
    const keysForMember=new Set([verifiedId,m.id].filter(Boolean));
    const soloMemo=new Map();
    const unambiguous=n=>{
      const key=shareKey(n);if(soloMemo.has(key))return soloMemo.get(key);
      const found=window.__AMBIG?.[artistKey(n)]?[]:memberCandidates(n);
      const ok=found.length===1&&keysForMember.has(found[0].id);soloMemo.set(key,ok);return ok;
    };
    const soloKeys=new Set(soloNames);
    const allowed=soloNames.filter(unambiguous);
    const soloRankMatch=r=>{
      const owner=identity?.chartOwner(r.title,r.artist);
      return owner?owner===verifiedId:creditsOf(r.artist).some(c=>unambiguous(c));
    };
    const soloRankEntries=archiveCollect(soloRankMatch);
    const soloProfs=[];allowed.forEach(n=>{const q=profOf(n);if(q&&soloProfs.indexOf(q)<0)soloProfs.push(q);});
    const soloSp=soloProfs[0]||null;
    const soloName=allowed.length?(SOLOBYNAME.get(m.zh)||null):null;
    const soloSongs=(()=>{const mp=new Map();
      // A known exact recording can override a reused display credit, not a fuzzy title.
      if(verifiedId&&identity?.get(verifiedId))for(const tab of (S.tabs||[]))for(const raw of (tab.rows||[])){
        if(identity.chartOwner(raw.title,raw.artist)===verifiedId)soloKeys.add(raw.artist);
      }
      soloKeys.forEach(n=>{ songMapOf(artistKey(n)).forEach((v,k)=>{const owner=identity?.chartOwner(v.title,v.artist);if(owner?owner!==verifiedId:!(unambiguous(n)&&unambiguous(v.artist)))return;const cur=mp.get(k);
        if(!cur) mp.set(k,{title:v.title,artist:v.artist,rk:Object.assign({},v.rk),dl:Object.assign({},v.dl)});
        else Object.keys(v.rk).forEach(t=>{cur.rk[t]=cur.rk[t]?Math.min(cur.rk[t],v.rk[t]):v.rk[t];cur.dl[t]=cur.dl[t]==null?v.dl[t]:cur.dl[t];});});});
      return [...mp.values()].sort((a,b)=>Math.min(...Object.values(a.rk))-Math.min(...Object.values(b.rk)));})();
    const gmvs=mvHits(m.group);
    const TOC=[],SEC=[];let idx=0;
    const add=(sid,label,html)=>{idx++;TOC.push('<a data-toc="w-'+sid+'">'+label+'</a>');SEC.push('<section class="wsec" id="w-'+sid+'"><h3><i>'+idx+'</i>'+label+'</h3>'+html+'</section>');};
    const ir=(k,v)=>v?'<div class="ir"'+(k==="中文名"?" data-kp-chinese-name data-kp-name-optional":"")+'><b>'+k+'</b><span>'+v+'</span></div>':'';
    const disp=shared?.stage||dispMemName(m, mbk);
    const catalogHTML=verifiedId?discographyHTML(verifiedId,null):'';
    if(catalogHTML)add('verified-discography',discLabel(0),catalogHTML);
    const verifiedEvents=verifiedEventsOf(shared?.id,disp,m.en);
    if(verifiedEvents)add('verified-timeline','已核实时间线',verifiedEvents);
    /* 跨团履历：主档案挂载的前团体/限定团经历，与「退团」(FORMER) 区分 */
    const _careerRaw=mbk.career||(Array.isArray(mi['过往团体'])?mi['过往团体']:[]);
    const career=identity?.get(verifiedId)?[]:Array.isArray(_careerRaw)?_careerRaw.filter(c=>c&&(c.group||c)):[];
    const careerChips=career.map(c=>{
      const g=esc(c.group||c), per=c.period?(' · '+esc(c.period)):'', role=c.role?(' · '+esc(c.role)):'';
      return '<a class="clink" data-artist="'+esc(c.group||c)+'" style="display:inline-flex;gap:5px;align-items:center;padding:4px 10px;border-radius:9px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);font-size:12px;color:var(--tx1);text-decoration:none">'+g+per+'</a>';
    }).join('');
    const careerTxt=career.map(c=>{const g=c.group||c;return g+(c.role?('，'+c.role):'')+(c.period?('（'+c.period+'）'):'')+(c.note?('：'+c.note):'');}).join('；');
    const _cM=x=>String(x||'').toLowerCase().replace(/\s+/g,'');
    const _meK=[_cM(m.en),_cM(m.zh),_cM(m.cn)].filter(Boolean);
    const _fmo=(FORMER[gk]||[]).find(f=>[_cM(f.n),_cM(f.zh)].some(v=>v&&_meK.indexOf(v)>=0))||null;

    const shares=shareGroup(m.group,m.gkey);
    const titles=[disp,m.en,m.zh,mi['原文艺名']].map(shareKey).filter(Boolean);
    const profile=preProfile||shares?.r.find(p=>p.slice(1).some(n=>n&&titles.includes(shareKey(n))));
    const sourcedRole=window.KPRoleEvidence?.get(profile?.[0]);
    const oldRole=(mi['队内职务']||x.pos||'');
    if(verifiedId||allowed.length)add('rank-evidence','个人榜位与榜期',archiveRankView(soloRankEntries,{match:soloRankMatch,single:false}));
    add('gstat','团体今日成绩','<div class="dstats"><div>团体在榜曲目<b>'+gsongs.length+'</b></div><div>最好名次<b>'+(gbest?'#'+gbest:'—')+'</b></div>'
      +'<div>MV 累计<b>'+fN(gmvs.reduce((a,v)=>a+(+v.total||0),0))+'</b></div></div>'
      +'<div class="rgrid" style="margin-top:12px">'+S.tabs.map(t=>{
        const rs=gsongs.map(s=>s.rk[t.id]).filter(Boolean);
        return '<div class="rc'+(rs.length?'':' na')+'"><em>'+t.name+'</em><b style="color:'+t.color+'">'+(rs.length?'#'+Math.min(...rs):'—')+'</b></div>';
      }).join('')+'</div>');

    if(gsongs.length){
      add('gwork','团体在榜作品','<div class="songs">'+gsongs.slice(0,12).map(s=>{
        const chips=S.tabs.filter(t=>s.rk[t.id]).map(t=>'<i style="--c:'+t.color+'">'+(SHORT[t.id]||t.name)+' '+s.rk[t.id]+dchg(s.dl[t.id])+'</i>').join('');
        return '<div class="song" data-t="'+esc(s.title)+'" data-a="'+esc(s.artist)+'"><span class="st">'+esc(s.title)+'</span><span class="sr">'+chips+'</span><span class="sx">›</span></div>';
      }).join('')+'</div>');
    }

    if(soloSongs.length || soloSp || soloName){
      let _sh='';
      if(soloSongs.length){
        _sh+='<div class="songs">'+soloSongs.slice(0,10).map(s=>{
          const chips=S.tabs.filter(t=>s.rk[t.id]).map(t=>'<i style="--c:'+t.color+'">'+(SHORT[t.id]||t.name)+' '+s.rk[t.id]+dchg(s.dl[t.id])+'</i>').join('');
          return '<div class="song" data-t="'+esc(s.title)+'" data-a="'+esc(s.artist)+'"><span class="st">'+esc(s.title)+'</span><span class="sr">'+chips+'</span><span class="sx">›</span></div>';
        }).join('')+'</div>';
      } else {
        _sh+='<p class="wnote" style="margin-top:0">个人作品今日未进入七榜。</p>';
      }
      if(soloSp){
        const _aw=(soloSp.aw||[]).slice(0,6).map(x=>'<li>'+esc(x)+'</li>').join('');
        const _al=(soloSp.al||[]).slice(0,8).map(a=>'<li>'+esc(a[0])+' · '+esc(a[2]||'')+'</li>').join('');
        if(_aw||_al){
          _sh+='<div class="wgrid" style="margin-top:12px">'
            +(_aw?'<div class="winfobox"><div class="ih">个人获奖</div><ul class="soloUl">'+_aw+'</ul></div>':'')
            +(_al?'<div class="winfobox"><div class="ih">个人作品</div><ul class="soloUl">'+_al+'</ul></div>':'')+'</div>';
        }
        if(soloSp.co) _sh+='<p class="wnote">个人所属：'+esc(soloSp.co)+(soloSp.deb?' · '+esc(soloSp.deb)+' 出道':'')+'</p>';
      }
      add('solo','个人活动与作品',_sh);
    }

    if(mbk.lead){
      const segs=window.KPArtistLabels.sections(mbk.lead);
      const extra=[['身高','身高'],['体重','体重'],['血型','血型'],['星座','星座'],['毕业院校','毕业院校'],['职业','职业'],['音乐类型','音乐流派'],['主要成就','主要成就'],['所获奖项','所获奖项'],['别名','别名'],['昵称','昵称'],['民族','民族'],['粉丝名称','粉丝名称'],['特长','特长'],['唱片公司','唱片公司']];
      const shown=new Set(['艺名','本名','外文名','出生日期','国籍','出生地','经纪公司','所属组合','限定组合','正式组合','队内职务','代表作品']);
      const restRows=Object.keys(mi).filter(k=>!shown.has(k)).map(k=>{const lab=(extra.find(e=>e[0]===k)||[k,k])[1];return '<div class="ir"><b>'+esc(lab)+'</b><span>'+esc(mi[k])+'</span></div>';}).join('');
      add('bio','百科档案（'+esc(mbk.src||'百度百科')+'）',
        '<div class="wbio">'+segs.map(({label,body})=>
          '<p>'+(label?'<b>'+esc(label)+'：</b>':'')+esc(body)+'</p>').join('')+'</div>'
        +(restRows?'<div class="wgrid" style="margin-top:10px"><div class="winfobox"><div class="ih">补充资料</div>'+restRows+'</div></div>':'')
        +'<p class="wnote">以上文字与字段摘自'+esc(mbk.src||'百度百科')+'「'+esc(mbk.title||'')+'」词条，仅作资料引用；榜单成绩为本站当日快照。</p>');
    }

    const _nvr=nvRows(m.name||mi['本名']||disp,[]);
    if(_nvr) add('nv','NAVER 人物信息（原文）','<div class="wgrid"><div class="winfobox"><div class="ih">NAVER 인물정보</div>'+_nvr+'</div></div>'
      +'<p class="wnote">字段取自 NAVER 搜索人物卡（韩文原值，人名与作品名不翻译），用于与百度百科交叉核对同名艺人。若「소속그룹／所属团体」与本站归属不一致，以 NAVER 现所属为准，可能为已退团或转会，本站不擅自改写原词条归属。</p>');

    if(!mbk.lead&&gbio&&gbio.txt){
      add('gctx','所属团体概况','<div class="wbio"><p>'+esc(gbio.txt)+'</p></div>'
        +'<p class="wnote">该成员暂无独立的百度百科词条可引用，此处给出所属团体的公开资料；成员个人档案待补。</p>');
    }

    if(others.length){
      add('mates','同团其他成员（'+others.length+' 人）','<div class="mlist mflex">'+others.map(o=>{
        const od=dispMemName(o), ozh=o.zh||o.cn||'', pos=memPOS(o);
        const sub=(ozh&&od!==ozh)?'<s>'+esc(ozh)+'</s>':'';
        return '<span class="mchip" data-member="'+esc(o.id)+'"><b>'+esc(od)+'</b>'+sub+(pos?'<u>'+esc(pos.split(' · ')[0])+'</u>':'')+'</span>';
      }).join('')+'</div>');
    }

    const nb=newsBox(m.zh||m.en,null,5); const nb2=!nb?newsBox(m.group,null,4):'';
    if(nb||nb2) add('news','相关新闻（页内直达）',nb||nb2);

    const rel=['<a data-artist="'+esc(m.group)+'">所属团体 '+esc(prettyName(m.group))+' →</a>'];
    /* 个人身份已在「个人活动与作品」里合并，不再另开页面，也不再放返回自身的链接 */
    if(others.length) rel.push('<button data-gomember="'+esc(m.group)+'">回团体成员表 →</button>');
    if(gmvs.length) rel.push('<button data-gomv="'+esc(m.group)+'">团体 MV 排行 →</button>');
    if(S.matrix&&S.matrix.some(mx=>artistKey(mx.name)===gk)) rel.push('<button data-gofocus="'+esc(m.group)+'">单团聚焦 →</button>');
    add('rel','关联入口','<div class="wrel">'+rel.join('')+'</div>'
      +'<div class="lgs" style="margin-top:10px">'+lgRow(prettyName(m.group)+' '+disp)+'</div>');

    return '<h1 class="wtitle"'+(shared?' data-member-id="'+esc(shared.id)+'"':'')+'>'+esc(disp)+(!shared&&(m.zh||m.cn)&&m.en&&shareKey(disp)!==shareKey(m.en)?'<em>'+esc(m.en)+'</em>':'')+'</h1>'
      +'<div class="wmeta">'+esc(_fmo?'前成员（'+(_fmo.to||'')+' 退团）':(gp&&gp.type?gp.type+' 成员':'团体成员'))+' · '+esc(shared?.group||prettyName(m.group))+(sourcedRole?' · '+esc(sourcedRole.position):'')+'</div>'
      +'<div class="wlead">'+(!shared&&mbk.lead
          ? esc(String(mbk.lead).split('。')[0])+'。'+' 下方为该成员的百科档案与所属团体当日打榜表现。'
          : esc(disp)+' 是 '+esc(prettyName(m.group))+' 的成员'+'。本页汇集个人档案、团体当日打榜表现与同团跳转；团体成绩按团体口径统计，个人作品单独标注。')
          +(career.length?'<div class="wlead" style="margin-top:6px;color:var(--tx2)"><b>演艺履历：</b>'+esc(careerTxt)+'</div>':'')+'</div>'
      +'<nav class="wtoc">'+TOC.join('')+'</nav>'
      +'<div class="wgrid"><div class="winfobox"><div class="ih">基本资料</div>'
      +ir('类型',_fmo?'团体前成员':'团体成员')
      +ir('艺名',esc(shared?.stage||(mbk.name_verified?disp:(m.en||''))))
      +ir('中文名',mbk.name_verified?'':(m.zh?esc(m.zh):(x.zh?esc(x.zh):''))).replace('data-kp-name-optional','data-kp-name-optional data-kp-member-locale=+esc(shared?.id||)+')
      +ir('本名',mi['本名']?esc(mi['本名']):esc(mi['本名备注']||((String(mi['职业']||'')+String(mbk.lead||'')+String(m.lead||'')).indexOf('虚拟')>=0?'虚拟偶像 · 无公开本名':'暂无可靠公开来源')))
      +ir('外文名',mi['外文名']?esc(mbk.name_verified||!(/[A-Za-z]/.test(mi['外文名'])&&/[\u3040-\u9fff\uac00-\ud7af]/u.test(mi['外文名']))?mi['外文名']:'旧记录混写，未核对'):'')
      +ir('生日',shared?esc(shared.birthday||'暂未核实'):(mi['出生日期']||x.b)?esc(mi['出生日期']||x.b)+' · 旧档案待复核':'')
      +ir('国籍',(mi['国籍']||x.nat)?esc(mi['国籍']||x.nat):'')
      +ir('出生地',mi['出生地']?esc(mi['出生地']):'')
      +(shared?.public_skill?ir('官网列出的特长',esc(shared.public_skill)):'')
      +(shared?.native?ir('原文艺名',esc(shared.native)):'')
      +(shared?.source?ir('资料来源','<a href="'+esc(shared.source)+'" target="_blank" rel="noopener noreferrer">'+esc(shared.publisher||'查看原始出处')+'</a>'):'')
      +(kpSoloWork(shared?.id)?ir('个人署名作品',kpSoloWork(shared.id)):'')
      +ir('队内担当',sourcedRole?roleRef(sourcedRole):oldRole?esc(oldRole)+' · 旧档案待复核':'公开资料暂未收录；不等于没有分工')
      +ir('经纪公司',mi['经纪公司']?esc(mi['经纪公司']):'')
      +ir('出道',mi['出道时间']?esc(mi['出道时间']):'')
      +ir('代表作品',mi['代表作品']?esc(mi['代表作品']):'')
      +ir('所属团体','<a data-artist="'+esc(m.group)+'" style="color:#ff9cba;text-decoration:none">'+esc(prettyName(m.group))+'</a>')
      +(career.length?ir('旧资料所载团体（待核）',careerChips):'')
      +ir('团体粉丝名',gbio&&gbio.fan?esc(gbio.fan):'')
      +ir('团体出道',gp&&gp.deb?esc(gp.deb):'')
      +ir('团体今日最好',gbest?'#'+gbest:'')
      +'</div></div>'+SEC.join('')+(identity?.panel(verifiedId)||'')
      +'<p class="wnote">队内担当标明具体出处；旧档案记载与正式来源分开显示。团体成绩为 '+esc(S.date)+' 当日七榜快照。</p>';
  }

/* ---------- 曲目档案：查找 + 走势图 ---------- */
  function _saMain(a){ return _skey(String(a||'').split(/\s*(?:,|&|\bfeat\b|\bwith\b)\s*/i)[0]); }
  function songRec(title,artist){
    const cand=[_skey(canonTitle(title)),_skey(title)];
    let ks=[];
    for(const c of cand){ if(c&&SONGSI.has(c)){ ks=SONGSI.get(c); break; } }
    if(!ks.length) return null;
    const ak=_saMain(artist);
    if(!ak)return null;
    const hits=ks.filter(k=>SONGS[k]&&k.split('@')[1]===ak);
    // A title alone cannot establish the performer, including covers and live versions.
    return hits.length===1?SONGS[hits[0]]:null;
  }
  function songPts(rec, pl){
    const pi=(SONGSMETA.plats||[]).indexOf(pl), day={};
    (rec&&rec.h||[]).forEach(h=>{
      if(h[1]!==pi) return;
      if(String((SONGSMETA.dates||[])[h[0]]||'')>String(S.date||'9999')) return;
      const i=h[0]; day[i]=Math.min(day[i]==null?999:day[i],h[2]);
    });
    return Object.keys(day).map(Number).sort((x,y)=>x-y).map(i=>[(SONGSMETA.dates||[])[i],day[i]]);
  }
/* ---------- 曲目页 ---------- */
  function songView(title,artist,selection=null){
    const rows=[], CK=canonTitle(title);
    const workCredit=window.KPTrackCredits?.find(title,artist);
    const exactTab=selection&&S.tabs.find(t=>t.id===selection.boardId);
    const selected=exactTab&&exactTab.rows.find(r=>r.rank===Number(selection.rank)&&NM(r.title)===NM(title)&&NM(r.artist)===NM(artist));
    const selectedAmbiguous=!!selected&&exactTab.rows.filter(r=>NM(r.title)===NM(title)&&NM(r.artist)===NM(artist)).length>1;
    const versioned=t=>/[（(][^）)]*(?:\b(?:remix|remaster(?:ed)?|live|acoustic|instrumental|cover|version|ver\.|edit|mix|demo|sped|slowed)\b|리믹스|라이브|어쿠스틱|混音|现场|重制|翻唱)[^）)]*[）)]/iu.test(t);
    const fullTitle=t=>String(t||'').normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ');
    let showTitle=title;
    S.tabs.forEach(t=>{
      const matching=t.rows.filter(r=>{
        if(canonTitle(r.title)!==CK)return false;
        if((versioned(title)||versioned(r.title))&&fullTitle(title)!==fullTitle(r.title))return false;
        if(workCredit)return window.KPTrackCredits.find(r.title,r.artist)?.id===workCredit.id;
        return homeRankSameIdentity(r.artist,artist);
      });
      // The selected platform/position is authoritative even where two rows share a credit.
      const hit=selected&&t===exactTab?selected:(!selectedAmbiguous&&matching.length===1?matching[0]:null);
      if(!hit)return;
      const label=t.weeklyReference?'官方歌曲周榜':t.provisionalActual?'暂定实际 · 参考快照':t.referenceOnly?'参考快照':'本期已核';
      rows.push({id:t.id,name:t.name,color:t.color,rank:hit.rank,d:t.weeklyReference?null:moveVal(hit,t),credit:hit.artist,label,period:t.sub||'',weeklyReference:!!t.weeklyReference,lastWeek:hit.lastWeek,weeks:hit.weeks,views:hit.views,digitalIndex:hit.digitalIndex});
      if(!selected&&hit.title&&/[\uac00-\ud7a3]/.test(hit.title))showTitle=hit.title;
    });
    title=showTitle;
    const songEntries=rows.map(r=>{const t=S.tabs.find(t=>t.id===r.id);return {t,r:t.rows.find(x=>x.rank===r.rank)};}).filter(x=>x.r);
    const songRankMatch=(r,t,id,date)=>{
      const e=songEntries.find(x=>x.t.id===id);
      if(date===S.date)return !!e&&e.r.rank===r.rank&&!!e.r;
      if(selectedAmbiguous)return false;
      if(e?.r.videoId&&r.videoId)return e.r.videoId===r.videoId;
      if(e?.r.platform_track_id&&r.platform_track_id)return String(e.r.platform_track_id)===String(r.platform_track_id);
      if(canonTitle(r.title)!==CK)return false;
      if((versioned(title)||versioned(r.title))&&fullTitle(title)!==fullTitle(r.title))return false;
      if(workCredit)return window.KPTrackCredits.find(r.title,r.artist)?.id===workCredit.id;
      return homeRankSameIdentity(r.artist,artist);
    };
    const best=rows.length?Math.min(...rows.map(r=>r.rank)):null;
    const avg=rows.length?(rows.reduce((a,r)=>a+r.rank,0)/rows.length):0;
    const mv=selectedAmbiguous||versioned(title)?null:mvOf(title,artist);
    const mvIdx=mv?((S.yt||[]).indexOf(mv)+1):0;
    const ups=rows.filter(r=>typeof r.d==='number'&&r.d>0).length;
    const dns=rows.filter(r=>typeof r.d==='number'&&r.d<0).length;
    const eqs=rows.filter(r=>typeof r.d==='number'&&r.d===0).length;
    const TOC=[],SEC=[];let idx=0;
    const add=(sid,label,html)=>{idx++;TOC.push('<a data-toc="w-'+sid+'">'+label+'</a>');SEC.push('<section class="wsec" id="w-'+sid+'"><h3><i>'+idx+'</i>'+label+'</h3>'+html+'</section>');};

    const note='《'+title+'》有 '+rows.length+' 个已收录榜源的位次记录'+(best?'，最高位次 #'+best:'')+'。'
      +(selected?'当前查看 '+exactTab.name+' #'+selected.rank+'；':'')
      +(selectedAmbiguous?'该平台有同名同署名的多个榜位，版本未确认，暂不跨平台合并。':'')
      +(rows.some(r=>r.weeklyReference)?'官方周榜单独标注，不作为日榜涨跌。':'')
      +((ups+dns+eqs)>0?'已核日榜变化：'+ups+' 升、'+dns+' 降、'+eqs+' 持平。':'')
      +(mv?'MV 累计 '+fN(mv.total||0)+' 次播放，单日 '+fN(mv.last||0)+' 次。':'');

    add('stat','已收录榜源表现','<div class="dstats"><div>最高位次（含参考）<b>'+(best?'#'+best:'—')+'</b></div><div>有位次记录<b>'+rows.length+'/'+S.tabs.filter(t=>t.rows.length).length+'</b></div>'
      +'<div>平均位次<b>'+avg.toFixed(1)+'</b></div><div>MV 累计<b>'+(mv?fN(mv.total||0):'—')+'</b></div></div>'
      +'<p class="wnote">同平台同周期对比；周榜及参考位次单独标示。多个同名候选无法区分时不强行归并；缺失显示「—」。</p>');

    const REC=selectedAmbiguous||versioned(title)?null:songRec(title,artist);
    if(REC){
      const _lim=String(S.date||'9999'), DTS=(SONGSMETA.dates||[]), PLS=(SONGSMETA.plats||[]);
      const hs=(REC.h||[]).filter(h=>String(DTS[h[0]]||'')<=_lim);
      const pk={}, daySet=new Set();
      hs.forEach(h=>{daySet.add(h[0]);const pl=PLS[h[1]];if(pl)pk[pl]=Math.min(pk[pl]==null?999:pk[pl],h[2]);});
      const dA=daySet.size;
      const bA=Object.keys(pk).length?Math.min.apply(null,Object.values(pk)):null;
      const di=[...daySet];
      const lo=di.length?DTS[Math.min.apply(null,di)]:'', hi=di.length?DTS[Math.max.apply(null,di)]:'';
      const plKeys=Object.keys(pk).sort((x,y)=>pk[x]-pk[y]);
      const plRows=plKeys.map(pl=>'<div class="rc"><em>'+esc(_plzh(pl))+'</em><b style="color:#c9b8ff">#'+pk[pl]+'</b></div>').join('');
      add('arch','曲目档案（历史在榜）',
        '<div class="dstats"><div>在榜天数<b>'+dA+'</b></div><div>最高位次<b>'+(bA?'#'+bA:'—')+'</b></div>'
        +'<div>覆盖平台<b>'+plKeys.length+'</b></div><div>在榜区间<b>'+String(lo).slice(5)+' → '+String(hi).slice(5)+'</b></div></div>'
        +'<div>'
        +tBlock('s'+String(REC.t).replace(/[^0-9a-zA-Z\uac00-\ud7a3]/g,'').slice(0,8)+'x'+String(REC.ar&&REC.ar[0]||'').replace(/[^0-9a-zA-Z\uac00-\ud7a3]/g,'').slice(0,4),plKeys,pl=>songPts(REC,pl),'melon')+'</div>'
        +'<div class="rgrid">'+plRows+'</div>'
        +'<p class="wnote">曲目档案按曲名与主署名归并，仅取不晚于本页快照日（'+_lim+'）的 '+dA+' 天；同一平台同日多条只取最好名次，不跨平台混合。</p>');
    }

    if(songEntries.length||REC)add('board','各榜位次与榜期',archiveRankView(songEntries,{match:songRankMatch,single:true}));

    if(mv){
      const d=(mv.vals||[]).slice(-20);
      add('mv','MV 单日播放走势','<div class="mvs" style="margin:4px 0 6px">'+(d.length>1?spark(d,'#ff8fb8'):'')+'</div>'
        +'<div class="dstats"><div>单日<b>'+fN(mv.last||0)+'</b></div><div>累计<b>'+fN(mv.total||0)+'</b></div>'
        +'<div>单日峰值<b>'+fN(Math.max.apply(null,d.length?d:[0]))+'</b></div><div>MV 榜第<b>#'+mvIdx+'</b></div></div>'
        +'<div class="wrel" style="margin-top:10px"><button data-gomv="'+esc(mv.group||artist)+'">在 MV 榜定位 →</button></div>');
    }

    const nb=newsBox(artist,title,5);
    if(nb) add('news','相关新闻（页内直达）',nb);

    const others=[...songMapOf(artist).values()].filter(s=>canonTitle(s.title)!==canonTitle(title))
      .sort((a,b)=>Math.min(...Object.values(a.rk))-Math.min(...Object.values(b.rk)));
    if(others.length){
      add('more','同艺人在榜其他曲','<div class="songs">'+others.slice(0,8).map(s=>
        '<div class="song" data-t="'+esc(s.title)+'" data-a="'+esc(s.artist)+'"><span class="st">'+esc(s.title)+'</span>'
        +'<span class="sr">'+Object.keys(s.rk).length+' 榜 · 最好 #'+Math.min(...Object.values(s.rk))+'</span><span class="sx">›</span></div>').join('')+'</div>');
    }

    add('plat','平台播放与直达','<div class="lgs">'+lgRow(title+' '+artist)+'</div>');

    const recordingMeta=workCredit
      ? '<div class="wmeta kp-work-credit"><b>发行联合署名：</b> <a href="#" data-artist="A2O">A2O</a>（音乐企划） × <a href="#" data-artist="A2O LITE">A2O LITE</a>（团体）'
        +'<br><small>下方各榜位次保留平台原始署名。发行来源：'+workCredit.sources.map(q=>'<a href="'+esc(q.url)+'" target="_blank" rel="noopener noreferrer">'+esc(q.name)+'</a>').join(' · ')+'</small></div>'
      : '<div class="wmeta">榜单署名：'+creditsOf(artist).map(c=>'<a href="#" data-artist="'+esc(c)+'">'+esc(c)+'</a>').join(' · ')+'</div>';
    return '<h1 class="wtitle">'+esc(title)+'</h1>'+recordingMeta
      +'<div class="wlead">'+esc(note)+'</div>'
      +'<nav class="wtoc">'+TOC.join('')+'</nav>'
      +'<div class="wrel" style="margin-top:14px"><a data-artist="'+esc(artist)+'">艺人介绍页 →</a>'
      +'<button '+(selected?'data-jump="'+esc(exactTab.id)+'" data-rank="'+selected.rank+'"':'data-goboard="'+esc(title)+'"')+'>在分榜里定位这首歌 →</button></div>'
      +SEC.join('')
      +'<p class="wnote">曲目页数据来自 '+esc(S.date)+' 当日各平台榜单与 MV 单视频页；未取得可靠来源的专辑、制作信息不填写。</p>';
  }
  function newsHitsFor(title,artist){
    const al=aliasesOf(artist), tq=nm(title).replace(/\s+/g,' ');
    const out=[];
    document.querySelectorAll('#news .news').forEach(el=>{
      const s=el.textContent.toLowerCase().replace(/\s+/g,' ');
      if((tq.length>2&&s.includes(tq))||al.some(k=>s.includes(k))) out.push(el);
    });
    return out;
  }
  function newsHits(name){
    const al=aliasesOf(name), out=[];
    document.querySelectorAll('#news .news').forEach(el=>{
      const s=el.textContent.toLowerCase();
      if(al.some(k=>s.includes(k))) out.push(el);
    });
    return out;
  }
  function mvHits(name){
    const al=new Set(aliasesOf(name));
    return (S.yt||[]).filter(v=>al.has(artistKey(v.group))||al.has(NM(v.group)));
  }
  function jumpNews(name,title){
    const hits=title?newsHitsFor(title,name):newsHits(name);
    document.querySelectorAll('#news .news').forEach(el=>el.classList.remove('hit','dim'));
    const f=document.getElementById('newsFilter');
    hits.forEach(el=>el.classList.add('hit'));
    document.querySelectorAll('#news .news').forEach(el=>{ if(!hits.includes(el)) el.classList.add('dim'); });
    if(f){ f.classList.add('on');
      f.innerHTML = hits.length
        ? `<span>已筛出「${esc(name)}」相关新闻 ${hits.length} 条</span><button data-nfclear>清除筛选</button>`
        : `<span>「${esc(name)}」今日暂无直达新闻</span><button data-nfclear>关闭</button>`; }
    close();
    const target=hits[0]||document.getElementById('news');
    target.closest('section.reveal')?.classList.add('in');
    setTimeout(()=>{
      const y=target.getBoundingClientRect().top+window.scrollY-88;
      window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
    },120);
  }
  function jumpMV(name,title){
    const al=new Set(aliasesOf(name));
    const q=title?nm(title).replace(/[^\w\uac00-\ud7a3 ]/g,' ').trim():'';
    document.querySelectorAll('.mvtbl tr.flash,.mvcard.flash').forEach(x=>x.classList.remove('flash'));
    let rows=[...document.querySelectorAll('#ytMaster tr[data-mvid]')].filter(r=>al.has(r.dataset.mvid));
    let cards=[...document.querySelectorAll('#ytMaster .mvcard[data-mvid]')].filter(r=>al.has(r.dataset.mvid));
    if(q){
      const hit=rows.filter(r=>(r.dataset.mvt||'').includes(q));
      if(hit.length){ rows=hit; cards=cards.filter(c=>(c.dataset.mvt||'').includes(q)); }
    }
    rows.forEach(r=>r.classList.add('flash')); cards.forEach(r=>r.classList.add('flash'));
    close();
    const target=rows[0]||cards[0]||document.getElementById('yt');
    target.closest('section.reveal')?.classList.add('in');
    setTimeout(()=>{
      const y=target.getBoundingClientRect().top+window.scrollY-96;
      window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
    },120);
  }

  // 入口：榜单里的曲名 / 艺人名
  document.addEventListener('click',e=>{
    const el=e.target.closest('.brow .t,.brow .a');
    if(!el) return;
    const row=el.closest('.brow'); if(!row) return;
    e.preventDefault(); e.stopPropagation();
    const r=(window.findRow&&findRow(row.dataset.k,row.dataset.board,row.dataset.rank))||null;
    if(!r) return;
    if(el.classList.contains('a')) window.__openHomeArtist(r.artist);
    else openSongArchive(r.title,r.artist,{boardId:row.dataset.board,rank:r.rank});
  },true);

  pane.addEventListener('click',e=>{
    const direct=e.target.closest('a[data-member-route]');
    if(!direct||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();e.stopImmediatePropagation();
    window.__openMemberRoute?.(direct.dataset.memberRoute,true);
  },true);
  pane.addEventListener('click',e=>{
    if(e.target.closest('#dpClose')){ close(); return; }
    if(e.target.closest('#dpBack')){ back(); return; }
    const jm=e.target.closest('[data-jump]');
    if(jm){
      const id=jm.dataset.jump, rk=+jm.dataset.rank;
      close();
      const idx=S.tabs.findIndex(x=>x.id===id);
      if(idx>=0){
        if(!jumpToExactBoardRow(id,rk))return;
        setTimeout(()=>{
          const row=[...document.querySelectorAll('.brow')].find(x=>x.dataset.board===id&&Number(x.dataset.rank)===rk);
          if(!row) return;
          const y=row.getBoundingClientRect().top+window.scrollY-Math.min(window.innerHeight*0.38,300);
          window.scrollTo({top:Math.max(0,y),behavior:'smooth'});
          row.classList.add('flash'); setTimeout(()=>row.classList.remove('flash'),1200);
          setTimeout(()=>{const b=row.getBoundingClientRect();
            if(b.top<60||b.bottom>window.innerHeight-60) row.scrollIntoView({block:'center'});},760);
        },90);
      }
      return;
    }
    const gn=e.target.closest('[data-gonews]');
    if(gn){ jumpNews(gn.dataset.gonews, gn.dataset.gotitle); return; }
    const gm=e.target.closest('[data-gomv]');
    if(gm){ jumpMV(gm.dataset.gomv, gm.dataset.gomvt); return; }
    const gf=e.target.closest('[data-gofocus]');
    if(gf){ jumpFocus(gf.dataset.gofocus); return; }
    const gb=e.target.closest('[data-goboard]');
    if(gb){ jumpBoardSearch(gb.dataset.goboard); return; }
    const mchip=e.target.closest('[data-member]');
    if(mchip){ const m=MEMM.get(mchip.dataset.member); push(memberView(mchip.dataset.member),`成员 · ${(m&&(m.cn||m.zh||m.en))||''}`); return; }
    const gmem=e.target.closest('[data-gomember]');
    if(gmem){ BODY.querySelector('#w-mem')?.scrollIntoView({block:'start',behavior:'smooth'}); return; }
    const fh=e.target.closest('[data-fold]');
    if(fh){ const sec=fh.closest('.wsec'); if(sec){ sec.classList.toggle('open'); } return; }
    const toc=e.target.closest('[data-toc]');
    if(toc){ const sec=BODY.querySelector('#'+toc.dataset.toc);
      if(sec){ if(sec.classList.contains('fold')) sec.classList.add('open');
        setTimeout(()=>{ const bar=BODY.querySelector('.wtoc'); const off=(bar?bar.getBoundingClientRect().height:0)+14;
          const top=sec.getBoundingClientRect().top-BODY.getBoundingClientRect().top+BODY.scrollTop-off;
          BODY.scrollTo({top:Math.max(0,top),behavior:'smooth'}); },120); }
      return; }
    const gni=e.target.closest('[data-gni]');
    if(gni){ jumpNewsEl(gni.dataset.gni); return; }
    const wsl=e.target.closest('.wsl[data-t]');
    if(wsl){ openSongArchive(wsl.dataset.t,wsl.dataset.a,wsl.dataset.board?{boardId:wsl.dataset.board,rank:Number(wsl.dataset.rank)}:null,true); return; }
    const artist=e.target.closest('[data-artist]');
    if(artist){ e.preventDefault(); window.openArtist(artist.dataset.artist); return; }
    const song=e.target.closest('.song[data-t]');
    if(song){ openSongArchive(song.dataset.t,song.dataset.a,song.dataset.board?{boardId:song.dataset.board,rank:Number(song.dataset.rank)}:null,true); return; }
  });
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-nfclear]')){
      document.querySelectorAll('#news .news').forEach(el=>el.classList.remove('hit','dim'));
      document.getElementById('newsFilter')?.classList.remove('on');
    }
  });
  // 跨榜矩阵 / 矩阵卡片 → 艺人页
  document.addEventListener('click',e=>{
    if(e.target.closest('#dpane')) return;          // 面板内由自身逻辑处理
    const sl=e.target.closest('[data-song]');
    if(sl){ e.preventDefault(); openSongArchive(sl.dataset.song, sl.dataset.sartist); return; }
    let el=e.target.closest('[data-artist]');
    if(!el){
      const card=e.target.closest('#mxCards .mxc'), tr=e.target.closest('#matrix tbody tr');
      el=(card&&card.querySelector('[data-artist]'))||(tr&&tr.querySelector('[data-artist]'))||null;
    }
    if(!el) return;
    e.preventDefault();
    const homeArtist=el.closest('#wrapmain')&&!el.closest('.dbhint');
    if(homeArtist) window.__openHomeArtist(el.dataset.artist);
    else window.openArtist(el.dataset.artist);
  });
  // 秒回榜单 / 聚焦
  function jumpFocus(name){
    let target=null;
    S.matrix.forEach(m=>{ if(!target&&artistKey(m.name)===artistKey(name)) target=m.name; });
    close();
    if(target&&typeof drawFocus==='function') drawFocus(target);
    const el=document.getElementById('focus');
    el?.classList.add('in');
    setTimeout(()=>{ if(el) window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-84,behavior:'smooth'}); },120);
  }
  function jumpBoardSearch(q){
    close();
    const inp=document.getElementById('bq2');
    if(inp){ inp.value=q; bq=q.toLowerCase(); if(typeof renderBoard==='function') renderBoard(curBoard); }
    const el=document.getElementById('boards');
    el?.classList.add('in');
    setTimeout(()=>{ if(el) window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-84,behavior:'smooth'}); },120);
  }
  /* 介绍页数据改为运行时从加密资料库拉取：打开前先补齐，缺失也不阻塞实时榜单 */
  window.__ensureLib=function(){
    if(window.__LIBV) return Promise.resolve(true);
    if(window.__LIBP) return window.__LIBP;
    window.__LIBP=(async()=>{
      let last=null;
      for(let i=0;i<3;i++){
        try{
          const o=await Promise.race([window.KPData.loadArtDB(),
            new Promise((_,rj)=>setTimeout(()=>rj(new Error('资料库加载超时')),20000))]);
          if(!o||!o.data) throw new Error('资料库包为空');
          window.__setLib(o.data); window.__LIBERR=null; return true;
        }catch(e){ last=e; if(i<2) await new Promise(r=>setTimeout(r,900*(i+1))); }
      }
      window.__LIBERR=String((last&&last.message)||last||'加载失败');
      throw last||new Error('资料库加载失败');
    })();
    window.__LIBP.then(()=>{ try{ window.__libPaint&&window.__libPaint(); }catch(e){} })
      .catch(e=>{ window.__LIBERR=String((e&&e.message)||e||'资料库加载失败');
        try{ window.__libPaint&&window.__libPaint(); }catch(_){}});
    window.__LIBP.catch(()=>{window.__LIBP=null;});
    return window.__LIBP;
  };
  const _withLib=fn=>async(...a)=>{ try{ await window.__ensureLib(); }catch(e){ console.warn('资料库加载失败',e); } return fn(...a); };
  /* 清单落后（CDN 还在发旧包）时：先按旧包可用，45 秒后自动换新包重绘一次 */
  window.__libStaleRetry=function(){
    if(!window.__LIBSTALE) return;
    setTimeout(async()=>{
      if(!window.__LIBSTALE) return;
      window.__LIBSTALE=0; window.__LIBV=0; MAN=null; window.__LIBP=null;
      try{ await window.__ensureLib(); }catch(e){}
    },45000);
  };
  // Preserve raw album/platform artist scope. If a credit maps to multiple people,
  // require a selected identity rather than borrowing a first-hit membership.
  const openArtistCredit=_withLib(name=>{
    const value=String(name??'').trim();if(!value)return;
    const parts=creditsOf(value);
    if(parts.length>1)return open(artistView(value),'合作 · '+value);
    try{if(window.__MEMMV!==window.__LIBV&&window.__memSync){window.__memSync();window.__MEMMV=window.__LIBV;}}catch(_){}
    const options=memberCandidates(value), graph=window.KPArtistIdentity;
    if(options.length>1&&graph){
      const choices=options.map(x=>graph.get(x.id)||{id:x.id,stage:x.profile.en||x.profile.disp||x.profile.name||value,native:'',legacy:true,memberships:x.group?[{group:x.group}]:[]});
      return open(graph.chooser(value,choices),'艺人 · '+value);
    }
    const display=/^(?:ILLIT|아일릿(?:\s*[（(]ILLIT[）)])?)$/iu.test(value)?'ILLIT':value;
    return open(artistView(display),'艺人 · '+display);
  });
  window.__openHomeArtist=openArtistCredit;
  window.openArtist=openArtistCredit;
  let archiveSongOpenSerial=0;
  function openSongArchive(title,artist,selection=null,fromArchive=false){
    const seq=String(++archiveSongOpenSerial), crumb='单曲 · '+title;
    (fromArchive?push:open)(songView(title,artist,selection),crumb);
    BODY.dataset.kpSongToken=seq;
    if(!window.__LIBV)Promise.resolve().then(()=>window.__ensureLib?.()).then(ok=>{
      if(!ok||BODY.dataset.kpSongToken!==seq||!pane.classList.contains('on'))return;
      const y=BODY.scrollTop;
      render(songView(title,artist,selection),crumb);BODY.dataset.kpSongToken=seq;BODY.scrollTop=y;
    }).catch(()=>{});
  }
  window.__openSong=openSongArchive;
  window.__openMember=_withLib(id=>{
    try{window.__memSync?.();window.__MEMMV=window.__LIBV;}catch(_){}
    const m=MEMM.get(id)||MEMBK[id];
    const stable=m&&sharedIdentityOf(m,[m.en,m.zh,m.cn,m.name,m.disp],m.group||m.g);
    if(stable&&window.KPArtistIdentity?.get(stable))return window.__openMemberRoute(stable);
    return open(memberView(id),`成员 · ${id.split('@')[0]}`);
  });
  // Bookmarks and list links open the existing artist drawer, not a parallel profile.
  const compactMemberView=p=>{
    const a=window.KPRoleEvidence?.get(p.id);
    const role=a?roleRef(a):(p.role&&p.role_source?esc(p.role)+' · <a href="'+esc(p.role_source)+'" target="_blank" rel="noopener noreferrer">队内担当来源</a>':'公开资料暂未收录；不等于没有分工');
    const row=(label,value)=>'<div class="ir"><b>'+label+'</b><span>'+value+'</span></div>';
    return '<h1 class="wtitle" data-member-id="'+esc(p.id)+'">'+esc(p.stage)+'</h1><div class="wmeta">'+esc(p.group)+'</div>'
      +'<div class="wgrid"><div class="winfobox"><div class="ih">基本资料</div>'
      +row('艺名',esc(p.stage))+row('原文艺名',esc(p.native||'暂未核实'))+row('生日',esc(p.birthday||'暂未核实'))
      +row('队内担当',role)+(p.public_skill?row('官网列出的特长',esc(p.public_skill)):'')
      +row('所属团体','<a data-artist="'+esc(p.group)+'">'+esc(p.group)+'</a>')
      +row('资料来源','<a href="'+esc(p.source)+'" target="_blank" rel="noopener noreferrer">'+esc(p.publisher||'查看原始出处')+'</a>')
      +(kpSoloWork(p.id)?row('个人署名作品',kpSoloWork(p.id)):'')
      +'</div></div>'+(window.KPArtistIdentity?.panel(p.id)||'')
      +'<section class="wsec"><h3>个人榜位与榜期</h3>'+archiveRankView(archiveCollect(r=>window.KPArtistIdentity?.chartOwner(r.title,r.artist)===p.id),{match:r=>window.KPArtistIdentity?.chartOwner(r.title,r.artist)===p.id,single:false})+'</section>';
  };
  window.__openMemberRoute=async(id,fromArtist=false)=>{
    const graph=window.KPArtistIdentity;
    const data=window.KPMemberFacts?.get(id);
    if(!data){
      const p=graph?.get(id);if(!p)return;
      const label=graph.label(p);
      const rankMatch=r=>graph.chartOwner(r.title,r.artist)===id;
      const body='<h1 class="wtitle" data-member-id="'+esc(id)+'">'+esc(label)+'</h1><div class="wmeta">'+esc(graph.line(p))+'</div>'+graph.panel(id)+'<section class="wsec"><h3>个人榜位与榜期</h3>'+archiveRankView(archiveCollect(rankMatch),{match:rankMatch,single:false})+'</section>';
      return (fromArtist?push:open)(body,'成员 · '+label);
    }
    const loading=Promise.resolve().then(()=>window.__ensureLib?.()).catch(()=>null);
    await Promise.race([loading,new Promise(resolve=>setTimeout(resolve,1800))]);
    const richer=()=>{
      try{
        window.__memSync?.();
        const matched=MEML.filter(m=>shareMemberRecord(m)?.[0]===id);
        return matched.length===1?memberView(matched[0].id):'';
      }catch(_){return '';}
    };
    const crumb='成员 · '+data.stage, full=richer();
    (fromArtist?push:open)(full||compactMemberView(data),crumb);
    if(!full)loading.then(()=>{
      if(!pane.classList.contains('on')||BODY.querySelector('.wtitle')?.dataset.memberId!==id)return;
      const html=richer();
      if(html){const y=BODY.scrollTop;render(html,crumb);BODY.scrollTop=y;}
    });
  };
  const linkedParams=new URLSearchParams(location.search);
  const linkedBoard=linkedParams.get('board'),linkedRank=linkedParams.get('rank');
  if(linkedBoard&&/^\d+$/.test(linkedRank||'')){
    const t=S.tabs.find(t=>t.id===linkedBoard),r=t?.rows.find(r=>r.rank===Number(linkedRank));
    if(r){const launch=()=>openSongArchive(r.title,r.artist,{boardId:t.id,rank:r.rank});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',launch,{once:true});else launch();}
  }
  const linkedMember=linkedParams.get('member');
  if(linkedMember&&(window.KPMemberFacts?.get(linkedMember)||window.KPArtistIdentity?.get(linkedMember))){
    const launch=()=>window.__openMemberRoute(linkedMember);
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',launch,{once:true});else launch();
  }
  const linkedArtist=new URLSearchParams(location.search).get('artist');
  if(linkedArtist&&window.KPArtistIdentity?.reviewedGroup(linkedArtist)){
    const launch=()=>window.__openHomeArtist(window.KPArtistIdentity.reviewedGroup(linkedArtist));
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',launch,{once:true});else launch();
  }
  window.__wiki={artistView,memberView,members:()=>MEML.map(m=>m.id),memList:()=>MEML.map(m=>({id:m.id,en:m.en,zh:m.zh,g:m.group})),byName:n=>memberByName(n),candidates:n=>memberCandidates(n).map(x=>x.id),aliasKeys:()=>[..._memAliasMap().keys()]};
  window.__gen={genOf:genOf,genPeers:genPeers,lab:GENG_LAB,m:GENM};
  window.__LIB={BK,PROF,MEML};
  window.__setLib=function(db){
    db=db||{};
    Object.assign(BK,db.bk||{}); Object.assign(NAVER,db.naver||{}); Object.assign(MEMBK,db.membk||{});
    window.__MEMBK=MEMBK;
    Object.assign(PROF,db.prof||{}); Object.assign(EX,db.ex||{}); Object.assign(MEMX,db.memx||{});
    /* 兼容旧密文包：dict 格式专辑行归一为 [日期,类型,曲名,备注]，防止作品年表渲染空白 */
    Object.keys(PROF).forEach(k=>{ const v=PROF[k]; if(!v||!Array.isArray(v.al)) return;
      v.al=v.al.map(a=>a&&typeof a==='object'&&!Array.isArray(a)
        ?[String(a.date||'').replace(/\./g,'-'),a.type||'作品',String(a.title||'').trim(),a.songs||'']:a); });
    try{ window.__memSync&&window.__memSync(db.prof); }catch(e){}
    SONGS=(db.songs&&db.songs.s)||{}; SONGSMETA=(db.songs&&db.songs.meta)||{}; window.__AMBIG=db.ambig||{}; window.__ALIAS=db.alias||{};
    SONGSI.clear();
    Object.keys(SONGS).forEach(k=>{ const _t=_skey((SONGS[k]||{}).t); if(!_t) return;
      if(!SONGSI.has(_t)) SONGSI.set(_t,[]); SONGSI.get(_t).push(k); });
    MCHG_D.items=(db.mchg&&db.mchg.items)||[]; MCHG_D.updated=(db.mchg&&db.mchg.updated)||'';
    if(!BIO_RAW.length&&db.bio) BIO_RAW.push.apply(BIO_RAW,db.bio);
    EXM.clear(); Object.keys(EX).forEach(k=>EXM.set(_exk(k),EX[k]));
    BIO_RAW.forEach(b=>{ const e=_exHit(b); if(e){ if(e.keys2) b.keys=(b.keys||[]).concat(e.keys2); Object.assign(b,e); } });
    BIOM.clear(); BIO_RAW.forEach(b=>{ (b.keys||[]).forEach(k=>BIOM.set(String(k).toLowerCase().trim(),b)); });
    BKM.clear(); CANON.clear();
    const put=(t,v)=>{ const k=_exk(t); if(k&&!BKM.has(k)) BKM.set(k,v); };
    Object.keys(BK).forEach(k=>{ const v=BK[k]; if(!v) return;
      put(k,v); put(v.zh,v); put(v.en,v);
      (v.keys||[]).forEach(x=>{ if(String(x).length>=2) put(x,v); });
      String(v.aka||'').split(/[\/、,，·;；]+/).forEach(x=>{ if(x.length>=2) put(x,v); });
    });
    Object.keys(BK).forEach(k=>{const v=BK[k];if(!v)return;
      let disp=/[A-Za-z]/.test(k)?String(k).trim():(ALIAS[_exk(k)]||'').trim();
      if(!disp){const lat=String(v.en||'').match(/[A-Za-z][A-Za-z0-9 .&'!\-]*/); disp=lat?lat[0].trim():String(v.zh||k).trim();}
      [k,v.zh,v.en].concat(v.keys||[]).forEach(x=>{if(x)CANON.set(_exk(x),disp);});});
    Object.keys(ALIAS||{}).forEach(a=>{const c=CANON.get(_exk(ALIAS[a]));if(c)CANON.set(_exk(a),c);});
    NVI.clear(); Object.keys(NAVER||{}).forEach(k=>{const kk=String(k).toLowerCase().replace(/\s+/g,' ').trim();if(!NVI.has(kk))NVI.set(kk,NAVER[k]);});
    MEMBKM.clear(); MEMBKN.clear();
    Object.keys(MEMBK).forEach(k=>{const v=MEMBK[k];if(!v)return;MEMBKM.set(k.toLowerCase(),v);
      if(v.name){MEMBKM.set((v.name+'@'+v.g).toLowerCase(),v);
        try{MEMBKM.set((v.name+'@'+artistKey(v.g)).toLowerCase(),v);}catch(e){}}
      if(v.name){const nk=String(v.name).toLowerCase();MEMBKN.set(nk,MEMBKN.has(nk)?'*':v);}});
    PROFM.clear(); Object.keys(PROF).forEach(k=>{ const v=PROF[k]; if(v&&Object.keys(v).length){ const e=_exk(k); PROFM.set(e,v); const ns=e.replace(/\s+/g,''); if(ns!==e) PROFM.set(ns,v); } });
    MEML.length=0; MEMM.clear();
    const _addMem=(members,gname)=>{
      if(!members) return;
      if(/一人|虚构|企划/.test(members)) return;
      const gk=_kpg(gname);
      const list=String(members).split(/[、·,，\/]/).map(x=>x.trim()).filter(Boolean);
      if(list.length<2) return;
      list.forEach(tok=>{
        const clean=tok.replace(/（[^）]*）/g,'').trim();
        let en='', zh='';
        const m=clean.match(/^([^\u3400-\u9fff]+?)\s+([\u3400-\u9fff·]+)$/);
        if(m){ en=m[1].trim(); zh=m[2].trim(); }
        else if(/^[\u3400-\u9fff]/.test(clean)){ zh=clean; }
        else { en=clean; }
        if(!en&&!zh) return;
        if(_memDedup(gk,en,zh)) return;
        const rec={id:(zh||en)+'@'+gk, en, zh, cn:(zh||MEMZH[(en||'').toLowerCase()]||''), group:gname, gkey:gk};
        if(MEMM.has(rec.id)) return;
        MEML.push(rec); MEMM.set(rec.id,rec);
      });
    };
    BIO_RAW.forEach(b=>{ if(b.members) _addMem(b.members, String((b.keys&&b.keys[0])||'')); });
    /* 百科有成员名单、但没有 bio 词条的团体（如 A2O LITE）：成员页同样要能打开 */
    Object.keys(BK).forEach(k=>{
      const v=BK[k]; if(!v||!v.members) return;
      const gname=String((v.keys&&v.keys[0])||k);
      let has=false; MEMM.forEach(mm=>{ if(!has&&mm.gkey===artistKey(gname)) has=true; });
      if(!has) _addMem(v.members, gname);
    });
    FORMER=buildFormer(MCHG_D);
    try{ if(window.__buildBase) window.__buildBase(); }catch(e){}
    window.__LIBV=(db&&db.v)||1;
    window.__LIB={BK,PROF,MEML};
    try{ document.dispatchEvent(new CustomEvent('kp:libready',{detail:{v:window.__LIBV}})); }catch(e){}
    try{ window.__libStaleRetry&&window.__libStaleRetry(); }catch(e){}
  };
  mask.addEventListener('click',close);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&pane.classList.contains('on')) close();
  },true);
  const backBtn=BACK;
})();
