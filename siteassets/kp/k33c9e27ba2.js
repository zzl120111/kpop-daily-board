
/* ===== 玻璃交互：跟随高光 / 扫光 / 按下涟漪 ===== */
(function(){
  const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  if(fine){
    let cur=null, raf=0, mx=0, my=0;
    document.addEventListener('pointermove', e=>{
      const t = e.target.closest('.glass');
      if(t !== cur){
        if(cur) cur.style.setProperty('--gop', 0);
        cur = t;
      }
      if(!t) return;
      mx = e.clientX; my = e.clientY;
      if(raf) return;
      raf = requestAnimationFrame(()=>{
        raf = 0;
        const r = cur.getBoundingClientRect();
        if(!r.width) return;
        cur.style.setProperty('--gx', ((mx-r.left)/r.width*100).toFixed(1)+'%');
        cur.style.setProperty('--gy', ((my-r.top)/r.height*100).toFixed(1)+'%');
        cur.style.setProperty('--gop', .24);
      });
    }, {passive:true});
    window.addEventListener('blur', ()=>{ if(cur){cur.style.setProperty('--gop',0); cur=null;} });
  }

  document.addEventListener('pointerdown', e=>{
    const t = e.target.closest('.glass');
    if(!t) return;
    const r = t.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 1.2;
    const sp = document.createElement('span');
    sp.className = 'ripple';
    sp.style.width = sp.style.height = size + 'px';
    sp.style.left = (e.clientX - r.left) + 'px';
    sp.style.top  = (e.clientY - r.top)  + 'px';
    t.appendChild(sp);
    setTimeout(()=>sp.remove(), 700);
    t.classList.add('press');
    const up = ()=>t.classList.remove('press');
    document.addEventListener('pointerup', up, {once:true});
    document.addEventListener('pointercancel', up, {once:true});
  }, {passive:true});
})();
