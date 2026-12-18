
/* 音源大数据：纪录殿堂 / 异动告警 / 冷门长尾 / 团体六维雷达 / 平台覆盖（UNIVERSE 第 5 步） */
(function(){
  const uniqueArtists=window.KPHomeArtists.unique;

  const esc=v=>String(v==null?'':v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const D=window.SOUND||{}; const sn=document.getElementById('sdN'); if(!sn) return;
  const days=(D.days||[]).length, tot=D.total||0, plats=(D.coverage||[]).length;
  document.getElementById('sdN').innerHTML=[
    ['曲库', tot, 'KPOP 曲目（去重后）'],
    ['快照', days, '逐日可比对的天数'],
    ['平台', plats, '韩系主榜口径'],
    ['冷门长尾', D.rare_total||0, '双榜以上 · 51–100 位']
  ].map(x=>'<div class="qc"><b>'+x[1]+'</b><span>'+esc(x[0])+' · '+esc(x[2])+'</span></div>').join('');

  const recs=D.records||[];
  document.getElementById('sdRec').innerHTML=recs.map(r=>{
    return '<div class="sdc"><div class="k">'+esc(r.kick)+'</div>'+
      '<div class="v">'+esc(r.value)+(r.unit?'<i>'+esc(r.unit)+'</i>':'')+'</div>'+
      '<div class="n">'+esc(r.label)+' · '+esc(r.note)+'</div></div>';
  }).join('');

  const md=document.getElementById('sdMoveDay');
  if(md) md.textContent=D.prev?('位次差 '+D.prev+' → '+D.latest):'最近两个快照日';
  const drawMv=(list,cls)=>list.length?list.map(m=>
      '<div class="mvrow"><span>'+esc(m.t)+'<em>'+esc(m.ar)+' · '+esc(m.p)+'</em></span>'+
      '<b class="'+cls+'">'+(cls==='up'?'+':'−')+esc(m.d)+'</b></div>').join(''):'<div class="ixnote">无</div>';
  document.getElementById('sdMove').innerHTML=
    '<div><h4>上升 '+((D.moves||{}).up||[]).length+' 条</h4>'+drawMv(((D.moves||{}).up||[]).slice(0,6),'up')+'</div>'+
    '<div><h4>下降 '+((D.moves||{}).down||[]).length+' 条</h4>'+drawMv(((D.moves||{}).down||[]).slice(0,6),'dn')+'</div>';

  const rn=document.getElementById('sdRareN'); if(rn) rn.textContent='共 '+esc(D.rare_total||0)+' 首 · 按在榜天数';
  document.getElementById('sdRare').innerHTML=(D.rare||[]).map((r,i)=>
    '<div class="rarow"><b>'+(i+1)+'</b><span>'+esc(r.t)+'<em style="font-style:normal;color:var(--tx4)"> · '+esc(window.KPHomeArtists.display(r.ar))+'</em></span>'+
    '<b>#'+esc(r.pk)+'</b><b>'+esc(r.d||0)+'日/'+esc(r.npl||0)+'榜</b></div>').join('')||'<div class="ixnote">暂无</div>';

  const G=D.radar||{};
  const groups=uniqueArtists(G.groups||[],'ar'), axes=G.axes||[];
  const cv=document.getElementById('sdChips'), box=document.getElementById('sdRadar');
  const metricKeys=['songs','one','best','npl','days','score'];
  const units=['首','首','位','榜','天','分'];
  const val=n=>typeof n==='number'&&Number.isFinite(n);
  const fmt=n=>val(n)?new Intl.NumberFormat('zh-CN',{maximumFractionDigits:2}).format(n):'—';
  let selectedGroup=null;
  function radar(g){
    const N=axes.length, R=94, cx=160, cy=135;
    if(!N)return '';
    const pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/N;return [cx+Math.cos(a)*r, cy+Math.sin(a)*r];};
    const polygon=k=>axes.map((_,i)=>pt(i,R*k).map(v=>v.toFixed(1)).join(',')).join(' ');
    const rings=[.25,.5,.75,1].map(k=>'<polygon points="'+polygon(k)+'" fill="none" stroke="var(--line,#59617c)" stroke-width="1"/>').join('');
    const av=g.axes||[];
    const dots=axes.map((a,i)=>{
      const mid=pt(i,R), outer=pt(i,R+21), norm=av[i], q=val(norm)?pt(i,R*Math.min(100,Math.max(0,norm))/100):null;
      const text='<text x="'+outer[0]+'" y="'+outer[1]+'" fill="var(--tx2,#bec4df)" font-size="11.5" text-anchor="middle" dominant-baseline="middle">'+esc(a)+'</text>';
      const dot=q?'<circle data-radar-point="'+i+'" cx="'+q[0]+'" cy="'+q[1]+'" r="9" fill="#f17fae" stroke="var(--tx,#fff)" stroke-width="1.5"><title>'+esc(a)+' · '+fmt(g[metricKeys[i]])+'</title></circle>':'';
      return '<line x1="'+cx+'" y1="'+cy+'" x2="'+mid[0]+'" y2="'+mid[1]+'" stroke="var(--line,#59617c)"/>'+text+dot;
    }).join('');
    const poly=axes.every((_,i)=>val(av[i]))?'<polygon points="'+axes.map((_,i)=>pt(i,R*Math.min(100,Math.max(0,av[i]))/100).join(',')).join(' ')+'" fill="rgba(255,92,150,.16)" stroke="rgba(255,92,150,.75)" stroke-width="1.6"/>':'';
    return '<svg class="kp-radar-svg" viewBox="0 0 320 270" role="img" aria-label="团体数据雷达。下方列出全部数值，可用键盘查看。">'+rings+poly+dots+'</svg>';
  }
  function showMetric(i){
    const g=selectedGroup; if(!g||!axes[i])return;
    box.querySelectorAll('[data-radar-metric]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.radarMetric===i)));
    const raw=g[metricKeys[i]], norm=g.axes?.[i];
    box.querySelector('.kp-radar-reading').textContent=g.ar+' · '+axes[i]+'：'+fmt(raw)+(val(raw)?' '+units[i]:'')+'；图上归一化：'+fmt(norm);
  }
  function render(g){
    selectedGroup=g;
    const start=D.days?.[0], end=D.days?.at(-1);
    box.innerHTML=radar(g)+'<div class="sdvals kp-radar-data">'+
      '<strong>'+esc(g.ar)+'</strong><p class="ixnote">'+esc(start&&end?start+' 至 '+end:'已归档快照')+' · 区间汇总，不是单日播放量。</p>'+
      '<div class="kp-radar-reading" aria-live="polite"></div>'+
      axes.map((a,i)=>'<button type="button" class="kp-radar-metric" data-radar-metric="'+i+'" aria-pressed="false"><span>'+esc(a)+'</span><b>'+fmt(g[metricKeys[i]])+(val(g[metricKeys[i]])?' '+units[i]:'')+'</b><small>图上 '+fmt(g.axes?.[i])+'</small></button>').join('')+'</div>';
    [...cv.children].forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.ar===g.ar)));
    showMetric(0);
  }
  box.addEventListener('click',e=>{
    const target=e.target.closest('[data-radar-point],[data-radar-metric]');
    if(target)showMetric(Number(target.dataset.radarPoint??target.dataset.radarMetric));
  });
  cv.innerHTML=groups.map((g,i)=>'<button class="sdc2" type="button" data-ar="'+esc(g.ar)+'" aria-pressed="'+(i===0)+'">'+esc(g.ar)+'</button>').join('');
  if(groups.length) render(groups[0]); else box.innerHTML='<div class="ixnote">暂无</div>';
  cv.addEventListener('click',function(e){
    const b=e.target.closest('.sdc2'); if(!b) return;
    const g=groups.find(x=>x.ar===b.dataset.ar); if(g) render(g);
  });

  document.getElementById('sdCov').innerHTML=(D.coverage||[]).map(function(c){
    const mx=Math.max.apply(null,(D.coverage||[]).map(x=>x.n||1));
    return '<div class="covrow"><span>'+esc(c.zh)+'</span><i><b style="width:'+Math.round((c.n||0)/mx*100)+'%"></b></i><em>'+esc(c.n||0)+'</em></div>';
  }).join('');
})();
