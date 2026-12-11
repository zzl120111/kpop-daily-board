
/* 兜底：脚本异常或入场动画未触发时，绝不停在「只剩背景」 */
(function(){
  var healed=false;
  function heal(){
    try{
      document.documentElement.classList.remove('anim');
      var rs=document.querySelectorAll('.reveal');
      for(var i=0;i<rs.length;i++) rs[i].classList.add('in');
      var c=document.getElementById('clog');
      if(c&&c.classList.contains('on')&&!c.querySelector('.cpanel')) c.classList.remove('on');
      if(document.documentElement.style.overflow==='hidden') document.documentElement.style.overflow='';
      healed=true;
    }catch(e){}
  }
  window.addEventListener('error',function(){ setTimeout(heal,60); });
  window.addEventListener('unhandledrejection',function(){ setTimeout(heal,60); });
  setTimeout(function(){
    if(healed) return;
    var rs=document.querySelectorAll('section.reveal');
    if(!rs.length) return;
    var hidden=0;
    for(var i=0;i<rs.length;i++){ if(getComputedStyle(rs[i]).opacity==='0') hidden++; }
    if(hidden===rs.length) heal();
  },2600);
})();
