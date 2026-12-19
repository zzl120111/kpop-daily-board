/* Membership and release credits are separate, evidence-backed relations. */
(()=>{
'use strict';
const d=window.KPIdentityEvidence;if(!d)return;
const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const recKey=s=>String(s??'').normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ');
const source=id=>d.sources[id];
const byId=new Map(d.people.map(x=>[x.id,x]));
const alias=p=>[p.stage,p.native,...p.aliases];
const index=new Map();
for(const p of d.people)for(const n of alias(p)){if(!key(n))continue;const b=index.get(key(n))||new Set();b.add(p.id);index.set(key(n),b);}
const choices=n=>[...(index.get(key(n))||[])].map(id=>byId.get(id));
const groupAliases=g=>[g,...(window.KPHomeArtists?.aliases(g)||[])].map(key).filter(Boolean);
const byGroup=(names,group)=>{
 if(!group)return null;
 const groups=new Set(groupAliases(group)),ids=new Set();
 for(const n of names)for(const p of choices(n)){
   if(p.memberships.some(x=>groupAliases(x.group).some(v=>groups.has(v))))ids.add(p.id);
 }
 return ids.size===1?[...ids][0]:null;
};
const chartOwner=(title,credit)=>{
 const tk=recKey(title),ck=recKey(credit);
 return d.recordings.find(t=>t.exact_titles.some(x=>recKey(x)===tk)&&t.exact_credits.some(x=>recKey(x)===ck))?.person_id||'';
};
const words={
 'zh-CN':['已核对的团体关系','公开阵容','曾为成员','历史阵容记录','出处','出处日期，不是入团或离团日','个人艺人','同名候选','仅凭署名无法确认身份。请选择对应的团体或艺人。','已核对的个人作品','别名','粉丝简称','地区译名','官方写法','使用地区未限定'],
 'zh-TW':['已查證的團體關係','公開陣容','曾任成員','歷史陣容紀錄','資料來源','來源日期，不代表入團或離團日期','個人藝人','同名候選','單憑署名無法確認身分，請選擇對應的團體或藝人。','已查證的個人作品','別名','粉絲簡稱','地區譯名','官方寫法','未限定使用地區'],
 'zh-HK':['已核實的組合關係','公開成員名單','曾為成員','過往陣容紀錄','資料來源','資料日期，不代表入隊或離隊日期','個人藝人','同名選項','單憑署名未能核實身份，請選擇對應的組合或藝人。','已核實的個人作品','別名','歌迷簡稱','地區譯名','官方寫法','不限定使用地區'],
 'zh-MO':['已核實的團體關係','公開陣容','曾為成員','過往陣容紀錄','資料來源','資料日期不代表入團或離團日期','個人藝人','同名選項','僅憑署名未能核實身份，請選擇相應的團體或藝人。','已核實的個人作品','別名','粉絲簡稱','地區譯名','官方寫法','未限定使用地區'],
 en:['Verified group relationships','Public roster','Former member','Historical roster','Source','Evidence date, not a joining or departure date','Solo artist','People with this name','A credit alone does not establish identity. Select the matching group or artist.','Verified solo releases','Aliases','Fan nickname','Regional name','Official spelling','Not limited to one region'],
 ko:['확인된 그룹 활동 관계','공개 멤버 명단','이전 멤버','과거 라인업 기록','출처','자료 날짜이며 합류일이나 탈퇴일이 아닙니다','솔로 아티스트','동명이인 후보','표기만으로는 인물을 확인할 수 없습니다. 해당 그룹이나 아티스트를 선택하세요.','확인된 솔로 작품','별칭','팬 별칭','지역 표기','공식 표기','지역 제한 없음']
};
const W=()=>words[document.documentElement.lang]||words['zh-CN'];
const line=p=>p.memberships[0]?.group||(p.id==='malaysia-yuna'?'Malaysia · '+W()[6]:W()[6]);
const label=(p,lang=document.documentElement.lang)=>window.KPDisplayNames?.get(p.id,lang)?.name||(lang==='ko'&&p.native?p.native:p.stage);
const sources=(ids)=>ids.map(id=>source(id)).filter(Boolean).map(x=>'<a href="'+safe(x.url)+'" target="_blank" rel="noopener noreferrer">'+safe(x.publisher)+'</a>').join(' · ');
const panel=id=>{
 const p=byId.get(id);if(!p)return '';
 const w=W(), status={listed:1,former:2,historical:3};
 const rows=p.memberships.map(m=>'<li data-identity-group="'+safe(m.group)+'" data-identity-status="'+safe(m.status)+'"><a data-artist="'+safe(m.group)+'"><b>'+safe(m.group)+'</b></a> · '+safe(w[status[m.status]])+(m.evidence_date?' · <time title="'+safe(w[5])+'">'+safe(m.evidence_date)+'</time>':'')+'<br><small>'+safe(w[4])+': '+sources(m.evidence)+'</small></li>');
 const variants=["en","ko"].includes(document.documentElement.lang)?[]:Object.entries(window.KPDisplayNames?.aliases(id)||{}).filter(([,a])=>a.name&&/^https:\/\//.test(a.source));
 const regLabel={'zh-CN':['中国大陆','Mainland China','중국 본토'],'zh-TW':['台灣','Taiwan','대만'],'zh-HK':['香港','Hong Kong','홍콩'],'zh-MO':['澳門','Macao','마카오']};
 const li=(type,a)=>{const k=document.documentElement.lang,l=k==='en'?1:k==='ko'?2:0;const label=regLabel[type]?.[l]||type;return '<li><b>'+safe(a.name)+'</b> · '+safe(w[12])+' · '+safe(label)+' · <a href="'+safe(a.source)+'" target="_blank" rel="noopener noreferrer">'+safe(w[4])+'</a></li>';};
 const releases=d.recordings.filter(t=>t.person_id===id).map(t=>'<li>'+safe(t.album)+' · '+safe(t.published)+' · '+sources(t.evidence)+'</li>');
 return '<section class="wsec" data-kp-copy-owned data-kp-identity-panel="'+safe(id)+'"><h3>'+safe(w[0])+'</h3>'+(rows.length?'<ul>'+rows.join('')+'</ul>':'<p>'+safe(line(p))+' · '+sources([p.solo_evidence])+'</p>')+(p.memberships.some(x=>x.evidence_date)?'<p class="wnote">'+safe(w[5])+'</p>':'')+(variants.length?'<h4>'+safe(w[10])+'</h4><ul>'+variants.map(([k,a])=>li(k,a)).join('')+'</ul>':'')+(releases.length?'<h4>'+safe(w[9])+'</h4><ul>'+releases.join('')+'</ul>':'')+'</section>';
};
const chooser=(name,people)=>{
 const w=W();
 return '<h1 class="wtitle">'+safe(name)+'</h1><div class="wsec" data-kp-copy-owned data-kp-collision><h3>'+safe(w[7])+'</h3><p>'+safe(w[8])+'</p><ul>'+people.map(p=>'<li>'+(p.legacy?'<button type="button" data-member="'+safe(p.id)+'">'+safe(label(p))+'</button>':'<a data-member-route="'+safe(p.id)+'" href="'+safe(memberURL(p.id))+'">'+safe(label(p))+'</a>')+' · '+safe(line(p))+'</li>').join('')+'</ul></div>';
};
function groupURL(id){
 const url=new URL('../',document.baseURI);
 if(!location.pathname.includes('/artists/'))return new URL('?view=dashboard&artist='+encodeURIComponent(id)+'&lang='+encodeURIComponent(document.documentElement.lang),document.baseURI).href;
 url.searchParams.set('view','dashboard');url.searchParams.set('artist',id);url.searchParams.set('lang',document.documentElement.lang||'zh-CN');
 return url.href;
}
function memberURL(id){
 const url=new URL('./',document.baseURI);
 url.searchParams.set('view','dashboard');url.searchParams.set('member',id);
 url.searchParams.set('lang',document.documentElement.lang||'zh-CN');return url.href;
}
const groupsByName=new Map(d.group_aliases.map(x=>[key(x.name),x]));
const findGroup=n=>groupsByName.get(key(n))||d.group_aliases.find(g=>g.aliases.some(a=>a.kind==='official'&&key(a.name)===key(n)));
const matchGroups=q=>{
 const text=typeof q==='string'?window.KPSearch?.query(q)?.key||key(q):q?.key;
 return d.group_aliases.map(g=>({name:g.name,entry:g.aliases.find(a=>(window.KPSearch?.query(a.name)?.key||key(a.name))===text)})).filter(g=>g.entry);
};
const markets={
 JP:['日本','日本','日本','日本','Japan','일본'],
 KR:['韩国','韓國','韓國','韓國','Korea','한국'],
};
const languages=['zh-CN','zh-TW','zh-HK','zh-MO','en','ko'];
function aliasPanel(n){
 const g=findGroup(n);if(!g)return '';
 const w=W(),labels={fan:11,regional:12,official:13},locale=Math.max(0,languages.indexOf(document.documentElement.lang));
 return '<section class="wsec" data-kp-copy-owned data-kp-alias-panel="'+safe(g.name)+'"><h3>'+safe(w[10])+'</h3><ul>'+g.aliases.map(a=>'<li><b>'+safe(a.name)+'</b> · '+safe(w[labels[a.kind]])+(a.region?' · '+safe(markets[a.region][locale]):a.kind==='fan'?' · '+safe(w[14]):'')+'<br><small>'+sources([a.source])+'</small></li>').join('')+'</ul></section>';
}
const refresh=()=>{
 const directory=document.querySelector('[data-kp-alias-directory]');
 if(directory){
  const w=W(), query=document.getElementById('q'), needle=window.KPSearch?.query(query?.value||'')?.key;
  const matched=d.group_aliases.filter(g=>!needle||matchGroups(needle).some(x=>x.name===g.name)||key(g.name).includes(needle));
  directory.hidden=!matched.length;
  if(matched.length)directory.innerHTML='<h2>'+safe(w[10])+'</h2>'+matched.map(g=>'<h3><a href="'+safe(groupURL(g.name))+'">'+safe(g.name)+'</a></h3>'+aliasPanel(g.name).replace(/<h3>[^<]*<\/h3>/,'')).join('');
 }

 for(const el of document.querySelectorAll('[data-kp-identity-panel]')){
  const box=document.createElement('template');box.innerHTML=panel(el.dataset.kpIdentityPanel);if(box.content.firstElementChild)el.replaceWith(box.content.firstElementChild);
 }
 for(const el of document.querySelectorAll('[data-kp-alias-panel]')){
  const box=document.createElement('template');box.innerHTML=aliasPanel(el.dataset.kpAliasPanel);if(box.content.firstElementChild)el.replaceWith(box.content.firstElementChild);
 }
};
document.addEventListener('kp:locale',refresh);document.addEventListener('kp:names-ready',refresh);
const start=()=>{if(document.querySelector('[data-kp-alias-directory]')){
 const box=document.getElementById('q');box?.addEventListener('input',e=>{if(!e.isComposing)refresh();});box?.addEventListener('compositionend',refresh);refresh();
}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
window.KPArtistIdentity=Object.freeze({all:()=>d.people.slice(),get:id=>byId.get(id),choices,byGroup,chartOwner,panel,chooser,memberURL,label,line,groupAliases,matchGroups,aliasPanel,reviewedGroup:n=>findGroup(n)?.name||"",words:W});
})();
