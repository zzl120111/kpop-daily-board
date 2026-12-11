
/* ===== 5.1.1 · 悬浮件高度联动 ===== */
(function(){
  const gf=document.getElementById('gfloat'), root=document.documentElement;
  function sync(){
    if(!gf) return;
    const h=Math.round(gf.getBoundingClientRect().height);
    root.style.setProperty('--gfb',(h||64)+'px');
  }
  sync(); addEventListener('resize',sync); addEventListener('orientationchange',sync);
  if(window.ResizeObserver){ new ResizeObserver(sync).observe(gf); }
  setTimeout(sync,400);
})();
