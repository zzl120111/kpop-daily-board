
/* 全域索引面板：统一实体索引 + 关系图谱 + 多平台热度，只渲染构建期算好的 data/index/stats.json */
(function(){
  // Only explicit whole-credit identities. Unknown credits, collaborators and name qualifiers stay untouched.
  const aliases=new Map([
    ['NewJeans','뉴진스','NewJeans (뉴진스)','뉴진스 (NewJeans)'],
    ['BTS','방탄소년단','BTS (방탄소년단)','방탄소년단 (BTS)'],
    ['ILLIT','아일릿','ILLIT (아일릿)','아일릿 (ILLIT)'],
    ['Nerd Connection','너드커넥션','너드 커넥션','Nerd Connection (너드커넥션)','너드커넥션 (Nerd Connection)'],
    ['CODE KUNST','코드 쿤스트','코드쿤스트','CODE KUNST (코드 쿤스트)','코드 쿤스트 (CODE KUNST)','코드쿤스트 (CODE KUNST)'],
    ['RESCENE','리센느','RESCENE (리센느)','리센느 (RESCENE)'],
    ['CORTIS','코르티스','CORTIS (코르티스)','코르티스 (CORTIS)'],
    ['AKMU','악뮤','AKMU (악뮤)','악뮤 (AKMU)'],
    ...(typeof HOME_IDENTITIES==='undefined'?[]:HOME_IDENTITIES),
  ].flatMap(([canon,...names])=>[canon,...names].map(n=>[aliasKey(n),canon])));
  function aliasKey(v){
    return String(v??'').normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ').replace(/\s*\(\s*/g,' (').replace(/\s*\)/g,')');
  }
  function uniqueArtists(rows,field,prefer){
    const out=[],slots=new Map();
    for(const row of rows){
      const canon=aliases.get(aliasKey(row[field]));
      if(!canon){out.push(row);continue;}
      if(slots.has(canon)){
        const i=slots.get(canon);
        if(prefer&&prefer(row,out[i]))out[i]={...row,[field]:canon};
      }else{
        slots.set(canon,out.length);out.push({...row,[field]:canon});
      }
    }
    return out;
  }

  const X=window.INDEX||{}; const n=document.getElementById('ixN'); if(!n) return;
  const esc=v=>String(v==null?'':v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const kinds=X.kinds||{}, G=X.graph||{}, heat=X.heat||{}, tr=X.trend||{};
  const KL={group:'团体',member:'成员',artist:'艺人',person_card:'人物卡'};
  const cards=[
    ['实体总数',X.total||0,'四类实体去重后'],
    ['图谱 节点/边',(G.nodes||0)+'/'+(G.edges||0),'公司—团体—成员'],
    ['热度覆盖',heat.covered||0,'能对上今日榜单'],
    ['快照日',(tr.days||[]).length,'参与趋势计算']
  ];
  n.innerHTML=cards.map(c=>'<div class="qc"><b>'+esc(c[1])+'</b><span>'+esc(c[0])+' · '+esc(c[2])+'</span></div>').join('');
  const mx=Math.max(1,...Object.keys(kinds).map(k=>kinds[k]));
  document.getElementById('ixKind').innerHTML=Object.keys(KL).map(function(k){
    return '<div class="qrow"><span>'+esc(KL[k])+'</span><div class="qt"><i style="width:'+Math.round((kinds[k]||0)/mx*100)+'%"></i></div><em>'+esc(kinds[k]||0)+'</em></div>';
  }).join('');
  const co=(X.companies||[]).slice(0,3).map(c=>c.n+'（'+c.d+'）').join('、');
  document.getElementById('ixNote').innerHTML='图谱枢纽公司：'+esc(co||'—')+'<br>索引生成 '+esc(X.generated||'—')+' · 口径：实体按来源归一 id 去重；热度=各平台名次加权（梅隆100% / Genie80% / Bugs70% / FLO60% / VIBE50% / Apple60% / Circle70% / Spotify70%），当日榜首折算为 100，不上榜不给分；已知别名仅展示一次，不叠加热度';

  const PAL=['#ff5c96','#8b5cff','#22dcc0','#ffa63d','#4da3ff','#9be36a'];
  const S=uniqueArtists(tr.series||[],'n').slice(0,6), DAYS=(tr.days||[]).map(d=>d.slice(5));
  const chips=document.getElementById('ixChips'), chart=document.getElementById('ixChart'), lg=document.getElementById('ixLegend');
  if(!S.length){ chart.innerHTML='<div class="ixnote">暂无趋势数据</div>'; return; }
  let focus=-1;
  const W=640,H=240,P={l:30,r:54,t:16,b:28};
  const iw=W-P.l-P.r, ih=H-P.t-P.b;
  const ys=v=>P.t+ih-ih*(Math.max(0,Math.min(100,v))/100);
  const ND=DAYS.length||1;
  const xd=i=>P.l+(ND<2?iw/2:iw*i/(ND-1));
  function draw(){
    const g=[0,25,50,75,100].map(v=>'<line x1="'+P.l+'" y1="'+ys(v)+'" x2="'+(W-P.r)+'" y2="'+ys(v)+'" stroke="rgba(255,255,255,.07)" stroke-width="1"/>'
      +'<text x="'+(P.l-6)+'" y="'+(ys(v)+4)+'" text-anchor="end" font-size="10" fill="rgba(190,200,225,.6)">'+v+'</text>').join('');
    const xlab=DAYS.map((d,i)=>'<text x="'+xd(i)+'" y="'+(H-8)+'" text-anchor="middle" font-size="10" fill="rgba(190,200,225,.55)">'+esc(d)+'</text>').join('');
    let lines='',pts='',labs='';
    S.forEach(function(s,si){
      const col=PAL[si%PAL.length], dim=focus>=0&&focus!==si;
      const op=dim?.28:1, v=s.v||[];
      const poly=v.map((val,i)=>(i?'':'')+xd(i)+','+ys(val)).join(' ');
      lines+='<polyline points="'+poly+'" fill="none" stroke="'+col+'" stroke-width="'+(focus===si?2.6:1.7)
        +'" stroke-linejoin="round" stroke-linecap="round" opacity="'+op+'"/>';
      v.forEach(function(val,i){
        pts+='<circle cx="'+xd(i)+'" cy="'+ys(val)+'" r="'+(focus===si?4:2.6)+'" fill="'+col+'" opacity="'+op+'"/>';
        if(focus===si) labs+='<text x="'+xd(i)+'" y="'+(ys(val)-8)+'" text-anchor="middle" font-size="10.5" font-weight="600" fill="'+col+'">'+Math.round(val)+'</text>';
      });
    });
    /* 全部模式只在终点标值，纵向过近的自动让位，避免数字堆叠 */
    if(focus<0){
      const ends=S.map(function(s,si){const v=s.v||[];const val=v[v.length-1]||0;
        return {x:xd(v.length-1),y:ys(val),v:val,c:PAL[si%PAL.length],si:si};})
        .filter(o=>!o.dim).sort((a,b)=>a.y-b.y);
      let ly=-99;
      ends.forEach(function(o){
        if(Math.abs(o.y-ly)<13) return;
        labs+='<text x="'+o.x+'" y="'+(o.y-8)+'" text-anchor="middle" font-size="10.5" font-weight="600" fill="'+o.c+'">'+Math.round(o.v)+'</text>';
        ly=o.y;
      });
    }
    chart.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Top 艺人热度趋势折线">'+g+xlab+lines+pts+labs+'</svg>';
    lg.innerHTML=S.map((s,i)=>'<span><i style="background:'+PAL[i%PAL.length]+'"></i>'+esc(s.n)+'</span>').join('');
  }
  chips.innerHTML='<button class="ixc" type="button" data-f="-1" aria-pressed="true">全部</button>'
    +S.map((s,i)=>'<button class="ixc" type="button" data-f="'+i+'" aria-pressed="false">'+esc(s.n)+'</button>').join('');
  chips.addEventListener('click',function(e){
    const b=e.target.closest?e.target.closest('.ixc'):null; if(!b) return;
    focus=parseInt(b.dataset.f,10);
    chips.querySelectorAll('.ixc').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    draw();
  });
  draw();
  const TD=document.getElementById('ixTopDay');
  if(TD) TD.textContent=(heat.day||'—')+' · '+(heat.plats||[]).length+' 个平台';
  document.getElementById('ixTop').innerHTML=uniqueArtists(heat.top||[],'n').slice(0,12).map(function(h,i){
    return '<div class="ixrow"><b>'+(i+1)+'</b><span>'+esc(h.n)+'</span><em>'+esc(h.b||'—')+'位/'+esc(h.p||0)+'榜</em></div>';
  }).join('')||'<div class="ixnote">今日无榜单数据</div>';
  document.getElementById('ixHub').innerHTML=(G.hubs||[]).slice(0,12).map(function(h,i){
    return '<div class="ixrow"><b>'+(i+1)+'</b><span>'+esc(h.n)+'</span><em>'+esc(h.d)+' 连</em></div>';
  }).join('')||'<div class="ixnote">暂无图谱</div>';
})();
