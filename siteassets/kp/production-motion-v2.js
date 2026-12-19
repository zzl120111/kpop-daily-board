
/* ================= 3.1 · 丝滑动效层 ================= */
(function(){
  const lite={get matches(){return matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('kp-mobile-saver')}};
  const skip=()=>lite.matches||document.hidden;
  const syncVisibility=()=>document.documentElement.classList.toggle('kp-motion-paused',document.hidden);
  document.addEventListener('visibilitychange',syncVisibility);
  syncVisibility();

  /* 顶部滚动进度条 */
  const bar=document.createElement('div'); bar.id='pbar'; document.body.appendChild(bar);
  let raf=0;
  const onScroll=()=>{ if(raf||document.hidden) return; raf=requestAnimationFrame(()=>{
    const h=document.documentElement.scrollHeight-innerHeight;
    bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'; raf=0; }); };
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  /* 分块入场（含子元素错峰） */
  const blocks=[...document.querySelectorAll('section, .inscard, .bcard, .news, .mcard')];
  const framed=(window.self!==window.top);
  if(!framed && !skip() && 'IntersectionObserver' in window){
    document.documentElement.classList.add('anim');
    blocks.forEach(el=>{ if(!el.classList.contains('reveal')) el.classList.add('reveal'); });
  } else {
    document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));
  }
  if(!framed && !skip() && 'IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>{
    es.forEach(e=>{ if(!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
    });
  },{threshold:0,rootMargin:'0px 0px -4% 0px'});
  blocks.forEach(b=>io.observe(b));
  setTimeout(()=>{io.disconnect();blocks.forEach(b=>b.classList.add('in'));},1500);
  }

  /* 数字滚动 */
  function countUp(el){
    const raw=el.dataset.v||el.textContent.trim(), num=parseFloat(raw.replace(/[^\d.]/g,''));
    if(!isFinite(num)||num<2||skip()) return;
    const suf=raw.replace(/[\d.,]/g,''); let t0=0;
    const step=ts=>{ if(skip()){el.textContent=raw;return;} t0=t0||ts; const p=Math.min(1,(ts-t0)/620), e=1-Math.pow(1-p,3);
      el.textContent=Math.round(num*e)+suf; if(p<1) requestAnimationFrame(step);else el.textContent=raw; };
    el.textContent='0'+suf; requestAnimationFrame(step);
  }

  /* Spotlight Card adaptation: batch pointer reads/writes to one frame. */
  const fine=matchMedia('(hover: hover) and (pointer: fine)');
  let point=null,spotFrame=0,active=null;
  function clearSpot(){
    if(active)active.removeAttribute('data-kp-spotlit');
    active=null;point=null;
    if(spotFrame)cancelAnimationFrame(spotFrame);
    spotFrame=0;
  }
  function paintSpot(){
    spotFrame=0;
    if(!point||skip()||!fine.matches){clearSpot();return;}
    const {el,x,y}=point;
    if(!el.isConnected){clearSpot();return;}
    const r=el.getBoundingClientRect();
    if(active!==el){
      if(active)active.removeAttribute('data-kp-spotlit');
      active=el;
      active.setAttribute('data-kp-spotlit','');
    }
    el.style.setProperty('--mx',(x-r.left)+'px');
    el.style.setProperty('--my',(y-r.top)+'px');
  }
  document.addEventListener('pointermove',e=>{
    if(skip()||!fine.matches||e.pointerType==='touch'){clearSpot();return;}
    const el=e.target instanceof Element&&e.target.closest('main .hero, main .glass.panel');
    if(!el){clearSpot();return;}
    point={el,x:e.clientX,y:e.clientY};
    if(!spotFrame)spotFrame=requestAnimationFrame(paintSpot);
  },{passive:true});
  document.documentElement.addEventListener('pointerleave',clearSpot);
  document.addEventListener('visibilitychange',clearSpot);
  fine.addEventListener('change',clearSpot);
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',clearSpot);

  setTimeout(()=>{ if(document.getElementById('insArt')&&!document.getElementById('insArt').children.length){
      document.getElementById('insArt').innerHTML='<div class="sk"></div><div class="sk"></div><div class="sk"></div>'; } },60);

  /* 平滑锚点：补导航高度 */
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const a=e.target.closest('a[href^="#"]'); if(!a) return;
    let id; try{id=decodeURIComponent(a.hash.slice(1));}catch(e){return;}
    const t=document.getElementById(id); if(!t) return;
    e.preventDefault(); const top=t.getBoundingClientRect().top+scrollY-64;
    scrollTo({top,behavior:skip()?'auto':'smooth'});
  });
  setTimeout(()=>document.querySelectorAll('.kpi b,.stat b,.brow2 .nm').forEach(countUp),700);
})();
