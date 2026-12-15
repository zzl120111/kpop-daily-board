
/* 资料库状态面板：只渲染构建期算好的 data/quality.json */
(function(){
  const Q=window.QUALITY||{}; const n=document.getElementById('qN'); if(!n) return;
  const esc=v=>String(v==null?'':v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ents=Q.entities||{};
  const cards=[
    ['实体总数',Q.total||0,'共 '+Object.keys(ents).length+' 类'],
    ['字段完整率',(Q.coverage||0)+'%','核心字段全齐占比'],
    ['溯源覆盖率',(Q.trace_rate||0)+'%','有 1–4 级来源'],
    ['待复核',Q.pending||0,'缺 2 项以上']
  ];
  n.innerHTML=cards.map(c=>'<div class="qc"><b>'+esc(c[1])+'</b><span>'+esc(c[0])+' · '+esc(c[2])+'</span></div>').join('');
  const miss=(Q.missing||[]).slice(0,8);
  const mx=Math.max(1,...miss.map(x=>x[1]));
  document.getElementById('qBar').innerHTML=miss.length?miss.map(function(x){
    const k=x[0].split(':'), nm=(k[0]==='group'?'团体':k[0]==='member'?'成员':k[0]==='artist'?'艺人':'人物卡')+' · '+k[1];
    return '<div class="qrow"><span>'+esc(nm)+'</span><div class="qt"><i style="width:'+Math.round(x[1]/mx*100)+'%"></i></div><em>缺 '+x[1]+'</em></div>';
  }).join(''):'<div class="qnote">暂无缺失记录</div>';
  const VL={official:'官方',chart:'榜单',media:'媒体',aggregate:'聚合',unverified:'无来源'};
  const vl=Q.verify||{};
  document.getElementById('qVl').innerHTML=Object.keys(vl).map(k=>'<span class="qv">'+esc(VL[k]||k)+'<b>'+vl[k]+'</b></span>').join('');
  const per=Object.keys(ents).map(k=>{const e=ents[k];return (k==='group'?'团体':k==='member'?'成员':k==='artist'?'艺人':'人物卡')+' '+e.n+' 条 / 完整率 '+e.rate+'%';}).join('　');
  document.getElementById('qNote').innerHTML=esc(per)+'<br>审计时间 '+esc(Q.generated||'—')+' · 口径：'+esc(Q.rule||'')+' · 信源六级：官方 100 / 榜单 95 / 韩媒 80 / 娱乐媒体 65 / 垂媒 50 / 自媒体 30（仅线索）';
})();
