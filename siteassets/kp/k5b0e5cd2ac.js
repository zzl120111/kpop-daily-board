
/* ==== 沉浸式交互：进度条 / 快捷键 / 手势 / 数字滚动 ==== */
(function(){
  const prog=document.createElement('div');prog.className='prog';document.body.appendChild(prog);
  const lite={get matches(){return matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('kp-mobile-saver')}};
  const skip=()=>lite.matches||document.hidden;
  let pending=0;
  const up=()=>{pending=0;if(skip())return;const h=document.documentElement;const max=h.scrollHeight-window.innerHeight;
    const p=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;
    prog.style.width=(p*100).toFixed(2)+'%';};
  const queue=()=>{if(!pending&&!skip())pending=requestAnimationFrame(up);};
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue,{passive:true}); queue();

  document.querySelectorAll('#ytKpiBox .ytk .n').forEach(el=>{
    if(skip())return;
    const m=el.textContent.trim().match(/^([\d.]+)(.*)$/); if(!m) return;
    const target=parseFloat(m[1]), suf=m[2]; if(!isFinite(target)||target<10) return;
    const dec=(m[1].split('.')[1]||'').length; let t0=null;
    const tick=ts=>{ if(skip()){el.textContent=m[1]+suf;return;} t0=t0??ts; const p=Math.min(1,(ts-t0)/1000), e=1-Math.pow(1-p,3);
      el.textContent=(target*e).toFixed(dec)+suf;
      if(p<1) requestAnimationFrame(tick); else el.textContent=m[1]+suf; };
    requestAnimationFrame(tick);
  });

  const sheet=document.getElementById('ksheet');
  const openK=()=>sheet&&sheet.classList.add('on');
  const closeK=()=>sheet&&sheet.classList.remove('on');
  if(sheet) sheet.addEventListener('click',e=>{ if(e.target.closest('[data-kclose]')) closeK(); });
  const kb=document.getElementById('kbtn'); if(kb) kb.addEventListener('click',openK);

  const bbox=document.getElementById('boardBox');
  if(bbox){ let sx=0,sy=0,st=0;
    bbox.addEventListener('touchstart',e=>{const q=e.touches[0];sx=q.clientX;sy=q.clientY;st=Date.now();},{passive:true});
    bbox.addEventListener('touchend',e=>{const q=e.changedTouches[0];const dx=q.clientX-sx,dy=q.clientY-sy;
      if(Date.now()-st<620&&Math.abs(dx)>58&&Math.abs(dy)<44) switchBoard(curBoard+(dx<0?1:-1));},{passive:true});
  }

  document.addEventListener('keydown',e=>{
    const tag=(e.target.tagName||'').toLowerCase();
    if(tag==='input'||tag==='textarea'){
      if(e.key==='Escape'){ e.target.blur(); if(e.target.id==='bq2'){ e.target.value=''; e.target.dispatchEvent(new Event('input')); } }
      return;
    }
    if(e.metaKey||e.ctrlKey||e.altKey) return;
    if(e.key>='1'&&e.key<='7'){ const a=[...document.querySelectorAll('.navin a')][+e.key-1]; if(a) a.click(); }
    else if(e.key==='ArrowRight'){ switchBoard(curBoard+1); e.preventDefault(); }
    else if(e.key==='ArrowLeft'){ switchBoard(curBoard-1); e.preventDefault(); }
    else if(e.key==='/'){ e.preventDefault(); if(bqi) bqi.focus(); }
    else if(e.key==='r'||e.key==='R'){ if(dice) dice(); }
    else if(e.key==='?'){ sheet&&(sheet.classList.contains('on')?closeK():openK()); }
    else if(e.key==='Escape'){ closeK(); (typeof dhide==='function')&&dhide();
      document.querySelectorAll('.brow.open').forEach(x=>x.classList.remove('open'));
      document.querySelectorAll('.bexp.in').forEach(x=>x.classList.remove('in')); }
  });
})();
