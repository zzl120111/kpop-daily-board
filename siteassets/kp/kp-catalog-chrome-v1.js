/* Editorial copy only. Values, IDs, names, titles, event dates and source URLs remain untouched. */
(()=>{
const route=location.pathname.split('/').pop()||'index.html';
if(!['index.html','organizations.html','calendar.html'].includes(route)||!location.pathname.includes('/artists/'))return;
const copy={
'艺人资料索引':['Artist Index','아티스트 색인','藝人資料索引'],
'公司与厂牌':['Companies & Labels','기획사 및 레이블','公司與廠牌','公司及唱片廠牌','公司及唱片廠牌'],
'艺人月历':['Artist Calendar','아티스트 일정','藝人月曆','藝人月曆','藝人月曆'],
'上个月':['Previous month','이전 달','上個月'],
'今天':['Today','오늘','今天','今日','今日'],
'下个月':['Next month','다음 달','下個月'],
'查看整月':['Show whole month','월간 일정 보기','查看整月','查看全月','查看全月'],
'我的行程':['My events','내 일정','我的行程'],
'公开行程':['Public events','공개 일정','公開行程'],
'回归／发行':['Comebacks / Releases','컴백／발매','回歸／發行'],
'成员生日':['Member birthdays','멤버 생일','成員生日'],
'出道纪念':['Debut anniversaries','데뷔 기념일','出道紀念'],
'不限':['Any time','시간 무관','不限'],
'已公布具体时间':['Time announced','시간 공지 완료','已公布確切時間','已公佈確實時間','已公佈確實時間'],
'仅确定日期／纪念日':['Date only / Anniversary','날짜만 확정／기념일','僅確定日期／紀念日'],
'类型':['Type','유형','類型'],
'时段':['Time','시간','時段'],
'月历':['Calendar','일정표','月曆'],
'按日期选择':['Select by date','날짜별 선택','依日期選擇','按日期選擇','按日期選擇'],
'活动列表':['Event list','행사 목록','活動清單','活動列表','活動列表'],
'导航':['Navigation','내비게이션','導覽','導覽','導航'],
'站内导航':['Site navigation','사이트 내비게이션','站內導覽','網站導覽','站內導航'],
'搜索公司、厂牌或艺人':['Search companies, labels, or artists','기획사·레이블·아티스트 검색','搜尋公司、廠牌或藝人'],
'例如 HYBE、BTS、A2O LITE':['e.g. HYBE, BTS, A2O LITE','예: HYBE, BTS, A2O LITE','例如 HYBE、BTS、A2O LITE'],
'例如 宇宙少女 / AHOF / Light Us':['e.g. WJSN / AHOF / Light Us','예: 우주소녀 / AHOF / Light Us','例如 宇宙少女 / AHOF / Light Us'],
'查艺人、别名或首作':['Search by artist, alias, or first release','아티스트·별칭·첫 발매작 검색','查詢藝人、別名或首作'],
'代际':['Generation','세대','世代'],
'其他写法':['Alternate names','다른 표기','其他寫法'],
'公司／版权署名':['Company / rights credit','기획사／권리 표기','公司／版權署名'],
'已核实年份':['Verified year','확인된 연도','已查證年份','已核實年份','已核實年份'],
'成员名单':['Member roster','멤버 명단','成員名單'],
'编制':['Lineup','구성','編制'],
'出道时公司':['Debut-era agency','데뷔 당시 소속사','出道時公司'],
'发行日':['Release date','발매일','發行日'],
'出道日期':['Debut date','데뷔일','出道日期'],
'已核验作品':['Verified releases','확인된 작품','已查證作品','已核實作品','已核實作品'],
'来源':['Sources','출처','來源'],
'查看来源':['View source','출처 보기','查看來源'],
'查看核验来源':['View supporting source','확인 출처 보기','查看查證來源','查看核實來源','查看核實來源'],
'尚未核实完整名单':['Full roster not verified','전체 명단 미확인','完整名單尚未查證','完整名單尚未核實','完整名單尚未核實'],
'涉及的作品':['Related releases','관련 발매작','相關發行作品'],
'录音版权署名':['Sound recording rights credit','녹음물 저작인접권 표기','錄音版權署名'],
'联合艺人署名':['Joint artist credit','공동 아티스트 표기','聯合藝人署名'],
'集团业务来源':['Group business source','그룹 사업 출처','集團業務來源'],
'团体资料':['Group profile','그룹 프로필','團體資料'],
'成员页':['Member profile','멤버 프로필','成員頁面'],
'所属团体':['Affiliated group','소속 그룹','所屬團體'],
'公开来源':['Public source','공개 출처','公開來源'],
'加入我的行程':['Save to my events','내 일정에 추가','加入我的行程'],
'移出我的行程':['Remove from my events','내 일정에서 삭제','從我的行程移除'],
'添加到系统日历':['Add to device calendar','기기 캘린더에 추가','加入系統行事曆','加入系統日曆','加入系統日曆'],
'具体时间未公布／未录入':['Time not announced or recorded','시간 미공지 또는 미입력','時間尚未公布或登錄','時間尚未公佈或記錄','時間尚未公佈或記錄'],
'纪念日':['Anniversary','기념일','紀念日'],
'这一时段没有收藏的活动。':['No saved events in this period.','이 기간에 저장한 일정이 없어요.','這段期間沒有收藏的活動。'],
'这一时段暂无符合条件的已核验事项。':['No verified events match this period and filter.','이 기간과 필터에 맞는 확인된 일정이 없어요.','這段期間沒有符合條件且已查證的活動。','這段期間沒有符合條件且已核實的活動。','這段期間沒有符合條件且已核實的活動。'],
'正在读取公开成员资料。官方公告行程仍可单独浏览。':['Loading public member profiles. You can still browse official event announcements.','공개 멤버 프로필을 불러오는 중입니다. 공식 일정은 계속 확인할 수 있어요.','正在載入公開成員資料；仍可瀏覽官方公告行程。'],
'生日来源为公开成员档案；只用已确认的精确出道日期计算纪念日，不用唱片发行日代替。':['Birthdays come from public member profiles. Debut anniversaries use confirmed debut dates, not substitute release dates.','생일은 공개 멤버 프로필을 따릅니다. 데뷔 기념일은 확인된 데뷔일로만 계산합니다.','生日取自公開成員檔案；僅用已確認的出道日期計算紀念日，不以唱片發行日代替。'],
'成员资料暂时未载入，生日与出道纪念暂不显示；已核验公开行程仍可查看。':['Member profiles are unavailable. Verified public events remain visible; birthdays and debut anniversaries are temporarily hidden.','멤버 프로필을 불러오지 못해 생일과 데뷔 기념일은 표시하지 않습니다. 확인된 공개 일정은 볼 수 있어요.','成員資料暫未載入，因此不顯示生日和出道紀念；仍可瀏覽已查證的公開行程。']
};
Object.assign(copy,{"浏览公开行程、回归发行、生日和出道纪念。收藏到「我的行程」只保存在本浏览器，不上传，也不会自动订票或发送提醒。":["Browse public events, comebacks, releases, birthdays and debut anniversaries. Saved items stay in this browser. They are not uploaded, and saving an event does not book tickets or create a notification.","공개 일정, 컴백 및 발매, 생일과 데뷔 기념일을 볼 수 있습니다. ‘내 일정’에 저장한 항목은 이 브라우저에만 보관되며, 예매나 알림이 자동으로 설정되지는 않습니다.","瀏覽公開行程、回歸與發行、生日及出道紀念日。加入「我的行程」的項目只會儲存在這個瀏覽器，不會上傳，也不會自動訂票或發送通知。","查閱公開日程、回歸與推出新作、生日及出道周年。加到「我的日程」的項目只會儲存在此瀏覽器，不會上載，也不會自動購票或發出通知。","查閱公開行程、回歸與新作發行、生日及出道周年。加入「我的行程」的項目只儲存在此瀏覽器，不會上傳，亦不會自動訂票或發出通知。"],"按韩国日期显示。已公布的韩日活动时间用 KST／JST；日期明确但时间未公布的行程会标注。资料未覆盖不代表没有活动。":["The calendar uses the date in Korea. Announced times for events in Korea or Japan are labelled KST or JST; date-only events are marked separately. Missing coverage does not mean nothing is scheduled.","일정표는 한국 날짜 기준입니다. 한국·일본 행사 시각은 공지에 따라 KST 또는 JST로 표시합니다. 날짜만 공개된 일정은 따로 표시하며, 이곳에 없다고 행사가 없는 것은 아닙니다.","行事曆以韓國日期為準。韓國、日本活動的已公布時間分別標為 KST 或 JST；只公布日期的行程會另外標示。未收錄不等於沒有活動。","日曆按韓國日期顯示。韓國、日本活動的已公佈時間按 KST 或 JST 標示；只公佈日期的日程另作標記。未有收錄不代表沒有活動。","日曆以韓國日期為準。韓國及日本活動已公佈的時間分別標示 KST 或 JST；僅公佈日期的行程會另行標註。未有收錄不代表沒有活動。"],"添加到系统日历会下载 .ics 文件，请打开并导入。已公布时间的未来活动附带提前一小时提醒；全天事项按日历默认设置，是否弹通知取决于系统权限。本站不发送后台推送，活动变动请核对原公告。":["Adding an event to your device downloads an .ics file. Open it to import. Future events with a published start time include a one-hour reminder; all-day events use your calendar defaults. Notifications depend on device permissions. This site sends no background alerts. Check the original announcement for changes.","기기 캘린더에 추가하면 .ics 파일이 다운로드됩니다. 파일을 열어 가져오세요. 시작 시각이 공개된 예정 행사에는 1시간 전 알림이 포함되며, 종일 일정에는 캘린더 기본 설정이 적용됩니다. 알림은 기기 권한에 따라 표시됩니다. 사이트는 백그라운드 알림을 보내지 않으므로 변경 사항은 원 공지를 확인하세요.","加入系統行事曆會下載 .ics 檔案，請開啟並匯入。已公布開始時間的未來活動附一小時前提醒；全天活動則使用行事曆預設值。是否顯示通知取決於裝置權限。本站不會在背景推播，活動若有異動請查閱原公告。","加入系統日曆會下載 .ics 檔案，請開啟後匯入。已公佈開始時間的未來活動附提前一小時提示；全日活動使用日曆預設設定。通知視乎裝置權限。本站不會在背景推送，活動如有改動請查閱原公告。","加入系統日曆會下載 .ics 檔案，請開啟並匯入。已公佈開始時間的未來活動附一小時前提示；全日事項沿用日曆的預設設定。通知按裝置權限顯示。本站不會在背景推送，活動如有變更請查閱原公告。"],"此浏览器无法保存收藏，本次打开仍可查看。":["This browser could not save the event. It remains visible while this page is open.","이 브라우저에 일정을 저장할 수 없습니다. 페이지가 열려 있는 동안에는 볼 수 있습니다.","這個瀏覽器無法儲存收藏；本次開啟期間仍可查看。","此瀏覽器無法儲存收藏；本頁開啟期間仍可查看。","此瀏覽器無法儲存收藏；本頁開啟期間仍可查閱。"],"公开来源":["Public source","공개 출처","公開來源","公開資料來源","公開資料來源"],"韩国高阳 KINTEX":["KINTEX, Goyang, South Korea","경기 고양 킨텍스","韓國高陽 KINTEX","韓國高陽 KINTEX","韓國高陽 KINTEX"],"高丽大学化汀体育馆":["Korea University Hwajung Gymnasium","고려대학교 화정체육관","高麗大學化汀體育館","高麗大學化汀體育館","高麗大學化汀體育館"],"2026 SBS 歌谣大战 · 第一天":["2026 SBS Gayo Daejeon · Day 1","2026 SBS 가요대전 · 1일차","2026 SBS 歌謠大戰・第一天","2026 SBS 歌謠大戰・首日","2026 SBS 歌謠大戰・首日"],"2026 SBS 歌谣大战 · 第二天":["2026 SBS Gayo Daejeon · Day 2","2026 SBS 가요대전 · 2일차","2026 SBS 歌謠大戰・第二天","2026 SBS 歌謠大戰・第二日","2026 SBS 歌謠大戰・第二日"],"Once Upon a Snowball · 演唱会":["Once Upon a Snowball · Concert","Once Upon a Snowball · 콘서트","Once Upon a Snowball・演唱會","Once Upon a Snowball・演唱會","Once Upon a Snowball・演唱會"],"《ARCH//PE 365》一周年特别迷你专辑":["ARCH//PE 365 · First-anniversary mini album","ARCH//PE 365 · 1주년 기념 미니 앨범","《ARCH//PE 365》一週年特別迷你專輯","《ARCH//PE 365》一周年特別迷你專輯","《ARCH//PE 365》一周年特別迷你專輯"]});
Object.assign(copy,{"← 返回正式日报": ["← Back to the official daily report", "← 정식 일보로 돌아가기", "← 返回正式日報", "← 返回正式日報", "← 返回正式日報"], "返回正式日报": ["Back to the official daily report", "정식 일보로 돌아가기", "返回正式日報", "返回正式日報", "返回正式日報"], "公司与厂牌目录": ["Company and label directory", "기획사·레이블 디렉터리", "公司與廠牌名錄", "公司及唱片廠牌名錄", "公司及唱片廠牌名錄"], "艺人月历与我的日程": ["Artist calendar and saved events", "아티스트 일정 및 내 일정", "藝人行事曆與我的行程", "藝人日曆及我的日程", "藝人月曆與我的行程"], "五代以内按项目的出道分代规则整理。非团体或边界未核实的档案不强行分代。": ["Groups through generation five follow the project’s debut-based criteria. Solo acts and unresolved cases are not forced into a generation.", "5세대까지는 이 프로젝트의 데뷔 기준을 적용합니다. 그룹이 아니거나 경계가 불명확한 경우 세대를 지정하지 않습니다.", "前五個世代依本站出道規則分類，個人及尚未確認的邊界案例不硬性分代。", "首五個世代按本站出道準則劃分，個人及未核實的邊界個案不作分類。", "前五個世代按本站出道準則劃分，不強制歸類個人或尚未核實的邊界個案。"], "核实的出道日": ["Verified debut date", "확인된 데뷔일", "已查證的出道日", "已核實出道日期", "已核實出道日"], "男团": ["Boy group", "보이 그룹", "男團"], "女团": ["Girl group", "걸 그룹", "女團"], "团体": ["Group", "그룹", "團體"], "乐队": ["Band", "밴드", "樂團", "樂隊", "樂隊"], "个人": ["Solo artist", "솔로 아티스트", "個人藝人"], "全部": ["All", "전체", "全部"]});
const keys={'en':0,'ko':1,'zh-TW':2,'zh-HK':3,'zh-MO':4};
const local=(table,locale)=>table?.[keys[locale]]??(keys[locale]>2?table?.[2]:undefined);
const textScope='main>header>a, main>header p, main h1, main label, main dt, main dd, main h3, main nav a, main button:not([data-day]), main select:not(#kp-edition-language) option, main .links a, main article a, main summary small, #info, #status, #org-status, #listtitle, #list .badge, #list .muted, #list .actions a';
function phrase(s,locale){
 if(locale==='zh-CN')return s;
 const x=local(copy[s],locale); if(x)return x;
 {
  let m=s.match(/^公开艺人资料库 (v[0-9.]+)$/);
  if(m)return local(['Public artist catalog ','공개 아티스트 자료실 ','公開藝人資料庫 ','公開藝人資料庫 ','公開藝人資料庫 '],locale)+m[1];
 }
 if(route==='index.html'){
  const found=s.match(/^收录 (\d+) 份经公开来源核对的档案。每份单列类型、公司或版权署名、日期口径、成员、作品和来源。这里不是完整 K-pop 名录；缺项不猜测，发行日期不冒充出道日。$/);
  if(found){const n=found[1];return local([`Browse ${n} profiles checked against public sources. Credits, dates, rosters, releases, and references are listed separately. This is not a complete K-pop directory. Missing facts stay blank, and release dates are not substituted for debut dates.`,`공개 출처로 확인한 프로필 ${n}개를 수록했습니다. 유형, 회사·권리 표기, 날짜, 멤버, 작품 및 출처는 구분합니다. 전체 K-pop 명단은 아니며 미확인 정보는 비워 둡니다. 발매일을 데뷔일로 대신하지 않습니다.`,`收錄 ${n} 份依公開來源查證的資料，分列類型、公司或版權署名、日期、成員、作品與來源。這不是完整名錄；缺項保留空白，不以發行日代替出道日。`,`收錄 ${n} 份經公開來源核實的資料，分開列明類型、公司或版權署名、日期、成員、作品及出處。名錄未涵蓋所有藝人；缺項留空，不以推出日期代替出道日。`,`收錄 ${n} 份經公開來源核實的資料，分列類型、公司或版權署名、日期口徑、成員、作品及來源。此處並非完整名錄；缺項留空，不以發行日代替出道日。`],locale);}
  if(s.endsWith('· 点姓名打开成员页'))return s.replace('· 点姓名打开成员页',local(['· Select a name to open member details','· 이름을 선택하면 멤버 상세 정보를 볼 수 있습니다','・點選姓名以查看成員資料','・揀選姓名查看成員資料','・點選姓名查閱成員資料'],locale));
 }
 if(route==='calendar.html'){
  let m;
  m=s.match(/^(\d{1,2}) 月活动$/);if(m){
   const month=new Intl.DateTimeFormat(locale,{month:'long',timeZone:'UTC'}).format(new Date(Date.UTC(2026,Number(m[1])-1,1)));
   return local([month+' events',month+' 일정',month+'活動',month+'活動',month+'活動'],locale);
  }
  if(s.startsWith('我的行程 · '))return phrase('我的行程',locale)+' · '+phrase(s.slice(7),locale);
  m=s.match(/^(\d{4}-\d\d-\d\d)，(\d+) 项$/);if(m)return m[1]+' · '+phrase(m[2]+' 项',locale);
  m=s.match(/^(\d+) 项$/);if(m)return local([m[1]+' events',m[1]+'건',m[1]+' 項',m[1]+' 項',m[1]+' 項'],locale);
  if(s.includes(' · ')&&/^\d{4}-\d\d-\d\d/.test(s))return s.split(' · ').map(t=>phrase(t,locale)).join(' · ');
  if(locale==='en'||locale==='ko'){
   const day='日一二三四五六'.indexOf(s);
   if(s.length===1&&day>=0)return(locale==='en'?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:['일','월','화','수','목','금','토'])[day];
  }
 }

 const m=s.match(/^(一|二|三|四|五|未分代)(?:代)?(.*)$/);
 if(m&&/^(?:（\d+）| · \d{4}(?:-\d{2}-\d{2})?)$/.test(m[2])){
  const n='一二三四五'.indexOf(m[1])+1,end=m[2].replace(/[（）]/g,x=>x==='（'?' (':')');
  return locale==='en'?(n?'Gen '+n:'Generation unassigned')+end:locale==='ko'?(n?n+'세대':'세대 미분류')+end:(n?m[1]+'代':'未分代')+m[2];
 }
 let z=s.match(/^显示 (\d+) \/ (\d+) 份核验档案$/);
 if(z)return local([`Showing ${z[1]} of ${z[2]} verified profiles`,`확인된 프로필 ${z[2]}개 중 ${z[1]}개 표시`,`顯示 ${z[1]}／${z[2]} 份已核實檔案`],locale);
 z=s.match(/^显示 (\d+) (?:张|份|条).+$/);
 if(z && route==='organizations.html')return local([`Showing ${z[1]} entries`,`${z[1]}개 항목 표시`,`顯示 ${z[1]} 筆資料`,`顯示 ${z[1]} 項資料`,`顯示 ${z[1]} 項資料`],locale);
 z=s.match(/^(.+) 的生日$/);if(z&&route==='calendar.html')return local([`${z[1]}'s birthday`,`${z[1]} 생일`,`${z[1]} 的生日`],locale);
 z=s.match(/^(.+) 出道 (\d+) 周年$/);if(z&&route==='calendar.html')return local([`${z[1]} · ${z[2]}-year debut anniversary`,`${z[1]} 데뷔 ${z[2]}주년`,`${z[1]} 出道 ${z[2]} 週年`,`${z[1]} 出道 ${z[2]} 周年`,`${z[1]} 出道 ${z[2]} 周年`],locale);
 return s;
}
const nodes=new WeakMap(),attrs=new WeakMap();
function apply(){
 const lang=document.documentElement.lang||'zh-CN';
 const title=route==='calendar.html'?'艺人月历':route==='organizations.html'?'公司与厂牌':'艺人资料索引';
 const rendered=route==='organizations.html'?`${phrase(title,lang)} · K-PULSE`:`K-PULSE · ${phrase(title,lang)}`;
 if(document.title!==rendered)document.title=rendered;
 const walk=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT);
 for(let n=walk.nextNode();n;n=walk.nextNode()){
  const e=n.parentElement;if(!e?.closest(textScope)&&!(route==='calendar.html'&&e?.closest('main>header p, main>section>p.muted,#grid .day small,#grid .week,#list p.muted'))&&!e?.matches('#list h3')||e?.closest('script,style,#kp-edition-language'))continue;
  const prev=nodes.get(n),orig=prev?.out===n.data?prev.orig:n.data;
  const out=orig.replace(/^\s*\S[\s\S]*?\s*$/,v=>{const m=v.match(/^(\s*)([\s\S]*?)(\s*)$/);return m[1]+phrase(m[2],lang)+m[3];});
  nodes.set(n,{orig,out});if(n.data!==out)n.data=out;
 }
 for(const el of document.querySelectorAll('main [placeholder], main [aria-label]')){
  if(el.closest('#kp-edition-language'))continue;
  const bag=attrs.get(el)||{};attrs.set(el,bag);
  for(const attr of ['placeholder','aria-label']){const v=el.getAttribute(attr);if(!v)continue;const orig=bag[attr]?.out===v?bag[attr].orig:v,out=phrase(orig,lang);bag[attr]={orig,out};if(out!==v)el.setAttribute(attr,out);}
 }
}
function start(){
 // Index search used literal DT text for aliases; HTML hookup must read its saved editorial field.
 document.querySelectorAll('.cards details dt').forEach(e=>{if(e.textContent.trim()==='其他写法')e.dataset.kpAliasLabel='';});
 let queued=false;
 const run=()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;apply();});};
 const obs=new MutationObserver(run);
 obs.observe(document.querySelector('main'),{childList:true,subtree:true,characterData:true});
 obs.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});run();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
