/* Interface strings are independent per locale; stable selectors identify slots. */
(()=>{
 "use strict";
 const langs=["zh-CN","zh-TW","zh-HK","zh-MO","en","ko"], fixed={
  "artist-calendar.link":"#artist-calendar>.head p a",
  "settings.section":"#kpSectionsTitle",
  "settings.language":".kp-edition-language>span",
  "controls.rank":"#bsortbar [data-bs=rank]",
  "controls.up":"#bsortbar [data-bs=up]",
  "controls.down":"#bsortbar [data-bs=down]",
  "controls.new":"#bsortbar [data-bs=new]",
  "controls.archive":"footer a[href*='hub.html']"
 };
 const groups=["portal","artist-calendar","mine","tl","chg","ins","lab","focus","kpi","matrix","boards","yt","generations","quality","index","wikienh","sound","compare","news","meta"];
 const regional=new Set(["zh-HK","zh-MO"]);
 const handles=new Map(), fetches=new Map(); let version=0,names=null;
 const mark=e=>{e.dataset.kpCopyOwned="yes";return e;};
 function lead(node,key){
   if(!node)return null;
   const original=[...node.childNodes].filter(n=>n.nodeType===3&&n.data.trim());
   if(original.length){
      const el=mark(document.createElement("span"));el.dataset.kpUiKey=key;
      el.textContent=original.map(n=>n.data).join("");
      original[0].replaceWith(el);original.slice(1).forEach(n=>n.remove());return el;
   }
   return null;
 }
 function discover(){
  for(const g of groups){
   const section=document.getElementById(g);
   if(!section)continue;
   for(const t of ["title","note"]){
    const key=g+"."+t;
    if(handles.has(key))continue;
    const sel=t==="title"?":scope>.head h2,:scope>h2":":scope>.head p";
    const el=lead(section.querySelector(sel),key);if(el)handles.set(key,el);
   }
  }
  for(const [k,sel] of Object.entries(fixed)){
   const e=document.querySelector(sel);if(e){mark(e);e.dataset.kpUiKey=k;handles.set(k,e);}
  }
 }
 function localName(id,lang){
   const p=window.KPMemberFacts?.get(id);
   if(!p)return null;
   const n=names?.members?.[id]?.[lang];
   if(n?.name&&n?.source)return n;
   if(lang==="ko"&&p.native)return {name:p.native,source:p.source};
   return p.stage?{name:p.stage,source:p.source}:null;
 }
 window.KPDisplayNames=Object.freeze({get:localName,aliases:id=>names?.members?.[id]||{}});
 function localizeNames(lang){
  for(const el of document.querySelectorAll(".wtitle[data-member-id],a[data-member-route]")){
   const id=el.dataset.memberId||el.dataset.memberRoute;
   const visible=localName(id,lang);if(!visible||!visible.name)continue;
   const first=[...el.childNodes].find(n=>n.nodeType===3&&n.data.trim());
   if(!first)continue;
   if(first.data!==visible.name)first.data=visible.name;
   el.lang=lang;
   el.dataset.displaySource=visible.source||"";
   if(el.matches(".wtitle")&&["zh-TW","zh-HK","zh-MO"].includes(lang)){
     const canon=names?.members?.[id];
     let note=el.parentElement.querySelector("[data-kp-regional-credit]");
     if(!note&&canon?.["zh-HK"]&&canon?.["zh-MO"]){
       note=document.createElement("p");note.dataset.kpRegionalCredit="";note.dataset.kpCopyOwned="yes";note.className="wnote";el.after(note);
     }
     if(note&&canon){
       const stamp=id+"-"+lang; if(note.dataset.variant===stamp)continue; note.dataset.variant=stamp;
       const ref=(loc,label)=>{const a=document.createElement("a");a.href=canon[loc].source;a.target="_blank";a.rel="noopener noreferrer";a.textContent=label+"："+canon[loc].name;return a;};
       note.replaceChildren(document.createTextNode("不同地區來源署名："),ref("zh-TW","台灣發行頁"),document.createTextNode("・"),ref("zh-HK","香港站場館"),document.createTextNode("・"),ref("zh-MO","澳門站場館"));
     }
   }else if(el.matches(".wtitle"))el.parentElement.querySelector("[data-kp-regional-credit]")?.remove();
  }
 }
 function load(lang){
  if(!langs.includes(lang))return;
  discover();localizeNames(lang);const stamp=++version;
  if(!fetches.has(lang)){
   const fetchPack=(path,expected)=>fetch(new URL(path,document.baseURI),{credentials:"omit"}).then(res=>{if(!res.ok)throw Error(String(res.status));return res.json();}).then(data=>{if(data.locale!==expected||data.schema!=="kpulse-ui-interface.v1")throw Error("Invalid interface locale");return data;});
   const pending=(regional.has(lang)
    ?Promise.all([fetchPack("locales/zh-TW/ui-interface-v1.json?v=23.0.20","zh-TW"),fetchPack("locales/zh-TW/ui-"+lang+".json?v=23.0.20",lang)]).then(([common,local])=>({strings:{...common.strings,...local.regional_overrides},note:local.regional_note}))
    :fetchPack("locales/"+lang+"/ui-interface-v1.json?v=23.0.20",lang).then(data=>({strings:data.strings,note:lang==="zh-TW"?"使用台灣繁中介面；藝人名稱若有已核對的香港或澳門場館用法，會另外列明。":""})))
   .catch(err=>{fetches.delete(lang);throw err;});
   fetches.set(lang,pending);
  }
  fetches.get(lang).then(({strings,note})=>{
    if(stamp!==version)return;
    discover();
    for(const [key,e] of handles)if(typeof strings[key]==="string"&&e.textContent!==strings[key])e.textContent=strings[key];
    const attributes=[["#bq2","placeholder","controls.search"],["#sq","placeholder","controls.global"],["#gtog","aria-label","controls.settings"],["#gtog","title","controls.settings"]];
    for(const [selector,attr,key] of attributes){
     const e=document.querySelector(selector);if(e&&strings[key]){mark(e);e.setAttribute(attr,strings[key]);}
    }
    document.documentElement.dataset.kpInterfaceLanguage=lang;
    const regionNote=document.querySelector("#kpRegionalNote");
    if(regionNote){
      if(note){
        const a=document.createElement("a");a.href="docs/zh-regional-editorial.html";a.textContent="三地用語與譯名規範";
        regionNote.replaceChildren(document.createTextNode(note+" "),a);regionNote.hidden=false;
      }else regionNote.hidden=true;
    }
  }).catch(()=>{/* Keep existing readable UI if this path or older template cannot load. */});
 }
 function start(){
   // Full current report only. Archives don't pretend to have this release's complete UI.
   if(document.documentElement.dataset.kpInterface!=="v1")return;
   document.addEventListener("kp:locale",e=>load(e.detail.code));
   fetch(new URL("artists/member-display-names-v1.json",document.baseURI),{credentials:"omit"})
    .then(res=>res.ok?res.json():null).then(d=>{if(d?.schema==="kpulse-member-display-names.v1"){names=d;localizeNames(document.documentElement.lang);document.dispatchEvent(new Event("kp:names-ready"));}}).catch(()=>{});
   load(document.documentElement.lang);
   const drawer=document.getElementById("dpBody");
   if(drawer)new MutationObserver(()=>localizeNames(document.documentElement.lang)).observe(drawer,{childList:true,subtree:true});
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();
