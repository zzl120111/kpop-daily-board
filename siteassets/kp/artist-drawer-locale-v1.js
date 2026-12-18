/* Artist drawer: localize editorial chrome; keep untranslated source material intact. */
(()=>{
'use strict';
const caption={
 en:['Read original wording','Original wording'],ko:['원문 펼치기','원문'],
 'zh-CN':['查看原文','原文'],'zh-TW':['展開查看原文','原始文字'],
 'zh-HK':['展開查閱原文','原文'],'zh-MO':['展開查閱原文','原文']};
const known={
 '基本资料':['Basic profile','기본 프로필','基本資料'],
 '小档案':['Profile summary','프로필 요약','小檔案'],
 '艺人简介':['Artist biography','아티스트 소개','藝人簡介'],
 '演艺履历：':['Career history:','활동 이력:','演藝履歷：'],
 '百科档案':['Encyclopedia profile','백과 프로필','百科檔案'],
 '所属团体概况':['About the group','소속 그룹 소개','所屬團體概況'],
 '关联入口':['Related links','관련 링크','相關連結','相關連結','相關連結'],
 '队内担当':['Role in group','팀 내 역할','團內定位','隊內角色','隊內角色'],
 '国籍':['Nationality','국적','國籍'],
 '类型':['Type','유형','類型'],
 '状态':['Status','상태','狀態'],
 '队长':['Leader','리더','隊長'],
 '领唱':['Lead vocalist','리드 보컬','領唱'],
 '主唱':['Main vocalist','메인 보컬','主唱'],
 '官方公开生日':['Officially listed birthday','공식 공개 생일','官方公開生日'],
 '旧档案待复核':['Legacy record not rechecked','이전 기록 재검토 대기','舊檔案待查核','舊檔案待核實','舊檔案待核實'],
 '出生地':['Birthplace','출생지','出生地'],
 '外文名':['Name in another language','외국어 이름','外文名'],
 '其他写法':['Alternate spellings','다른 표기','其他寫法'],
 '暂无可靠公开来源':['No reliable public source yet','신뢰할 만한 공개 출처 없음','尚無可靠公開來源'],
 '生涯年表':['Career timeline','활동 연표','演藝生涯年表','演藝歷程','演藝生涯年表'],
 '出道':['Debut','데뷔','出道'],
 '世代':['Generation','세대','世代'],
 '出道作品':['Debut release','데뷔 작품','出道作品'],
 '今日新闻 →':['News in this issue →','이번 호 뉴스 →','本期新聞 →','本期新聞 →','本期消息 →'],
 '阵容变动':['Lineup changes','멤버 구성 변동','陣容變動'],
 '团体成员':['Group member','그룹 멤버','團體成員'],
 '团体前成员':['Former group member','전 그룹 멤버','團體前成員'],
 '个人署名作品':['Solo credits','개인 명의 작품','個人署名作品'],
 '个人活动与作品':['Solo activities and releases','개인 활동 및 발매작','個人活動與作品'],
 '回团体成员表 →':['Back to group roster →','그룹 멤버 목록으로 →','返回團體成員名單 →'],
 '团体 MV 排行 →':['Group MV rankings →','그룹 뮤직비디오 순위 →','團體 MV 排行 →'],
 '单团聚焦 →':['Group focus →','그룹 포커스 →','團體焦點 →'],
 '单团聚焦位次线 →':['Group rank trend →','그룹 순위 추이 →','團體排名走勢 →'],
 '在分榜里检索 →':['Find in chart breakdown →','차트별 검색 →','在分榜搜尋 →'],
 'MV 排行榜 →':['MV rankings →','뮤직비디오 순위 →','MV 排行榜 →'],
 '个人作品今日未进入七榜。':['No solo releases in the seven charts for this snapshot.','이 스냅샷의 7개 차트에는 개인 명의 작품이 없습니다.','本次快照的七份榜單未收錄個人作品。'],
 '点成员进入独立公开档案。只列有可靠来源的成员资料。':['Select a member to open their public profile. Only reliably sourced member data is listed.','멤버를 선택하면 공개 프로필이 열립니다. 신뢰할 만한 출처가 있는 정보만 표시합니다.','點選成員即可開啟公開檔案。僅列出具可靠來源的資料。'],
 '发行日期、公开演出和正式出道分别处理。':['Release dates, public performances and official debuts are recorded separately.','발매일·공개 공연·공식 데뷔는 구분해서 기록합니다.','發行日期、公開演出和正式出道分開記錄。']
};
const order={en:0,ko:1,'zh-TW':2,'zh-HK':3,'zh-MO':4};
function tx(s,code){
 if(code==='zh-CN')return s;
 const i=order[code];
 const shared=window.KPTW?.ui?.(s,code);
 if(typeof shared==='string'&&shared!==s)return shared;
 const a=known[s];
 if(a)return a[i]??a[2];
 let m=s.match(/^(.+?) 是 (.+?) 的成员。本页汇集个人档案、团体当日打榜表现与同团跳转；团体成绩按团体口径统计，个人作品单独标注。$/);
 if(m)return [m[1]+' is a member of '+m[2]+'. Group chart performance and solo releases are listed separately.',m[1]+'은(는) '+m[2]+'의 멤버입니다. 그룹 순위와 개인 발매작은 구분해서 표시합니다.',m[1]+' 是 '+m[2]+' 的成員。團體榜單成績與個人作品分開列出。'][Math.min(i,2)];
 m=s.match(/^队内担当标明具体出处；旧档案记载与正式来源分开显示。团体成绩为 (\d{4}-\d{2}-\d{2}) 当日七榜快照。$/);
 if(m)return ['Roles include sources where available. Legacy records are shown separately from official sources. Group performance uses the '+m[1]+' seven-chart snapshot.','역할에는 출처를 표시하며 예전 자료와 공식 출처는 구분합니다. 그룹 순위는 '+m[1]+'의 7개 차트 스냅샷입니다.','團內定位附列來源，舊有檔案與正式來源分開列出。團體成績取自 '+m[1]+' 的七榜快照。'][Math.min(i,2)];
 m=s.match(/^(所属团体) (.+) →$/);
 if(m)return ['Group: ','소속 그룹: ','所屬團體：'][Math.min(i,2)]+m[2]+' →';
 m=s.match(/^(.+?) · (旧公司字段相同（待核）|旗下团体) →$/);
 if(m)return m[1]+' · '+(m[2].startsWith('旧')?['Same legacy company field (unverified)','동일한 이전 소속사 기록(미확인)','舊公司欄位相同（待查核）']:['Associated group','관련 그룹','關聯團體'])[Math.min(i,2)]+' →';
 return s;
}
const sourceZone='.wlead,.wbio,.ambw,.wnote,.fmnote,#w-career .tl li>span,.fmwrap .dr s,#w-gctx .wbio';
const uiZone='.wtoc,.wsec h3,.winfobox .ih,.ir>b,.wrel button,.wrel a,.wmeta,.fmh,.dty,.wpill,.wbio p>b';
const ignore='[data-kp-copy-owned],.wtitle,.genbadge,[data-kp-insight-copy],.kp-chronology,script,style';
const han=/\p{Script=Han}/u;
function originalLanguage(str){return /[\uac00-\ud7af]/u.test(str)&&!han.test(str)?'ko':'zh';}
const rawSel='[data-kp-drawer-copy]';
const sourceOf=n=>window.KPTW?.originalText?.(n)??n.data;
const factualFields=new Set(['类型','状态','队内担当','国籍','关于出道','年龄','在团状态']);
const reverse=new Map(Object.entries(known).flatMap(([k,vals])=>vals.map(v=>[v,k])));
const style=document.createElement('style');
style.textContent='#dpBody [data-kp-drawer-original]>small{display:block;color:var(--tx2);font-size:.72em;margin-bottom:.25rem}#dpBody [data-kp-drawer-original]{display:inline-block;border-inline-start:2px solid var(--ln, #7b7191);padding-inline-start:.5rem;margin:.2rem 0}#dpBody [data-kp-drawer-original][data-inline]>small{display:inline;margin-inline-end:.3rem}#dpBody [data-kp-drawer-original][data-inline]{display:inline;border:0;padding:0}#dpBody [data-kp-drawer-original]:not([data-marked])>small{display:none}#dpBody [data-kp-drawer-original]:not([data-marked]){border:0;padding:0;margin:0;display:inline}';
document.head.append(style);
// State belongs to the generated DOM, so a new artist render cannot inherit previous text.
const originals=new WeakMap();
function wrap(n,mode){
 const el=document.createElement('span');el.dataset.kpCopyOwned='yes';el.dataset.kpDrawerCopy=mode;
 const tag=document.createElement('small');tag.hidden=true;
 const val=document.createElement('span');
 const input=sourceOf(n);originals.set(el,input.replace(input.trim(),v=>reverse.get(v)||v));el.append(tag,val);n.replaceWith(el);return el;
}
function update(el,code){
 const orig=originals.get(el), stripped=orig.trim(), translated=tx(stripped,code);
 const source=el.dataset.kpDrawerCopy==='source', lang=originalLanguage(stripped);
 // Some phrases legitimately match other Chinese display locales. Otherwise label the retained copy honestly.
 const needsMark=code!=='zh-CN'&&translated===stripped&&!known[stripped]&&han.test(stripped);
 if(needsMark&&source){
  el.setAttribute('data-kp-drawer-original','');el.removeAttribute('data-inline');el.setAttribute('data-marked','');
 }else if(needsMark){
  el.setAttribute('data-kp-drawer-original','');el.setAttribute('data-inline','');el.setAttribute('data-marked','');
 }else{
  el.removeAttribute('data-kp-drawer-original');el.removeAttribute('data-inline');el.removeAttribute('data-marked');
 }
 const [tag,val]=el.children;
 tag.hidden=!needsMark;
 if(needsMark){const c=(caption[code]||caption.en)[1];if(tag.textContent!==c)tag.textContent=c;val.setAttribute('lang',lang);}
 else val.removeAttribute('lang');
 const content=orig.replace(stripped,()=>translated);
 if(val.textContent!==content)val.textContent=content;
}
function run(body){
 const code=document.documentElement.lang||'zh-CN';
 const walker=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);
 const items=[];
 for(let n=walker.nextNode();n;n=walker.nextNode()){
  const e=n.parentElement,s=sourceOf(n).trim();
  if(!e||e.closest(ignore)||(!han.test(s)&&!reverse.has(s)))continue;
  // No blanket translation: links/names, structured facts, source publishers and data values stay intact.
  const zone=e.closest(uiZone), inSource=e.closest(sourceZone);
  const value=e.closest('.ir>span');
  const label=value?.previousElementSibling?.textContent.trim();
  const field=factualFields.has(reverse.get(label)||label);
  if(e.closest('a')&&!zone?.matches('.wrel a,.wtoc'))continue;
  if(!zone&&!inSource&&!field)continue;
  if(zone?.matches('.wrel a')&&!/(所属团体|旗下团体|旧公司字段相同)/u.test(s))continue;
  if(zone?.matches('.wmeta')&&s.length<4&&!known[s])continue;
  // Translate known generated sentences, but label the original otherwise.
  items.push([n,zone||field?'ui':'source']);
 }
 items.forEach(([n,m])=>wrap(n,m));
 body.querySelectorAll(rawSel).forEach(el=>update(el,code));
}
function start(){
 const body=document.getElementById('dpBody');if(!body)return;
 let pending=false;
 const scan=()=>{if(pending)return;pending=true;queueMicrotask(()=>{pending=false;run(body);});};
 const obs=new MutationObserver(records=>{
  if(records.some(r=>!(r.target.nodeType===1?r.target:r.target.parentElement)?.closest(rawSel)))scan();
 });
 obs.observe(body,{subtree:true,childList:true,characterData:true});
 obs.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 document.addEventListener('kp:locale',scan);scan();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
