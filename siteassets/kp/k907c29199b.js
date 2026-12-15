
/* 强制刷新：带 ?t= 时间戳重开，绕开 CDN 与浏览器缓存里可能残留的旧页面 */
(function(){
  const b=document.getElementById('hardReload'); if(!b) return;
  b.addEventListener('click',()=>{
    try{ const u=new URL(location.href); u.searchParams.set('t',Date.now()); location.replace(u.toString()); }
    catch(e){ location.reload(); }
  });
})();
