
(function(){
  const CLOG = [{"ver": "12.4.2", "date": "2026-12-11 21:25:37", "items": ["[修复] 上报处理完自检仍提醒：台账「已并入/重复」的收录申请只写回信不改状态，导致每轮都判未结；现在入库即结单，占位说明有实质内容时不再入库", "[优化] 「上报收录」徽标分档：待核实条目显示「用户上报 · 待核实」，已并入正式档案的显示「用户上报 · 已并入档案」，不再给已核实艺人挂待核实", "[优化] 已结束活动的团体成员标题改为「成员（曾 N 人）」，不再写「现役」"], "stage": "正式版"}];
  const CHKL = [{"t": "2026-12-11 21:23:43", "n": 195, "s": "PASS", "ok": 117, "w": 0, "f": 0, "note": ""}, {"t": "2026-12-11 21:23:32", "n": 194, "s": "PASS", "ok": 117, "w": 0, "f": 0, "note": ""}, {"t": "2026-12-11 21:23:20", "n": 193, "s": "PASS", "ok": 115, "w": 1, "f": 0, "note": "上报通道不可达 HTTPError"}, {"t": "2026-12-11 21:23:18", "n": 193, "s": "PASS", "ok": 115, "w": 1, "f": 0, "note": "上报通道不可达 HTTPError"}, {"t": "2026-12-11 21:21:41", "n": 192, "s": "PASS", "ok": 117, "w": 0, "f": 0, "note": ""}, {"t": "2026-12-11 21:21:19", "n": 191, "s": "PASS", "ok": 116, "w": 2, "f": 0, "note": "未结 1 条（已归档 11）：数据缺失/存在团数据缺失(待处理)"}, {"t": "2026-12-11 21:20:44", "n": 190, "s": "PASS", "ok": 116, "w": 2, "f": 0, "note": "未结 1 条（已归档 11）：数据缺失/存在团数据缺失(待处理)"}, {"t": "2026-12-11 21:20:30", "n": 189, "s": "PASS", "ok": 116, "w": 2, "f": 0, "note": "未结 2 条（已归档 10）：数据缺失/存在团数据缺失(待处理)、申请收录艺人 / 团体/Cortis(待处理)"}, {"t": "2026-12-11 21:19:18", "n": 188, "s": "PASS", "ok": 116, "w": 2, "f": 0, "note": "未结 2 条（已归档 10）：数据缺失/存在团数据缺失(待处理)、申请收录艺人 / 团体/Cortis(待处理)"}, {"t": "2026-12-11 21:17:43", "n": 187, "s": "PASS", "ok": 116, "w": 2, "f": 0, "note": "未结 2 条（已归档 10）：数据缺失/存在团数据缺失(待处理)、申请收录艺人 / 团体/Cortis(待处理)"}, {"t": "2026-12-11 21:11:16", "n": 186, "s": "PASS", "ok": 115, "w": 1, "f": 0, "note": "上报通道不可达 HTTPError"}, {"t": "2026-12-11 21:10:14", "n": 185, "s": "PASS", "ok": 116, "w": 0, "f": 0, "note": ""}, {"t": "2026-12-11 21:09:52", "n": 184, "s": "PASS", "ok": 115, "w": 2, "f": 0, "note": "未结 4 条（已归档 6）：名字 / 译名有误/CLOSE YOUR EYES(待处理)、申请收录艺人 / 团体/CLOSE YOUR EYES(待处理)、申请收录艺人 / 团体/"}, {"t": "2026-12-11 21:09:34", "n": 183, "s": "PASS", "ok": 115, "w": 2, "f": 0, "note": "未结 4 条（已归档 6）：名字 / 译名有误/CLOSE YOUR EYES(待处理)、申请收录艺人 / 团体/CLOSE YOUR EYES(待处理)、申请收录艺人 / 团体/"}];
  const box = document.getElementById('clog'), body = document.getElementById('clogBody');
  const TODAY = new Date().toLocaleDateString('sv-SE');
  const stageOf=v=>{
    if(v&&v.stage) return v.stage;
    const n=String((v&&v.ver)||'').split('.').map(x=>parseInt(x,10));
    if(n.length<3||n.some(isNaN)) return '正式版';
    if(n[0]<4||(n[0]===4&&n[1]===0)) return '开发版';
    if(n[0]<7||(n[0]===7&&n[1]<4)) return '前置版';
    if(n[0]<11||(n[0]===11&&n[1]===0)) return '测试版';
    return '正式版';
  };
  const STGC={'开发版':'dev','前置版':'pre','测试版':'beta','正式版':'rel'};
  const md=s=>String(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>');
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function chkHtml(c){
    if(!c) return '';
    const ok = c.status==='PASS';
    const head = ok ? `自检 PASS · ${c.ok} 项通过${c.warn?` · ${c.warn} 提示`:''}`
                    : `自检 FAIL · ${c.fail} 项失败`;
    const rows = (c.warns||[]).map(w=>`<div class="chkrow w"><b>提示</b><i>${esc(w)}</i></div>`).join('')
               + (c.fails||[]).map(w=>`<div class="chkrow f"><b>失败</b><i>${esc(w)}</i></div>`).join('');
    return `<details class="chk"><summary><span class="chkdot ${ok?'':'f'}"></span>${head}<span class="chkcv">明细</span></summary>
      <div class="chkinner"><div class="chkrow"><b>时间</b><i>${esc(c.ts||'')}</i></div>
      <div class="chkrow"><b>结果</b><i>${ok?'全部检查通过':'存在未通过项，已回滚版本计数'}</i></div>${rows}</div></details>`;
  }
  /* 更早版本：历史库直连（主通道 raw，备用 jsDelivr），不占主库体积 */
  const ARCH=['https://raw.githubusercontent.com/zzl120111/kpop-daily-log/main/log.json',
              'https://cdn.jsdelivr.net/gh/zzl120111/kpop-daily-log@main/log.json'];
  let ARC=[], arcing=0;
  async function loadArc(btn){
    if(arcing) return; arcing=1;
    if(btn){ btn.disabled=true; btn.textContent='加载中…'; }
    let data=null;
    for(const u of ARCH){
      try{ const r=await fetch(u+'?t='+Date.now(),{cache:'no-store'}); if(r.ok){ data=await r.json(); break; } }catch(e){}
    }
    arcing=0;
    if(!data||!data.versions){
      if(btn){ btn.disabled=false; btn.textContent='加载失败，点此重试'; }
      return;
    }
    const have=new Set(CLOG.map(v=>v.ver));
    ARC=data.versions.filter(v=>!have.has(v.v)).map(v=>({ver:v.v,date:v.date,time:v.time,items:v.items||[]}));
    if(btn){ btn.textContent=ARC.length?('已加载 '+ARC.length+' 版'):'已是最全'; btn.title='共 '+data.versions.length+' 个版本'; btn.disabled=true; }
    render();
  }
  function render(){
    const all=CLOG.concat(ARC);
    body.innerHTML = all.map((v,i)=>`<div class="cv"><div class="cvt"><b>v${v.ver}</b><span class="vstg ${STGC[stageOf(v)]||'rel'}">${stageOf(v)}</span><i>${v.date}</i>${i===0?'<span class="tag">最新</span>':''}</div>
      <ul>${(v.items||[]).map(x=>`<li>${md(x)}</li>`).join('')}</ul>${chkHtml(v.chk)}</div>`).join('');
    const more=body.querySelector('#clogMore');
  }
  let _lf=null;
  function open(silent){
    try{ render(); }catch(e){ body.innerHTML='<p class="wnote">更新日志读取失败，可稍后重试。</p>'; }
    try{ localStorage.setItem('kpulse.seenVer',(CLOG[0]&&CLOG[0].ver)||''); }catch(e){}
    const nd=document.querySelector('.clink .newdot'); if(nd) nd.remove();
    box.classList.add('on'); box.setAttribute('aria-hidden','false');
    document.documentElement.style.overflow='hidden'; body.scrollTop=0;
    if(silent) return;
    _lf=document.activeElement;
    setTimeout(()=>{const f=box.querySelector('.cok'); if(f)f.focus({preventScroll:true});},80); }
  function close(){ box.classList.remove('on'); box.setAttribute('aria-hidden','true');
    document.documentElement.style.overflow='';
    if(_lf&&_lf.focus){try{_lf.focus({preventScroll:true});}catch(e){}_lf=null;} }
  (function(){
    const box=document.getElementById('clogChk');
    if(!box||!CHKL||!CHKL.length) return;
    const last=CHKL[0];
    box.innerHTML='<details><summary>自检记录 · 最近 '+CHKL.length+' 次 · <b>第 '+last.n+' 次</b>'
      +'<span class="st '+(last.s==='PASS'?'ok':'no')+'">'+last.s+'</span></summary><div class="rows">'
      +CHKL.map(r=>{
        const cls=r.s==='PASS'?'ok':'no';
        return `<div class="chrow"${r.note?' title="'+String(r.note).replace(/"/g,'&quot;')+'"':''}>`
          + `<div class="l1"><b>${r.t}</b><span class="st ${cls}">${r.s}</span><span class="nn">第 ${r.n} 次</span></div>`
          + `<div class="l2">${r.ok} 通过${r.w?' · '+r.w+' 提示':''}${r.f?' · '+r.f+' 失败':''}</div></div>`;
      }).join('')+'</div></details>';
    box.classList.add('show');
  })();
  const _more=document.getElementById('clogMore');
  if(_more) _more.addEventListener('click',()=>loadArc(_more));
  window.openChangelog = open;
  const chk = document.getElementById('clogMute');
  let muted = null;
  try{ muted = localStorage.getItem('kpulse.clog'); }catch(e){}
  if(muted === TODAY && chk) chk.checked = true;
  function remember(){
    try{
      if(chk && chk.checked){ try{ localStorage.setItem('kpulse.clog', TODAY); }catch(e){} }
      else localStorage.removeItem('kpulse.clog');
    }catch(e){}
  }
  /* 有新版本才自动弹一次；同版本不再重复打扰，未读时「更新日志」旁留红点 */
  try{
    const _cur=(CLOG[0]&&CLOG[0].ver)||'';
    const _seen=localStorage.getItem('kpulse.seenVer');
    const _unread=_cur&&_seen!==_cur;
    if(_unread){ const l=document.querySelector('.clink'); if(l) l.insertAdjacentHTML('beforeend','<i class="newdot" aria-label="有新版本"></i>'); }
    if(_unread&&muted!==TODAY&&CLOG.length) setTimeout(()=>{ if(!box.classList.contains('on')) open(true); },900);
  }catch(e){}
  const _close = close;
  close = function(){ remember(); _close(); };
  box.addEventListener('click',e=>{ if(e.target.closest('[data-close]')||e.target.classList.contains('cbg')) close(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&box.classList.contains('on')) close(); });
})();
