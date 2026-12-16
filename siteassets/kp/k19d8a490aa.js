
/* ================= 2.0 · 全局搜索 / 我的关注 / 今日时间轴 ================= */
(function(){
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const NEWSIDX = [{"t": "Hanteo 12 月第 2 周数码榜：머무르《꿈꾸던 어른이 되었나요?》七万分登顶，ILLIT、A2O 紧随", "k": "榜单", "tm": "12-16 09:00 KST", "tag": "Hanteo", "a": "ILLIT", "i": 0}, {"t": "ENHYPEN《I Want You》首进 Billboard Hot 100 第 93 位，成第 4 组进榜 K-pop 男团", "k": "纪录", "tm": "12-16 08:00 KST", "tag": "Billboard", "a": "ENHYPEN", "i": 1}, {"t": "NMIXX《Heavy Serenade》登 Billboard 年度最佳 K-pop 专辑第 2，日本出道作夺 Oricon 日榜冠军", "k": "纪录", "tm": "12-16 14:00 KST", "tag": "Billboard / Oricon", "a": "NMIXX", "i": 2}, {"t": "EXO-KAI SEHUN 凭《Waking Up The City》拿下 Music Bank K-Chart 一位，7,232 分", "k": "榜单", "tm": "12-16 00:00 KST", "tag": "Music Bank", "a": "Bank", "i": 3}, {"t": "ONE PACT 出道三周年冬日单曲《OUR SEASON》，TAG 包办全曲词曲", "k": "发歌", "tm": "12-16 18:00 KST", "tag": "ONE PACT", "a": "", "i": 4}, {"t": "金延宇出道 30 周年、时隔 8 年发《REVERSE》，主打《Lovesick》", "k": "发歌", "tm": "12-16 18:00 KST", "tag": "金延宇", "a": "", "i": 5}, {"t": "金钟国 x 朴元《마음문》，KJK Original Series 第二弹", "k": "发歌", "tm": "12-16 12:00 KST", "tag": "金钟国", "a": "Roy Kim", "i": 6}, {"t": "柾国《Love is Blind》登 Melon 12 月第 2 周周间人气赏一位，总分 67.73", "k": "榜单", "tm": "12-16 10:00 KST", "tag": "Melon", "a": "CODE KUNST", "i": 7}, {"t": "Circle 第 49 周：머무르 七冠王，BESTie 全球 K-pop 榜三连冠", "k": "纪录", "tm": "12-16 09:00 KST", "tag": "Circle", "a": "BESTie", "i": 8}, {"t": "Soompi 12 月第 3 周榜：ILLIT《체포하겠어》三连一位，RESCENE、A2O LITE 守二三", "k": "榜单", "tm": "12-16 10:00 KST", "tag": "Soompi", "a": "A2O LITE", "i": 9}, {"t": "K-pop MV 单日播放：LISA《SaWaDiKa》126 万居首，ILLIT 两首进前三", "k": "榜单", "tm": "12-16 21:00 KST", "tag": "YouTube", "a": "ILLIT", "i": 10}, {"t": "Stray Kids《SKZ-REPLAY 2026 Pt.2》预告图公开，17 日 14:00 KST 发行", "k": "预告", "tm": "12-16 10:00 KST", "tag": "Stray Kids", "a": "Stray Kids", "i": 11}, {"t": "徐伊芙生日前夕捐 1,217 万韩元，谐音生日数字", "k": "纪录", "tm": "12-16 17:00 KST", "tag": "서이브", "a": "", "i": 12}];
  window.NEWSIDX=NEWSIDX;
  const KEY='kpulse.follow';
  const readF=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}};
  const writeF=a=>{try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}};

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
  function renderMine(){
    const list=readF();
    if(!list.length){ const _t=(matchMedia('(hover:none)').matches||innerWidth<=720)?'点右下角「搜索」找人，点结果右侧 ☆ 关注':'按 ⌘K / Ctrl+K 搜索后点 ☆ 添加';
      bar.innerHTML='<div class="mempty">还没有关注任何艺人 · '+_t+'</div>'; return; }
    bar.innerHTML=list.map(n=>{
      const a=ARTS.get(artistKey(n));
      const best=a?a.best:null, ch=a?a.charts.size:0;
      return `<div class="mcard" data-artist="${esc(n)}">
        <span class="mx" data-unfollow="${esc(n)}" title="取消关注">✕</span>
        <b>${esc(n)}</b><i>${a?ch+' 个榜单在榜':'今日未在榜'}</i>
        <div class="mr">${best?('#'+best):'—'}<small>${best?'今日最佳':'—'}</small></div>
      </div>`;
    }).join('');
  }
  window.__followAPI={
    list:()=>readF(),
    has:n=>readF().some(x=>artistKey(x)===artistKey(n)),
    toggle:n=>{const r=toggleFollow(n); window.__syncFav&&window.__syncFav(); return r;}
  };
  function toggleFollow(name){
    const list=readF(), k=artistKey(name);
    const i=list.findIndex(x=>artistKey(x)===k);
    if(i>=0) list.splice(i,1); else list.push(name);
    writeF(list); renderMine();
    document.querySelectorAll('#sf .srow').forEach(r=>{
      if(r.dataset.artist) r.querySelector('.star')?.classList.toggle('on', list.some(x=>artistKey(x)===artistKey(r.dataset.artist)));
    });
    return i<0;
  }
  document.addEventListener('click',e=>{
    const un=e.target.closest('[data-unfollow]');
    if(un){ e.stopPropagation(); toggleFollow(un.dataset.unfollow); return; }
    const card=e.target.closest('#mineBar .mcard');
    if(card){ window.openArtist(card.dataset.artist); }
  });

  /* ---- 搜索 ---- */
  const fab=document.createElement('div');
  fab.id='sfab'; fab.setAttribute('role','button'); fab.setAttribute('tabindex','0'); fab.setAttribute('aria-label','打开搜索');
  fab.innerHTML='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="8.6" cy="8.6" r="5.4"/><line x1="12.8" y1="12.8" x2="17" y2="17"/></svg><span>搜索</span><kbd>⌘K</kbd>';
  document.body.appendChild(fab);
  const sf=document.createElement('div'); sf.id='sf';
  sf.innerHTML='<div class="sbg" data-sclose></div><div class="spanel"><input id="sInput" placeholder="搜艺人 / 歌曲 / 新闻…" autocomplete="off"><div class="scnt" id="sCnt" aria-live="polite"></div><div class="sres" id="sRes"></div></div>';
  document.body.appendChild(sf);
  const inp=sf.querySelector('#sInput'), res=sf.querySelector('#sRes');
  let rows=[], cur=-1;

  const FZ=(h,q)=>window.__fz(h,q);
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
      art=[...ARTS.values()].map(a=>({a,s:FZ(_ah(a),q)})).filter(x=>x.s>0)
        .sort((x,y)=>y.s-x.s||x.a.best-y.a.best).slice(0,6).map(x=>x.a);
      const seen=new Set();
      const _sh=x=>{try{return songAliases(x.t).join(' ')+' '+_fold(x.a);}catch(e){return x.t+' '+x.a;}};
      song=SONGS.map(x=>({x,s:FZ(_sh(x),q)})).filter(o=>o.s>0&&!seen.has(o.x.t+o.x.a)&&seen.add(o.x.t+o.x.a))
        .sort((x,y)=>y.s-x.s||x.x.rk-y.x.rk).slice(0,8).map(o=>o.x);
      news=NEWSIDX.map((n,gi)=>({n,gi,s:Math.max(FZ(n.t,q),FZ(n.k,q))})).filter(o=>o.s>0)
        .sort((x,y)=>y.s-x.s).slice(0,6);
      const _dbAll=window.__dbFuzzy?window.__dbFuzzy(q,40):[];
      const cnt=art.length+song.length+news.length+Math.max(0,_dbAll.length-art.length);
      const ce=sf.querySelector('#sCnt'); if(ce) ce.textContent=cnt+' 条结果';
      if(!art.length&&!song.length&&!news.length){ const ce0=sf.querySelector('#sCnt'); if(ce0) ce0.textContent='无结果';
      res.innerHTML='<div class="semp">没有匹配结果 · 试试艺人英文名、韩文名或少打几个字母</div>'; rows=[]; cur=-1; return; }
      const followed=readF().map(n=>artistKey(n));
      let h='';
      if(art.length){ h+='<div class="sgrp">艺人</div>'+art.map(a=>
        `<div class="srow" data-artist="${esc(a.name)}"><span class="si">A</span><span class="st"><b>${hl(a.name,q)}</b><i>${a.charts.size} 个榜单 · ${a.songs} 首在榜</i></span><span class="sr">#${a.best}</span><span class="star ${followed.includes(a.key)?'on':''}" data-star="${esc(a.name)}">★</span></div>`).join(''); }
      const _db=window.__dbFuzzy?window.__dbFuzzy(q,14):[];
      const _ak=n=>{try{return artistKey(n)}catch(e){return String(n||'').toLowerCase()}};
      const _mbf=n=>{try{return memberByName(n)}catch(e){return null}};
      const dbArt=[], _seenM=new Set();
      art.forEach(a=>{const mm=_mbf(a.name); if(mm&&mm.id) _seenM.add(String(mm.id));});
      _db.filter(x=>!(x.why==='简介'&&q.length<5)&&!art.some(a=>_ak(a.name)===_ak(x.name))).forEach(x=>{
        let mm=x.mid?{id:x.mid,zh:x.name}:null;
        if(!mm) mm=_mbf(x.name);
        if(!mm&&x.type==='成员') mm=_mbf(String(x.why||'').replace(/^成员\s*/,''));
        if(mm&&mm.id){ const k=String(mm.id); if(_seenM.has(k)) return; _seenM.add(k);
          dbArt.push({name:mm.zh||mm.en||x.name,tag:'成员 · '+(x.status||'已并入成员页'),mid:k}); return; }
        dbArt.push({name:x.name,tag:[x.type,x.status,x.why].filter(Boolean).join(' · ')});
      });
      if(dbArt.length){ h+='<div class="sgrp">资料库</div>'+dbArt.slice(0,6).map(x=>
        `<div class="srow"${x.mid?' data-member="'+esc(x.mid)+'"':' data-artist="'+esc(x.name)+'"'}><span class="si">D</span><span class="st"><b>${hl(x.name,q)}</b><i>${esc(x.tag||'')}</i></span><span class="sr">›</span></div>`).join(''); }
      if(song.length){ h+='<div class="sgrp">歌曲</div>'+song.map(x=>
        `<div class="srow" data-song2="${esc(x.t)}" data-sa="${esc(x.a)}"><span class="si">♪</span><span class="st"><b>${hl(x.t,q)}</b><i>${hl(x.a,q)}</i></span><span class="sr">#${x.rk}</span></div>`).join(''); }
      if(news.length){ h+='<div class="sgrp">新闻</div>'+news.map(o=>{const n=o.n;
        return `<div class="srow" data-news="${o.gi}"><span class="si">N</span><span class="st"><b>${hl(n.t,q)}</b><i>${esc(n.tm)} · ${hl(n.k,q)}</i></span></div>`;}).join(''); }
      res.innerHTML=h;
    } else {
      const hot=[...ARTS.values()].sort((a,b)=>a.best-b.best).slice(0,6);
      res.innerHTML='<div class="sgrp">今日最强</div>'+hot.map(a=>
        `<div class="srow" data-artist="${esc(a.name)}"><span class="si">A</span><span class="st"><b>${esc(a.name)}</b><i>${a.charts.size} 个榜单在榜</i></span><span class="sr">#${a.best}</span></div>`).join('')
        +'<div class="sgrp">快捷</div><div class="srow" data-jump="boards"><span class="si">→</span><span class="st"><b>分榜明细</b><i>逐榜 100 位</i></span></div><div class="srow" data-jump="news"><span class="si">→</span><span class="st"><b>新闻列表</b><i>多源核验</i></span></div>';
    }
    rows=[...res.querySelectorAll('.srow')]; cur=rows.length?0:-1;
    rows.forEach((r,i)=>r.classList.toggle('on',i===cur));
  }
  function show(){ sf.classList.add('on'); inp.value=''; const ce=sf.querySelector('#sCnt'); if(ce)ce.textContent=''; build(''); inp.focus(); document.documentElement.style.overflow='hidden'; }
  function hide(){ sf.classList.remove('on'); document.documentElement.style.overflow=''; }
  function pick(r){
    if(!r) return;
    if(r.dataset.member){ hide(); try{open(memberView(r.dataset.member));}catch(e){} return; }
    if(r.dataset.artist){ hide(); window.openArtist(r.dataset.artist); return; }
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
    const r=e.target.closest('.srow'); if(r) pick(r);
  });
  fab.addEventListener('click',show);
  fab.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show();}});
  document.addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){ e.preventDefault(); sf.classList.contains('on')?hide():show(); }
  });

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
