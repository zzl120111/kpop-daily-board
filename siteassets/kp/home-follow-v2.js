
/* ================= 2.0 · 全局搜索 / 我的关注 / 今日时间轴 ================= */
(function(){
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const NEWSIDX = [{"t": "Stray Kids《SKZ-REPLAY 2026 Pt.2》14 时发行，21 曲冬日精选主打《Irreplaceable》", "k": "发歌", "tm": "12-17 14:00 KST", "tag": "JYP", "a": "Stray Kids", "i": 0}, {"t": "CODE KUNST x 田柾国《Love Is Blind》登顶 Billboard 数字曲销榜，Global 200 第 34", "k": "榜单", "tm": "12-17 08:00 KST", "tag": "Billboard", "a": "CODE KUNST", "i": 1}, {"t": "Circle 第 50 周：BESTie 全球 K-pop 榜四连冠，CORTIS、Mark 分夺专辑榜双冠", "k": "榜单", "tm": "12-17 08:30 KST", "tag": "Circle", "a": "CORTIS", "i": 2}, {"t": "Melon 周中榜：머무르 守一位，圣诞曲升温，《Love Is Blind》跻身前十", "k": "榜单", "tm": "12-17 20:30 KST", "tag": "Melon", "a": "머무르", "i": 3}, {"t": "NewJeans《Ditto》Spotify 流媒突破 10 亿，组合 2027 年回归在即", "k": "纪录", "tm": "12-17 05:00 KST", "tag": "Spotify", "a": "NewJeans", "i": 4}, {"t": "RESCENE 再夺 Idol Chart Acha 排名榜首，首尔演唱会 5 分钟售罄", "k": "纪录", "tm": "12-17 21:00 KST", "tag": "Idol Chart", "a": "RESCENE", "i": 5}, {"t": "BTS 新加坡演唱会预计带动 3,104 亿韩元效应，周边酒店预订涨 137%", "k": "纪录", "tm": "12-17 20:00 KST", "tag": "BTS", "a": "BTS", "i": 6}, {"t": "泰容宣布 2027 亚洲个人巡演《TY TRACK II - PA:JANG》，共 9 场", "k": "预告", "tm": "12-17 20:00 KST", "tag": "NCT", "a": "", "i": 7}, {"t": "TXT 高雄场售罄后追加第三场，首个高雄单独演唱会反响热烈", "k": "纪录", "tm": "12-17 19:00 KST", "tag": "TXT", "a": "", "i": 8}, {"t": "BABYMONSTER《CHOOM》巡演圣保罗加开场次开票即售罄", "k": "纪录", "tm": "12-17 17:00 KST", "tag": "BABYMONSTER", "a": "BABYMONSTER", "i": 9}, {"t": "Tim 时隔 7 年回归，重唱 2007 年名曲《사랑한 만큼 (Re:Tim)》", "k": "回归", "tm": "12-17 18:00 KST", "tag": "Ballad", "a": "Tim", "i": 10}, {"t": "KM Chart 12 月月度榜候选公开，投票至 24 日，六部门共 50 曲角逐音源部门", "k": "预告", "tm": "12-17 08:35 KST", "tag": "KM Chart", "a": "BIGBANG", "i": 11}, {"t": "Baby DONT Cry 日本出道主打《DAYBREAK》18 日 18 时先行公开，明年 1 月 20 日发片", "k": "预告", "tm": "12-16 16:00 KST", "tag": "P NATION", "a": "", "i": 12}, {"t": "AmbiO 发行冬日单曲《Bitter Winter》，日本、台湾演唱会在即", "k": "发歌", "tm": "12-17 22:00 KST", "tag": "Indie", "a": "", "i": 13}, {"t": "UNCHILD《TiNG TiNG》入选 Billboard 年度 K-pop 25 曲（第 25）与 DAZED 年度 20 曲", "k": "纪录", "tm": "12-17 13:00 KST", "tag": "Year-End", "a": "", "i": 14}, {"t": "AEN 出道年内登上 COUNTDOWN JAPAN，12 月 30 日演出", "k": "预告", "tm": "12-17 13:00 KST", "tag": "AEN", "a": "", "i": 15}, {"t": "NewJeans《How Sweet》版权诉讼部分和解，对五名成员的诉讼继续、明年 1 月再开庭", "k": "法务", "tm": "12-16 17:28 KST", "tag": "NewJeans", "a": "NewJeans", "i": 16}, {"t": "朴有天与前公司 Logbook 互告，诈欺 vs 诬告双方刑事控诉均已立案", "k": "法务", "tm": "12-17 16:00 KST", "tag": "朴有天", "a": "", "i": 17}, {"t": "BOYNEXTDOOR 工作人员争议持续发酵，Sungho 发文间接回应，KOZ 仍未正式表态", "k": "争议", "tm": "12-17 08:27 KST", "tag": "BOYNEXTDOOR", "a": "BOYNEXTDOOR", "i": 18}];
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
  const ARTS=new Map(), SONGS=[], SKEY=new Set();
  (S.tabs||[]).forEach(t=>{
    (t.rows||[]).forEach(r=>{
      const rk=Number(r.rank)||9999, ak=artistKey(r.artist);
      let a=ARTS.get(ak);
      if(!a){ a={key:ak,name:r.artist,best:rk,charts:new Set(),songs:0}; ARTS.set(ak,a); }
      if(rk<a.best) a.best=rk;
      a.charts.add(t.id);
      a.songs++;
      const sk=r.title+'|'+r.artist;
      if(!SKEY.has(sk)){ SKEY.add(sk); SONGS.push({t:r.title,a:r.artist,rk,aKey:ak,tab:t.id}); }
      else { const o=SONGS.find(x=>x.t===r.title&&x.a===r.artist); if(o&&rk<o.rk) o.rk=rk; }
    });
  });

  /* ---- 我的关注 ---- */
  const bar=document.getElementById('mineBar');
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
      bar.innerHTML='<div class="mempty">还没有关注任何艺人 · '+_t+'</div>'; renderBlack(); return; }
    bar.innerHTML=list.map(n=>{
      const a=ARTS.get(artistKey(n));
      const best=a?a.best:null, ch=a?a.charts.size:0;
      return `<div class="mcard" data-artist="${esc(n)}">
        <span class="mx" data-unfollow="${esc(n)}" title="取消关注">✕</span>
        <b>${esc(_dispFor(n))}</b><i>${a?ch+' 个榜单在榜':'今日未在榜'}</i>
        <div class="mr">${best?('#'+best):'—'}<small>${best?'今日最佳':'—'}</small></div>
      </div>`;
    }).join('');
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
  let rows=[], cur=-1;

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
    if(q){
      const _ah=a=>{try{return [a.name].concat(artistAliases(a.name)).join(' ');}catch(e){return a.name;}};
      art=[...ARTS.values()].map(a=>({a,s:window.KPSearch.score(q,artistAliases(a.name))})).filter(x=>x.s>0)
        .sort((x,y)=>y.s-x.s||x.a.best-y.a.best).slice(0,6).map(x=>x.a);
      const seen=new Set();
      const _sh=x=>{try{return songAliases(x.t).join(' ')+' '+_fold(x.a);}catch(e){return x.t+' '+x.a;}};
      song=SONGS.map(x=>({x,s:rowScore({title:x.t,artist:x.a},q)})).filter(o=>o.s>0&&!seen.has(o.x.t+o.x.a)&&seen.add(o.x.t+o.x.a))
        .sort((x,y)=>y.s-x.s||x.x.rk-y.x.rk).slice(0,8).map(o=>o.x);
      news=NEWSIDX.map((n,gi)=>({n,gi,s:Math.max(FZ(n.t,q),FZ(n.k,q))})).filter(o=>o.s>0)
        .sort((x,y)=>y.s-x.s).slice(0,6);
      /* 日程：生日 / 回归 / 出道纪念事件检索（含事件类型关键词） */
      let cal=[];
      {
        const B=(CALP||{}).bdays||[], DD=(CALP||{}).debuts||[], CB=(CALP||{}).cbs||[], evs=[];
        B.forEach(b=>evs.push({type:'b',id:b.id,name:b.name,label:'生日 · '+(b.g||''),md:b.md}));
        DD.forEach(d=>evs.push({type:'d',name:d.name,label:'出道纪念 · '+(d.co||''),md:d.date}));
        CB.forEach(c=>evs.push({type:'c',name:c.title,label:c.kind||'回归',md:c.date}));
        const typeKw=/生日|birthday|생일/i.test(q)?'b':/回归|comeback|컴백/i.test(q)?'c':/出道|debut|데뷔|周年|anniv/i.test(q)?'d':'';
        cal=evs.map(e=>({e,s:window.KPSearch.score(q,e.name,[e.label,e.md],false)||(typeKw&&e.type===typeKw&&/^(生日|birthday|생일|回归|comeback|컴백|出道|debut|데뷔|周年|anniv)$/i.test(q)?1:0)}))
          .filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,6).map(x=>x.e);
      }
      const _dbAll=window.__dbFuzzy?window.__dbFuzzy(q,40):[];
      if(!window.__LIBV&&window.__ensureLib)warmSearchLibrary();
      if(!art.length&&!song.length&&!news.length&&!cal.length&&!_dbAll.length){ const ce0=sf.querySelector('#sCnt'); if(ce0) ce0.textContent='无结果';
      res.innerHTML='<div class="semp">'+(!window.__LIBV&&!warmFailed?'正在读取公开资料…':'没有匹配结果 · 试试艺人英文名、韩文名或少打几个字母')+'</div>'; rows=[]; cur=-1; return; }
      const followed=readF().map(n=>artistKey(n));
      let h='';
      if(art.length){ h+='<div class="sgrp">艺人</div>'+art.map(a=>
        `<div class="srow" data-artist="${esc(a.name)}"><span class="si">A</span><span class="st"><b>${hl(a.name,q)}</b><i>${a.charts.size} 个榜单 · ${a.songs} 首在榜</i></span><span class="sr">#${a.best}</span><span class="star ${followed.includes(a.key)?'on':''}" data-star="${esc(a.name)}">★</span></div>`).join(''); }
      const dbArt=[], seenMembers=new Set(), seenArtists=new Set(art.map(a=>artistKey(a.name)));
      _dbAll.forEach(x=>{
        if(x.mid){
          const k=String(x.mid); if(seenMembers.has(k))return; seenMembers.add(k);
          dbArt.push({name:x.name,tag:'成员 · '+(x.status||'所属团体待核'),mid:k}); return;
        }
        if(x.why==='简介'&&q.length<5)return;
        const key=artistKey(x.name); if(seenArtists.has(key))return; seenArtists.add(key);
        dbArt.push({name:x.name,tag:[x.type,x.status,x.why].filter(Boolean).join(' · ')});
      });
      if(dbArt.length){ h+='<div class="sgrp">资料库</div>'+dbArt.sort((a,b)=>Boolean(b.mid)-Boolean(a.mid)).slice(0,12).map(x=>
        `<div class="srow"${x.mid?' data-member="'+esc(x.mid)+'"':' data-artist="'+esc(x.name)+'"'}><span class="si">D</span><span class="st"><b>${hl(x.name,q)}</b><i>${esc(x.tag||'')}</i></span><span class="sr">›</span></div>`).join(''); }
      if(song.length){ h+='<div class="sgrp">歌曲</div>'+song.map(x=>
        `<div class="srow" data-song2="${esc(x.t)}" data-sa="${esc(x.a)}"><span class="si">♪</span><span class="st"><b>${hl(x.t,q)}</b><i>${hl(x.a,q)}</i></span><span class="sr">#${x.rk}</span></div>`).join(''); }
      if(news.length){ h+='<div class="sgrp">新闻</div>'+news.map(o=>{const n=o.n;
        return `<div class="srow" data-news="${o.gi}"><span class="si">N</span><span class="st"><b>${hl(n.t,q)}</b><i>${esc(n.tm)} · ${hl(n.k,q)}</i></span></div>`;}).join(''); }
      if(cal.length){ h+='<div class="sgrp">日程</div>'+cal.map(e=>
        `<div class="srow" ${e.type==='c'?'data-jump="news"':e.id?'data-member="'+esc(e.id)+'"':'data-artist="'+esc(e.name)+'"'}><span class="si">▦</span><span class="st"><b>${hl(e.name,q)}</b><i>${hl(e.label,q)}</i></span><span class="sr">${e.md||''}</span></div>`).join(''); }
      res.innerHTML=h;
    } else {
      const hot=[...ARTS.values()].sort((a,b)=>a.best-b.best).slice(0,6);
      res.innerHTML='<div class="sgrp">今日最强</div>'+hot.map(a=>
        `<div class="srow" data-artist="${esc(a.name)}"><span class="si">A</span><span class="st"><b>${esc(a.name)}</b><i>${a.charts.size} 个榜单在榜</i></span><span class="sr">#${a.best}</span></div>`).join('')
        +'<div class="sgrp">快捷</div><div class="srow" data-jump="boards"><span class="si">→</span><span class="st"><b>分榜明细</b><i>逐榜 100 位</i></span></div><div class="srow" data-jump="news"><span class="si">→</span><span class="st"><b>新闻列表</b><i>多源核验</i></span></div>';
    }
    rows=[...res.querySelectorAll('.srow')]; cur=rows.length?0:-1;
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
    if(r.dataset.member){ hide(); window.__openMember?.(r.dataset.member); return; }
    if(r.dataset.artist){ hide(); window.__openHomeArtist?.(r.dataset.artist); return; }
    if(r.dataset.song2){ hide(); window.__openSong(r.dataset.song2, r.dataset.sa); return; }
    if(r.dataset.news){ const n=NEWSIDX[+r.dataset.news]; hide();
      document.querySelectorAll('#news .news').forEach(el=>{ if(n && el.innerText.includes(n.t.slice(0,14))) el.scrollIntoView({behavior:'smooth',block:'center'}); });
      return; }
    if(r.dataset.jump){ const el=document.getElementById(r.dataset.jump); hide();
      if(el) window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-84,behavior:'smooth'}); }
  }
  inp.addEventListener('input',()=>build(inp.value));
  inp.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault(); if(!rows.length) return;
      cur=(cur+(e.key==='ArrowDown'?1:-1)+rows.length)%rows.length;
      rows.forEach((r,i)=>r.classList.toggle('on',i===cur)); rows[cur].scrollIntoView({block:'nearest'}); return;
    }
    if(e.key==='Enter'){ e.preventDefault(); pick(rows[cur]); return; }
    if(e.key==='Escape'){ hide(); }
  });
  sf.addEventListener('click',e=>{
    if(e.target.closest('[data-sclose]')){ hide(); return; }
    const st=e.target.closest('[data-star]');
    if(st){ e.stopPropagation(); toggleFollow(st.dataset.star); return; }
    const r=e.target.closest('.srow'); if(r){e.stopPropagation();pick(r);}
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
      const stamp=document.querySelector('[data-kp-version-line]')?.textContent||'';
      const day=/日报快照\s+(\d{4}-\d{2}-\d{2})/.exec(stamp)?.[1];
      let h='<div class="nsec"><div class="nsec-t">已发布日报</div><div class="nrow">'+(day?'最新已发布快照：'+esc(day):'尚未读到已发布快照日期')+'</div></div>';
      h+='<div class="nsec"><div class="nsec-t">关注艺人今日动态</div>';
      h+=mine.length?mine.map(evRow).join(''):'<div class="nrow dim">今日关注列表暂无生日 / 回归 / 出道纪念</div>';
      h+='</div>';
      if(other.length){ h+='<div class="nsec"><div class="nsec-t">今日全站日程（已屏蔽不感兴趣）</div>'+other.map(evRow).join('')+'</div>'; }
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
