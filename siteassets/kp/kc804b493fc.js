
/* 兜底：脚本异常或入场动画未触发时，绝不停在「只剩背景」 */
(function(){
  var healed=false, n=0;
  function logErr(msg){
    try{
      var k='kpulse.errlog', a=JSON.parse(localStorage.getItem(k)||'[]');
      a.push({t:Date.now(),m:String(msg||'').slice(0,160)});
      localStorage.setItem(k,JSON.stringify(a.slice(-20)));
    }catch(e){}
  }
  function heal(){
    try{
      var rs=document.querySelectorAll('section.reveal'), hidden=0, i;
      for(i=0;i<rs.length;i++){ if(getComputedStyle(rs[i]).opacity==='0') hidden++; }
      /* 只在内容整体不可见时才强制展开，避免单点异常导致布局跳动 */
      if(!rs.length||hidden>=rs.length){ 
        document.documentElement.classList.remove('anim');
        for(i=0;i<rs.length;i++) rs[i].classList.add('in');
      }
      var c=document.getElementById('clog');
      if(c&&c.classList.contains('on')&&!c.querySelector('.cpanel')) c.classList.remove('on');
      if(document.documentElement.style.overflow==='hidden') document.documentElement.style.overflow='';
      healed=true;
    }catch(e){}
  }
  window.addEventListener('error',function(e){ n++; logErr(e&&e.message); if(n>=3) heal(); setTimeout(heal,400); });
  window.addEventListener('unhandledrejection',function(e){ n++; logErr(e&&e.reason&&e.reason.message||e&&e.reason); if(n>=3) heal(); setTimeout(heal,400); });
  setTimeout(function(){
    if(healed) return;
    var rs=document.querySelectorAll('section.reveal');
    if(!rs.length) return;
    var hidden=0;
    for(var i=0;i<rs.length;i++){ if(getComputedStyle(rs[i]).opacity==='0') hidden++; }
    if(hidden===rs.length) heal();
  },2600);
})();
