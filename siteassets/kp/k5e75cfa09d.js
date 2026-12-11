
(function(){
  const mark=()=>{document.querySelectorAll('svg:not([aria-hidden]):not([role])').forEach(s=>s.setAttribute('aria-hidden','true'));};
  mark();
  try{new MutationObserver(mark).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}
  const skl=document.querySelector('.skl');
  if(skl) skl.addEventListener('click',()=>{const m=document.getElementById('wrapmain'); if(m) setTimeout(()=>m.focus({preventScroll:true}),0);});
  // 图表：给出可读的替代文本
  const labelCharts=()=>{
    document.querySelectorAll('section').forEach(sec=>{
      const h=sec.querySelector('h2'); if(!h) return;
      const title=(h.textContent||'').replace(/^\s*\d+\s*/,'').replace(/\s+/g,' ').trim().slice(0,20);
      sec.querySelectorAll('svg').forEach((sv,i)=>{
        if(sv.closest('.chip,.tag')) return;
        if(sv.getAttribute('role')==='img') return;
        const tr=sv.closest('tr');
        const row=sv.closest('.ytrow,.bitem,.mvcard,.mxc,.chgrow')||tr;
        const nmEl=row&&(row.querySelector('.mt b')||row.querySelector('td:nth-child(2)')||row.querySelector('.nm,.name,.tt'));
        const card=sv.closest('.inscard,.glass,.panel');
        const sub=card&&card.querySelector('h4,h3');
        const t=nmEl?nmEl.textContent.replace(/\s+/g,' ').trim().slice(0,22)
                :(sub?sub.textContent.replace(/\s+/g,' ').trim().slice(0,16):title);
        sv.setAttribute('role','img'); sv.removeAttribute('aria-hidden');
        sv.setAttribute('aria-label', t + ' 图表' + (i?' '+(i+1):''));
      });
    });
  };
  labelCharts(); setTimeout(labelCharts,1200);
  [['clog','更新日志'],['dlgWrap','详情面板'],['lib','资料库'],['ins','数据说明']].forEach(([id,label])=>{
    const el=document.getElementById(id); if(!el) return;
    if(!el.getAttribute('role')) el.setAttribute('role','dialog');
    el.setAttribute('aria-modal','true');
    if(!el.getAttribute('aria-label')) el.setAttribute('aria-label',label);
  });
  document.querySelectorAll('#clogBody, #lib, #dlgWrap').forEach(el=>{ if(!el.getAttribute('aria-live')) el.setAttribute('aria-live','off'); });
})();
