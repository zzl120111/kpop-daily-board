/* K-PULSE logo opens the original date chooser. Archived files retain their layout. */
(function(){
 const btn=document.getElementById("logoBtn"),src=document.currentScript.src;
 if(btn)btn.addEventListener("click",()=>{
   const target=new URL("../../hub.html",src).href;
   try{(window.top||window).location.assign(target);}catch(_){location.assign(target);}
 });
 if(/\/daily\/(?:verified\/)?\d{4}-\d{2}-\d{2}\.html$/.test(location.pathname)&&!window.__kpDailyEntry){
   const loader=document.createElement("script");loader.src=new URL("latest-daily-v1.js",src).href;document.head.append(loader);
 }
})();
