
(function(){
  const CLOG = [{"ver": "22.4.0", "date": "2026-12-18 12:09:25", "items": ["成员名字条统一：成员卡片、成员页、同团成员、资料库面板、关注/拉黑卡片、生日专题卡、月历与我的日程，统一显示官方外文活动名（拉丁艺名优先，其次拉丁罗马音）；仅有中文名、无拉丁活动名者回退中文，中文/原文作为旁注保留。", "团体关注/拉黑联动成员：关注或拉黑团体时自动同步其全部团内成员；用户单独取消某艺人后记入覆盖名单，后续团体联动不再把该艺人拉回；重新主动关注/拉黑该艺人时清除其覆盖。", "成员档案补充统一显示名字段 disp，资料库与成员库两库同步。"], "stage": "正式版"}, {"ver": "22.3.0", "date": "2026-12-18 11:40:29", "items": ["我的日程首页区块：关注艺人未来 14 天内的生日、出道纪念、回归/发歌事件按日期紧凑排列，置于首屏；可直达成员页、团体页与相关新闻，无关注或无日程时自动隐藏。", "月历与首页日程黑名单过滤：拉黑艺人不进入月历任何日期格，也不出现在首页我的日程；关注/拉黑状态变更后即时刷新日程区块。", "巡检降频：代码健康巡检由每日改为每周三一次，资料校验由每日两次改为每日一次，压缩空跑额度。"], "stage": "正式版", "chk": {"ts": "2026-12-18 12:09:04", "ok": 269, "warn": 1, "fail": 0, "status": "PASS", "warns": ["report:open 未结 3 条（本轮新增 0）"], "fails": []}}, {"ver": "22.2.1", "date": "2026-12-18 11:26:27", "items": ["修复提醒中心无法打开/空白：关注与黑名单读取函数属另一模块作用域导致跨模块引用报错，改为走统一关注接口，并补齐本模块转义函数；关注动态、全站日程、拉黑屏蔽联动恢复正常。", "语音输入改为长按识别：按住麦克风开始录音、松开结束，移除点击切换；按钮禁用长按选中与上下文菜单，适配移动端触摸操作。"], "stage": "正式版", "chk": {"ts": "2026-12-18 11:40:20", "ok": 269, "warn": 1, "fail": 0, "status": "PASS", "warns": ["report:open 未结 3 条（本轮新增 0）"], "fails": []}}, {"ver": "22.2.0", "date": "2026-12-18 10:06:47", "items": ["[数据] data 26.12.18(1) 资料库更新：v6 全量发布（bio 489 · prof 510 · ex 86 · memx 98 · bk 84 · naver 365 · membk 219 · mchg 3 · songs 2）；密文包 gzip 后加密，体积约为明文 1/4", "跨团履历归并：同一人跨团经历并入主档案（如张元英 IVE 主档挂载 IZ*ONE 限定女团履历 2018–2021），成员页「演艺履历」段与「过往团体」标签卡片展示，履历团体可点击直达；重复的跨团独立档案不再单独成卡。", "同人互链归一：Jung Kook／전정국 与 BTS 成员田柾国档案打通，艺人搜索与成员页互链，不再分裂为两张页面。", "同名不同人跳转加固：成员归并候选同时覆盖 bio 名单与离线档案库，跨库同名冲突（如 Jimin／Jiwoo／김민석／최영재 等）自动作废、不误跳成员页；团体成员卡片按精确 id 跳转，确保同名艺人各归各页。"], "stage": "正式版", "chk": {"ts": "2026-12-18 11:26:24", "ok": 269, "warn": 1, "fail": 0, "status": "PASS", "warns": ["report:open 未结 3 条（本轮新增 0）"], "fails": []}}, {"ver": "22.1.0", "date": "2026-12-18 08:59:13", "items": ["专题首页置顶：生日 / 回归 / 出道纪念专题卡片移至首屏 hero 之后，当天有事件时第一屏优先展出，无事件时隐藏。", "黑名单（不感兴趣）：艺人详情页可一键拉黑；被拉黑艺人不再出现在专题首页与提醒中心，「我的关注」区提供黑名单查看与移出；本地存储，不上传。", "提醒中心：新增抽屉面板，汇总日报更新、关注艺人今日生日 / 回归 / 出道纪念（已屏蔽不感兴趣），可选申请浏览器桌面通知；不支持通知的浏览器仅保留面板内本地提醒。", "智能搜索增强：在艺人 / 歌曲 / 新闻 / 资料库 / 成员之外，新增「日程」分组，可检索生日、回归、出道纪念事件，支持「生日 / 回归 / 出道」类型关键词与中英韩模糊匹配。", "语音输入：搜索框接入浏览器原生语音识别，能力不支持时自动隐藏麦克风；语种跟随系统，中 / 英 / 韩等常用语种可识别，方言与小语种准确率以浏览器能力为准。"], "stage": "正式版", "chk": {"ts": "2026-12-18 10:06:33", "ok": 269, "warn": 1, "fail": 0, "status": "PASS", "warns": ["report:open 未结 3 条（本轮新增 0）"], "fails": []}}, {"ver": "22.0.1", "date": "2026-12-18 05:48:07", "items": ["数据勘误：经 IMBC 公告来源核验，ENHYPEN 成员 Heeseung（李羲承）已于 2026-03-10 退出组合转为个人活动，将其从现役成员库移除；ENHYPEN 按 6 人制统计，退团履历保留在成员变动台账。", "12 小时资料校验：NAVER 人物卡重抓（335 条缓存，182 条有字段）；成员库按团体+人名归一查重，无重复、外文名无混入中文；未发现其余错配。"], "stage": "正式版", "chk": {"ts": "2026-12-18 08:59:01", "ok": 268, "warn": 1, "fail": 0, "status": "PASS", "warns": ["report:open 未结 3 条（本轮新增 0）"], "fails": []}}, {"ver": "22.0.0", "date": "2026-12-18 02:48:00", "items": ["新闻扩量并强制好坏均衡：kind 新增「法务/争议」两类，19 条新闻中好 13（68.4%）、坏 3（15.8%）、中性 3（15.8%）；负面含 NewJeans《How Sweet》版权诉讼、朴有天互告、BOYNEXTDOOR 工作人员争议，均双源核验为 A 档。", "新增新闻极性面板（好/坏/中性占比 + 代表条目）与评论情绪面板：零付费静态架构下无公开免费评论 API，先以新闻文本极性作为舆论代理并明确标注，候选评论源（YouTube/Naver）待接入，不编造评论数。", "艺人日历升级为月历：月网格 + 翻月 + 回到今天 + 日期点选详情；事件含成员生日（187）、团体出道纪念（26）、回归/预告排期（28），事件按 KST 日期排期，金框标注 KST 今天。", "全局标定用户与韩国时间差：显示 UTC 偏移与「比韩国快/慢 N 小时」，跨零点（每分钟 + 可见性切回）自动重算。", "专题首页：KST 当天自动生成生日首页、回归首页、出道纪念首页（玻璃卡片 + 跳转成员/团体页），无事件时隐藏。"], "stage": "正式版", "chk": {"ts": "2026-12-18 05:42:46", "ok": 268, "warn": 1, "fail": 0, "status": "PASS", "warns": ["report:open 未结 3 条（本轮新增 0）"], "fails": []}}, {"ver": "21.1.0", "date": "2026-12-18 01:52:10", "items": ["艺人日历改为按**用户本地时间**判定「今天/明天/后天」与年龄：页面端从本地日期重算下一次生日与偏移，不再使用构建时的 KST 偏移；表头显示本地日期与 UTC 偏移，跨时区（如 UTC-8 仍在前一日）自动对齐。", "日历数据窗口前后各留 3 天缓冲（pad=3），避免跨时区时窗口边缘生日被构建期裁掉；前端只渲染本地 14 天窗口并重新排序。", "页面长开跨零点自动重算：每 60 秒与可见性切回时比对本地日期，变了即重渲，不停留在昨天。"], "stage": "正式版", "chk": {"ts": "2026-12-18 02:17:41", "ok": 263, "warn": 1, "fail": 0, "status": "PASS", "warns": ["report:open 未结 3 条（本轮新增 0）"], "fails": []}}, {"ver": "21.0.1", "date": "2026-12-17 23:22:30", "items": ["12/17 日报数据更新：12 平台全部取数成功（Melon/Genie/Bugs/FLO/VIBE/Spotify KR·Global/Apple KR/YouTube/Circle KR·Global），MV 候选 11 支，LISA《SaWaDiKa》单日 111.5 万居首。", "新闻 16 条（A 档 3 条双源核验）：Stray Kids《SKZ-REPLAY 2026 Pt.2》发行；《Love Is Blind》登顶 Billboard 数字曲销榜；Circle W50 BESTie 四连冠。", "无新增勘误，人工勘误 member_fix.json 未改动。"], "stage": "正式版", "chk": {"ts": "2026-12-18 01:19:42", "ok": 263, "warn": 1, "fail": 0, "status": "PASS", "warns": ["report:open 未结 3 条（本轮新增 0）"], "fails": []}}, {"ver": "21.0.0", "date": "2026-12-17 18:16:34", "items": ["新闻热度改为跨 24h 滚动口径：以当日最后一则新闻为锚点，纳入前一日条目，按半衰期 12h 指数衰减（下限 0.4），窗口外条目不计分；榜面新增「N h 前 ×衰减系数」与原分对照。", "百科消歧新增「一键合并候选」：每组算出建议主条目与并入清单，标「可自动合并 / 需人工确认」，一键复制 dbadm.py import 补丁（写入 ambig 消歧口径），不做无核验的自动合并。", "时间线由对比集 36 组扩到全量：并入资料库 bk 补齐，62 个实体（36 + 26），无出道/成员字段的 38 组不入线、不编造。"], "stage": "正式版", "chk": {"ts": "2026-12-17 23:14:51", "ok": 247, "warn": 2, "fail": 0, "status": "PASS", "warns": ["live:质量 Melon 榜单日期 2026-12-18 ≠ 快照 2026-12-17", "report:open 未结 3 条（本轮新增 0）"], "fails": []}}, {"ver": "20.6.0.5", "date": "2026-12-17 17:56:04", "items": ["[数据] data 26.12.17(1) 资料库更新：v6 全量发布（bio 489 · prof 510 · ex 86 · memx 98 · bk 84 · naver 365 · membk 220 · mchg 3 · songs 2）；密文包 gzip 后加密，体积约为明文 1/4", "12 小时资料校验：NAVER 人物卡刷新 335 条（182 条带字段），成员库重建 202 条；重复 0、外文名混中文 0、退团残留 0（李羲承@enhypen 仍按台账保留成员页并标注 2026 退团）。", "本名勘误：朴综星@enhypen 本名由「박종성（Park Jongseong）」纠正为「박종성（朴综星）」，与姓名字段归一。", "字段转义修复：金素慧@i.o.i 经纪公司由字面量 S\\\\u0026P Entertainment 还原为 S&P Entertainment。"], "stage": "正式版"}, {"ver": "20.6.0.4", "date": "2026-12-17 12:53:31", "items": ["health/stage_publish.py 同样加入 GitHub API 请求重试（3 次、2s/5s 退避）：本轮测试版发布首次因 TLS 握手超时中断，重试后 110 项全部成功。", "巡检 PASS（ok=247 warn=1），counter 403→404，恢复 11/11 平台 1450 行；页面内容无变更。"], "stage": "正式版", "chk": {"ts": "2026-12-17 17:49:07", "ok": 247, "warn": 1, "fail": 0, "status": "PASS", "warns": ["report:open 未结 3 条（本轮新增 0）"], "fails": []}}, {"ver": "20.6.0.3", "date": "2026-12-17 10:52:13", "items": ["发布链路加固：health/board_publish.py 的 GitHub Contents API 请求改为最多 3 次重试（2s/5s 退避），解决偶发 TLS 握手超时中断整批上传（本轮首次因握手超时中止，正式版页面已到 402 但资源清单尾部未推完）。", "本轮巡检 PASS（ok=247 warn=1），counter 401→402，四环境版本 402；页面与数据无内容变更。"], "stage": "正式版", "chk": {"ts": "2026-12-17 12:21:58", "ok": 247, "warn": 1, "fail": 0, "status": "PASS", "warns": ["report:open 未结 3 条（本轮新增 0）"], "fails": []}}, {"ver": "20.6.0.2", "date": "2026-12-17 05:50:48", "items": ["修复榜单库行数落后于源快照（kpop.db charts 12899 → 重建 12900，源 2026-12-17 共 1400 行/10 平台，genie 本轮 503 已在下一轮补抓恢复至 1376 行/11 平台）。", "12 小时资料校验：NAVER 人物卡刷新 335 条（180 条带字段），成员库重建 202 条，重复/缺字段/外文名混中文均为 0；退团台账 9 条与成员页对齐复核（李羲承@enhypen 保留成员页并标注 2026-03 退团，团体页现役口径按台账过滤）。"], "stage": "正式版", "chk": {"ts": "2026-12-17 10:20:06", "ok": 247, "warn": 1, "fail": 0, "status": "PASS", "warns": ["report:open 未结 3 条（本轮新增 0）"], "fails": []}}, {"ver": "20.6.0.1", "date": "2026-12-17 00:42:56", "items": ["百科增强「版本回溯」补一条说明：20.0–20.5 段日志已按 10 天留存窗口清理，现存三份日志之间有空档，缺失版本不回填、不推测；标题计数改为「现存条目」。"], "stage": "正式版", "chk": {"ts": "2026-12-17 05:46:56", "ok": 245, "warn": 3, "fail": 0, "status": "PASS", "warns": ["live:补齐 无需补齐 · 未补 仍失败 genie", "live:平台 1 平台失败（标红不插值）：genie", "report:open 未结 3 条（本轮新增 0）"], "fails": []}}];
  const CHKL = [{"t": "2026-12-18 12:12:27", "n": 437, "s": "PASS", "ok": 269, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-18 12:09:02", "n": 436, "s": "PASS", "ok": 269, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-18 11:45:12", "n": 435, "s": "PASS", "ok": 269, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-18 11:40:18", "n": 434, "s": "PASS", "ok": 269, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-18 11:30:02", "n": 433, "s": "PASS", "ok": 269, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-18 11:26:22", "n": 432, "s": "PASS", "ok": 269, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-18 10:09:55", "n": 431, "s": "PASS", "ok": 269, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-18 10:06:31", "n": 430, "s": "PASS", "ok": 269, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-18 10:02:27", "n": 429, "s": "PASS", "ok": 269, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-18 09:19:40", "n": 428, "s": "PASS", "ok": 269, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-18 09:01:49", "n": 427, "s": "PASS", "ok": 268, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-18 08:58:59", "n": 426, "s": "PASS", "ok": 268, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-18 08:55:36", "n": 425, "s": "PASS", "ok": 268, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}, {"t": "2026-12-18 06:07:53", "n": 424, "s": "PASS", "ok": 268, "w": 1, "f": 0, "note": "未结 3 条（本轮新增 0）"}];
  const box = document.getElementById('clog'), body = document.getElementById('clogBody');
  const trigger = document.querySelector('button.clink');
  if(!box || !body || !trigger) return;
  const release = box.dataset.release;
  const storageKey = 'kpulse.homeChangelogSeen';
  const stores = ['localStorage','sessionStorage'];
  const wasSeen = () => stores.some(name=>{
    try{ return window[name].getItem(storageKey)===release; }catch(e){ return false; }
  });
  function markSeen(){
    for(const name of stores){
      try{ window[name].setItem(storageKey,release); return; }catch(e){}
    }
  }
  // Modal copy is rendered from independent authored notes. Never translate
  // historical notes by replacing arbitrary substrings in the DOM.
  const copy={
    'zh-CN':{latest:'最新', summary:'译文摘要', original:'展开查看原文', unavailable:'暂无此语言译文', more:'加载更多版本', loading:'加载中…', retry:'加载失败，点此重试', loaded:n=>'已加载 '+n+' 版', done:'已载入全部版本', total:n=>'共 '+n+' 个版本', stages:['开发版','前置版','测试版','正式版']},
    'zh-TW':{latest:'最新', summary:'譯文摘要', original:'展開查看原文', unavailable:'暫無此語言譯文', more:'載入更多版本', loading:'載入中…', retry:'載入失敗，按此重試', loaded:n=>'已載入 '+n+' 個版本', done:'已載入全部版本', total:n=>'共 '+n+' 個版本', stages:['開發版','前置版','測試版','正式版']},
    en:{latest:'Latest', summary:'Translated summary', original:'View original notes', unavailable:'No translation in this language', more:'Load more versions', loading:'Loading…', retry:'Could not load; retry', loaded:n=>n+' versions loaded', done:'All versions loaded', total:n=>n+' versions in total', stages:['Development','Preview','Beta','Production']},
    ko:{latest:'최신', summary:'번역 요약', original:'원문 보기', unavailable:'이 언어의 번역 없음', more:'이전 버전 더 보기', loading:'불러오는 중…', retry:'불러오지 못했습니다. 다시 시도', loaded:n=>n+'개 버전을 불러왔습니다', done:'모든 버전을 불러왔습니다', total:n=>'총 '+n+'개 버전', stages:['개발판','미리 보기','테스트판','정식판']}
  };
  const getLocale=()=>{
    const x=window.KPTW?.language||document.documentElement.lang;
    return x==='zh-HK'||x==='zh-MO'||Object.hasOwn(copy,x)?x:'zh-CN';
  };
  const strings=()=>copy[getLocale()]||copy['zh-TW'];
  body.dataset.kpCopyOwned='yes';
  let latest=null;
  try{ latest=JSON.parse(document.getElementById('clogReleaseNotes').textContent); }catch(e){}
  let history=[];
  try{ const notes=JSON.parse(document.getElementById("clogReleaseHistory").textContent); if(Array.isArray(notes)) history=notes; }catch(e){}
  const hasRelease=Boolean(release && latest?.title && latest?.items?.length);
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
  const md=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>');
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
  let ARC=[], arcing=0, loadedTotal=null, archiveFailed=false;
  const versionOf=v=>v?.ver||v?.v;
  const olderButton=()=>document.getElementById('clogMore');
  function paintMore(){
    const btn=olderButton(), t=strings();
    if(!btn)return;
    btn.dataset.kpCopyOwned='yes';
    btn.disabled=Boolean(arcing||loadedTotal!==null);
    btn.textContent=arcing?t.loading:archiveFailed?t.retry:loadedTotal===null?t.more:ARC.length?t.loaded(ARC.length):t.done;
    if(loadedTotal!==null)btn.title=t.total(loadedTotal);
  }
  async function loadArc(){
    if(arcing||loadedTotal!==null) return;
    arcing=1;archiveFailed=false;paintMore();
    let data=null;
    for(const u of ARCH){
      try{ const r=await fetch(u+'?t='+Date.now(),{cache:'no-store'}); if(r.ok){ data=await r.json(); break; } }catch(e){}
    }
    arcing=0;
    if(!Array.isArray(data?.versions)){archiveFailed=true;paintMore();return;}
    const have=new Set([latest,...history,...CLOG].filter(Boolean).map(versionOf));
    ARC=data.versions.filter(v=>versionOf(v)&&!have.has(versionOf(v))).map(v=>({
      ver:versionOf(v),title:v.title,stage:v.status,date:v.date,time:v.time,counter:v.chk,
      items:v.items||[],localizations:v.localizations||{}
    }));
    loadedTotal=data.versions.length;
    paintMore();render();
  }
  function render(){
    const code=getLocale(), t=strings();
    const all=hasRelease ? [latest,...history,...CLOG,...ARC] : CLOG.concat(ARC);
    const openOriginals=new Set([...body.querySelectorAll('details[data-clog-original][open]')].map(e=>e.dataset.clogOriginal));
    const scroll=body.scrollTop;
    const bullets=items=>'<ul>'+items.map(x=>`<li>${md(x)}</li>`).join('')+'</ul>';
    body.innerHTML = all.map((v,i)=>{
      const ver=versionOf(v)||'', rawTitle=v.title||"v"+ver, srcItems=Array.isArray(v.items)?v.items:[];
      const loc=code==="zh-CN"?null:(v.localizations?.[code] || ((code==="zh-HK"||code==="zh-MO")?v.localizations?.["zh-TW"]:null));
      const translated=typeof loc?.title==='string'&&loc.title&&Array.isArray(loc.items)&&loc.items.length;
      const summary=Boolean(translated&&loc.items.length!==srcItems.length);
      const title=code==="zh-CN"?rawTitle:translated?loc.title:"v"+ver;
      const showOriginal=code!=="zh-CN"&&(!translated||summary);
      const original=showOriginal?`<details class="kp-original-details" data-clog-original="${esc(ver)}" ${openOriginals.has(ver)?'open':''}><summary>${esc(t.original)}</summary><div lang="zh"><strong>${esc(rawTitle)}</strong>${bullets(srcItems)}</div></details>`:'';
      const label=summary?t.summary:(showOriginal?t.unavailable:'');
      const grade=stageOf(v), stage=t.stages[['开发版','前置版','测试版','正式版'].indexOf(grade)]||grade;
      return `<div class="cv" data-clog-version="${esc(ver)}"><div class="cvt"><b>${esc(title)}</b>${title!=="v"+ver&&ver?'<span class="tag-version">'+esc("v"+ver+(v.counter?"("+v.counter+")":""))+'</span>':""}<span class="vstg ${STGC[grade]||'rel'}">${esc(stage)}</span><i>${esc(v.date||'')}</i>${i===0?'<span class="tag">'+esc(t.latest)+'</span>':''}</div>
      ${label?'<p class="cnote">'+esc(label)+'</p>':''}${code==="zh-CN"?bullets(srcItems):(translated?bullets(loc.items):'')}${original}${code==="zh-CN"?chkHtml(v.chk):''}</div>`;
    }).join('');
    body.scrollTop=scroll;
    paintMore();
  }
  let previousFocus=null, previousOverflow='';
  function open(){
    if(box.classList.contains('on')) return;
    try{ render(); }catch(e){ body.textContent='更新日志暂时无法显示，请稍后再试。'; }
    previousFocus=document.activeElement;
    previousOverflow=document.documentElement.style.overflow;
    box.classList.add('on'); box.setAttribute('aria-hidden','false');
    document.documentElement.style.overflow='hidden'; body.scrollTop=0;
    box.querySelector('.cx')?.focus({preventScroll:true});
    if(hasRelease) markSeen();
  }
  function close(){
    if(!box.classList.contains('on')) return;
    box.classList.remove('on');
    document.documentElement.style.overflow=previousOverflow;
    const target=previousFocus && previousFocus!==document.body ? previousFocus : trigger;
    target.focus({preventScroll:true});
    box.setAttribute('aria-hidden','true');
  }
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
  const _more=olderButton();
  if(_more) _more.addEventListener('click',loadArc);
  paintMore();
  document.addEventListener('kp:locale',()=>{
    if(box.classList.contains('on'))render();
    else paintMore();
  });
  window.openChangelog = open;
  trigger.addEventListener('click',open);
  box.addEventListener('click',e=>{ if(e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown',e=>{
    if(!box.classList.contains('on')) return;
    if(e.key==='Escape'){ e.preventDefault(); close(); return; }
    if(e.key!=='Tab') return;
    const controls=[...box.querySelectorAll('button:not(:disabled),a[href]')];
    const first=controls[0], last=controls[controls.length-1];
    const focus=document.activeElement;
    if(!box.contains(focus) || (e.shiftKey ? focus===first : focus===last)){
      e.preventDefault(); (e.shiftKey ? last : first)?.focus();
    }
  });
  // Do not let a legacy version marker or a same-day mute suppress a published release.
  if(hasRelease && !wasSeen()) setTimeout(()=>{ if(!wasSeen()) open(); },550);
})();
