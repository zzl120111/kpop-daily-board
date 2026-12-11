
(function(){
  const b=document.getElementById('totop'); if(!b) return;
  let t=null;
  addEventListener('scroll',()=>{ b.classList.toggle('on',scrollY>900);
    clearTimeout(t); t=setTimeout(()=>{},0); },{passive:true});
  b.addEventListener('click',()=>{ scrollTo({top:0,behavior:'smooth'});
    setTimeout(()=>{const m=document.getElementById('wrapmain'); if(m) m.focus({preventScroll:true});},420); });
})();
