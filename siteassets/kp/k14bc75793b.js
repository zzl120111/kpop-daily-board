
/* ===== 7.0 · 背景模式（柔光 / 极简 / 颗粒 / 关注艺人照片） ===== */
(function(){
  const KM='kpulse.bg', KI='kpulse.bgimg';
  const root=document.documentElement, bg=document.getElementById('bg');
  const seg=document.getElementById('bseg'), file=document.getElementById('bgfile'), pic=document.getElementById('bpic');
  if(!seg||!bg) return;
  let img=localStorage.getItem(KI)||'';

  function paint(){
    const m=localStorage.getItem(KM)||'aurora';
    const eff=(m==='photo'&&!img)?'aurora':m;
    root.setAttribute('data-bg',eff);
    if(img) bg.style.setProperty('--bgimg','url("'+img+'")'); else bg.style.removeProperty('--bgimg');
    pic.classList.toggle('show', m==='photo');
    [].slice.call(seg.children).forEach(function(b){ b.classList.toggle('on', b.dataset.bg===m); });
  }

  function shrink(f){
    return new Promise(function(res,rej){
      const fr=new FileReader();
      fr.onerror=rej;
      fr.onload=function(){
        const im=new Image();
        im.onerror=rej;
        im.onload=function(){
          const max=1800, sc=Math.min(1,max/Math.max(im.width,im.height));
          const c=document.createElement('canvas');
          c.width=Math.max(1,Math.round(im.width*sc)); c.height=Math.max(1,Math.round(im.height*sc));
          const cx=c.getContext('2d'); cx.drawImage(im,0,0,c.width,c.height);
          let q=0.82, url=c.toDataURL('image/jpeg',q);
          while(url.length>2500*1024 && q>0.4){ q-=0.12; url=c.toDataURL('image/jpeg',q); }
          res(url);
        };
        im.src=fr.result;
      };
      fr.readAsDataURL(f);
    });
  }

  seg.addEventListener('click',function(e){
    const b=e.target.closest('b[data-bg]'); if(!b) return;
    const m=b.dataset.bg;
    if(m==='photo' && !img){ file.click(); return; }
    localStorage.setItem(KM,m); paint();
  });

  pic.addEventListener('click',function(){ file.click(); });

  file.addEventListener('change',function(){
    const f=file.files&&file.files[0]; if(!f) return;
    shrink(f).then(function(url){
      try{
        localStorage.setItem(KI,url); img=url; localStorage.setItem(KM,'photo'); paint();
      }catch(err){
        alert('这张图片太大，换一张尺寸小一些的试试。');
      }
    }).catch(function(){ alert('读取图片失败，换一张试试。'); });
    file.value='';
  });

  paint();
  window.__bg={paint:paint};
})();
