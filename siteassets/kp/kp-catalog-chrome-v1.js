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
const keys={'en':0,'ko':1,'zh-TW':2,'zh-HK':3,'zh-MO':4};
const local=(table,locale)=>table?.[keys[locale]]??(keys[locale]>2?table?.[2]:undefined);
const textScope='main h1, main label, main dt, main dd, main h3, main nav a, main button:not([data-day]), main select:not(#kp-edition-language) option, main .links a, main article a, main summary small, #info, #status, #org-status, #listtitle, #list .badge, #list .muted, #list .actions a';
function phrase(s,locale){
 if(locale==='zh-CN')return s;
 const x=local(copy[s],locale); if(x)return x;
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
  const e=n.parentElement;if(!e?.closest(textScope)&&!e?.matches('#list h3')||e?.closest('script,style,#kp-edition-language'))continue;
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
