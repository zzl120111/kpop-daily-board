
/* ================= 5.1 · 主题控制（自动 / 浅 / 深） ================= */
(function(){
  const K='kpulse.theme', mq=matchMedia('(prefers-color-scheme: light)');
  const root=document.documentElement, seg=document.getElementById('tseg');
  let meta=document.querySelector('meta[name="theme-color"]');
  if(!meta){ meta=document.createElement('meta'); meta.name='theme-color'; document.head.appendChild(meta); }
  function apply(){
    const t=localStorage.getItem(K)||'auto';
    const light = t==='light' || (t==='auto' && mq.matches);
    root.setAttribute('data-theme', light?'light':'dark');
    meta.content = light ? '#eef1f7' : '#06070b';
    if(seg) [].slice.call(seg.children).forEach(function(b){ b.classList.toggle('on', b.dataset.t===t); });
  }
  apply();
  if(seg) seg.addEventListener('click', function(e){
    const b=e.target.closest('b[data-t]'); if(!b) return;
    try{ localStorage.setItem(K,b.dataset.t); }catch(e){} apply();
  });
  if(mq.addEventListener) mq.addEventListener('change',apply); else if(mq.addListener) mq.addListener(apply);
  window.__theme={apply:apply};
})();
