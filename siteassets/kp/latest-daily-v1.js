(() => {
 "use strict";
 if(window.__kpDailyEntry)return;
 window.__kpDailyEntry=true;
 const root=new URL("../../",document.currentScript.src);
 const paths=location.pathname;
 const report=/\/daily\/(?:verified\/)?\d{4}-\d{2}-\d{2}\.html$/.test(paths);
 const valid=p=>p?.schema==="kpulse-latest-daily.v1"&&/^\d{4}-\d{2}-\d{2}$/.test(p.date)&&
   p.path==="daily/"+p.date+".html"&&["formal","supplement"].includes(p.status);
 async function latest(){
   const r=await fetch(new URL("latest-daily.json",root),{cache:"no-store"});if(!r.ok)return null;
   const p=await r.json();return valid(p)?p:null;
 }
 async function go(p){
   const target=new URL(p.path,root);if(location.href.split(/[?#]/)[0]===target.href&&window.top===window)return true;
   const check=await fetch(target,{method:"HEAD",cache:"no-store"});
   if(!check.ok||check.url!==target.href)return false;
   try{(window.top||window).location.replace(target.href);}catch(_){location.replace(target.href);}
   return true;
 }
 if(!report){
   const dashboard=new URLSearchParams(location.search).get("view")==="dashboard";
   if(dashboard||location.hash||!/(?:\/|\/index\.html)$/.test(paths))return;
   latest().then(p=>p&&!location.hash&&go(p)).catch(()=>{});
   return;
 }
 // Opening an old file deliberately is allowed; only a subsequently published edition moves it.
 let known=null,busy=false;
 const check=async()=>{
   if(busy||document.visibilityState==="hidden")return;busy=true;
   try{
    const p=await latest();if(!p)return;
    if(!known){known=p;return;}
    const isNew=p.date>known.date||(p.date===known.date&&p.status==="formal"&&known.status==="supplement");
    if(isNew&&await go(p))known=p;
   }catch(_){}finally{busy=false;}
 };
 check();window.addEventListener("focus",check);document.addEventListener("visibilitychange",check);setInterval(check,45000);
 function boot(){
   const trigger=document.getElementById("daily-release-notes");if(!trigger||window.top!==window)return;
   const make=(tag,text)=>{const node=document.createElement(tag);if(text)node.textContent=text;return node;};
   fetch(new URL("release-note.json",root),{cache:"no-store"}).then(async r=>{
    if(!r.ok)return;const a=await r.json();
    if(!/^\d+\.\d+\.\d+-\d+$/.test(a.id)||typeof a.title!=="string"||!Array.isArray(a.items)||!a.items.every(s=>typeof s==="string"))return;
    const lang=window.KPDailyLocale?.strings;
    const box=make("dialog"), heading=make("h2",lang?.nav[3]||"更新日志"), title=make("p",a.title), ul=make("ul"), close=make("button",lang?.close||"知道了");
    box.className="daily-release-dialog"; heading.id="daily-release-title";box.setAttribute("aria-labelledby",heading.id);
    title.className="daily-release-subtitle";
    const describe=()=>{
      const l=window.KPDailyLocale?.lang||"zh-CN";
      const n=a.localizations?.[l]||a;
      title.textContent=n.title;ul.replaceChildren(...n.items.map(s=>make("li",s)));
    };
    describe();document.addEventListener("kp-language-change",describe);
    close.type="button";close.onclick=()=>box.close();box.append(heading,title,ul,close);document.body.append(box);
    const open=()=>{if(!box.open)box.showModal();};
    const key="kpulse.homeChangelogSeen";
    box.addEventListener("close",()=>{try{localStorage.setItem(key,a.id);}catch(_){}});
    trigger.onclick=open;trigger.hidden=false;
    try{if(localStorage.getItem(key)!==a.id)open();}catch(_){}
   }).catch(()=>{});
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
