
/* ================= 3.0 · 数据洞察：读 DB 预聚合 ================= */
(function(){
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ST={"date": "2026-10-10", "totals": {"rows": 0, "artists": 0, "platforms": 0, "news": 0}, "platforms": [], "topArtists": [], "topSongs": [], "types": [{"type": "个人歌手", "n": 52}, {"type": "女团", "n": 22}, {"type": "男团", "n": 20}, {"type": "团体", "n": 5}, {"type": "乐队", "n": 5}]}, DATES=["2026-12-08", "2026-12-09", "2026-12-10", "2026-12-11"];
  const CUR='2026-10-10';
  const bar=(lab,val,max,unit,attr)=>`<div class="brow2${attr?' clickable':''}" ${attr||''}><span class="lb">${esc(lab)}</span>
    <span class="tr"><span class="fl" style="width:${Math.max(3,Math.round(val/(max||1)*100))}%"></span></span>
    <span class="nm">${val}${unit||''}</span></div>`;
  function render(){
    if(!ST||!ST.platforms){ document.getElementById('insNote').textContent='数据来源暂不可用，已展示当日静态快照'; return; }
    const PL=(ST.platforms||[]).slice(0,10), mx=Math.max(...PL.map(x=>x.rows),1);
    document.getElementById('insPlat').innerHTML=PL.map(p=>bar(p.id,p.rows,mx,'','data-plat="'+esc(p.id)+'"')).join('');
    const AR=(ST.topArtists||[]).slice(0,8), ma=Math.max(...AR.map(x=>x.charts),1);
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
