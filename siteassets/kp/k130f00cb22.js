
/* ================= 加密数据仓库：页面端解密 ================= */
window.KPData=(function(){
  const HEX='9f2c1b7a54e0d83c6a91f0b45d7e2a18', ITER=200000;
  const PC=[75,80,76,45,100,97,116,97,45,50,54,120];           /* 与 dbcrypt.py 同源 */
  const BASES=['https://raw.githubusercontent.com/zzl120111/kpop-daily-data/main',
               'https://cdn.jsdelivr.net/gh/zzl120111/kpop-daily-data@main'];
  const hex2buf=h=>{const a=new Uint8Array(h.length/2);for(let i=0;i<a.length;i++)a[i]=parseInt(h.substr(i*2,2),16);return a;};
  let KP=null, MAN=null;
  const enc=new TextEncoder();
  async function key(){
    if(KP) return KP;
    if(!(window.crypto&&crypto.subtle)) throw new Error('当前环境不支持 WebCrypto（需 https 或 localhost）');
    const base=await crypto.subtle.importKey('raw',enc.encode(String.fromCharCode.apply(null,PC)),'PBKDF2',false,['deriveKey']);
    KP=await crypto.subtle.deriveKey({name:'PBKDF2',salt:hex2buf(HEX),iterations:ITER,hash:'SHA-256'},
      base,{name:'AES-GCM',length:256},false,['decrypt']);
    return KP;
  }
  /* 密文包：KPD1 明文直塞 / KPD2 gzip 压缩；统一在解密后按魔数判断 */
  async function _open(buf,aad){
    const magic=String.fromCharCode.apply(null,buf.slice(0,4));
    if(magic!=='KPD1'&&magic!=='KPD2') throw new Error('密文格式不符');
    let pt=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(20,32),
      additionalData:enc.encode(aad)}, await key(), buf.slice(32)));
    if(pt[0]===0x1f&&pt[1]===0x8b){
      if(typeof DecompressionStream==='undefined') throw new Error('浏览器不支持解压');
      const st=new Blob([pt]).stream().pipeThrough(new DecompressionStream('gzip'));
      pt=new Uint8Array(await new Response(st).arrayBuffer());
    }
    return JSON.parse(new TextDecoder().decode(pt));
  }
  async function manifest(){
    if(MAN) return MAN;
    for(const b of BASES){
      try{const r=await fetch(b+'/index.json',{cache:'no-store'});
        if(r.ok){MAN=await r.json();MAN._base=b;return MAN;}}catch(e){}
    }
    throw new Error('清单不可达');
  }
  async function load(date){
    await manifest();
    let buf=null,err=null;
    for(const b of BASES){
      try{const r=await fetch(b+'/data/'+date+'.enc',{cache:'no-store'});
        if(!r.ok) throw new Error('HTTP '+r.status); buf=new Uint8Array(await r.arrayBuffer()); break;}catch(e){err=e;}
    }
    if(!buf) throw err||new Error('数据不可达');
    return _open(buf,date);
  }
  async function loadArtDB(){
    let man=null,base=null;
    for(const b of BASES){
      try{const r=await fetch(b+'/db/index.json?t='+Date.now(),{cache:'no-store'});
        if(r.ok){man=await r.json();base=b;break;}}catch(e){}
    }
    if(!man) throw new Error('资料库清单不可达');
    const name=man.latest, url=base+'/db/'+name;
    let buf=null;
    for(const b of [base].concat(BASES)){
      try{const r=await fetch(b+'/db/'+name,{cache:'no-store'});
        if(!r.ok) throw new Error('HTTP '+r.status); buf=new Uint8Array(await r.arrayBuffer()); break;}catch(e){}
    }
    if(!buf) throw new Error('资料库不可达');
    const aad=name.replace(/\.enc$/,'');
    return {meta:man, data:await _open(buf,aad)};
  }
  /* 上报回信台账：db/index.json 的 reports 字段指向加密包 */
  async function loadReports(){
    let man=null,base=null;
    for(const b of BASES){
      try{const r=await fetch(b+'/db/index.json',{cache:'no-store'});
        if(r.ok){man=await r.json();base=b;break;}}catch(e){}
    }
    if(!man||!man.reports) return {items:{}};
    let buf=null;
    for(const b of [base].concat(BASES)){
      try{const r=await fetch(b+'/db/'+man.reports+'?t='+Date.now(),{cache:'no-store'});
        if(r.ok){buf=new Uint8Array(await r.arrayBuffer());break;}}catch(e){}
    }
    if(!buf) return {items:{}};
    return await _open(buf, man.reports.replace(/\.enc$/,''));
  }
  return {load,manifest,loadArtDB,loadReports};
})();
(function(){
  const go=()=>{ setTimeout(()=>{ if(window.__ensureLib) window.__ensureLib().catch(()=>{}); },600); };
  if(document.readyState==='complete'||document.readyState==='interactive') go();
  else document.addEventListener('DOMContentLoaded',go);
})();
document.addEventListener('click',async e=>{
  const b=e.target.closest&&e.target.closest('#dbChk'); if(!b) return;
  const o=document.getElementById('dbChkOut');
  b.disabled=true; if(o) o.textContent='解密中…';
  try{
    const m=await window.KPData.manifest();
    const days=(m.days||[]).map(x=>x.date||x).sort();
    const d=days[days.length-1];
    const obj=await window.KPData.load(d);
    const nf=Object.keys(obj.files||{}).length;
    const rows=(obj.files||{})['melon.json']&&obj.files['melon.json'].rows?obj.files['melon.json'].rows.length:0;
    if(o) o.textContent='✓ '+d+' · '+nf+' 个文件 · Melon '+rows+' 行（AES-256-GCM 校验通过）';
  }catch(err){
    if(o) o.textContent='✗ '+(err&&err.message||err);
  }finally{ b.disabled=false; }
});
