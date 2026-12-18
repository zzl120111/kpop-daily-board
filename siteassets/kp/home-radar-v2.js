
/* 音源大数据：纪录殿堂 / 异动告警 / 冷门长尾 / 团体六维雷达 / 平台覆盖（UNIVERSE 第 5 步） */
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
    '<div class="rarow"><b>'+(i+1)+'</b><span>'+esc(r.t)+'<em style="font-style:normal;color:var(--tx4)"> · '+esc(r.ar)+'</em></span>'+
    '<b>#'+esc(r.pk)+'</b><b>'+esc(r.d||0)+'日/'+esc(r.npl||0)+'榜</b></div>').join('')||'<div class="ixnote">暂无</div>';

  const G=D.radar||{};
  const groups=uniqueArtists(G.groups||[],'ar'), axes=G.axes||[];
  const cv=document.getElementById('sdChips'), box=document.getElementById('sdRadar');
  function radar(g){
    const N=axes.length, R=100, cx=160, cy=152;
    const pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/N;return [cx+Math.cos(a)*r, cy+Math.sin(a)*r];};
    let rings='';
    [0.25,0.5,0.75,1].forEach(function(k){
      const pts=axes.map((_,i)=>pt(i,R*k).map(v=>v.toFixed(1)).join(',')).join(' ');
      rings+='<polygon points="'+pts+'" fill="none" stroke="rgba(160,175,225,'+(k===1?.3:.14)+')" stroke-width="1"/>';
    });
    let spokes='', labels='';
    axes.forEach(function(a,i){
      const p=pt(i,R), l=pt(i,R+22);
      spokes+='<line x1="'+cx+'" y1="'+cy+'" x2="'+p[0].toFixed(1)+'" y2="'+p[1].toFixed(1)+'" stroke="rgba(160,175,225,.16)"/>';
      labels+='<text x="'+l[0].toFixed(1)+'" y="'+l[1].toFixed(1)+'" fill="rgba(205,215,242,.66)" font-size="10.5" text-anchor="middle" dominant-baseline="middle">'+esc(a)+'</text>';
    });
    const av=(g.axes||[]);
    const vals=axes.map((_,i)=>pt(i,R*Math.max(2,av[i]||0)/100));
    const poly='<polygon points="'+vals.map(v=>v[0].toFixed(1)+','+v[1].toFixed(1)).join(' ')+
      '" fill="rgba(255,92,150,.18)" stroke="rgba(255,92,150,.72)" stroke-width="1.6"/>';
    const dots=vals.map((v,i)=>{
      const out=pt(i,R*Math.max(2,av[i]||0)/100+13);
      return '<circle cx="'+v[0].toFixed(1)+'" cy="'+v[1].toFixed(1)+'" r="2.8" fill="#ffc2d8"/>'+
        '<text x="'+(out[0]).toFixed(1)+'" y="'+(out[1]).toFixed(1)+'" fill="rgba(255,255,255,.9)" font-size="9.5" text-anchor="middle" dominant-baseline="middle">'+(av[i]||0)+'</text>';
    }).join('');
    return '<svg viewBox="0 0 320 304">'+rings+spokes+labels+poly+dots+'</svg>';
  }
  function render(g){
    box.innerHTML=radar(g)+'<div class="sdvals">'+
      '<div class="sdval" style="font-size:12px;color:var(--tx)"><b style="font-weight:700">'+esc(g.ar)+'</b></div>'+
      '<div class="ixnote" style="margin:0 0 6px">'+esc(g.note||'')+'</div>'+
      axes.map((a,i)=>'<div class="sdval"><span>'+esc(a)+'</span><i><b style="width:'+((g.axes||[])[i]||0)+'%"></b></i><em>'+((g.axes||[])[i]||0)+'</em></div>').join('')+
      '</div>';
    [...cv.children].forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.ar===g.ar)));
  }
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
