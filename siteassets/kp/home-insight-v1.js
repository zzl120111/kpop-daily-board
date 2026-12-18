
/* ================= 3.0 · 数据洞察：读 DB 预聚合 ================= */
(function(){
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ST={"date": "2026-12-17", "totals": {"rows": 1373, "artists": 465, "platforms": 11, "news": 19}, "platforms": [{"id": "spotify_global", "rows": 200}, {"id": "spotify_kr", "rows": 200}, {"id": "circle_global", "rows": 197}, {"id": "circle_kr", "rows": 197}, {"id": "apple_kr", "rows": 100}, {"id": "bugs", "rows": 100}, {"id": "flo", "rows": 100}, {"id": "melon", "rows": 100}, {"id": "vibe", "rows": 100}, {"id": "genie", "rows": 50}, {"id": "youtube_rank", "rows": 29}], "topArtists": [{"name": "Mariah Carey", "charts": 9, "best": 2}, {"name": "머무르", "charts": 8, "best": 1}, {"name": "Ariana Grande", "charts": 8, "best": 2}, {"name": "aespa", "charts": 8, "best": 3}, {"name": "Hearts2Hearts", "charts": 8, "best": 11}, {"name": "베스티", "charts": 7, "best": 1}, {"name": "아일릿(ILLIT)", "charts": 7, "best": 2}, {"name": "RESCENE (리센느)", "charts": 7, "best": 4}, {"name": "최유리", "charts": 7, "best": 5}, {"name": "CORTIS", "charts": 7, "best": 8}, {"name": "ATEEZ(에이티즈)", "charts": 7, "best": 9}, {"name": "WOODZ", "charts": 7, "best": 9}], "topSongs": [{"title": "Santa Tell Me", "artist": "Ariana Grande", "charts": 8, "best": 2}, {"title": "꿈꾸던 어른이 되었나요?", "artist": "머무르", "charts": 7, "best": 1}, {"title": "체포하겠어", "artist": "아일릿(ILLIT)", "charts": 7, "best": 2}, {"title": "All I Want for Christmas Is You", "artist": "Mariah Carey", "charts": 7, "best": 2}, {"title": "With", "artist": "RESCENE (리센느)", "charts": 7, "best": 4}, {"title": "생각을 멈추다 보면", "artist": "최유리", "charts": 7, "best": 5}, {"title": "LOVE ATTACK", "artist": "RESCENE (리센느)", "charts": 7, "best": 6}, {"title": "REDRED", "artist": "CORTIS", "charts": 7, "best": 8}, {"title": "Drowning", "artist": "WOODZ", "charts": 7, "best": 9}, {"title": "BAD", "artist": "ATEEZ(에이티즈)", "charts": 7, "best": 9}, {"title": "Heavy Serenade", "artist": "NMIXX", "charts": 7, "best": 10}, {"title": "외사랑 (feat. 최유리)", "artist": "진영 (GOT7)", "charts": 7, "best": 11}], "types": [{"type": "个人歌手", "n": 50}, {"type": "女团", "n": 22}, {"type": "男团", "n": 20}, {"type": "团体", "n": 5}, {"type": "乐队", "n": 5}]}, DATES=["2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11", "2026-12-12", "2026-12-13", "2026-12-14", "2026-12-15", "2026-12-16", "2026-12-17", "2026-12-18"];
  const CUR='2026-12-17';
  const bar=(lab,val,max,unit,attr)=>`<div class="brow2${attr?' clickable':''}" ${attr||''}><span class="lb">${esc(lab)}</span>
    <span class="tr"><span class="fl" style="width:${Math.max(3,Math.round(val/(max||1)*100))}%"></span></span>
    <span class="nm">${val}${unit||''}</span></div>`;
  function render(){
    if(!ST||!ST.platforms){ document.getElementById('insNote').textContent='数据来源暂不可用，已展示当日静态快照'; return; }
    const PL=(ST.platforms||[]).slice(0,10), mx=Math.max(...PL.map(x=>x.rows),1);
    document.getElementById('insPlat').innerHTML=PL.map(p=>bar(p.id,p.rows,mx,'','data-plat="'+esc(p.id)+'"')).join('');
    const AR=window.KPHomeArtists.unique(ST.topArtists||[],'name',(a,b)=>a.charts>b.charts).slice(0,8), ma=Math.max(...AR.map(x=>x.charts),1);
    document.getElementById('insArt').innerHTML=AR.map(a=>bar(a.name,a.charts,ma,'×','data-artist="'+esc(a.name)+'"')).join('');
    document.getElementById('insDates').innerHTML=(DATES||[]).map(d=>
      `<span class="dchip ${d===CUR?'cur':'old'}" data-d="${d}">${d.slice(5)}</span>`).join('');
    const t=ST.totals||{};
    document.getElementById('insNote').textContent=`本日快照 · ${t.rows||0} 行榜单 / ${t.artists||0} 位艺人 / ${t.platforms||0} 个平台 / ${t.news||0} 条新闻 · 共 ${(DATES||[]).length} 个数据日`;
  }
  document.addEventListener('click',e=>{
    const pb=e.target.closest&&e.target.closest('#insPlat .brow2[data-plat]');
    if(pb){
      const pid=pb.dataset.plat.toLowerCase();
      const idx=(window.__tabs||[]).findIndex(t=>String(t.id).toLowerCase()===pid);
      const btn=idx>=0?document.querySelectorAll('#tabbar button')[idx]:null;
      if(btn){ btn.click(); btn.classList.add('flash'); setTimeout(()=>btn.classList.remove('flash'),1200);
        document.getElementById('tabbar').scrollIntoView({block:'center',behavior:'smooth'}); }
      return;
    }
    const ab=e.target.closest&&e.target.closest('#insArt .brow2[data-artist]');
    if(ab){ window.openArtist&&window.openArtist(ab.dataset.artist); return; }
    const c=e.target.closest('#insDates .dchip'); if(!c) return;
    const d=c.dataset.d; if(d===CUR) return;
    const host=location.hostname;
    const inDaily=/\/daily\//.test(location.pathname);
    if(inDaily||/\.github\.io$/.test(host)||host==='zzl120111.github.io'){
      location.href=inDaily?`${d}.html`:`daily/${d}.html`;
    } else { location.href=`KPOP_音源新闻看板_${d}.html`; }
  });
  render();
})();
