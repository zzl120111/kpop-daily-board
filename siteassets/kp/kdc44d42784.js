
(function(){
  let last=0,idle=null;
  const set=v=>document.body.classList.toggle('fabhide',v);
  addEventListener('scroll',()=>{
    const y=scrollY;
    if(y>260 && y>last+4) set(true);
    else if(y<last-4 || y<260) set(false);
    last=y; clearTimeout(idle); idle=setTimeout(()=>set(false),800);
  },{passive:true});
})();
