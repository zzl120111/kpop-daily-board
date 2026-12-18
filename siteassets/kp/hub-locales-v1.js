/* The date archive owns its locale; no competing edition script. */
(() => {
 const copies={"zh-CN": ["语言", "日报日期目录", "每日音源成绩与新闻总览", "返回数据看板", "在新窗口打开", "最新", "补刊", "正式日报", "韩国时间每日 00:30 更新前一日", "已发布期数", "此刊未提供单独的榜首摘要。", "点日期查看原刊。", "GitHub 仓库", "按日期保留日报", "原始数据在", "（长期保存，可按日查询）", "数据源：", "选择日报日期"], "zh-TW": ["語言", "日報日期目錄", "每日音源榜與新聞總覽", "返回資料看板", "在新視窗開啟", "最新", "補刊", "正式日報", "每日韓國時間 00:30 更新前一天日報", "已發布期數", "此期未提供獨立的榜首摘要。", "選擇日期以查看原刊。", "GitHub 儲存庫", "依日期保存日報", "原始資料存於", "（長期保存，可依日期查詢）", "資料來源：", "選擇日報日期"], "zh-HK": ["語言", "日報存檔", "每日音源排行榜及新聞總覽", "返回數據看板", "在新分頁開啟", "最新", "補刊", "正式日報", "每日韓國時間 00:30 更新上一日的日報", "已發布期數", "這期未有獨立的榜首摘要。", "選擇日期查看原刊。", "GitHub 儲存庫", "日報按日期存檔", "原始數據存於", "（長期保存，可按日期查閱）", "數據來源：", "選擇日報日期"], "zh-MO": ["語言", "日報存檔目錄", "每日音源榜單與消息總覽", "返回數據看板", "另開視窗查看", "最新", "補刊", "正式日報", "每日韓國時間 00:30 更新前一日的日報", "已發布期數", "本期未提供獨立的榜首摘要。", "選擇日期查閱原刊。", "GitHub 儲存庫", "日報按日期存檔", "原始數據存於", "（長期保存，可按日查詢）", "數據來源：", "選擇日報日期"], "en": ["Language", "Daily archive", "Daily music charts and news", "Back to dashboard", "Open in a new tab", "Latest", "Supplement", "Official edition", "Previous day’s edition is updated at 00:30 KST", "Published editions", "This edition has no separate chart-leader summary.", "Choose a date to open the original edition.", "GitHub repository", "Editions are archived by date", "Raw data in", "(kept for day-by-day queries)", "Sources:", "Choose an edition date"], "ko": ["언어", "일보 아카이브", "일일 음원 차트 및 뉴스", "대시보드로 돌아가기", "새 탭에서 열기", "최신", "보충판", "정식 일보", "한국 시간 00:30에 전날 일보 갱신", "발행 호수", "이 호에는 별도 차트 1위 요약이 없습니다.", "날짜를 선택하면 원본 일보를 볼 수 있습니다.", "GitHub 저장소", "일보는 날짜별로 보관", "원본 데이터 저장소", "(장기 보관, 날짜별 조회 가능)", "출처:", "일보 날짜 선택"]}, key='kpulse.ui-language.v1';
 // Archive panels translate editorial labels, never platform credits or titles.
 const leaderCopies={
  'zh-CN':['榜首速览','正在读取本期榜首…','平台存档','有明确榜期的榜单','历史摘要','各榜按原始统计期分列，不把存档日期当作统计日期。','旧版摘要保留原有榜种，不视为同一统计周期。','原始档案','此刊未提供可核对的单独榜首摘要。','榜期未说明','未纳入本期榜首：','日榜','实时榜','周榜','最常播放榜','平台榜单'],
  'zh-TW':['榜首快覽','正在載入本期榜首…','平台留存快照','已知統計區間的榜單','歷史摘要','各榜依原始統計區間分列，不以存檔日代替統計日。','舊版摘要保留原有榜種，不代表統計時間一致。','原始檔案','本期沒有可查證的獨立榜首摘要。','未提供榜期','本期榜首未收錄：','日榜','即時榜','週榜','最常播放榜','平台榜單'],
  'zh-HK':['榜首速覽','正在載入本期榜首…','平台存檔快照','有明確統計時段的排行榜','歷史摘要','各排行榜按原有統計時段分列；存檔日期並非統計日期。','舊版摘要保留原有排行榜種類，不代表統計時段相同。','原始存檔','本期沒有可核實的獨立榜首摘要。','未有榜期資料','本期榜首未有收錄：','日榜','即時榜','周榜','最高播放榜','平台排行榜'],
  'zh-MO':['榜首速覽','正在載入本期榜首…','平台存檔快照','有明確榜期的排行榜','歷史摘要','各排行榜按原有統計期分列，存檔日期不作統計日期。','舊版摘要保留原有榜單類型，不表示統計期相同。','原始檔案','本期沒有可核實的單獨榜首摘要。','未提供榜期資料','本期榜首未收錄：','日榜','即時榜','周榜','最常播放榜','平台排行榜'],
  en:['Chart leaders','Loading chart leaders for this edition…','Provider snapshots','Charts with stated periods','Historical summary','Charts are shown by the periods reported by each provider. An archive date is not a chart date.','Historical summary covers the original chart types, not one shared period.','Original archive','No verifiable standalone chart-leader summary is available for this edition.','Period not provided','Not included in this edition’s leaders: ','Daily chart','Real-time chart','Weekly chart','Most-played chart','Provider chart'],
  ko:['차트 1위 요약','이 호의 차트 1위를 불러오는 중…','플랫폼 보관본','집계 기간이 명시된 차트','지난 호 요약','차트는 제공처가 표시한 집계 기간별로 나눕니다. 보관 날짜는 집계 날짜가 아닙니다.','지난 호 요약의 차트 유형을 그대로 표시하며 집계 기간은 서로 다를 수 있습니다.','원본 자료','이 호에는 확인할 수 있는 별도 1위 요약이 없습니다.','집계 기간 정보 없음','이 호의 1위 요약에서 제외: ','일간 차트','실시간 차트','주간 차트','최다 재생 차트','플랫폼 차트']
 };
 function leaderLocale(lang){
  const p=leaderCopies[lang];
  const [title,loading,archives,periods,legacy,scope,legacyNote,source,empty,originalPeriod,excluded,daily,realtime,weekly,played,provider]=p;
  const week=(w,d)=>lang==='en'?'Week '+w+' · '+d:lang==='ko'?w+'주차 · 집계 '+d:'第 '+w+' '+(lang==='zh-TW'?'週':'周')+' · '+(lang==='zh-CN'?'统计 ':'統計 ')+d;
  const archivesPeriod=(kind,d)=>{
   const k=kind.startsWith('实时')?realtime:kind.startsWith('最常')?played:provider;
   return lang==='en'?k+' archive · '+d+' folder; exact chart date and capture time not recorded.':lang==='ko'?k+' 보관본 · '+d+' 폴더. 정확한 집계 날짜와 수집 시각은 기록되지 않았습니다.':lang==='zh-CN'?k+'存档 · '+d+' 分区，未注明实际统计日期和采样时间。':k+'存檔 · '+d+' 分區，未註明實際統計日期及擷取時間。';
  };
  const v=(d,a)=>lang==='en'?'Chart date '+d+' · Provider label '+a+' KST':lang==='ko'?d+' 집계 · 제공처 표기 '+a+' KST':(lang==='zh-CN'?'统计 ':'統計 ')+d+' · '+(lang==='zh-CN'?'平台标注 ':'平台標示 ')+a+' KST';
  const labels={
   apple_kr:['Apple Music 韩国','Apple Music 韓國','Apple Music 韓國','Apple Music 韓國','Apple Music KR','Apple Music 한국'],
   vibe:['VIBE 日榜','VIBE 日榜','VIBE 日榜','VIBE 日榜','VIBE Daily Chart','VIBE 일간 차트'],
   circle_chart:['Circle Digital 周榜','Circle Digital 週榜','Circle Digital 周榜','Circle Digital 周榜','Circle Digital Weekly','Circle 디지털 주간 차트'],
   circle_global:['Circle Global K-pop 周榜','Circle Global K-pop 週榜','Circle Global K-pop 周榜','Circle Global K-pop 周榜','Circle Global K-pop Weekly','Circle 글로벌 K-pop 주간 차트']
  };
  return {title,loading,archives,periods,legacy,scope,legacyNote,source,empty,originalPeriod,
   missing:s=>excluded+s+(lang==='en'?'.':lang==='ko'?'.':'。'),
   platform:(key,name)=>labels[key]?.[Object.keys(leaderCopies).indexOf(lang)]||name,
   legacyKind:k=>({'日榜':daily,'实时':realtime,'周榜':weekly,Top100:'Top 100'})[k]||provider,
   period:value=>{
    if(typeof value!=='string'||!value.trim())return '';
    let m=value.match(/^(实时榜|原榜|最常播放榜)存档 · (\d{2}\/\d{2}) 档案分区；原始文件未附具体统计日期和采样时分$/);
    if(m)return archivesPeriod(m[1],m[2]);
    m=value.match(/^统计 (\d{2}\/\d{2})；韩国时间 (\d{2}\/\d{2} \d{2}:\d{2}) 榜期标记$/);
    if(m)return v(m[1],m[2]);
    m=value.match(/^第 (\d+) 周 · 统计 (\d{2}\/\d{2}[–-]\d{2}\/\d{2})$/);
    if(m)return week(m[1],m[2]);
    return value;
   }};
 }
 const valid=x=>Object.hasOwn(copies,x);
 const requested=new URL(location.href).searchParams.get('lang');
 let saved;try{saved=localStorage.getItem(key)}catch(_){}
 let language=valid(requested)?requested:valid(saved)?saved:'zh-CN';
 const picker=document.getElementById('daily-language');
 const set=(code,persist=false)=>{
  if(!valid(code))return; language=code;
  if(persist)try{localStorage.setItem(key,code)}catch(_){}
  const p=copies[code];
  document.documentElement.lang=code;
  document.title='K-PULSE · '+p[1];
  picker.value=code;picker.setAttribute('aria-label',p[0]);
  const assign=(q,x)=>document.querySelector(q).textContent=x;
  for(const [q,i] of [['#daily-language-label',0],['[data-hub-title]',2],['[data-hub-dashboard]',3],['#open',4],['[data-hub-schedule]',8],['[data-archive-hint]',11],['[data-archive-git]',12],['[data-archive-kept]',13],['[data-archive-raw]',14],['[data-archive-data]',15],['[data-archive-sources]',16]])assign(q,p[i]);
  assign('[data-archive-pill]','K-PULSE · '+p[1]);
  document.getElementById('edition-bar').setAttribute('aria-label',p[17]);
  document.getElementById('fr').title=p[2];
  const dash=document.querySelector('[data-hub-dashboard]');dash.href='./?view=dashboard&lang='+encodeURIComponent(code);
  document.dispatchEvent(new CustomEvent('kp-language-change'));
 };
 window.KPDailyLocale=Object.freeze({get lang(){return language},get leader(){return leaderLocale(language)},get strings(){return {hub:copies[language].slice(1)}},set});
 picker.addEventListener('change',()=>set(picker.value,true));
 set(language);
})();
