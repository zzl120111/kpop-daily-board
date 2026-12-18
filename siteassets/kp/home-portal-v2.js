
/* 门户总览：首页聚合（今日快照 + 八大入口 + 音源 TOP5 + 要闻），全部复用已注入的构建期数据 */
(function(){
  const esc=v=>String(v==null?'':v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const sn=document.getElementById('pSnap'); if(!sn) return;
  const ST=window.S||{}, P=window.GENPAGES||{}, Q=window.QUALITY||{}, X=window.INDEX||{};
  const NI=(window.NEWSIDX||[]);
  window.__portal={ok:true};

  const tabs=(ST.tabs||[]), rows=tabs.reduce((a,t)=>a+((t.rows||[]).length),0);
  const kp=window.KPHomeArtists, shownMatrix=typeof homeMatrix==='undefined'?ST.matrix||[]:homeMatrix;
  const genNames=Object.values(P.pages||{}).flatMap(p=>(p.rows||[]).filter(r=>r.t!=='个人歌手').map(r=>kp.display(r.n)));
  const genSum=new Set(genNames).size;
  const heat=X.heat||{}, G=X.graph||{}, top=(heat.top||[])[0];
  const chgBoard=((ST.chg||{}).boards||[]).find(b=>b.id==='melon')||{up:0,down:0};
  const follow=(function(){try{return window.__followAPI?.list().length||0}catch(e){return 0}})();

  const pills=[
    ['数据日',esc(ST.date||'—')],
    ['构建',esc(ST.built||'—')],
    ['榜单','' + tabs.length + ' 平台 · ' + rows + ' 行'],
    ['实体总数',(X.total||Q.total||0)+' 条'],
    ['图谱',(G.nodes||0)+' 节点 / '+(G.edges||0)+' 边'],
    ['热度覆盖',(heat.covered||0)+' 组']
  ];
  sn.innerHTML=pills.map(p=>'<span class="sp">'+p[0]+'<b>'+p[1]+'</b></span>').join('')
    +(top?'<span class="sp hot">'+esc(heat.day||'')+' 热度快照榜首<b>'+esc(kp.display(top.n))+'</b>'+esc(top.b)+' 位 / '+esc(top.p)+' 榜</span>':'');

  const bar=v=>'<div class="pt-b"><i style="width:'+Math.round(Math.max(0,Math.min(100,v*100)))+'%"></i></div>';
  const tiles=[
    {i:'CHART',h:'#kpi',v:rows,n:tabs.length+' 平台 · 今日收录行数',b:1},
    {i:'DELTA',h:'#chg',v:'↑'+chgBoard.up+' ↓'+chgBoard.down,n:'Melon 跨日位次变动',b:(chgBoard.up+chgBoard.down)/(rows||1)},
    {i:'FOCUS',h:'#focus',v:shownMatrix.length,n:'组跨榜对照 · 单团折线',b:shownMatrix.length/50},
    {i:'GENERATION',h:'#generations',v:genSum,n:'已归类团体（按首页艺名去重）',b:1},
    {i:'LIBRARY',h:'#quality',v:(Q.coverage||0)+'%',n:'字段完整率 · 溯源 '+(Q.trace_rate||0)+'%',b:(Q.coverage||0)/100},
    {i:'INDEX',h:'#index',v:(heat.covered||0),n:'热度覆盖 · 图谱 '+(G.nodes||0)+' 节点',b:(heat.covered||0)/(X.total||1)},
    {i:'NEWS',h:'#news',v:NI.length,n:'条要闻 · 多源核验分级',b:Math.min(1,NI.length/20)},
    {i:'FOLLOW',h:'#mine',v:follow,n:'本地关注 · 只在浏览器',b:Math.min(1,follow/10)}
  ];
  document.getElementById('pTile').innerHTML=tiles.map(t=>'<a class="ptile" href="'+t.h+'" data-go="'+t.h+'">'
    +'<span class="pt-i">'+esc(t.i)+'</span><span class="pt-v">'+esc(t.v)+'</span>'
    +'<span class="pt-n">'+esc(t.n)+'</span>'+bar(t.b)+'</a>').join('');

  /* 今日音源：各平台名次加权，榜首折算后取前 5 */
  const W={melon:1,genie:.8,bugs:.7,flo:.6,vibe:.5,spotify_kr:.7,apple_kr:.6};
  const songs=shownMatrix.map(function(m){
    let s=0,ch=0,best=999;
    Object.keys(m.ranks||{}).forEach(function(k){const r=m.ranks[k];
      if(r&&r>0){ s+=(W[k]||.5)*(101-r); ch++; if(r<best) best=r; }});
    return {n:m.name,s:s,ch:ch,best:best,t:(m.titles||{}).melon||''};
  }).filter(o=>o.ch>0).sort((a,b)=>b.s-a.s).slice(0,5);
  const t0=document.getElementById('pSongDay');
  if(t0) t0.textContent=(ST.date||'—')+' · 跨榜加权';
  document.getElementById('pSongs').innerHTML=songs.length?songs.map(function(o,i){
    return '<div class="prow"><b>'+(i+1)+'</b><span class="tt" title="'+esc(o.t||o.n)+'">'+esc(kp.display(o.n))+'</span>'
      +'<em>#'+esc(o.best)+' · '+esc(o.ch)+' 榜</em></div>';
  }).join(''):'<div class="ixnote">今日无榜单数据</div>';

  /* 今日要闻：取索引前 4 条，点击跳新闻区 */
  const nn=document.getElementById('pNewsN'); if(nn) nn.textContent=NI.length+' 条 · 按发布时间';
  document.getElementById('pNews').innerHTML=NI.length?NI.slice(0,4).map(function(x,i){
    return '<div class="prow news" data-i="'+esc(x.i)+'" role="button" tabindex="0">'
      +'<b>'+(i+1)+'</b><span class="tt" title="'+esc(x.t)+'"><span class="ptag">'+esc(x.tag||x.k||'要闻')+'</span>'+esc(x.t)+'</span>'
      +'<em>'+esc((x.tm||'').replace(' KST',''))+'</em></div>';
  }).join(''):'<div class="ixnote">今日无新闻</div>';

  function jump(h){const el=document.querySelector(h); if(el){el.scrollIntoView({behavior:'smooth',block:'start'});}}
  document.getElementById('pNews').addEventListener('click',function(e){
    const r=e.target.closest&&e.target.closest('.prow.news'); if(!r) return; jump('#news');
  });
  document.getElementById('pNews').addEventListener('keydown',function(e){
    if(e.key!=='Enter'&&e.key!==' ') return;
    if(e.target.closest&&e.target.closest('.prow.news')){e.preventDefault(); jump('#news');}
  });
})();
