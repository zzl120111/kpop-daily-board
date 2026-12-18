
/* ===== 7.4.0 · 导航透镜：穿过导航带的分块按“尺寸自适应”连续放大（scale 独立属性，不与 hover 的 transform 打架） ===== */
(function(){
  var nav=document.querySelector('nav'), shell=nav&&nav.querySelector('.navshell'); if(!shell) return;
  var lite={get matches(){return matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('kp-mobile-saver')}};
  if(lite.matches) return;
  var SEL='main section,.kpi,.bcard,.inscard,.mcard,.lcard,.news .card,.focuscard';
  var items=[],raf=0,rt=null;
  function collect(){
    if(lite.matches||document.hidden) return;
    items=[];
    var nodes=document.querySelectorAll(SEL);
    for(var i=0;i<nodes.length;i++){
      var el=nodes[i];
      if(el.closest('.ksheet,#clog,#dlgWrap,#lib,#dlgBody')) continue;
      var r=el.getBoundingClientRect();
      if(r.height<60) continue;
      el.classList.add('lensable');
      /* 越小的块放大越明显；越高的块只给极轻的呼吸，避免与相邻分块叠压 */
      el.style.setProperty('--lensmax',Math.min(.032,12/r.height).toFixed(5));
      items.push({el:el,top:r.top+window.scrollY,h:r.height,p:-1});
    }
  }
  function tick(){
    raf=0;
    if(lite.matches||document.hidden) return;
    if(nav.classList.contains('navhide')){
      for(var k=0;k<items.length;k++){ var o=items[k]; if(o.p!==0){o.p=0;o.el.style.setProperty('--lensp','0.000');} }
      return;
    }
    var r=shell.getBoundingClientRect(), reach=Math.max(72,r.height*1.1);
    for(var i=0;i<items.length;i++){
      var it=items[i], top=it.top-window.scrollY, bot=top+it.h, d;
      if(bot<r.top) d=r.top-bot;
      else if(top>r.bottom) d=top-r.bottom;
      else d=0;
      var p=d>=reach?0:(1-d/reach);
      p=p<0?0:(p>1?1:p);
      if(it.p<0||Math.abs(p-it.p)>0.03){ it.p=p; it.el.style.setProperty('--lensp',p.toFixed(3)); }
    }
  }
  function kick(){ if(!raf&&!lite.matches&&!document.hidden) raf=requestAnimationFrame(tick); }
  addEventListener('scroll',kick,{passive:true});
  addEventListener('resize',function(){ clearTimeout(rt); rt=setTimeout(function(){collect();tick();},200); },{passive:true});
  collect(); tick();
  setTimeout(function(){ collect(); tick(); },1400);
})();

/* ===== 导航液态玻璃透镜：按导航真实尺寸生成位移图（放大 + 边沿折射） ===== */
(function(){
  var shell=document.querySelector('.navshell'), fe=document.getElementById('kpLensMap');
  if(!shell||!fe) return;
  var lite={get matches(){return matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('kp-mobile-saver')}};
  if(lite.matches) return;
  var SCALE=56, cv=document.createElement('canvas'), W=0, H=0, built=false;
  function sdf(x,y,cx,cy,hw,hh,r){
    var qx=Math.abs(x-cx)-(hw-r), qy=Math.abs(y-cy)-(hh-r);
    var ax=qx>0?qx:0, ay=qy>0?qy:0;
    var m=qx>qy?qx:qy;
    return Math.sqrt(ax*ax+ay*ay)+(m<0?m:0)-r;
  }
  function build(){
    if(lite.matches||document.hidden)return;
    var rc=shell.getBoundingClientRect();
    var w=Math.round(rc.width), h=Math.round(rc.height);
    if(w<60||h<20) return;
    if(w===W&&h===H&&built) return;
    W=w; H=h;
    cv.width=w; cv.height=h;
    var ctx=cv.getContext('2d'); if(!ctx) return;
    var img;
    try{ img=ctx.createImageData(w,h); }catch(e){ return; }
    var d=img.data;
    var cx=w/2, cy=h/2, hw=w/2, hh=h/2;
    var r=Math.min(26, h/2, w/3);
    var band=Math.max(9, Math.min(17, h*0.26));   // 边沿折射带宽度
    var zoom=0.075;                                 // 内部放大率
    var edge=9;                                    // 边沿推挤强度（px）
    for(var y=0;y<h;y++){
      for(var x=0;x<w;x++){
        var px=x+0.5, py=y+0.5;
        var dist=sdf(px,py,cx,cy,hw,hh,r);
        var t=dist/band; t=t<0?0:(t>1?1:t);
        var k=zoom*(t*1.35>1?1:t*1.35);
        var dx=-(px-cx)*k, dy=-(py-cy)*k;          // 向中心收采样 = 放大
        if(t<1){
          var e=(1-t)*(1-t)*edge;                  // 越靠边折得越狠，但只向玻璃内部取样，绝不采到框外
          var gx=sdf(px+1,py,cx,cy,hw,hh,r)-sdf(px-1,py,cx,cy,hw,hh,r);
          var gy=sdf(px,py+1,cx,cy,hw,hh,r)-sdf(px,py-1,cx,cy,hw,hh,r);
          var gl=Math.sqrt(gx*gx+gy*gy)||1;
          dx-=gx/gl*e; dy-=gy/gl*e;
        }
        var i=(y*w+x)*4;
        var vx=128+dx/SCALE*255, vy=128+dy/SCALE*255;
        d[i]  =vx<0?0:(vx>255?255:vx);
        d[i+1]=vy<0?0:(vy>255?255:vy);
        d[i+2]=128; d[i+3]=255;
      }
    }
    ctx.putImageData(img,0,0);
    var url;
    try{ url=cv.toDataURL('image/png'); }catch(e){ return; }
    fe.setAttribute('href',url);
    fe.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',url);
    if(!built){ built=true; shell.classList.add('lenson'); }
  }
  var rt=0;
  function later(){ clearTimeout(rt); rt=setTimeout(build,140); }
  build();
  addEventListener('resize',later,{passive:true});
  addEventListener('orientationchange',later,{passive:true});
  if(window.ResizeObserver){ try{ new ResizeObserver(later).observe(shell); }catch(e){} }
  setTimeout(build,600);
})();

/* ===== 分块动态：指针跟随倾斜 + 行内高光 ===== */
(function(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  var lite={get matches(){return matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('kp-mobile-saver')}};
  if(lite.matches) return;
  var SEL='.kpi,.ytk,.mcard,.bcard,.inscard,.lcard,.news .card,.focuscard,.mxcard';
  var hot=null, raf=0, ev=null;
  function mark(){
    raf=0; if(!ev||!hot||lite.matches||document.hidden) return;
    var r=hot.getBoundingClientRect();
    var x=(ev.clientX-r.left)/Math.max(1,r.width), y=(ev.clientY-r.top)/Math.max(1,r.height);
    x=x<0?0:(x>1?1:x); y=y<0?0:(y>1?1:y);
    hot.style.setProperty('--ry',((x-.5)*5.2).toFixed(2)+'deg');
    hot.style.setProperty('--rx',((.5-y)*4.4).toFixed(2)+'deg');
  }
  document.addEventListener('pointerover',function(e){
    var el=e.target.closest(SEL); if(!el) return;
    if(el===hot) return;
    if(hot){ hot.classList.remove('hot'); hot.style.setProperty('--rx','0deg'); hot.style.setProperty('--ry','0deg'); }
    hot=el; el.classList.add('tilt','hot');
    ev=e; if(!raf) raf=requestAnimationFrame(mark);
  },{passive:true});
  document.addEventListener('pointermove',function(e){
    if(!hot) return;
    ev=e; if(!raf) raf=requestAnimationFrame(mark);
  },{passive:true});
  document.addEventListener('pointerout',function(e){
    if(!hot) return;
    if(e.relatedTarget&&hot.contains(e.relatedTarget)) return;
    hot.classList.remove('hot');
    hot.style.setProperty('--rx','0deg'); hot.style.setProperty('--ry','0deg');
    hot=null;
  },{passive:true});
  /* 榜单行：高光跟着指针走 */
  document.addEventListener('pointermove',function(e){
    var row=e.target.closest('.brow'); if(!row) return;
    var r=row.getBoundingClientRect();
    row.style.setProperty('--mx',(e.clientX-r.left).toFixed(0)+'px');
    row.style.setProperty('--my',(e.clientY-r.top).toFixed(0)+'px');
  },{passive:true});
})();
