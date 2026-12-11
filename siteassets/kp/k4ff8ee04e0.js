
/* ================= 3.1 · 丝滑动效层 ================= */
(function(){
  const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* 顶部滚动进度条 */
  const bar=document.createElement('div'); bar.id='pbar'; document.body.appendChild(bar);
  let raf=0;
  const onScroll=()=>{ if(raf) return; raf=requestAnimationFrame(()=>{
    const h=document.documentElement.scrollHeight-innerHeight;
    bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'; raf=0; }); };
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  /* 分块入场（含子元素错峰） */
  const blocks=[...document.querySelectorAll('section, .inscard, .bcard, .news, .mcard')];
  const framed=(window.self!==window.top);
  if(!framed && 'IntersectionObserver' in window){
    document.documentElement.classList.add('anim');
    blocks.forEach(el=>{ if(!el.classList.contains('reveal')) el.classList.add('reveal'); });
  } else {
    document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));
  }
  const io=new IntersectionObserver(es=>{
    es.forEach(e=>{ if(!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
    });
  },{threshold:0,rootMargin:'0px 0px -4% 0px'});
  blocks.forEach(b=>io.observe(b));
  setTimeout(()=>blocks.forEach(b=>b.classList.add('in')),1500);

  /* 数字滚动 */
  function countUp(el){
    const raw=el.dataset.v||el.textContent.trim(), num=parseFloat(raw.replace(/[^\d.]/g,''));
    if(!isFinite(num)||num<2||RM) return;
    const suf=raw.replace(/[\d.,]/g,''); let t0=0;
    const step=ts=>{ t0=t0||ts; const p=Math.min(1,(ts-t0)/620), e=1-Math.pow(1-p,3);
      el.textContent=Math.round(num*e)+suf; if(p<1) requestAnimationFrame(step); };
    el.textContent='0'+suf; requestAnimationFrame(step);
  }

  /* 光斑跟随（桌面） */
  if(!RM) document.addEventListener('pointermove',e=>{
    const g=e.target.closest('.glass'); if(!g) return;
    const r=g.getBoundingClientRect();
    g.style.setProperty('--mx',(e.clientX-r.left)+'px');
    g.style.setProperty('--my',(e.clientY-r.top)+'px');
  },{passive:true});

  /* View Transition 包装：资料库 / 成员页 / 搜索 跳转 */
  const wrap=(fn)=>function(){ 
    if(RM||!document.startViewTransition) return fn.apply(this,arguments);
    const r=fn.apply(this,arguments);
    try{
      const t=document.startViewTransition(()=>{});
      ['finished','ready','updateCallbackDone'].forEach(k=>{ if(t&&t[k]&&t[k].catch) t[k].catch(()=>{}); });
    }catch(e){}
    return r;
  };
  ['__openMember','openArtist','__openSong'].forEach(k=>{ if(typeof window[k]==='function') window[k]=wrap(window[k]); });
  setTimeout(()=>{ if(document.getElementById('insArt')&&!document.getElementById('insArt').children.length){
      document.getElementById('insArt').innerHTML='<div class="sk"></div><div class="sk"></div><div class="sk"></div>'; } },60);

  /* 平滑锚点：补导航高度 */
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]'); if(!a) return;
    const t=document.querySelector(a.getAttribute('href')); if(!t) return;
    e.preventDefault(); const top=t.getBoundingClientRect().top+scrollY-64;
    scrollTo({top,behavior:RM?'auto':'smooth'});
  });
  setTimeout(()=>document.querySelectorAll('.kpi b,.stat b,.brow2 .nm').forEach(countUp),700);
})();
