
/* ===== 导航水滴滑块 + 滚动高亮 ===== */
(function(){
  const navin=document.querySelector('.navin'); if(!navin) return;
  const links=[...navin.querySelectorAll('a')].filter(a=>(a.getAttribute('href')||'').startsWith('#'));
  links.forEach(a=>{ if(!a.querySelector('span')) a.innerHTML='<span>'+a.innerHTML+'</span>'; });
  const secs=links.map(a=>document.getElementById(a.getAttribute('href').slice(1)));
  const trail=document.createElement('div'); trail.className='navtrail'; navin.appendChild(trail);
  const thumb=document.createElement('div'); thumb.className='navthumb';
  const lb=document.createElement('span'); lb.className='lb'; thumb.appendChild(lb);
  navin.appendChild(thumb);

  let activeEl=null, activeIdx=-1, lockUntil=0, moveTimer=0, lensTimer=0, popTimer=0, scrollTarget=-1;

  let scrollRaf=0;
  function smoothTo(target,dur){
    cancelAnimationFrame(scrollRaf);
    const start=window.scrollY, dist=target-start, t0=performance.now();
    if(Math.abs(dist)<2){ lockUntil=0; return; }
    const step=now=>{
      const p=Math.min(1,(now-t0)/dur), e=1-Math.pow(1-p,3);
      window.scrollTo(0,start+dist*e);
      if(p<1) scrollRaf=requestAnimationFrame(step);
      else { lockUntil=0; spy(); }
    };
    scrollRaf=requestAnimationFrame(step);
  }
  // 用户一动手就交还控制权
  // 用户自己滚动时只打断“程序化跳转”，不能影响滑块跟随
  ['wheel','touchstart','keydown'].forEach(ev=>window.addEventListener(ev,()=>{
    const busy = scrollTarget>=0 || performance.now()<lockUntil;
    cancelAnimationFrame(scrollRaf);
    if(!busy) return;
    scrollTarget=-1; lockUntil=0; popClear(); spy();
  },{passive:true}));

  function geom(el){
    const nb=navin.getBoundingClientRect(), eb=el.getBoundingClientRect();
    return {x:eb.left-nb.left+navin.scrollLeft, y:eb.top-nb.top, w:eb.width, h:eb.height};
  }
  function place(el,animate){
    if(!el){thumb.style.opacity='0';trail.style.opacity='0';return;}
    const g=geom(el); g.x-=4; g.y-=4; g.w+=8; g.h+=8;
    [thumb,trail].forEach(n=>{
      if(!animate){n.style.transition='none';}
      n.style.width=g.w+'px'; n.style.height=g.h+'px';
      n.style.transform=`translate(${g.x.toFixed(1)}px,${g.y.toFixed(1)}px)`;
      n.style.opacity='1';
      if(!animate){void n.offsetWidth;n.style.transition='';}
    });
    if(lb.textContent!==el.textContent.trim()) lb.textContent=el.textContent.trim();
    // 文字等水滴盖上去再“凸起”，避免中途出现空位
    links.forEach(a=>a.classList.toggle('lens',a===el));

    if(animate){
      thumb.classList.add('moving');
      clearTimeout(moveTimer);
      moveTimer=setTimeout(()=>thumb.classList.remove('moving'),360);
    }
  }
  let popEl=null;
  function popClear(){ clearTimeout(popTimer); if(popEl) popEl.classList.remove('pop'); popEl=null; }
  function pop(el){
    popClear();
    if(!el) return;
    el.classList.add('pop'); popEl=el;
    popTimer=setTimeout(popClear,900);          // 兜底，正常由水滴到位触发
  }
  // 水滴滑到位 = 放大结束
  thumb.addEventListener('transitionend',e=>{ if(e.propertyName==='transform') popClear(); });
  function setActive(i,fromScroll){
    if(i===activeIdx&&activeEl){ if(fromScroll) place(activeEl,true); return; }
    if(i!==activeIdx && !fromScroll) pop(links[i]||null);
    activeIdx=i; activeEl=links[i]||null;
    links.forEach((a,k)=>a.classList.toggle('act',k===i));
    place(activeEl,true);
    if(fromScroll&&activeEl&&navin.scrollWidth>navin.clientWidth+4){
      const t=activeEl.offsetLeft-navin.clientWidth/2+activeEl.offsetWidth/2;
      navin.scrollTo({left:Math.max(0,t),behavior:'smooth'});
    }
  }

  let raf=0;
  function spy(){
    raf=0;
    if(scrollTarget>=0){
      if(Math.abs(window.scrollY-scrollTarget)<6 || performance.now()>lockUntil) scrollTarget=-1;
      else return;                                // 平滑滚动途中不抢高亮
    }
    if(performance.now()<lockUntil) return;
    const vh=window.innerHeight, T=Math.max(200,vh*0.35);
    let idx=0;
    secs.forEach((s,i)=>{ if(s){const r=s.getBoundingClientRect(); if(r.top<=T) idx=i;} });
    if(vh+window.scrollY>=document.documentElement.scrollHeight-24) idx=links.length-1;
    setActive(idx,true);
  }
  const onScroll=()=>{if(!raf) raf=requestAnimationFrame(spy);};
  window.addEventListener('scroll',onScroll,{passive:true});

  // 横向可滚动时两端淡出，提示还有内容
  function navEdge(){
    const max=navin.scrollWidth-navin.clientWidth;
    if(max<6){ navin.style.maskImage=navin.style.webkitMaskImage='none'; return; }
    const l=navin.scrollLeft>4, r=navin.scrollLeft<max-4;
    const m='linear-gradient(90deg,'+(l?'transparent 0,#000 22px':'#000 0')+','+(r?'#000 calc(100% - 22px),transparent 100%':'#000 100%')+')';
    navin.style.maskImage=m; navin.style.webkitMaskImage=m;
  }
  navin.addEventListener('scroll',navEdge,{passive:true});
  window.addEventListener('resize',navEdge,{passive:true});
  setTimeout(navEdge,60); setTimeout(navEdge,600);
  window.addEventListener('resize',()=>{spy();place(activeEl,false);},{passive:true});

  links.forEach((a,i)=>{

    a.addEventListener('click',e=>{
      e.preventDefault();
      const s=secs[i]; if(!s) return;
      const off=Math.round(navin.getBoundingClientRect().bottom+20);
      const y=Math.max(0,s.getBoundingClientRect().top+window.scrollY-off);
      lockUntil=performance.now()+1600; scrollTarget=y;
      setActive(i,false);
      window.scrollTo({top:y,behavior:'smooth'});
      const un=()=>{ scrollTarget=-1; lockUntil=0; spy(); };
      if('onscrollend' in window){
        const h=()=>{window.removeEventListener('scrollend',h);un();};
        window.addEventListener('scrollend',h);
        setTimeout(()=>window.removeEventListener('scrollend',h),1500);
      } else setTimeout(un,900);
      history.replaceState(null,'','#'+a.getAttribute('href').slice(1));
    });
  });

  // 鼠标跟随：用 pointermove 命中判定，元素缩放不会误触 leave
  let hovRaf=0, hovEl=null, mx=0, my=0;
  navin.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch') return;
    mx=e.clientX; my=e.clientY;
    if(hovRaf) return;
    hovRaf=requestAnimationFrame(()=>{
      hovRaf=0;
      const el=document.elementFromPoint(mx,my);
      const a=el&&el.closest?el.closest('.navin a'):null;
      if(a&&a!==hovEl){ hovEl=a; if(performance.now()>=lockUntil){ place(a,true); pop(a); } }
    });
  },{passive:true});
  navin.addEventListener('pointerleave',()=>{ hovEl=null; if(performance.now()>=lockUntil) place(activeEl,true); });

  requestAnimationFrame(()=>spy());
  window.addEventListener('load',()=>{spy();place(activeEl,false);});
  setTimeout(()=>{spy();place(activeEl,false);},500);
})();
