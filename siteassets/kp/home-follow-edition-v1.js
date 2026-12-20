
/* ================= 2.0 · 全局搜索 / 我的关注 / 今日时间轴 ================= */
(function(){
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const NEWSIDX = window.KPReport.NEWSIDX;
  window.NEWSIDX=NEWSIDX;
  const KEY='kpulse.follow';
  const readF=()=>{try{return window.KPHomeArtists.distinct(JSON.parse(localStorage.getItem(KEY)||'[]'))}catch(e){return[]}};
  const writeF=a=>{try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}};
  /* ---- 黑名单（不感兴趣）：拉黑后不进专题首页、不在关注/提醒中出现 ---- */
  const BKEY='kpulse.blacklist';
  const readB=()=>{try{return window.KPHomeArtists.distinct(JSON.parse(localStorage.getItem(BKEY)||'[]'))}catch(e){return[]}};
  const writeB=a=>{try{localStorage.setItem(BKEY,JSON.stringify(a))}catch(e){}};
  const inBlack=n=>readB().some(x=>artistKey(x)===artistKey(n));
  /* ---- 手动取消覆盖：用户单独移除某艺人后，团体联动不再把它拉回 ---- */
  const FOF='kpulse.followOverride', BOK='kpulse.blackOverride';
  const readO=k=>{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return[]}};
  const writeO=(k,a)=>{try{localStorage.setItem(k,JSON.stringify(a))}catch(e){}};
  const _gmembers=name=>{ const gk=artistKey(name); const L=(window.__LIB&&window.__LIB.MEML)||[]; return L.filter(m=>m.gkey===gk); };
  const _isGroup=name=>_gmembers(name).length>0;
  function toggleBlack(n){
    const list=readB(), k=artistKey(n), i=list.findIndex(x=>artistKey(x)===k);
    if(i>=0){ list.splice(i,1); writeB(list); if(window.__refreshSchedule) window.__refreshSchedule(); return false; }
    list.push(n);
    /* 主动拉黑：清除该艺人的手动取消覆盖；团体则同步拉黑成员（跳过覆盖项） */
    const ov=readO(BOK); const oi=ov.indexOf(k); if(oi>=0){ ov.splice(oi,1); writeO(BOK,ov); }
    if(_isGroup(n)){
      const skip=new Set(readO(BOK).map(artistKey));
      _gmembers(n).forEach(m=>{ const mk=artistKey(m.id); if(skip.has(mk)) return;
        if(!list.some(x=>artistKey(x)===mk)) list.push(m.id); });
    }
    writeB(list); if(window.__refreshSchedule) window.__refreshSchedule(); return true;
  }
  /* ---- 提醒已读（本地） ---- */
  const NKEY='kpulse.notice.seen';
  const readSeen=()=>{try{return JSON.parse(localStorage.getItem(NKEY)||'[]')}catch(e){return[]}};
  const writeSeen=a=>{try{localStorage.setItem(NKEY,JSON.stringify(a))}catch(e){}};

  /* ---- 索引 ---- */
  const ARTS=new Map(), SONGS=[], keyedSongs=new Map();
  const songText=v=>String(v??'').normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ');
  const verifiedCollab=(title,artist)=>{
    const work=window.KPTrackCredits?.find(title,artist);
    return work&&/[,×&]/.test(artist)?work:null;
  };
  (S.tabs||[]).forEach(t=>{
    (t.rows||[]).forEach(r=>{
      const rk=Number(r.rank)||9999;
      const work=window.KPTrackCredits?.find(r.title,r.artist), collab=verifiedCollab(r.title,r.artist);
      const label=collab?collab.names.join(' × '):(window.KPHomeArtists.known(r.artist)||r.artist);
      const route=collab?collab.names.join(', '):label;
      const ak=artistKey(route);
      let a=ARTS.get(ak);
      if(!a){ a={key:ak,name:label,route,best:rk,charts:new Set(),songs:0}; ARTS.set(ak,a); }
      if(rk<a.best) a.best=rk;
      a.charts.add(t.id);
      a.songs++;
      // Consolidate an attested recording only by its release ID. Otherwise require the same
      // precise title and whole officially registered credit (never fuzzy keys or a similar artist).
      const sk=work?'verified:'+work.id:JSON.stringify([songText(r.title),window.KPHomeArtists.known(r.artist)||r.artist]);
      const old=keyedSongs.get(sk);
      const item={t:r.title,a:work?work.names.join(', '):r.artist,rk,aKey:ak,tab:t.id};
      if(!old){keyedSongs.set(sk,item);SONGS.push(item);}
      else if(rk<old.rk)Object.assign(old,item);
    });
  });

  /* ---- 我的关注 ---- */
  function enableFollowScroll(bar){
    if(!bar)return ()=>{};
    const desktop=matchMedia('(any-hover:hover) and (any-pointer:fine)');
    const css=document.createElement('style');
    css.textContent='@media (any-hover:hover) and (any-pointer:fine){#mine #mineBar[data-follow-scroll]{scrollbar-width:thin;cursor:grab}#mine #mineBar[data-follow-scroll]::-webkit-scrollbar{display:block;height:8px}#mine #mineBar[data-follow-scroll]::-webkit-scrollbar-thumb{background:var(--line);border-radius:6px}#mine #mineBar[data-follow-scroll].is-dragging,#mine #mineBar.is-dragging .mcard{cursor:grabbing;user-select:none}#mine #mineBar[data-follow-scroll]:focus-visible{outline:2px solid var(--cyan);outline-offset:2px}}';
    document.head.append(css);
    const sync=()=>{
      const active=desktop.matches&&bar.scrollWidth>bar.clientWidth+2;
      bar.toggleAttribute('data-follow-scroll',active);
      if(active)bar.tabIndex=0;else bar.removeAttribute('tabindex');
    };
    const heading=bar.closest('#mine')?.querySelector('h2');
    if(heading){heading.id||='kp-follow-heading';bar.setAttribute('role','region');bar.setAttribute('aria-labelledby',heading.id);}
    if(typeof ResizeObserver==='function')new ResizeObserver(sync).observe(bar);
    desktop.addEventListener?.('change',sync);
    let drag=null, blockClick=false;
    bar.addEventListener('pointerdown',e=>{
      blockClick=false;
      if(e.pointerType!=='mouse'||e.button!==0||!bar.hasAttribute('data-follow-scroll')||
        !e.target.closest('.mcard')||e.target.closest('[data-unfollow],button,a,input'))return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:bar.scrollLeft,active:false};
    });
    window.addEventListener('pointermove',e=>{
      if(!drag||e.pointerType!=='mouse'||e.pointerId!==drag.id)return;
      if(!(e.buttons&1)){finish(e);return;}
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!drag.active){
        if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>6){drag=null;return;}
        if(Math.abs(dx)<6)return;
        drag.active=true;bar.classList.add('is-dragging');
        try{bar.setPointerCapture(e.pointerId);}catch(_){}
      }
      e.preventDefault();bar.scrollLeft=drag.left-dx;
    });
    function finish(e){
      if(!drag||(e&&e.pointerId!==drag.id))return;
      blockClick=drag.active;
      drag=null;bar.classList.remove('is-dragging');
    }
    window.addEventListener('pointerup',finish);window.addEventListener('pointercancel',finish);
    window.addEventListener('blur',()=>finish());
    bar.addEventListener('lostpointercapture',finish);
    bar.addEventListener('click',e=>{
      if(!blockClick||e.detail===0)return;
      blockClick=false;e.preventDefault();e.stopImmediatePropagation();
    },true);
    bar.addEventListener('keydown',e=>{
      if(e.target!==bar||!bar.hasAttribute('data-follow-scroll'))return;
      const target={ArrowLeft:bar.scrollLeft-180,ArrowRight:bar.scrollLeft+180,Home:0,End:bar.scrollWidth};
      if(!Object.prototype.hasOwnProperty.call(target,e.key))return;
      e.preventDefault();bar.scrollLeft=target[e.key];
    });
    sync();
    return sync;
  }
  const bar=document.getElementById('mineBar');
  const syncFollowScroll=enableFollowScroll(bar);
  /* 显示名归一：成员命中资料库则取统一外文官方名，团体/未命中保留原名 */
  function _dispFor(n){
    const k=artistKey(n), mb=window.__MEMBK||{};
    for(const id in mb){ const v=mb[id]||{};
      if(artistKey(v.name)===k||artistKey(v.title)===k) return (window.dispMemName?window.dispMemName(null,v):v.name); }
    const L=(window.__LIB&&window.__LIB.MEML)||[];
    for(const m of L){ if(artistKey(m.id)===k||artistKey(m.zh)===k||artistKey(m.en)===k) return (window.dispMemName?window.dispMemName(m):(m.cn||m.zh||m.en)); }
    return n;
  }
  function renderMine(){
    const list=readF();
    if(!list.length){ const _t=(matchMedia('(hover:none)').matches||innerWidth<=720)?'点右下角「搜索」找人，点结果右侧 ☆ 关注':'按 ⌘K / Ctrl+K 搜索后点 ☆ 添加';
      bar.innerHTML='<div class="mempty">还没有关注任何艺人 · '+_t+'</div>'; syncFollowScroll(); renderBlack(); return; }
    bar.innerHTML=list.map(n=>{
      const a=ARTS.get(artistKey(n));
      const best=a?a.best:null, ch=a?a.charts.size:0;
      return `<div class="mcard" data-artist="${esc(n)}">
        <span class="mx" data-unfollow="${esc(n)}" title="取消关注">✕</span>
        <b>${esc(_dispFor(n))}</b><i>${a?ch+' 个榜单在榜':'今日未在榜'}</i>
        <div class="mr">${best?('#'+best):'—'}<small>${best?'今日最佳':'—'}</small></div>
      </div>`;
    }).join('');
    syncFollowScroll();
    renderBlack();
  }
  function renderBlack(){
    const box=document.getElementById('mineBlack'); if(!box) return;
    const list=readB();
    if(!list.length){ box.innerHTML=''; return; }
    box.innerHTML='<span class="bklabel">不感兴趣（已屏蔽专题首页与提醒）：</span>'+list.map(n=>
      `<span class="bkchip">${esc(_dispFor(n))}<span class="bx" data-unblack="${esc(n)}" title="移出黑名单">✕</span></span>`).join('');
  }
  window.__followAPI={
    list:()=>readF(),
    has:n=>readF().some(x=>artistKey(x)===artistKey(n)),
    toggle:n=>{const r=toggleFollow(n); window.__syncFav&&window.__syncFav(); return r;},
    black:()=>readB(),
    hasBlack:inBlack,
    toggleBlack:n=>{const on=toggleBlack(n); window.__syncFav&&window.__syncFav(); return on;}
  };
  function _syncStars(list){
    document.querySelectorAll('#sf .srow').forEach(r=>{
      if(r.dataset.artist) r.querySelector('.star')?.classList.toggle('on', list.some(x=>artistKey(x)===artistKey(r.dataset.artist)));
    });
  }
  function toggleFollow(name){
    const list=readF(), k=artistKey(name);
    const i=list.findIndex(x=>artistKey(x)===k);
    if(i>=0){ list.splice(i,1); writeF(list); renderMine();
      if(window.__refreshSchedule) window.__refreshSchedule(); _syncStars(list); return false; }
    list.push(name);
    /* 主动关注：清除该艺人的手动取消覆盖；团体则同步关注成员（跳过被手动取消的成员） */
    const fo=readO(FOF); const fi=fo.indexOf(k); if(fi>=0){ fo.splice(fi,1); writeO(FOF,fo); }
    if(_isGroup(name)){
      const skip=new Set(readO(FOF).map(artistKey));
      _gmembers(name).forEach(m=>{ const mk=artistKey(m.id); if(skip.has(mk)) return;
        if(!list.some(x=>artistKey(x)===mk)) list.push(m.id); });
    }
    writeF(list); renderMine();
    if(window.__refreshSchedule) window.__refreshSchedule(); _syncStars(list); return true;
  }
  document.addEventListener('click',e=>{
    const un=e.target.closest('[data-unfollow]');
    if(un){ e.stopPropagation(); const nm=un.dataset.unfollow; const on=toggleFollow(nm);
      if(!on && !_isGroup(nm)){ const fo=readO(FOF); const k=artistKey(nm); if(!fo.includes(k)){ fo.push(k); writeO(FOF,fo); } }
      return; }
    const ub=e.target.closest('[data-unblack]');
    if(ub){ e.stopPropagation(); const nm=ub.dataset.unblack; const on=toggleBlack(nm);
      if(!on && !_isGroup(nm)){ const bo=readO(BOK); const k=artistKey(nm); if(!bo.includes(k)){ bo.push(k); writeO(BOK,bo); } }
      renderBlack(); return; }
    const card=e.target.closest('#mineBar .mcard');
    if(card){ window.openArtist(card.dataset.artist); }
  });

  /* ---- 搜索 ---- */
  const fab=document.createElement('div');
  fab.id='sfab'; fab.setAttribute('role','button'); fab.setAttribute('tabindex','0'); fab.setAttribute('aria-label','打开搜索');
  fab.innerHTML='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="8.6" cy="8.6" r="5.4"/><line x1="12.8" y1="12.8" x2="17" y2="17"/></svg><span>搜索</span><kbd>⌘K</kbd>';
  document.body.appendChild(fab);
  const sf=document.createElement('div'); sf.id='sf';
  sf.innerHTML='<div class="sbg" data-sclose></div><div class="spanel"><div class="srow-in"><input id="sInput" placeholder="搜艺人 / 歌曲 / 新闻 / 日程…" autocomplete="off"><button type="button" id="sMic" class="smic" title="长按说话，松开结束（受浏览器语音识别能力限制，支持中·英·韩等常用语种）" aria-label="长按语音输入"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="8" y="2" width="4" height="9" rx="2"/><path d="M4.5 10.5a5.5 5.5 0 0 0 11 0M10 16v2.5"/></svg></button></div><div class="scnt" id="sCnt" aria-live="polite"></div><div class="sres" id="sRes"></div></div>';
  document.body.appendChild(sf);
  const inp=sf.querySelector('#sInput'), res=sf.querySelector('#sRes');
  /* 语音输入：浏览器原生 SpeechRecognition，长按麦克风说话、松开结束；不支持则隐藏。语种跟随系统，中/英/韩等常用语种可识别，方言与小语种准确率以浏览器能力为准 */
  (function(){
    const mic=sf.querySelector('#sMic');
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){ mic.classList.add('hide'); return; }
    let recog=null, recognizing=false, ptrDown=false;
    function start(){
      if(recognizing) return;
      try{
        recog=new SR();
        recog.lang=navigator.language||'zh-CN';
        recog.interimResults=true; recog.maxAlternatives=1;
        recog.onresult=ev=>{
          let txt=''; for(let i=0;i<ev.results.length;i++){ txt+=ev.results[i][0].transcript; }
          inp.value=txt.trim(); build(inp.value);
        };
        recog.onerror=()=>{ recognizing=false; mic.classList.remove('on'); };
        recog.onend=()=>{ recognizing=false; mic.classList.remove('on'); };
        recog.start(); recognizing=true; mic.classList.add('on');
      }catch(e){ mic.classList.add('hide'); }
    }
    function stop(){ if(recognizing){ try{recog.stop();}catch(e){} } recognizing=false; mic.classList.remove('on'); }
    mic.addEventListener('pointerdown',e=>{ e.preventDefault(); ptrDown=true; start(); });
    ['pointerup','pointercancel','pointerleave'].forEach(ev=>mic.addEventListener(ev,()=>{ if(ptrDown){ ptrDown=false; stop(); } }));
    mic.addEventListener('contextmenu',e=>e.preventDefault());
  })();
  let rows=[], cur=-1, ambiguous=false, moved=false, scopedQuery=false;

  const FZ=(h,q)=>window.KPSearch.score(q,h,[],false);
  function hl(txt,q){
    const t=String(txt==null?'':txt), k=String(q||'').trim();
    if(!k) return esc(t);
    const i=t.toLowerCase().indexOf(k.toLowerCase());
    if(i>=0) return esc(t.slice(0,i))+'<mark>'+esc(t.slice(i,i+k.length))+'</mark>'+esc(t.slice(i+k.length));
    for(const tok of k.split(/\s+/).filter(Boolean)){
      const j=t.toLowerCase().indexOf(tok.toLowerCase());
      if(j>=0) return esc(t.slice(0,j))+'<mark>'+esc(t.slice(j,j+tok.length))+'</mark>'+esc(t.slice(j+tok.length));
    }
    return esc(t);
  }
  function build(q){
    q=(q||'').trim();
    let art=[], song=[], news=[];
    const parsed=window.KPSearch.query(q), allow=type=>!parsed.scope||parsed.scope===type;
    scopedQuery=Boolean(q);
    const ident=window.KPArtistIdentity;
    if(q){
      if(allow('artist'))art=[...ARTS.values()].filter(a=>(ident?.choices(a.name).length||0)<2).map(a=>({a,s:Math.max(window.KPSearch.score(parsed,artistAliases(a.name)),(ident?.matchGroups(parsed).find(g=>artistKey(g.name)===a.key)?.entry.kind==='fan'?88:(ident?.matchGroups(parsed).some(g=>artistKey(g.name)===a.key)?100:0)),a.key===artistKey('ENHYPEN')&&/^(符|小符|符人)$/u.test(parsed.key)?43:0)})).filter(x=>x.s>0)
        .sort((x,y)=>y.s-x.s||x.a.best-y.a.best).slice(0,6).map(x=>({...x.a,searchScore:x.s}));
      const seen=new Set();
      if(allow('song'))song=SONGS.map(x=>({x,s:rowScore({title:x.t,artist:x.a},parsed)})).filter(o=>o.s>0&&!seen.has(o.x.t+o.x.a)&&seen.add(o.x.t+o.x.a))
        .sort((x,y)=>y.s-x.s||x.x.rk-y.x.rk).slice(0,8).map(o=>({...o.x,searchScore:o.s}));
      if(allow('news'))news=NEWSIDX.map((n,gi)=>{
        const article=document.getElementById('kp-news-'+gi), headline=article?.querySelector('.nttl')?.textContent||n.t;
        return {n,gi,headline,s:window.KPSearch.score(parsed,[headline,n.t],[n.k,article?.querySelector('.nsum')?.textContent],false)};
      }).filter(o=>o.s>0).sort((x,y)=>y.s-x.s).slice(0,6);
      /* 日程：生日 / 回归 / 出道纪念事件检索（含事件类型关键词） */
      let cal=[];
      if(allow('event')){
        const B=(CALP||{}).bdays||[], DD=(CALP||{}).debuts||[], CB=(CALP||{}).cbs||[], evs=[];
        B.forEach(b=>evs.push({type:'b',id:b.id,name:b.name,label:'生日 · '+(b.g||''),md:b.md}));
        DD.forEach(d=>evs.push({type:'d',name:d.name,label:'出道纪念 · '+(d.co||''),md:d.date}));
        CB.forEach(c=>evs.push({type:'c',name:c.title,label:c.kind||'回归',md:c.date}));
        const types={b:['生日','birthday','생일'],c:['回归','回歸','comeback','컴백'],d:['出道','周年','週年','debut','anniversary','데뷔','기념일']};
        cal=evs.map(e=>{
          const m=e.id?window.KPMemberFacts?.get(e.id):null;
          const names=m?[e.name,...window.KPSearch.memberAliases(m,window.KPDisplayNames?.aliases(m.id))]:[e.name,...(e.type==='d'?artistAliases(e.name):[])];
          return {e,s:window.KPSearch.score(parsed,names,[e.label,e.md,...types[e.type]],false)};
        })
          .filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,6).map(x=>x.e);
      }
      const dbScope=parsed.scope==='artist'||parsed.scope==='member';
      const _dbAll=(allow('artist')||allow('member'))&&window.__dbFuzzy?window.__dbFuzzy(q,dbScope?50:35):[];
      if(parsed.scope==='company'&&parsed.text){
        const url=new URL('artists/organizations.html',document.baseURI);
        url.searchParams.set('q',parsed.text);url.searchParams.set('lang',document.documentElement.lang);
        res.innerHTML='<div class="sgrp">公司与厂牌</div><a class="srow" data-score="100" href="'+esc(url.href)+'"><span class="si">→</span><span class="st"><b>'+esc(parsed.text)+'</b><i>打开公司与厂牌搜索</i></span></a>';
        rows=[...res.querySelectorAll('.srow')];cur=0;ambiguous=false;moved=false;rows[0].classList.add('on');
        sf.querySelector('#sCnt').textContent='';return;
      }
      if(!window.__LIBV&&window.__ensureLib)warmSearchLibrary();
      if(!art.length&&!song.length&&!news.length&&!cal.length&&!_dbAll.length){ const ce0=sf.querySelector('#sCnt'); if(ce0) ce0.textContent='无结果';
      res.innerHTML='<div class="semp">'+(!window.__LIBV&&!warmFailed?'正在读取公开资料…':'没有匹配结果 · 试试艺人英文名、韩文名或少打几个字母')+'</div>'; rows=[]; cur=-1; return; }
      const followed=readF().map(n=>artistKey(n));
      let h='';
      if(art.length){ h+='<div class="sgrp">艺人</div>'+art.map(a=>
        `<div class="srow" data-score="${a.searchScore}" data-artist="${esc(a.route||a.name)}"><span class="si">A</span><span class="st"><b>${hl(a.name,parsed.text)}</b><i>${((a.key===artistKey('ENHYPEN')&&/^(符|小符|符人)$/u.test(parsed.key))||(ident?.matchGroups(parsed).find(g=>artistKey(g.name)===a.key)?.entry.kind==='fan'))?'粉丝简称 · ':a.searchScore<45?'近似名称 · ':''}${a.charts.size} 个榜单 · ${a.songs} 首在榜</i></span><span class="sr">#${a.best}</span><span class="star ${followed.includes(a.key)?'on':''}" data-star="${esc(a.name)}">★</span></div>`).join(''); }
      const dbArt=[], seenMembers=new Set(), seenArtists=new Set(art.map(a=>a.key));
      _dbAll.forEach(x=>{
        if(x.mid){
          const k=String(x.mid); if(seenMembers.has(k))return; seenMembers.add(k);
          dbArt.push({name:x.name,tag:'成员 · '+(x.status||'所属团体待核')+(x.score<45?' · 近似名称':''),mid:k,score:x.score}); return;
        }
        if(x.why==='简介'&&q.length<5)return;
        const key=artistKey(x.name); if(seenArtists.has(key))return; seenArtists.add(key);
        dbArt.push({name:x.name,tag:[x.type,x.status,x.why].filter(Boolean).join(' · '),score:x.score});
      });
      if(dbArt.length){ h+='<div class="sgrp">资料库</div>'+dbArt.sort((a,b)=>b.score-a.score).slice(0,12).map(x=>
        `<div class="srow" data-score="${x.score}"${x.mid?' data-member="'+esc(x.mid)+'"':' data-artist="'+esc(x.name)+'"'}><span class="si">D</span><span class="st"><b>${hl(x.name,parsed.text)}</b><i>${esc(x.tag||'')}</i></span><span class="sr">›</span></div>`).join(''); }
      if(song.length){ h+='<div class="sgrp">歌曲</div>'+song.map(x=>
        `<div class="srow" data-score="${x.searchScore}" data-song2="${esc(x.t)}" data-sa="${esc(x.a)}"><span class="si">♪</span><span class="st"><b>${hl(x.t,parsed.text)}</b><i>${hl(x.a,parsed.text)}</i></span><span class="sr">#${x.rk}</span></div>`).join(''); }
      if(news.length){ h+='<div class="sgrp">新闻</div>'+news.map(o=>{const n=o.n;
        return `<div class="srow" data-news="${o.gi}" data-score="${o.s}"><span class="si">N</span><span class="st"><b>${hl(o.headline,parsed.text)}</b><i>${esc(n.tm)} · ${hl(n.k,parsed.text)}</i></span></div>`;}).join(''); }
      if(cal.length){ h+='<div class="sgrp">日程</div>'+cal.map(e=>
        `<div class="srow" ${e.type==='c'?'data-jump="news"':e.id?'data-member="'+esc(e.id)+'"':'data-artist="'+esc(e.name)+'"'}><span class="si">▦</span><span class="st"><b>${hl(e.name,parsed.text)}</b><i>${hl(e.label,parsed.text)}</i></span><span class="sr">${e.md||''}</span></div>`).join(''); }
      res.innerHTML=h;
      // Exact names first across categories. Keep stable original IDs and separate homonyms.
      const exact=[...res.querySelectorAll('.srow[data-score="100"]')];
      if(exact.length){
        const head=document.createElement('div');
        head.className='sgrp';head.textContent='精确匹配';
        res.prepend(head,...exact);
        for(const group of [...res.querySelectorAll('.sgrp')]){
          if(!group.nextElementSibling||group.nextElementSibling.classList.contains('sgrp'))group.remove();
        }
      }
    } else {
      const hot=[...ARTS.values()].sort((a,b)=>a.best-b.best).slice(0,6);
      res.innerHTML='<div class="sgrp">今日最强</div>'+hot.map(a=>
        `<div class="srow" data-artist="${esc(a.route||a.name)}"><span class="si">A</span><span class="st"><b>${esc(a.name)}</b><i>${a.charts.size} 个榜单在榜</i></span><span class="sr">#${a.best}</span></div>`).join('')
        +'<div class="sgrp">快捷</div><div class="srow" data-jump="boards"><span class="si">→</span><span class="st"><b>分榜明细</b><i>逐榜 100 位</i></span></div><div class="srow" data-jump="news"><span class="si">→</span><span class="st"><b>新闻列表</b><i>多源核验</i></span></div>';
    }
    rows=[...res.querySelectorAll('.srow')]; cur=rows.length?0:-1;
    ambiguous=Boolean(q)&&rows.filter(r=>r.dataset.score==='100').length>1; moved=false;
    const ce=sf.querySelector('#sCnt'); if(q&&ce)ce.textContent=rows.length?rows.length+' 条结果':'无结果';
    if(q&&!rows.length)res.innerHTML='<div class="semp">没有匹配结果 · 试试艺人英文名或韩文名</div>';
    rows.forEach((r,i)=>r.classList.toggle('on',i===cur));
  }
  let warming=false,warmFailed=false;
  function warmSearchLibrary(){
    if(warming||warmFailed||window.__LIBV||!window.__ensureLib)return;
    warming=true;
    window.__ensureLib().catch(()=>{warmFailed=true;}).finally(()=>{
      warming=false;
      if(sf.classList.contains('on')&&inp.value.trim())build(inp.value);
    });
  }
  function show(){ sf.classList.add('on'); inp.value=''; const ce=sf.querySelector('#sCnt'); if(ce)ce.textContent=''; build(''); inp.focus(); document.documentElement.style.overflow='hidden'; }
  function hide(){ sf.classList.remove('on'); document.documentElement.style.overflow=''; }
  function pick(r){
    if(!r) return;
    if(r.matches('a[href]')){location.assign(r.href);return;}
    if(r.dataset.member){ hide(); if(window.KPMemberFacts?.get(r.dataset.member)||window.KPArtistIdentity?.get(r.dataset.member))window.__openMemberRoute?.(r.dataset.member);else window.__openMember?.(r.dataset.member);return; }
    if(r.dataset.artist){ hide(); window.__openHomeArtist?.(r.dataset.artist); return; }
    if(r.dataset.song2){ hide(); window.__openSong(r.dataset.song2, r.dataset.sa); return; }
    if(r.dataset.news){ const gi=Number(r.dataset.news);hide();
      const article=document.getElementById('kp-news-'+gi);
      article?.scrollIntoView({behavior:document.documentElement.classList.contains('kp-mobile-saver')?'auto':'smooth',block:'center'});
      return; }
    if(r.dataset.jump){ const el=document.getElementById(r.dataset.jump); hide();
      if(el) window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-84,behavior:'smooth'}); }
  }
  inp.addEventListener('input',e=>{if(!e.isComposing)build(inp.value);});
  inp.addEventListener('compositionend',()=>build(inp.value));
  for(const e of ['kp:names-ready','kp:locale','kp:editorial-ready'])document.addEventListener(e,()=>{if(sf.classList.contains('on')&&inp.value.trim())build(inp.value);});
  inp.addEventListener('keydown',e=>{
    if(e.isComposing||e.keyCode===229)return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault(); if(!rows.length) return;
      moved=true; cur=(cur+(e.key==='ArrowDown'?1:-1)+rows.length)%rows.length;
      rows.forEach((r,i)=>r.classList.toggle('on',i===cur)); rows[cur].scrollIntoView({block:'nearest'}); return;
    }
    if(e.key==='Enter'){ e.preventDefault();
      if(!moved&&scopedQuery&&(ambiguous||rows[cur]?.dataset.score!=='100')){
        if(rows.length)sf.querySelector('#sCnt').textContent=ambiguous?'有多条精确匹配，请点选或用方向键选择':'请点选结果，或用方向键确认建议';
        return;
      }
      pick(rows[cur]);return;
    }
    if(e.key==='Escape'){ hide(); }
  });
  sf.addEventListener('click',e=>{
    if(e.target.closest('[data-sclose]')){ hide(); return; }
    const st=e.target.closest('[data-star]');
    if(st){ e.stopPropagation(); toggleFollow(st.dataset.star); return; }
    const r=e.target.closest('.srow'); if(r){e.stopPropagation();if(!r.matches('a[href]'))pick(r);}
  });
  fab.addEventListener('click',show);
  fab.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show();}});
  document.addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){ e.preventDefault(); sf.classList.contains('on')?hide():show(); }
  });

  /* ===== 提醒中心：关注动态 · 日报更新 · 桌面通知授权（本地存储，不上传） ===== */
  (function(){
    const nf=document.createElement('div'); nf.id='nf';
    nf.innerHTML='<div class="sbg" data-nclose></div><div class="npanel"><div class="nhead"><b>提醒中心</b><button type="button" data-nclose aria-label="关闭">✕</button></div><div class="nbody" id="nfBody"></div></div>';
    document.body.appendChild(nf);
    const body=nf.querySelector('#nfBody');
    const LAB={b:'生日',c:'回归',d:'出道纪念'};
    const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    const _fa=()=>window.__followAPI||{};

    const kstDate=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    function todayEvents(){
      const kst=kstDate(), year=Number(kst.slice(0,4)), evs=[];
      const B=(CALP||{}).bdays||[], DD=(CALP||{}).debuts||[], CB=(CALP||{}).cbs||[];
      const md=v=>String(v??'').split('-').slice(-2).map(x=>x.padStart(2,'0')).join('-');
      B.forEach(b=>{
        if(md(b.md)===kst.slice(5)&&b.name)evs.push({type:'b',name:b.name,g:b.g,id:b.id,detail:b.g||'成员生日'});
      });
      DD.forEach(d=>{
        if(/^\d{4}-\d{2}-\d{2}$/.test(d.date)&&d.date.slice(5)===kst.slice(5)&&d.name&&Number(d.deb)<year)
          evs.push({type:'d',name:d.name,detail:'出道 '+(year-Number(d.deb))+' 周年'});
      });
      CB.forEach(c=>{
        if(c.date===kst&&c.title)evs.push({type:'c',name:c.title,g:c.artist||c.group||c.g||c.ar,detail:c.kind||'回归排期'});
      });
      return evs;
    }
    const blk=nm=>{const f=_fa();const l=f.black?f.black():[];return l.some(x=>artistKey(x)===artistKey(nm));};
    const fol=nm=>{const f=_fa();const l=f.list?f.list():[];return l.some(x=>artistKey(x)===artistKey(nm));};

    function render(){
      const evs=todayEvents();
      const other=evs.filter(e=>![e.name,e.g].filter(Boolean).some(blk));
      const mine=other.filter(e=>[e.name,e.g].filter(Boolean).some(fol));
      const issue=document.documentElement.dataset.reportDate||'';
      const dateCopy={
        'zh-CN':['当前日报刊期','实时行程 · 韩国日期','关注艺人实时行程','全站实时行程'],
        'zh-TW':['目前日報刊期','即時行程・韓國日期','追蹤藝人即時行程','全站即時行程'],
        'zh-HK':['目前日報刊期','即時日程・韓國日期','關注藝人即時日程','全站即時日程'],
        'zh-MO':['當前日報刊期','即時行程・韓國日期','關注藝人即時行程','全站即時行程'],
        en:['Current issue date','Live schedule · Korea date','Live schedule for followed artists','Live schedule for all artists'],
        ko:['현재 일보 발행일','실시간 일정 · 한국 날짜','팔로우한 아티스트 일정','전체 아티스트 실시간 일정']
      }[document.documentElement.lang]||['当前日报刊期','实时行程 · 韩国日期','关注艺人实时行程','全站实时行程'];
      let h='<div class="nsec" data-kp-copy-owned="yes"><div class="nsec-t">'+esc(dateCopy[0])+'</div><div class="nrow" id="kp-notice-issue-date">'+esc(/^\d{4}-\d{2}-\d{2}$/.test(issue)?issue:'—')+'</div></div>';
      h+='<div class="nsec"><div class="nsec-t" id="kp-notice-live-date" data-kp-copy-owned="yes">'+esc(dateCopy[1])+' · '+esc(kstDate())+'</div><div class="nsec-t" data-kp-copy-owned="yes">'+esc(dateCopy[2])+'</div>';
      h+=mine.length?mine.map(evRow).join(''):'<div class="nrow dim">今日关注列表暂无生日 / 回归 / 出道纪念</div>';
      h+='</div>';
      if(other.length){ h+='<div class="nsec"><div class="nsec-t" data-kp-copy-owned="yes">'+esc(dateCopy[3])+'</div>'+other.map(evRow).join('')+'</div>'; }
      h+='<div class="nsec"><div class="nsec-t">关掉网页也想收到提醒？</div><div class="nrow"><div><a class="nbtn" href="./artists/calendar.html">去月历添加到系统日历</a><i>本站不发送后台通知。导入活动后，由手机或电脑上的日历应用按你的通知设置提醒。</i></div></div></div>';
      body.innerHTML=h;
    }
    function evRow(e){
      return '<div class="nrow"><span class="ntag '+e.type+'">'+LAB[e.type]+'</span><div><b>'+esc(e.name||'')+'</b><i>'+esc(e.detail||'')+'</i></div></div>';
    }
    function open(){ render(); nf.classList.add('on'); document.documentElement.style.overflow='hidden'; }
    function close(){ nf.classList.remove('on'); document.documentElement.style.overflow=''; }
    nf.addEventListener('click',e=>{ if(e.target.closest('[data-nclose]')) close(); });
    document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&nf.classList.contains('on')) close(); });
    document.addEventListener('kp:locale',()=>{if(nf.classList.contains('on'))render();});
    window.openNotice=open;
  })();

  /* ---- 今日时间轴 ---- */
  const tlp=(s)=>{ const m=String(s||'').match(/(\d{1,2})-(\d{1,2})\s+(\d{1,2}):(\d{2})/); return m?(+m[1])*1e6+(+m[2])*1e4+(+m[3])*100+(+m[4]):0; };
  const tfmt=s=>{ const m=String(s||'').match(/(\d{1,2}):(\d{2})/); if(m) return m[1].padStart(2,'0')+':'+m[2];
    const d=String(s||'').match(/(\d{1,2})-(\d{1,2})/); return d? d[1]+'-'+d[2] : '—'; };
  let tlFilter='全部';
  function renderTL(){
    const el=document.getElementById('tlWrap');
    const all=NEWSIDX.slice().sort((a,b)=>tlp(a.tm)-tlp(b.tm));
    if(!all.length){ el.innerHTML='<div class="mempty">今日暂无时间轴数据</div>'; return; }
    const kinds=['全部'].concat([...new Set(all.map(n=>String(n.k||n.tag||'其他').trim()))].filter(Boolean));
    const list=tlFilter==='全部'?all:all.filter(n=>String(n.k||n.tag||'其他').trim()===tlFilter);
    el.innerHTML='<div class="tlf">'+kinds.map(k=>`<span class="tfc${k===tlFilter?' on':''}" data-k="${esc(k)}">${esc(k)}<b>${k==='全部'?all.length:all.filter(n=>String(n.k||n.tag||'其他').trim()===k).length}</b></span>`).join('')+'</div>'
      +'<div class="tlwrap">'+list.map(n=>
      `<div class="tli" role="button" tabindex="0" data-nid="${n.i==null?'':n.i}"${n.a?' data-artist="'+esc(n.a)+'"':''}><div class="tt">${esc(tfmt(n.tm))}</div><div class="tn"><span class="tk">${esc(n.k||n.tag)}</span>${esc(n.t)}<span class="tj" aria-hidden="true">${n.a?'艺人页 →':'原文 →'}</span></div></div>`).join('')+'</div>';
  }
  document.addEventListener('click',e=>{
    const c=e.target.closest&&e.target.closest('.tfc'); if(!c) return;
    tlFilter=c.dataset.k||'全部'; renderTL();
  });
  function tlGo(el){
    if(!el) return;
    const an=el.dataset.artist;
    if(an&&window.openArtist){ window.openArtist(an); return; }
    const nid=el.dataset.nid;
    const art=nid?document.querySelector('#news .news[data-nid="'+nid+'"]'):null;
    if(!art) return;
    window.scrollTo({top:art.getBoundingClientRect().top+window.scrollY-88,behavior:'smooth'});
    art.classList.add('tlhit');
    setTimeout(()=>art.classList.remove('tlhit'),2200);
    const h=art.querySelector('.nhead');
    if(h&&!art.classList.contains('open')&&!h.getAttribute('aria-expanded').includes('true')) h.click();
  }
  document.addEventListener('click',e=>{
    const t=e.target.closest&&e.target.closest('.tli'); if(!t) return;
    tlGo(t);
  });
  document.addEventListener('keydown',e=>{
    if(e.key!=='Enter'&&e.key!==' ') return;
    const t=e.target.closest&&e.target.closest('.tli'); if(!t) return;
    e.preventDefault(); tlGo(t);
  });

  function init(){ renderMine(); renderTL(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
