/* The date archive owns its locale; no competing edition script. */
(() => {
 const copies={"zh-CN": ["语言", "日报日期目录", "每日音源成绩与新闻总览", "返回数据看板", "在新窗口打开", "最新", "补刊", "正式日报", "韩国时间每日 00:30 更新前一日", "已发布期数", "此刊未提供单独的榜首摘要。", "点日期查看原刊。", "GitHub 仓库", "按日期保留日报", "原始数据在", "（长期保存，可按日查询）", "数据源：", "选择日报日期"], "zh-TW": ["語言", "日報日期目錄", "每日音源榜與新聞總覽", "返回資料看板", "在新視窗開啟", "最新", "補刊", "正式日報", "每日韓國時間 00:30 更新前一天日報", "已發布期數", "此期未提供獨立的榜首摘要。", "選擇日期以查看原刊。", "GitHub 儲存庫", "依日期保存日報", "原始資料存於", "（長期保存，可依日期查詢）", "資料來源：", "選擇日報日期"], "zh-HK": ["語言", "日報存檔", "每日音源排行榜及新聞總覽", "返回數據看板", "在新分頁開啟", "最新", "補刊", "正式日報", "每日韓國時間 00:30 更新上一日的日報", "已發布期數", "這期未有獨立的榜首摘要。", "選擇日期查看原刊。", "GitHub 儲存庫", "日報按日期存檔", "原始數據存於", "（長期保存，可按日期查閱）", "數據來源：", "選擇日報日期"], "zh-MO": ["語言", "日報存檔目錄", "每日音源榜單與消息總覽", "返回數據看板", "另開視窗查看", "最新", "補刊", "正式日報", "每日韓國時間 00:30 更新前一日的日報", "已發布期數", "本期未提供獨立的榜首摘要。", "選擇日期查閱原刊。", "GitHub 儲存庫", "日報按日期存檔", "原始數據存於", "（長期保存，可按日查詢）", "數據來源：", "選擇日報日期"], "en": ["Language", "Daily archive", "Daily music charts and news", "Back to dashboard", "Open in a new tab", "Latest", "Supplement", "Official edition", "Previous day’s edition is updated at 00:30 KST", "Published editions", "This edition has no separate chart-leader summary.", "Choose a date to open the original edition.", "GitHub repository", "Editions are archived by date", "Raw data in", "(kept for day-by-day queries)", "Sources:", "Choose an edition date"], "ko": ["언어", "일보 아카이브", "일일 음원 차트 및 뉴스", "대시보드로 돌아가기", "새 탭에서 열기", "최신", "보충판", "정식 일보", "한국 시간 00:30에 전날 일보 갱신", "발행 호수", "이 호에는 별도 차트 1위 요약이 없습니다.", "날짜를 선택하면 원본 일보를 볼 수 있습니다.", "GitHub 저장소", "일보는 날짜별로 보관", "원본 데이터 저장소", "(장기 보관, 날짜별 조회 가능)", "출처:", "일보 날짜 선택"]}, key='kpulse.ui-language.v1';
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
 window.KPDailyLocale=Object.freeze({get lang(){return language},get strings(){return {hub:copies[language].slice(1)}},set});
 picker.addEventListener('change',()=>set(picker.value,true));
 set(language);
})();
