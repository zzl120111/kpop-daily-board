
(function(){
  const CLOG = [{"ver": "13.3.2", "date": "2026-12-12 03:23:10", "items": ["[修复] 手机端「+ 添加截图」点击无反应：该入口只有样式没有绑定事件，文件选择框从未被唤起；现在点击/回车都会直接唤起系统相册与文件选择，多选与自动压缩沿用原逻辑。", "[修复] 深色主题下导航滑块选中项文字与底色撞色：滑块已改为近乎透明的薄膜，文字却仍按「白底黑字」渲染，导致选中项近乎看不见；改为亮字加微光，浅色主题继续用紫色字。", "[巡检] 本次两处修复均来自上报通道，由 V 13.3.0(211) 环境提交，已复测；data 版本不变（仅界面修正，不改数据）。"], "stage": "正式版"}, {"ver": "13.3.1", "date": "2026-12-12 02:06:18", "items": ["[口径] 非 K-pop 曲目只备注不进榜：新增 `kp/data/non_kpop.json` 登记册（94 首，含印度电影曲、旁遮普语歌曲、宗教歌曲、越南流行曲）与 `nonkpop.py` 统一口径；曲目档案、SQLite 榜单、跨日变化统计全部剔除，页面口径说明与巡检日志同步标注「不计入榜内」。", "[数据] 同步重建曲目档案（843 首，剔除 94 首）与 SQLite（charts 6443→6099，youtube_rank 仅留 K-pop 56 行），data 括号内版本号同步 +1。", "[巡检] 变化核对不再把非 K-pop 条目误报为新进；未登记的新条目仍经人工确认后才登记，不自动剔除、不编造。"], "stage": "正式版", "chk": {"ts": "2026-12-12 03:20:37", "ok": 140, "warn": 3, "fail": 0, "status": "PASS", "warns": ["db:remote 远端缺 2026-12-12，需先同步数据仓库", "report:open 未结 2 条（已归档 13）：页面显示异常/手机端存在无法添加截图(待处理)、页面显示异常/导航条，滑块抵达的位置上的选项字体颜色与深色模式的颜色撞色了(待处理)", "report:new 2 条新上报待处理"], "fails": []}}, {"ver": "13.3.0", "date": "2026-12-12 01:06:00", "items": ["[功能] 上报系统支持附截图：上报面板可加最多 2 张图（浏览器内自动压到 1400px / JPEG 0.72），走后台上报通道的独立附件流上传，正文 JSON 带 `att` 链接，一条上报就能看清是哪个榜、哪一行出了错。", "[巡检] 附件下载留存：每次自检把新上报的截图下到 `health/reports/`，日志 REPORT 行附本地路径；通道抖动时进 `reports_pending.json`，后续每小时补下（ntfy 附件 3 小时过期）。", "[修复] 巡检漏记新上报：原逻辑先写入 seen 再比对，导致新上报永远判定为空，已改为先留存上次集合再比对。", "[修复] 附件上传请求头带中文导致 fetch 报错，改为纯 ASCII 消息头，截图随上报一起送达。"], "stage": "正式版", "chk": {"ts": "2026-12-12 01:20:15", "ok": 139, "warn": 1, "fail": 0, "status": "PASS", "warns": ["db:remote 远端缺 2026-12-12，需先同步数据仓库"], "fails": []}}, {"ver": "13.2.0", "date": "2026-12-12 00:44:00", "items": ["[功能] 每小时健康巡检新增实时取数层：每次自检执行 kpipe 刷新当日全平台快照（平台侧宕机只 WARN 并在抓取状态标红，不插值、不沿用昨日），并校验名次唯一性、首位 #1、空曲名；审计记录写入 health/live_audit.json。", "[口径] 23:10 前日报闸门仍只承认前一天快照，小时级取数用于数据保鲜与核对，不提前改动当日日报；YouTube 逐视频曲线维持 23:10 收盘链路全量抓取。", "[新增] 库量盘点与缺口补齐 `livecheck.py`：每次巡检统计库表/快照/资料库/新闻体量并与上次比对掉量，库表落后源文件即重建，当日缺失平台逐链路补抓，年表为空且有缓存者回填；榜单新进/跃升未被当日新闻覆盖的入队 health/live_news_queue.json。", "[新增] 榜单新鲜度校验：Melon 页面自带榜单日期必须等于快照日，代理缓存返回旧榜会直接报警；新闻核实结论记入 health/news_confirm.json。"], "stage": "正式版", "chk": {"ts": "2026-12-12 01:00:49", "ok": 137, "warn": 2, "fail": 0, "status": "PASS", "warns": ["db:remote 远端缺 2026-12-12，需先同步数据仓库", "report:源 上报通道不可达 HTTPError"], "fails": []}}, {"ver": "13.1.1", "date": "2026-12-11 23:16:41", "items": ["[数据] 12-11 收盘：Melon/Bugs/FLO/VIBE/Circle 国内一位均为 Meomureu《꿈꾸던 어른이 되었나요?》，Apple Music KR 与 Spotify KR 一位为 ILLIT《체포하겠어》；Melon TOP100 在榜署名 63 → 66，新进 JENNIE、HUNTR/X 等，退出 KIMA。", "[勘误] Genie 桌面/移动双链路均 503，抓取状态标红，不沿用昨日数值；当日新闻 13 条（A 档 9、B 档 4），含 NMIXX Billboard 年度百佳、ENHYPEN《FEVER》Spotify 5 亿。"], "stage": "正式版", "chk": {"ts": "2026-12-12 00:17:30", "ok": 120, "warn": 0, "fail": 0, "status": "PASS", "warns": [], "fails": []}}, {"ver": "13.1.0", "date": "2026-12-11 22:31:46", "items": ["[数据] data 26.12.11(123) 资料库更新：v1 全量发布（bio 489 · prof 510 · ex 86 · memx 98 · bk 84 · naver 365 · membk 221 · mchg 3 · songs 2）；密文包 gzip 后加密，体积约为明文 1/4", "[修复] 音乐作品年表空白：138 个艺人的专辑行是 dict 结构，页面按数组取值导致日期/类型/曲名全部渲染为空。全量归一为 [日期, 类型, 曲名, 备注]，共修正 1744 行；`__setLib` 增加旧密文包兼容，缓存里的旧包也不会再出现空行。", "[修复] 31 个此前无作品年表的艺人从已采集的 Melon 专辑缓存回填，年表条目总数 2053 → 2426。"], "stage": "正式版", "chk": {"ts": "2026-12-11 23:10:38", "ok": 118, "warn": 0, "fail": 0, "status": "PASS", "warns": [], "fails": []}}, {"ver": "13.0.0", "date": "2026-12-11 22:02:29", "items": ["[修复] 手机端整页「裸样式」：\u003cstyle> 整块丢失时页面退回无样式 HTML（裸链接、巨大胶囊、滑块挤底）。CSS 另存 `styles.css`，页面加载后检测 `--tx` 变量缺失即按需补挂外部样式，丢失也能自愈。", "[修复] 刷新不落到最新界面：构建产出 `ver.json`，页面启动时比对版本，发现本地页面旧于线上即 `?v=` 强制换页，避开代理与浏览器旧缓存。", "[修复] 提前更新日报：默认快照日改为「当天 23:10 前只取前一天」，看板与日报统一停在 12-10；data 版本日期强制与展示日一致，不再出现 data 26.12.11 挂在 12-10 页面上。"], "stage": "正式版", "chk": {"ts": "2026-12-11 22:21:54", "ok": 118, "warn": 0, "fail": 0, "status": "PASS", "warns": [], "fails": []}}, {"ver": "12.4.5", "date": "2026-12-11 21:44:46", "items": ["[优化] 资料库搜索结果按匹配度排序：完全同名/前缀命中排最前，模糊命中排后，不再只按首字母"], "stage": "正式版"}, {"ver": "12.4.4", "date": "2026-12-11 21:43:26", "items": ["[优化] 资料库包做本地缓存（Cache Storage），二次打开不再等 CDN，直接读本地包", "[优化] 加载态区分「加载中…」与「未就绪 · 重试」，超时阈值放宽到 20 秒，避免慢网误判为失败"], "stage": "正式版"}, {"ver": "12.4.3", "date": "2026-12-11 21:38:40", "items": ["[修复] 资料库在线上打开只剩「0 组」：嵌入页里 raw.githubusercontent 被浏览器拦掉（ERR_FAILED），原来只在本地/直连网络能取到；数据源改以 jsDelivr 为主、raw 降为备用", "[修复] 资料库数据源重建用了启动时的旧快照，晚到的资料库包不会进列表；改为每次重建都读当前包", "[修复] 资料库加载失败时静默停在 0 组；现在显示「加载中…」，12 秒超时后给「资料库未就绪 · 重试」", "[修复] 每次推送数据/台账后自动清 jsDelivr 缓存，避免 CDN 还发几小时前的旧包", "[新增] 资料库搜索框补回「搜索」按钮，回车与按钮都可触发筛选"], "stage": "正式版"}];
  const CHKL = [{"t": "2026-12-12 03:24:19", "n": 217, "s": "PASS", "ok": 140, "w": 2, "f": 0, "note": "远端缺 2026-12-12，需先同步数据仓库"}, {"t": "2026-12-12 03:20:36", "n": 216, "s": "PASS", "ok": 140, "w": 3, "f": 0, "note": "远端缺 2026-12-12，需先同步数据仓库"}, {"t": "2026-12-12 02:41:07", "n": 215, "s": "PASS", "ok": 139, "w": 2, "f": 0, "note": "远端缺 2026-12-12，需先同步数据仓库"}, {"t": "2026-12-12 02:18:15", "n": 214, "s": "PASS", "ok": 139, "w": 2, "f": 0, "note": "远端缺 2026-12-12，需先同步数据仓库"}, {"t": "2026-12-12 02:15:32", "n": 213, "s": "PASS", "ok": 139, "w": 2, "f": 0, "note": "远端缺 2026-12-12，需先同步数据仓库"}, {"t": "2026-12-12 02:10:31", "n": 212, "s": "FAIL", "ok": 137, "w": 2, "f": 2, "note": "远端缺 2026-12-12，需先同步数据仓库"}, {"t": "2026-12-12 01:20:14", "n": 212, "s": "PASS", "ok": 139, "w": 1, "f": 0, "note": "远端缺 2026-12-12，需先同步数据仓库"}, {"t": "2026-12-12 01:05:07", "n": 211, "s": "PASS", "ok": 139, "w": 1, "f": 0, "note": "远端缺 2026-12-12，需先同步数据仓库"}, {"t": "2026-12-12 01:00:48", "n": 210, "s": "PASS", "ok": 137, "w": 2, "f": 0, "note": "远端缺 2026-12-12，需先同步数据仓库"}, {"t": "2026-12-12 00:42:32", "n": 209, "s": "PASS", "ok": 139, "w": 1, "f": 0, "note": "远端缺 2026-12-12，需先同步数据仓库"}, {"t": "2026-12-12 00:36:49", "n": 208, "s": "PASS", "ok": 139, "w": 1, "f": 0, "note": "远端缺 2026-12-12，需先同步数据仓库"}, {"t": "2026-12-12 00:34:11", "n": 207, "s": "FAIL", "ok": 137, "w": 2, "f": 1, "note": "circle_kr 名次重复"}, {"t": "2026-12-12 00:31:43", "n": 207, "s": "FAIL", "ok": 132, "w": 2, "f": 1, "note": "circle_kr 名次重复"}, {"t": "2026-12-12 00:17:29", "n": 207, "s": "PASS", "ok": 120, "w": 0, "f": 0, "note": ""}];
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
