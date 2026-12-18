
/* 多团对比：选 2–3 团并排看档案与在榜表现，数据来自 data/compare.json */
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
  const wrap=document.getElementById('cmChips'); if(!wrap) return;
  const D=window.CMP||{}, sets=uniqueArtists(D.sets||[],'name',(a,b)=>(a.doc||0)>(b.doc||0)||((a.doc||0)===(b.doc||0)&&(a.npl||0)>(b.npl||0))), mx=D.mx||{};
  window.__cmp={ok:true};
  if(!sets.length){ document.getElementById('cmTable').innerHTML='<div class="ixnote">暂无对比数据</div>'; return; }
  let sel=sets.slice(0,3).map(x=>x.id);

  const METRICS=[
    {k:'doc', n:'档案完整度', u:'%', max:mx.doc||100, fmt:v=>v.toFixed(1)},
    {k:'members', n:'成员规模', u:'人', max:mx.members||1, fmt:v=>v||'—'},
    {k:'songs', n:'在榜曲数', u:'首', max:mx.songs||1, fmt:v=>v},
    {k:'one', n:'榜一位', u:'首', max:1, fmt:v=>v},
    {k:'best', n:'最佳位次', u:'', max:0, inv:true, fmt:v=>v?('#'+v):'—'},
    {k:'npl', n:'跨榜数', u:'榜', max:mx.npl||8, fmt:v=>v},
    {k:'days', n:'在榜天数', u:'日', max:mx.days||1, fmt:v=>v}
  ];

  function draw(){
    const list=sets.filter(x=>sel.includes(x.id));
    document.getElementById('cmHint').textContent=sel.length+' / 3 团已选 · 点 chip 增删 · 已知别名合并，保留一条原始统计';
    document.getElementById('cmChips').innerHTML=sets.map(x=>{
      const on=sel.includes(x.id);
      return '<button class="cmchip" type="button" data-id="'+esc(x.id)+'" aria-pressed="'+on+'">'+esc(x.name)+'</button>';
    }).join('');
    let h='<div class="cmrow head" style="grid-template-columns:92px repeat('+list.length+',1fr)"><span class="cmk">维度</span>';
    list.forEach(x=>{ h+='<span class="cmk"><b style="display:block;font-size:12.5px;color:var(--tx1);font-weight:700">'+esc(x.name)+'</b>'+
      '<span style="font-size:10px">'+esc(x.genLabel||'')+(x.disputed?' · 有争议':'')+'</span></span>'; });
    h+='</div>';
    METRICS.forEach(m=>{
      h+='<div class="cmrow" style="grid-template-columns:92px repeat('+list.length+',1fr)"><span class="cmk">'+m.n+'</span>';
      list.forEach(x=>{
        const v=x[m.k]||0;
        let pct;
        if(m.inv) pct=v?Math.max(0,100-v):0;
        else pct=m.max?Math.min(100,v/m.max*100):0;
        const weak=(m.k==='doc'&&v<50)||(m.k==='members'&&!v);
        h+='<div class="cmv'+(weak?' weak':'')+'"><b>'+m.fmt(v)+(m.u&&v?'<small>'+m.u+'</small>':'')+'</b>'+
           '<i><u style="width:'+Math.round(pct)+'%"></u></i></div>';
      });
      h+='</div>';
    });
    if(list.length){
      const deb=L=>{const r=sets.find(x=>x.id===L); return r&&r.deb?'<span class="tag">出道 '+esc(r.deb)+'</span>':'';};
      h+='<div class="cmrow" style="grid-template-columns:92px repeat('+list.length+',1fr)"><span class="cmk">出道 / 公司</span>';
      list.forEach(x=>{ h+='<div style="font-size:10.5px;color:var(--tx4);line-height:1.6">'+esc(x.deb||'—')+'<br>'+esc(x.co||'—')+'</div>'; });
      h+='</div>';
    }
    document.getElementById('cmTable').innerHTML=h;
  }

  document.getElementById('cmChips').addEventListener('click',function(e){
    const b=e.target.closest('.cmchip'); if(!b) return;
    const id=b.dataset.id;
    if(sel.includes(id)){
      if(sel.length<=2) return;
      sel=sel.filter(x=>x!==id);
    } else {
      sel=sel.concat(id).slice(-3);
    }
    draw();
  });
  draw();
})();
