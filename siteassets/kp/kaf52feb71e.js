
/* ================= 5.0 · 交互运行时（涟漪 / 扫光 / 滚动探针 / 条形生长） ================= */
(function(){
  const lite={get matches(){return matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('kp-mobile-saver')}};
  const skip=()=>lite.matches||document.hidden;
  const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
  const SEL='button,.chip,.tabbar button,.bdice,.alink,.slink,.lchip,.srow';

  /* 涟漪：按下即扩散，660ms 自动回收 */
  if(!skip()) document.addEventListener('pointerdown',function(e){
    if(skip())return;
    const el=e.target.closest&&e.target.closest(SEL); if(!el) return;
    const r=el.getBoundingClientRect(), d=Math.max(r.width,r.height)*1.9;
    el.classList.add('fx-rip');
    const s=document.createElement('i'); s.className='rip';
    s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left)+'px;top:'+(e.clientY-r.top)+'px';
    el.appendChild(s); setTimeout(function(){ s.remove(); },620);
  },{passive:true});

  /* 扫光：仅精确指针，lazily 注入，不污染重渲染 */
  if(fine&&!skip()) document.addEventListener('pointerover',function(e){
    if(skip())return;
    const el=e.target.closest&&e.target.closest(SEL); if(!el||el.querySelector(':scope>i.sheen')) return;
    el.classList.add('fx-sh');
    const i=document.createElement('i'); i.className='sheen'; el.appendChild(i);
    setTimeout(function(){ i.remove(); },760);
  },{passive:true});

  /* 导航：滚动收起 + 当前区块高亮 */
  const nav=document.querySelector('nav');
  const secs=[].slice.call(document.querySelectorAll('section[id]'));
  const links=[].slice.call(document.querySelectorAll('nav a[href^="#"]'));
  let lastY=window.scrollY, tick=0;
  function spy(){
    const y=window.scrollY+140; let cur='';
    for(let i=0;i<secs.length;i++){ if(secs[i].offsetTop<=y) cur=secs[i].id; }
    links.forEach(function(a){ a.classList.toggle('on', a.getAttribute('href')==='#'+cur); });
  }
  window.addEventListener('scroll',function(){
    if(tick) return;
    tick=requestAnimationFrame(function(){
      tick=0; const y=window.scrollY;
      if(nav){
        nav.classList.toggle('navmini', y>70);
        if(y>280 && y>lastY+8) nav.classList.add('navhide');
        else if(y<lastY-8 || y<120) nav.classList.remove('navhide');
      }
      lastY=y; spy();
    });
  },{passive:true});
  setTimeout(spy,320);


  /* 数字收尾回弹 */
  if(!skip()) setTimeout(function(){
    if(skip())return;
    [].slice.call(document.querySelectorAll('.cnt,.big,.hstats b')).forEach(function(el,i){
      setTimeout(function(){ el.classList.add('pop'); }, i*45);
    });
  },1500);

  window.addEventListener('pageshow',function(){ if(nav) nav.classList.remove('navhide'); });
})();
