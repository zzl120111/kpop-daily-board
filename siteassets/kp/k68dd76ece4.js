
(function(){
  const CLOG = [{"ver": "20.5.1.1", "date": "2026-12-16 05:46:53", "items": ["成员库外文名格式归一：把「Jung Leean（정이안）」「최연준（Choi Yeonjun）」这类括号写法统一为全库主流的「原文 拉丁」顺序（정이안 Jung Leean），本轮 15 条，全库括号残留 0。", "mem_gen 增加归一规则（括号内为原文时前置、为拉丁时后置），后续 NAVER 抓取回填也自动对齐，不再手工修。", "12 小时资料校验：NAVER 人物卡抓取 335 条 / 180 条带字段；成员库 202 条重建无重复、本名保持「原文（汉字）」、外文名无中文混入。"], "stage": "正式版", "chk": {"ts": "2026-12-16 10:20:48", "ok": 225, "warn": 3, "fail": 0, "status": "PASS", "warns": ["live:补齐 无需补齐 · 未补 仍失败 genie", "live:平台 1 平台失败（标红不插值）：genie", "report:open 未结 3 条（本轮新增 0）"], "fails": []}}];
  const CHKL = [{"t": "2026-12-16 11:20:19", "n": 374, "s": "PASS", "ok": 227, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-16 10:20:46", "n": 373, "s": "PASS", "ok": 225, "w": 3, "f": 0, "note": "无需补齐 · 未补 仍失败 genie"}, {"t": "2026-12-16 09:42:28", "n": 372, "s": "PASS", "ok": 227, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-16 08:42:22", "n": 371, "s": "PASS", "ok": 227, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-16 07:48:53", "n": 370, "s": "PASS", "ok": 227, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-16 06:23:23", "n": 369, "s": "PASS", "ok": 227, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-16 05:43:06", "n": 368, "s": "PASS", "ok": 227, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-16 05:22:37", "n": 367, "s": "PASS", "ok": 227, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-16 04:21:49", "n": 366, "s": "PASS", "ok": 227, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-16 03:20:50", "n": 365, "s": "PASS", "ok": 227, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-16 02:21:46", "n": 364, "s": "PASS", "ok": 227, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-16 01:31:32", "n": 363, "s": "PASS", "ok": 225, "w": 3, "f": 0, "note": "无需补齐 · 未补 仍失败 genie"}, {"t": "2026-12-16 01:28:04", "n": 362, "s": "FAIL", "ok": 224, "w": 3, "f": 1, "note": "无需补齐 · 未补 仍失败 genie"}, {"t": "2026-12-16 01:21:07", "n": 362, "s": "PASS", "ok": 223, "w": 3, "f": 0, "note": "无需补齐 · 未补 仍失败 genie"}];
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
