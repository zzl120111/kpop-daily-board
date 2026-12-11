
/* ================= 加密数据仓库：页面端解密 ================= */
window.KPData=(function(){
  const HEX='9f2c1b7a54e0d83c6a91f0b45d7e2a18', ITER=200000;
  const PC=[75,80,76,45,100,97,116,97,45,50,54,120];           /* 与 dbcrypt.py 同源 */
  const BASES=['https://cdn.jsdelivr.net/gh/zzl120111/kpop-daily-data@main',
               'https://fastly.jsdelivr.net/gh/zzl120111/kpop-daily-data@main',
               'https://raw.githubusercontent.com/zzl120111/kpop-daily-data/main'];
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
  /* 统一请求：超时中止 + 有限重试 + 镜像轮换 */
  async function _get(url,bin,ms,tries){
    ms=ms||12000; tries=tries||2;
    let err=null;
    for(let i=0;i<tries;i++){
      let t=0;
      try{
        const ac=typeof AbortController!=='undefined'?new AbortController():null;
        if(ac) t=setTimeout(()=>{try{ac.abort()}catch(e){}},ms);
        const r=await fetch(url,{cache:'no-store',signal:ac?ac.signal:undefined});
        if(t) clearTimeout(t);
        if(!r.ok) throw new Error('HTTP '+r.status);
        return bin?new Uint8Array(await r.arrayBuffer()):await r.json();
      }catch(e){ if(t) clearTimeout(t); err=e; if(i<tries-1) await new Promise(r=>setTimeout(r,300*(i+1))); }
    }
    throw err||new Error('请求失败');
  }
  const NEED=125;   /* 构建时的资料库数据序号：清单落后于它说明 CDN 还在发旧包 */
  async function manifest(){
    if(MAN) return MAN;
    let old=null;
    for(let pass=0;pass<2;pass++){
      for(const b of BASES){
        try{
          const u=b+'/index.json?t='+Date.now()+(pass?('&r='+Math.random().toString(36).slice(2)):'');
          const m=await _get(u,false,9000,2); m._base=b;
          if(!NEED || (m.n||0)>=NEED){ MAN=m; return MAN; }
          old=old||m;
        }catch(e){}
      }
    }
    MAN=old; if(!MAN) throw new Error('清单不可达');
    if(NEED&&(MAN.n||0)<NEED) window.__LIBSTALE=1;
    return MAN;
  }
  const _DC={};
  async function load(date){
    if(_DC[date]) return _DC[date];
    const m=await manifest();
    let buf=null,err=null;
    for(const b of [m._base].concat(BASES).filter(Boolean)){
      try{ buf=await _get(b+'/data/'+date+'.enc',true,14000,2); break; }catch(e){err=e;}
    }
    if(!buf) throw err||new Error('数据不可达');
    const d=await _open(buf,date);
    _DC[date]=d; return d;
  }
  async function loadArtDB(){
    try{ if(window.caches){ const c=await caches.open('kpdb1');
      const man0=await c.match('/__kpdb__/index');
      if(man0){ const m0=await man0.json(); const r0=await c.match('/__kpdb__/'+m0.latest);
        if(r0){ const b0=await r0.arrayBuffer(); return {meta:m0, data:await _open(b0,m0.latest.replace(/\.enc$/,'')), cached:1}; } } } }catch(e){}
    let man=null,base=null;
    for(const b of BASES){
      try{ man=await _get(b+'/db/index.json?t='+Date.now(),false,9000,2); base=b; break; }catch(e){}
    }
    if(!man) throw new Error('资料库清单不可达');
    try{ if(window.caches){ const c=await caches.open('kpdb1');
      await c.put('/__kpdb__/index',new Response(JSON.stringify(man),{headers:{'content-type':'application/json'}})); } }catch(e){}
    const name=man.latest;
    let buf=null;
    for(const b of [base].concat(BASES).filter(Boolean)){
      try{ buf=await _get(b+'/db/'+name+'?t='+Date.now(),true,18000,2); break; }catch(e){}
    }
    if(!buf) throw new Error('资料库不可达');
    const aad=name.replace(/\.enc$/,'');
    const out=await _open(buf,aad);
    try{ if(window.caches){ const c=await caches.open('kpdb1');
      await c.put('/__kpdb__/'+name,new Response(buf,{headers:{'content-type':'application/octet-stream'}})); } }catch(e){}
    return {meta:man, data:out};
  }
  /* 上报回信台账：db/index.json 的 reports 字段指向加密包 */
  async function loadReports(){
    let man=null,base=null;
    for(const b of BASES){
      try{ man=await _get(b+'/db/index.json?t='+Date.now(),false,9000,2); base=b; break; }catch(e){}
    }
    if(!man||!man.reports) return {items:{}};
    let buf=null;
    for(const b of [base].concat(BASES).filter(Boolean)){
      try{ buf=await _get(b+'/db/'+man.reports+'?t='+Date.now(),true,12000,2); break; }catch(e){}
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
