
/* 全域索引面板：统一实体索引 + 关系图谱 + 多平台热度，只渲染构建期算好的 data/index/stats.json */
(function(){
  const uniqueArtists=window.KPHomeArtists.unique;

  const X=window.INDEX||{}; const n=document.getElementById('ixN'); if(!n) return;
  const esc=v=>String(v==null?'':v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const kinds=X.kinds||{}, G=X.graph||{}, heat=X.heat||{}, tr=X.trend||{};
  const KL={group:'团体',member:'成员',artist:'艺人',person_card:'人物卡'};
  const cards=[
    ['实体总数',X.total||0,'四类实体去重后'],
    ['图谱 节点/边',(G.nodes||0)+'/'+(G.edges||0),'公司—团体—成员'],
    ['热度覆盖',heat.covered||0,'能对上该快照的榜单'],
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
  const S=uniqueArtists(tr.series||[],'n').slice(0,6), dates=tr.days||[], DAYS=dates.map(d=>d.slice(5));
  const score=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=100;
  const display=v=>score(v)?String(v):'—';
  const numerics=document.getElementById('ixData'), readout=document.getElementById('ixReadout');
  const label=document.getElementById('ixDays');
  if(label) label.textContent=dates.length+' 个快照日 · 当日榜首 = 100';
  const chips=document.getElementById('ixChips'), chart=document.getElementById('ixChart'), lg=document.getElementById('ixLegend');
  if(!S.length||!DAYS.length){ chart.innerHTML='<div class="ixnote">暂无趋势数据</div>'; }
  let focus=-1, activeDay=Math.max(0,DAYS.length-1);
  let W=640,H=240,iw,ih; const P={l:34,r:42,t:18,b:28};
  const ys=v=>P.t+ih-ih*(Math.max(0,Math.min(100,v))/100);
  const ND=DAYS.length||1;
  const xd=i=>P.l+(ND<2?iw/2:iw*i/(ND-1));
  function draw(){
    W=Math.max(240,chart.clientWidth||640); H=Math.round(Math.min(280,Math.max(190,W*.32)));
    iw=W-P.l-P.r; ih=H-P.t-P.b;
    const g=[0,25,50,75,100].map(v=>'<line x1="'+P.l+'" y1="'+ys(v)+'" x2="'+(W-P.r)+'" y2="'+ys(v)+'" stroke="rgba(255,255,255,.07)" stroke-width="1"/>'
      +'<text x="'+(P.l-6)+'" y="'+(ys(v)+4)+'" text-anchor="end" font-size="11" fill="rgba(190,200,225,.6)">'+v+'</text>').join('');
    const xlab=DAYS.map((d,i)=>'<text x="'+xd(i)+'" y="'+(H-8)+'" text-anchor="middle" font-size="11" fill="rgba(190,200,225,.55)">'+esc(d)+'</text>').join('');
    let lines='',pts='',labs='';
    S.forEach(function(s,si){
      const col=PAL[si%PAL.length], dim=focus>=0&&focus!==si;
      const op=dim?.28:1, v=s.v||[];
      let path='', started=false;
      dates.forEach((_,i)=>{
        const val=v[i]; if(!score(val)){started=false;return;}
        path+=(started?' L':'M')+xd(i)+','+ys(val);started=true;
        pts+='<circle cx="'+xd(i)+'" cy="'+ys(val)+'" r="'+(focus===si?4:2.6)+'" fill="'+col+'" opacity="'+op+'"><title>'+esc(dates[i]+' · '+s.n+' · '+display(val)+' 分')+'</title></circle>';
        if(focus===si) labs+='<text x="'+xd(i)+'" y="'+(ys(val)-8)+'" text-anchor="middle" font-size="10.5" font-weight="600" fill="'+col+'">'+display(val)+'</text>';
      });
      lines+='<path d="'+path+'" fill="none" stroke="'+col+'" stroke-width="'+(focus===si?2.6:1.7)
        +'" stroke-linejoin="round" stroke-linecap="round" opacity="'+op+'"/>';
    });
    /* 全部模式只在终点标值，纵向过近的自动让位，避免数字堆叠 */
    if(focus<0){
      const ends=S.map(function(s,si){const v=s.v||[];const val=v[DAYS.length-1];
        return {x:xd(DAYS.length-1),y:score(val)?ys(val):null,v:val,c:PAL[si%PAL.length],si:si};})
        .filter(o=>score(o.v)).sort((a,b)=>a.y-b.y);
      let ly=-99;
      ends.forEach(function(o){
        if(Math.abs(o.y-ly)<13) return;
        labs+='<text x="'+o.x+'" y="'+(o.y-8)+'" text-anchor="middle" font-size="10.5" font-weight="600" fill="'+o.c+'">'+display(o.v)+'</text>';
        ly=o.y;
      });
    }
    chart.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Top 艺人热度趋势折线">'+g+xlab+lines+pts+labs+'<line id="ixCursor" y1="'+P.t+'" y2="'+(H-P.b)+'" /></svg>';
    lg.innerHTML=S.map((s,i)=>'<span><i style="background:'+PAL[i%PAL.length]+'"></i>'+esc(s.n)+'</span>').join('');
  }
  function pickDate(i){
    if(!dates[i])return;
    activeDay=i;
    const cursor=document.getElementById('ixCursor');
    if(cursor){cursor.setAttribute('x1',xd(i));cursor.setAttribute('x2',xd(i));}
    if(readout){
      const list=focus<0?S:[S[focus]];
      readout.innerHTML='<time datetime="'+esc(dates[i])+'">'+esc(dates[i])+'</time><div>'
        +list.map(s=>'<span>'+esc(s.n)+' <b>'+display(s.v?.[i])+'</b></span>').join('')+'</div>';
    }
    numerics?.querySelectorAll('button[data-ix-day]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.ixDay)===i)));
  }

  function drawData(){
    if(!numerics||!S.length||!dates.length)return;
    const last=dates.length-1;
    numerics.innerHTML='<div class="ix-data-scroll" tabindex="0" role="region" aria-label="热度分数表，可横向滚动">'
      +'<table><caption>逐日热度分数</caption><thead><tr><th scope="col">艺人</th>'
      +dates.map((d,i)=>'<th scope="col"><button type="button" data-ix-day="'+i+'" title="'+esc(d)+'" aria-label="查看 '+esc(d)+'">'+esc(d.slice(5))+'</button></th>').join('')
      +'<th scope="col">较上期</th></tr></thead><tbody>'
      +S.map((s,i)=>{
        const cur=s.v?.[last],prev=s.v?.[last-1],change=score(cur)&&score(prev)?cur-prev:null;
        return '<tr data-ix-row="'+i+'"><th scope="row"><i style="background:'+PAL[i]+'"></i>'+esc(s.n)+'</th>'
          +dates.map((_,j)=>'<td>'+display(s.v?.[j])+'</td>').join('')
          +'<td class="ix-delta">'+(change===null?'—':(change>0?'+':'')+Number(change.toFixed(4)))+'</td></tr>';
      }).join('')+'</tbody></table></div>';
    numerics.addEventListener('click',e=>{const b=e.target.closest('button[data-ix-day]');if(b)pickDate(Number(b.dataset.ixDay));});
  }

  chips.innerHTML='<button class="ixc" type="button" data-f="-1" aria-pressed="true">全部</button>'
    +S.map((s,i)=>'<button class="ixc" type="button" data-f="'+i+'" aria-pressed="false">'+esc(s.n)+'</button>').join('');
  chips.addEventListener('click',function(e){
    const b=e.target.closest?e.target.closest('.ixc'):null; if(!b) return;
    focus=parseInt(b.dataset.f,10);
    chips.querySelectorAll('.ixc').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    if(S.length&&DAYS.length){draw();pickDate(activeDay);}
    numerics?.querySelectorAll('tr[data-ix-row]').forEach(tr=>tr.classList.toggle('ix-picked',Number(tr.dataset.ixRow)===focus));
  });
  if(S.length&&DAYS.length){
    drawData();draw();pickDate(activeDay);
    if(typeof ResizeObserver==='function') {
      let chartWidth=chart.clientWidth;
      new ResizeObserver(()=>{
        const next=chart.clientWidth;
        if(next&&next!==chartWidth){chartWidth=next;draw();pickDate(activeDay);}
      }).observe(chart);
    }
    chart.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')readAt(e);});
    chart.addEventListener('click',readAt);
  }
  function readAt(e){
    const svg=chart.querySelector('svg');if(!svg)return;
    const ctm=svg.getScreenCTM();if(!ctm)return;
    const x=new DOMPoint(e.clientX,e.clientY).matrixTransform(ctm.inverse()).x;
    const i=Math.min(DAYS.length-1,Math.max(0,Math.round((x-P.l)/iw*(DAYS.length-1))));
    if(i!==activeDay)pickDate(i);
  }
  const TD=document.getElementById('ixTopDay');
  if(TD) TD.textContent=(heat.day||'—')+' · '+(heat.plats||[]).length+' 个平台';
  document.getElementById('ixTop').innerHTML=uniqueArtists(heat.top||[],'n').slice(0,12).map(function(h,i){
    return '<div class="ixrow"><b>'+(i+1)+'</b><span>'+esc(h.n)+'</span><em><strong class="ix-score">'+display(h.s)+'</strong> 分 · 最佳 '+(h.b?'#'+esc(h.b):'—')+' · '+esc(h.p??'—')+' 榜</em></div>';
  }).join('')||'<div class="ixnote">今日无榜单数据</div>';
  document.getElementById('ixHub').innerHTML=uniqueArtists(G.hubs||[],'n',(a,b)=>a.d>b.d).slice(0,12).map(function(h,i){
    return '<div class="ixrow"><b>'+(i+1)+'</b><span>'+esc(h.n)+'</span><em>'+esc(h.d)+' 连</em></div>';
  }).join('')||'<div class="ixnote">暂无图谱</div>';
})();
