
  /* 同一主体不同写法（中/英/韩）归并：键=去括号小写，值=统一显示名 */
  const ALIAS={
    'njz':'NewJeans','리센느':'RESCENE','아일릿':'ILLIT','키키':'KiiiKiii','뉴진스':'NewJeans','검정치마':'The Black Skirts',
    '팀':'Tim','코르티스':'CORTIS','에이티즈':'ATEEZ','아이브':'IVE','악뮤':'AKMU','화사':'HWASA','한로로':'HANRORO',
    '방탄소년단':'BTS','투모로우바이투게더':'TOMORROW X TOGETHER','최예나':'YENA','태연':'TAEYEON','베스티':'BESTie',
    '백예린':'Yerin Baek','데이먼스 이어':'Damons Year','데이먼스 이어 damons year':'Damons Year','잔나비':'JANNABI',
    '폴킴':'Paul Kim','성시경':'Sung Si Kyung','임영웅':'Lim Young Woong','이무진':'LEE MU JIN','정국':'Jung Kook',
    '너드커넥션':'Nerd Connection','백 넘버':'back number','데이식스':'DAY6','멜로망스':'MeloMance','다비치':'Davichi',
    '먼데이 키즈':'Monday Kiz','우디':'Woody','카더가든':'Car, the Garden','이창섭':'LEECHANGSUB','강다니엘':'KANG DANIEL',
    '마크툽':'Maktub','오반':'OVAN','에일리':'Ailee','헤이즈':'Heize','로이킴':'Roy Kim','정승환':'Jung Seung Hwan',
    '씨야':'SeeYa','아이오아이':'I.O.I','아이유':'IU','허각':'Huh Gak','김나영':'NAYOUNG','이찬혁':'Lee Chanhyuk',
    '소연':'SOYEON','로제':'ROSÉ','제니':'JENNIE','리도어':'Redoor','릴러말즈':'Leellamarz','양홍원':'Yang Hong Won',
    '한요한':'Han Yo Han','경서예지':'Kyung Seo Ye Ji','최유리':'Choi Yu Ree','최정철':'Choi Jung Chul','박재정':'Park Jae Jung',
    '임재현':'Lim Jae Hyun','김형중':'Kim Hyung Joong','빈첸':'VINXEN','황가람':'Hwang Ga Ram','키마':'KIMA','아샤트리':'ASHATREE',
    '조째즈':'JO JAZZ','튜이드':'Tueday','이예은':'Lee Ye Eun','임현정':'Lim Hyun Jung','서도아':'Seo Do A','범진':'Beom Jin',
    'epik high':'EPIK HIGH','에픽하이':'EPIK HIGH','버즈':'BUZZ','buzz':'BUZZ','나윤권':'Na Yoon Kwon','더 넛츠':'The Nuts','the nuts':'The Nuts','크러쉬':'Crush','이클립스':'ECLIPSE','eclipse':'ECLIPSE','튜이드':'TUIDE','tuide':'TUIDE','tueday':'TUIDE','michael buble':'Michael Bublé','adela':'ADÉLA','huntr/x':'HUNTR/X','kpop demon hunters cast':'HUNTR/X','aespa':'aespa','머무르':'Meomureu','볼빨간사춘기':'Bolbbalgan4','순순희':'Sunsunhee','조선힙합':'Joseon Hiphop','알리':'ALI'
  };
  const _dia=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC');
  const _aliasKey=a=>_dia(String(a||'').toLowerCase()).replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim();
  const ALIASREV=(()=>{const m=new Map();Object.keys(ALIAS).forEach(k=>{m.set(ALIAS[k].toLowerCase(),ALIAS[k]);m.set(_dia(ALIAS[k].toLowerCase()),ALIAS[k]);});return m;})();
  const canonArtist=a=>{let s=String(a||'').replace(/\s*\([^)]*\)\s*/g,' ').replace(/\s+/g,' ').trim();
    if(ALIAS[_aliasKey(a)]) return ALIAS[_aliasKey(a)];
    Object.keys(ALIAS).forEach(k=>{ if(s.indexOf(k)>=0) s=s.split(k).join(ALIAS[k]); });
    return s.replace(/\s+,/g,',').trim();};
const S = window.KPReport.S;
window.S=S;
// Derive leader cards from this edition, never from a previous rendered page.
const leader=(chart,sub,color,rows)=>{
  const row=rows?.find(x=>Number(x.rank)===1);
  return {chart,sub,color,title:row?.title??null,artist:row?.artist??null};
};
const KPI = S.tabs.map(t=>leader(t.name,t.sub,t.color,t.rows));
const firstCircle=S.status?.find(x=>x.k==='circle_chart'||x.key==='circle_chart'||x.id==='circle_chart');
const currentPeriod=document.querySelector("#circle[data-chart-period]")?.dataset.chartPeriod||firstCircle?.period||firstCircle?.chain||"";
if(S.circle?.length)KPI.push(leader("Circle Digital",currentPeriod,"#6f78ff",S.circle));
if(S.circleGl?.length)KPI.push(leader("Circle Global K-pop",currentPeriod,"#875bfe",S.circleGl));
const CIRC_MAX = Math.max(0,...(S.circle||[]).map(r=>Number(r.index)||0));
const stageTab=t=>t.provisionalActual===true;
const tabLabel=t=>t.name+(t.weeklyReference?"（周榜·参考）":stageTab(t)?"（暂定实际·参考）":t.referenceOnly?"（参考）":"");
const CH = S.tabs.map(t=>({id:t.id,name:tabLabel(t),color:t.color}));
/* Preserve the source's credited artists. The official NEON video has its
   own verified performer; correct the MV labels by exact video identity only. */
const liteNeonVideo=(S.yt||[]).find(v=>v.vid==='D968qfUZMUE');
if(liteNeonVideo){
  const priorGroup=liteNeonVideo.group;
  liteNeonVideo.group='A2O LITE';
  (S.ytBars||[]).filter(v=>v.group===priorGroup&&v.title===liteNeonVideo.title)
    .forEach(v=>{v.group='A2O LITE';});
  // In this snapshot the old aggregate represents this video's previous-day
  // subtotal. Only relabel if both the evidence and the exact subtotal match.
  if(priorGroup==='A2O'&&!(S.yt||[]).some(v=>v.group==='A2O')&&!(S.ytDonut||[]).some(v=>v.k==='A2O LITE')){
    const row=(S.ytDonut||[]).find(v=>v.k==='A2O'&&v.v===liteNeonVideo.total-liteNeonVideo.last);
    if(row)row.k='A2O LITE';
  }
}

const PAL = ['#ff6ea8','#8b5cff','#2ee6c0','#ffc247','#5b8cff','#ff9f5a','#c1a8ff'];
const esc = s => String(s ?? '').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const arLink = (n,cls) => `<span class="alink ${cls||''}" data-artist="${esc(n)}" title="查看艺人介绍页">${esc(window.KPHomeArtists.display(n))}</span>`;
const pickQuote = s => { const m=String(s).match(/['"“”‘’「」]([^'"“”‘’「」]{2,})['"“”‘’「」]/); return m?m[1]:String(s); };
  /* ==== 站内艺人档案（写在本页，不外链） ==== */
  let BIO_RAW=[];;
  const BIOM=new Map();

  /* 中文名 / 别称 / 粉丝名 / 成员（资料以百科口径为准，未查证者留空） */
  let EX={};;
  const _exk=s=>String(s).toLowerCase().replace(/\([^)]*\)/g,' ').replace(/[^0-9a-z\uac00-\ud7a3 ]/g,' ').replace(/\s+/g,' ').trim();
  const EXM=new Map(); Object.keys(EX).forEach(k=>EXM.set(_exk(k),EX[k]));
/* ==== 百科扩展档案：公司 / 出道 / 年表 / 作品 / 奖项（仅收录可核实的公开信息） ==== */
  let PROF={};;
/* ==== 曲目档案库（每日榜单快照沉淀，随密文包下发） ==== */
  let SONGS={}; let SONGSMETA={};
  const SONGSI=new Map();
  const _skey=s=>{const t=String(s||'').toLowerCase().replace(/\(.*?\)/g,' ').replace(/[^0-9a-z\uac00-\ud7a3]+/g,'');const a=(window.__ALIAS||{})[t];return a||t;};
/* ==== 成员细节（生日 / 队内担当 / 国籍，取自公开资料，未核实者留空） ==== */
  let MEMX={};;
  const _exHit=b=>{let e=null;(b.keys||[]).forEach(k=>{if(!e)e=EXM.get(_exk(k))||null;});return e;};
  BIO_RAW.forEach(b=>{ const e=_exHit(b); if(e){ if(e.keys2) b.keys=(b.keys||[]).concat(e.keys2); Object.assign(b,e); } });
  BIO_RAW.forEach(b=>{ (b.keys||[]).forEach(k=>BIOM.set(String(k).toLowerCase().trim(),b)); });
  const bioOf=name=>BIOM.get(_ak(name))||BIOM.get(_nm(name))||BIOM.get(String(name||'').toLowerCase().replace(/\s+/g,''))||null;
  function aliasesOf(name){
    const b=bioOf(name), set=new Set([_ak(name),_nm(name)]);
    if(b) (b.keys||[]).forEach(k=>set.add(String(k).toLowerCase().trim()));
    return [...set].filter(x=>x&&x.length>1);
  }

const ABC=new Map();
function nameVariants(name){
  const ak=_ak(name), set=new Set([name]);
  S.tabs.forEach(t=>t.rows.forEach(r=>{ if(_ak(r.artist)===ak) set.add(r.artist); }));
  (S.matrix||[]).forEach(m=>{ if(_ak(m.name)===ak) set.add(m.name); });
  const b=bioOf(name); if(b) (b.keys||[]).forEach(k=>set.add(/^[\x00-\x7F]+$/.test(k)?k.toUpperCase():k));
  return [...set].filter(Boolean);
}
    const SONG_AL={
    "연애의조건":["Love Options", "恋爱条件"],
    "꿈꾸던어른이되었나요":["The Adult I Dreamed Of", "曾梦想成为的大人"],
    "체포하겠어":["You're Under Arrest", "Arrest Me", "要逮捕你"],
    "생각을멈추다보면":["When I Stop Thinking", "停下思绪时"],
    "퇴사할게여":["I Will Quit My Job", "我要辞职"],
    "갑자기":["Suddenly", "突然"],
    "삐그덕":["Squeak", "吱呀作响"],
    "만찬가":["Banquet Song", "晚宴歌"],
    "어떻게이별까지사랑하겠어널사랑하는거지":["How Can I Love You Until Parting", "怎么能爱到离别"],
    "외사랑":["Unrequited Love", "单恋"],
    "너의모든순간":["Every Moment of You", "你的每一瞬间"],
    "사랑하게될거야":["You Will Fall in Love", "总会爱上你"],
    "내게사랑이뭐냐고물어본다면":["If You Ask Me What Love Is", "如果问我爱情是什么"],
    "기쁨슬픔아름다운마음":["Joy Sorrow Beautiful Heart", "喜悦悲伤美丽的心"],
    "첫눈":["First Snow", "初雪"],
    "봄내음보다너를":["You More Than Spring Scent", "你胜过春的气息"],
    "어제보다슬픈오늘":["Sadder Today Than Yesterday", "比昨天更悲伤的今天"],
    "타임캡슐":["Time Capsule", "时间胶囊"],
    "캐치캐치":["Catch Catch", "抓住抓住"],
    "천상연":["Cheonsangyeon", "天上缘"],
    "봄날":["Spring Day", "春日"],
    "봄날에":["Spring Day", "春日"],
    "작은것들을위한시feathalsey":["Boy With Luv", "为微小事物写的诗"],
    "dynamite":["Dynamite", "炸药"]
  };
  const _fold=s=>String(s||'').toLowerCase().normalize('NFKC')
    .replace(/[（(][^)）]*[)）]/g,' ')
    .replace(/[\u2018\u2019'’`´"]/g,'')
    .replace(/[^\p{L}\p{N}]+/gu,'');
  const FAN={'aespa': 'MY', 'ive': 'DIVE', 'nmixx': 'NSWER', 'illit': 'GLLIT', 'rescene': 'REMINE', 'hearts2hearts': 'S2U', 'kiiikiii': 'TiiiKiii', 'alldayproject': 'DAY ONE', 'plave': 'PLLI（噗哩）', 'cortis': 'COER', 'tws': '42（SAI）', 'boynextdoor': 'ONEDOOR', 'bigbang': 'V.I.P', 'bts': 'ARMY（阿米）', 'blackpink': 'BLINK', 'exo': 'EXO-L', 'newjeans': 'Bunnies（버니즈）', 'akmu': 'AKKADEMY', 'day6': 'My Day', 'ateez': 'ATINY', 'tomorrowxtogether': 'MOA', 'enhypen': 'ENGENE', 'got7': 'IGOT7（AHGASE）', 'i-dle': 'NEVERLAND', 'hwasa': 'Moomoo（무무）', 'taeyeon': 'SONE（소원）', 'rosé': 'BLINK', 'jennie': 'BLINK', 'jungkook': 'ARMY', 'jimin': 'ARMY', 'g-dragon': 'V.I.P', '도경수': 'EXO-L', '진영': 'IGOT7', 'yena': 'Jigumi（지구미）', 'soyeon': 'NEVERLAND', '이찬혁': 'AKKADEMY', '이수현': 'AKKADEMY', 'iu': 'Uaena（유애나）', '임영웅': '영웅시대（Hero Generation）', '김호중': 'ARIS（아리스）', 'epikhigh': 'High Skool（하이스쿨）', '다비치': 'DAVICHI CHORD', 'mariahcarey': 'Lambs（램스）', 'arianagrande': 'Arianators', 'ladygaga': 'Little Monsters', 'bruno': 'Hooligans', 'brunomars': 'Hooligans', 'izna': 'naya', 'wham!': 'Wham! fans'};
  const FANX=new Map(); Object.keys(FAN).forEach(k=>{FANX.set(k,FAN[k]);FANX.set(_fold(k),FAN[k]);});
  function fanOf(name){ const b=bioOf(name); const cands=[name].concat(b&&b.keys?b.keys:[]);
    for(const c of cands){ const v=FANX.get(_fold(c))||FANX.get(String(c).toLowerCase()); if(v) return v; } return ''; }
  const _ALC=new Map();
  function songAliases(t){
    const text=String(t||'');
    const cacheKey=text.normalize('NFKC').toLowerCase().trim();
    if(_ALC.has(cacheKey)) return _ALC.get(cacheKey);
    const base=text.replace(/[（(][^)）]*[)）]/g,'').trim(), k=_fold(base);
    const nonRelease=/[（(][^）)]*(?:version|ver\.|remix|remaster|live|acoustic|instrumental|리믹스|라이브|混音|重制|重製|现场|現場)[^）)]*[）)]/iu.test(text);
    const out=[text];
    if(!nonRelease&&base!==text)out.push(base);
    if(!nonRelease&&SONG_AL[k])out.push(...SONG_AL[k]);
    _ALC.set(cacheKey,out); return out;
  }

  const _scr=(aliases,q)=>window.KPSearch.score(q,aliases);
  function artistAliases(name){ return [name,cleanArtist(name),...window.KPHomeArtists.aliases(name),...aliasesOf(name),...nameVariants(name)]; }
  function rowScore(r,qRaw){
    const artists=artistAliases(r.artist),songs=songAliases(r.title);
    return Math.max(window.KPSearch.score(qRaw,songs,artists),window.KPSearch.score(qRaw,artists,songs));
  }
function aliasBlob(name){
  const ak=_ak(name);
  if(ABC.has(ak)) return ABC.get(ak);
  const set=new Set(aliasesOf(name));
  nameVariants(name).forEach(v=>set.add(_nm(v)));
  const b=bioOf(name);
  if(b){
    if(b.zh) set.add(_nm(b.zh));
    (b.aka||[]).forEach(a=>set.add(_nm(a)));
    if(b.members) String(b.members).split(/[、·,，\/]/).forEach(m=>{const s=_nm(m).replace(/（.*?）/g,'').trim(); if(s) set.add(s);});
  }
  const blob=[...set].filter(Boolean).join(' ');
  ABC.set(ak,blob); return blob;
}

const _nm=s=>String(s||'').toLowerCase().trim();
const _ak=s=>_nm(s).replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim();
function findSongRow(title,artist){
  const tq=_nm(pickQuote(title)).replace(/\s+/g,' '), ak=artist?_ak(artist):'';
  let loose=null;
  for(const tb of S.tabs) for(const r of tb.rows){
    const rt=_nm(r.title).replace(/\s+/g,' ');
    const same=!ak||_ak(r.artist)===ak;
    if(same&&rt===tq) return r;
    if(same&&!loose&&(rt.includes(tq)||tq.includes(rt))) loose=r;
  }
  return loose;
}
function sgLink(label,title,artist,cls){
  const r=findSongRow(title,artist);
  if(!r) return esc(label);
  return `<span class="alink slink ${cls||''}" data-song="${esc(r.title)}" data-sartist="${esc(r.artist)}" title="查看曲目详情">${esc(label)}</span>`;
}

/* 分块渐显：滚动到视口内才逐块淡入（跳转后同样触发） */
(function(){
  const secs=[...document.querySelectorAll('section.reveal')];
  secs.forEach(s=>{
    s.classList.add('rev');
    [...s.children].forEach((c,i)=>c.style.setProperty('--d',Math.min(i,9)));
  });
  let tick=0;
  function check(){
    const vh=window.innerHeight;
    secs.forEach(s=>{
      if(s.classList.contains('in')) return;
      const r=s.getBoundingClientRect();
      if(r.top<vh*0.92&&r.bottom>0) s.classList.add('in');
    });
  }
  window.addEventListener('scroll',()=>{ if(!tick){tick=requestAnimationFrame(()=>{tick=0;check();});} },{passive:true});
  window.addEventListener('resize',check,{passive:true});
  requestAnimationFrame(check);
})();

/* 一位速览 */
document.getElementById('kpiGrid').innerHTML = KPI.map(k=>`
  <div class="kpi glass iter klink" style="--c:${k.color}" data-kb="${esc(k.chart)}" data-sub="${esc(k.sub)}" role="button" tabindex="0" aria-label="查看 ${esc(k.chart)} 榜单">
    <div class="ch"><b>${k.chart}</b><span>${k.sub}</span></div>
    <div class="tt">${k.title?sgLink(k.title,k.title,k.artist):"—"}</div>
    <div class="ar">${k.artist?arLink(k.artist):"本期未核实"}</div>
    <div class="big">${k.title?1:"—"}</div>
    <div class="kgo">查看榜单 →</div>
  </div>`).join('');

const dailySourceText=t=>t?.verifiedScope?.[document.documentElement.lang]||t?.verifiedScope?.["zh-CN"]||"";
const adjustDailySources=()=>{
  S.tabs.forEach(t=>{
    if(!t.verifiedScope)return;
    const item=[...document.querySelectorAll('#kpiGrid [data-kb]')].find(el=>el.dataset.kb===t.name);
    const text=item?.querySelector('.ch span');
    if(text){const next=dailySourceText(t);text.dataset.kpCopyOwned='yes';if(text.textContent!==next)text.textContent=next;}
  });
};
document.addEventListener('kp:locale',adjustDailySources);
adjustDailySources();

/* 点卡片直达对应榜单（chart → tab id 硬映射，不再靠名字模糊匹配） */
(function(){
  const grid=document.getElementById('kpiGrid');
  const TABOF={'melon':'melon','genie':'genie','bugs':'bugs','flo':'flo','vibe':'vibe',
    'spotify kr':'spotify_kr','apple music kr':'apple_kr'};
  function jump(card){
    const kb=(card.dataset.kb||'').trim().toLowerCase();
    const sub=(card.dataset.sub||'');
    if(kb.indexOf('circle')===0){
      const c=document.getElementById('circle');
      if(c) c.scrollIntoView({behavior:'smooth',block:'start'});
      return;
    }
    let tid=TABOF[kb];
    if(!tid){
      const hit=S.tabs.find(t=>t.name.toLowerCase()===kb || kb.startsWith(t.name.toLowerCase()));
      tid=hit?hit.id:null;
    }
    const idx=S.tabs.findIndex(t=>t.id===tid);
    if(idx<0) return;
    switchBoard(idx);
    /* 榜深：取「不超过卡片标注深度」的最大可用档；手机端一律最浅档 */
    const mobile=window.matchMedia('(max-width:760px)').matches;
    let want=mobile?0:+( (sub.match(/TOP\s*(\d+)/i)||[])[1] || 0);
    const chips=[...document.querySelectorAll('#blim .chip[data-bn]')]
      .filter(c=>!c.hidden&&c.style.display!=='none');
    if(want){
      let pick=null;
      chips.forEach(c=>{ if(+c.dataset.bn<=want) pick=c; });
      if(pick&&!pick.classList.contains('on')) pick.click();
    } else if(chips[0]&&!chips[0].classList.contains('on')) chips[0].click();
    const boards=document.getElementById('boards');
    boards.scrollIntoView({behavior:'smooth',block:'start'});
    const btns=[...document.querySelectorAll('#tabbar button')];
    if(btns[idx]){ btns[idx].classList.add('flash'); setTimeout(()=>btns[idx].classList.remove('flash'),900); }
  }
  grid.addEventListener('click',e=>{ const c=e.target.closest('.klink'); if(c) jump(c); });
  grid.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ const c=e.target.closest('.klink'); if(c){ e.preventDefault(); jump(c);} } });
})();

/* ===== 单团聚焦 ===== */
/* For the home display only. Use explicit proven aliases, not fuzzy names or stripped qualifiers. */
const homeText=window.KPHomeArtists.norm;
const HOME_DISPLAY={get:window.KPHomeArtists.known};
function buildHomeMatrix(matrix,channels){
 const groups=new Map(), rows=[];
 for (const row of matrix||[]) {
  const real=HOME_DISPLAY.get(homeText(row.name));
  if(!real){rows.push(row);continue;}
  let item=groups.get(real);
  if(!item) {
   item={...row,name:real,names:[row.name],ranks:{...row.ranks},titles:{...row.titles}};
   groups.set(real,item); rows.push(item);continue;
  }
  item.names.push(row.name);
  for(const {id} of channels){
   const rank=row.ranks?.[id];
   if(Number.isInteger(rank)&&rank>0&&(!item.ranks[id]||rank<item.ranks[id])) {
    item.ranks[id]=rank;item.titles[id]=row.titles?.[id]||'';
   }
  }
 }
 for(const item of groups.values())if(item.names.length>1&&channels.length) {
  const ranks=channels.map(c=>item.ranks[c.id]);
  item.n=ranks.filter(r=>Number.isInteger(r)&&r>0).length;
  item.avg=ranks.reduce((sum,r)=>sum+(Number.isInteger(r)&&r>0?r:101),0)/channels.length;
 }
 return rows.sort((a,b)=>a.avg-b.avg);
}
function homeRankSameIdentity(a,b){
 const aa=homeText(a),bb=homeText(b);
 if(!aa||!bb)return false;
 if(aa===bb)return true;
 // Exact equivalent whole release credits, not aliases of the project or team.
 const pair=/^(a2o(?:,| &) a2o lite|a2o lite(?:,| &) a2o)$/u;
 if(pair.test(aa)&&pair.test(bb))return true;
 const real=HOME_DISPLAY.get(aa);
 return !!real&&real===HOME_DISPLAY.get(bb);
}
const matrixEvidenceOnly=!!S.verifiedPanels;
function buildEvidenceMatrix(){
  const matrix=new Map();
  for(const t of S.tabs.filter(t=>t.rows?.length))for(const r of t.rows||[]){
    if(!r.artist||!Number.isInteger(r.rank)||r.rank<1)continue;
    const name=HOME_DISPLAY.get(homeText(r.artist))||r.artist;
    const raw=homeText(name);
    const key=/^(a2o(?:,| &) a2o lite|a2o lite(?:,| &) a2o)$/u.test(raw)?'a2o + a2o lite':raw;
    const row=matrix.get(key)||{name,ranks:{},titles:{},names:[],avg:null};
    if(!row.names.includes(r.artist))row.names.push(r.artist);
    if(!row.ranks[t.id]||r.rank<row.ranks[t.id]){row.ranks[t.id]=r.rank;row.titles[t.id]=r.title;}
    matrix.set(key,row);
  }
  return [...matrix.values()].map(r=>({...r,n:Object.keys(r.ranks).length})).sort((a,b)=>b.n-a.n||
    Math.min(...Object.values(a.ranks))-Math.min(...Object.values(b.ranks))||a.name.localeCompare(b.name));
}
const homeMatrix=matrixEvidenceOnly?buildEvidenceMatrix():buildHomeMatrix(S.matrix,CH);
if(matrixEvidenceOnly)window.KPEditionCoverage=homeMatrix;
const shownScore=a=>matrixEvidenceOnly&&Object.values(a.ranks).length?"#"+Math.min(...Object.values(a.ranks)):Number.isFinite(a.avg)?a.avg.toFixed(1):"—";
const topArtists = homeMatrix.slice(0,12).map(m=>m.name);
const map = new Map(homeMatrix.map(m=>[m.name,m]));
let cur = topArtists[0];
document.getElementById('focusBar').innerHTML =
  topArtists.map(n=>`<button class="chip${n===cur?' on':''}" data-nm="${esc(n)}">${esc(n.split('(')[0].trim())}</button>`).join('') +
  `<select class="gsel" id="allSel"><option value="">全部艺人…</option>${homeMatrix.map(m=>`<option value="${esc(m.name)}">${esc(m.name)}</option>`).join('')}</select>`;

function drawFocus(name){
  const a = map.get(name)||map.get(HOME_DISPLAY.get(homeText(name))); if(!a) return;
  name=a.name;
  cur = name;
  document.querySelectorAll('#focusBar .chip').forEach(c=>c.classList.toggle('on', c.dataset.nm===name));
  document.getElementById('fName').innerHTML = arLink(a.name);
  document.getElementById('fAvg').textContent = shownScore(a);
  const best = Math.min(...Object.values(a.ranks));
  if(matrixEvidenceOnly)document.getElementById('fAvg').textContent='#'+best;
  const availableCount=matrixEvidenceOnly?S.tabs.filter(t=>t.rows.length).length:7;
  document.getElementById('fMeta').textContent = `${a.n}/${availableCount} 榜在榜 · 最高 #${best}`;
  document.getElementById('fLegend').innerHTML =
    `<span><i style="background:linear-gradient(90deg,#ff6ea8,#2ee6c0)"></i>位次折线（上方=高位）</span>
     <span><i style="background:rgba(255,255,255,.35)"></i>横轴为 7 个平台，纵轴为榜内位次</span>`;

  const W=880,H=320,PL=54,PR=30,PT=58,PB=56;
  const pts = CH.map((c,i)=>({c, i, rk:a.ranks[c.id], title:a.titles[c.id],
    x: PL + (W-PL-PR)*i/(CH.length-1)}));
  const ranks = pts.filter(p=>p.rk).map(p=>p.rk);
  const maxR = Math.min(101, Math.max(5, Math.max(...ranks)+2));
  const linear = maxR <= 15;
  const sy = r => linear
      ? PT + 6 + (H-PT-PB-6) * (r-1)/(maxR-1)
      : PT + (H-PT-PB) * (Math.sqrt(r)-1)/(Math.sqrt(maxR)-1);
  pts.forEach(p=>p.y = p.rk? sy(p.rk) : null);

  const ticks=[1,5,10,25,50,100].filter(t=>t<=maxR);
  let grid = ticks.map(t=>`<line x1="${PL}" x2="${W-PR}" y1="${sy(t)}" y2="${sy(t)}"
      stroke="rgba(255,255,255,.09)" stroke-dasharray="3 5"/>
    <text x="${PL-10}" y="${sy(t)+3.5}" class="axl2" font-size="10" text-anchor="end" font-family="SF Mono,monospace">#${t}</text>`).join('');

  let segs=[], seg=[];
  pts.forEach(p=>{ if(p.y!=null){seg.push(p)} else {if(seg.length)segs.push(seg); seg=[];} });
  if(seg.length) segs.push(seg);

  let paths = segs.map(seg=>{
    const d = 'M' + seg.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L');
    return `<path d="${d}" fill="none" stroke="url(#lg)" stroke-width="2.6" stroke-linecap="round"
       stroke-linejoin="round" class="draw"/>`;
  }).join('');

  const areaSeg = segs.slice().sort((a,b)=>b.length-a.length)[0];
  const area = (areaSeg && areaSeg.length>1) ? `<path d="M${areaSeg.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L')}
      L${areaSeg[areaSeg.length-1].x.toFixed(1)},${H-PB} L${areaSeg[0].x.toFixed(1)},${H-PB} Z"
      fill="url(#areag)" opacity=".5"/>` : '';

  const dots = pts.map(p=>{
    if(p.y==null) return `<text x="${p.x}" y="${H-PB-6}" fill="#3f4457" font-size="11" text-anchor="middle">—</text>`;
    const col = p.rk<=3?'#ffffff':p.rk<=10?'#ffd9e6':'#cfd4e4';
    return `<g>
      <circle cx="${p.x}" cy="${p.y}" r="8.5" fill="rgba(255,255,255,.07)"/>
      <circle cx="${p.x}" cy="${p.y}" r="3.8" fill="${p.c.color}" stroke="#fff" stroke-width="1.3"/>
      <text x="${p.x}" y="${Math.max(12,p.y-14)}" fill="${col}" font-size="12.5" font-weight="700" text-anchor="middle"
        font-family="SF Mono,monospace">${p.rk}</text>
    </g>`;
  }).join('');

  const labels = pts.map((p,i)=>{
    const anc = i===0 ? 'start' : (i===pts.length-1 ? 'end' : 'middle');
    return `<text x="${p.x}" y="${H-PB+22}" class="xlb" font-size="10.5" text-anchor="${anc}">${p.c.name}</text>
    <text x="${p.x}" y="${H-PB+37}" class="xlb2" font-size="8.6" text-anchor="${anc}">${esc((p.title||'').slice(0,10))}</text>`;
  }).join('');

  document.getElementById('fChart').innerHTML = `<svg viewBox="0 0 ${W} ${H}">
    <defs>
      <linearGradient id="lg" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ff6ea8"/><stop offset="52%" stop-color="#c39bff"/><stop offset="100%" stop-color="#2ee6c0"/>
      </linearGradient>
      <linearGradient id="areag" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c39bff" stop-opacity=".45"/><stop offset="1" stop-color="#c39bff" stop-opacity="0"/>
      </linearGradient>
    </defs>
    ${grid}${area}${paths}${dots}${labels}
  </svg>`;
  document.querySelectorAll('#fChart .draw').forEach(p=>{
    const L = p.getTotalLength();
    p.animate([{strokeDasharray:L,strokeDashoffset:L},{strokeDasharray:L,strokeDashoffset:0}],
      {duration:1150,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'});
  });
  const available=new Set(S.tabs.filter(t=>(t.rows||[]).length>0).map(t=>t.id));
  const missing=c=>available.has(c.id)?'未见于收录范围':'未核实数据';
  document.getElementById('fNote').textContent =
    '位次取本期已收录的最高名次；参考栏单独注明，不计综合分。';

  const fList=document.getElementById('fList');
  let inspect=document.getElementById('kp-focus-exact');
  if(!inspect){
    inspect=document.createElement('details');
    inspect.id='kp-focus-exact';inspect.style.marginBlock='12px';
    fList.before(inspect);
  }
  inspect.innerHTML='<summary style="cursor:pointer;padding:8px 0">查看 '+esc(S.date)+' 各平台榜位</summary>'
    +'<div style="overflow-x:auto"><table><caption>'+esc(S.date)+' · '+esc(a.name)+' · 最高位曲目</caption>'
    +'<thead><tr><th scope="col">平台</th><th scope="col">榜位</th><th scope="col">曲目</th></tr></thead><tbody>'
    +CH.map(c=>'<tr><th scope="row">'+esc(c.name)+'</th><td>'+esc(a.ranks[c.id]?'#'+a.ranks[c.id]:missing(c))+'</td><td>'+esc(a.titles[c.id]||'—')+'</td></tr>').join('')
    +'</tbody></table></div>';
  fList.innerHTML = CH.map(c=>{
    const rk = a.ranks[c.id], tt = a.titles[c.id];
    const pct = rk? Math.max(4, Math.min(100, 100-(rk-1)*1.05)) : 0;
    const sn = c.name.replace('Apple Music KR','Apple KR').replace('Spotify KR','Spotify');
    return `<div class="frow"><i>${sn}</i>
      <span class="tt">${rk?esc(tt):esc(missing(c))}</span>
      <b style="color:${rk?(rk<=10?c.color:'#cfd4e4'):'#4a5063'}">${rk?'#'+rk:'—'}</b>
      <span class="bar"><u style="width:${pct}%;background:linear-gradient(90deg,${c.color},rgba(255,255,255,.55))"></u></span>
    </div>`;
  }).join('');
}
drawFocus(cur);
document.getElementById('focusBar').addEventListener('click', e=>{
  const b = e.target.closest('.chip[data-nm]'); if(b) drawFocus(b.dataset.nm);
});
document.getElementById('allSel').addEventListener('change', e=>{ if(e.target.value) drawFocus(e.target.value); });
window.__focusData=()=>({name:cur,a:map.get(cur),ch:CH});

/* ===== 跨榜矩阵 ===== */
document.getElementById('mhead').innerHTML =
  `<th>艺人 / 最高位曲目</th>` + CH.map(c=>`<th style="color:${c.color}">${c.name}</th>`).join('') + `<th>最高位</th>`;
let limit = 20;
function hexA(hex,a){const n=parseInt(hex.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a.toFixed(2)})`}
function heat(color,rank){ if(!rank) return 'transparent';
  return hexA(color, Math.max(.07, Math.min(.5, 1-(rank-1)/40))); }
function renderMatrix(){
  const q = document.getElementById('q').value.trim().toLowerCase();
  const rows = (q?homeMatrix.map(r=>({r,s:Math.max(...Object.values(r.titles).filter(Boolean).map(t=>rowScore({title:t,artist:r.name},q)),_scr([...(r.names||[]),...artistAliases(r.name)],q))})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).map(x=>x.r):homeMatrix).slice(0,limit);
  document.getElementById('mbody').innerHTML = rows.map((r,i)=>{
    const cells = CH.map(c=>{
      const rk=r.ranks[c.id], tt=r.titles[c.id];
      if(!rk) return `<td><span class="na">${matrixEvidenceOnly&&S.tabs.find(t=>t.id===c.id)?.rows.length?'···':'—'}</span></td>`;
      return `<td style="background:${heat(c.color,rk)}"><span class="cell">
        <span class="rk" style="color:${rk<=10?c.color:'var(--tx2)'}">${rk}</span>
        <span class="st">${sgLink(tt,tt,r.name)}</span></span></td>`;
    }).join('');
    const pct = Number.isFinite(r.avg)?Math.max(4, Math.min(100, 100-(r.avg-1)*3.2)):0;
    return `<tr><td><div class="an"><span class="pos">${i+1}</span>
        <span class="aname" data-artist="${esc(r.name)}" title="查看艺人介绍页"><b>${esc(r.name)}</b><span class="rel">${r.n}榜</span></span></div></td>
      ${cells}
      <td><span style="display:inline-flex;align-items:center;gap:8px">
        <span class="avgbar"><i style="width:${pct}%"></i></span>
        <span style="font-family:var(--mono);font-size:11px;color:var(--tx2)">${shownScore(r)}</span></span></td></tr>`;
  }).join('');

  document.getElementById('mxCards').innerHTML = rows.map((r,i)=>{
    const cells = CH.map(c=>{
      const rk = r.ranks[c.id];
      return `<b><i>${c.name}</i><span style="color:${rk?(rk<=10?c.color:'var(--tx2)'):'#454b5e'}">${rk?rk:matrixEvidenceOnly&&S.tabs.find(t=>t.id===c.id)?.rows.length?'···':'—'}</span></b>`;
    }).join('');
    return `<div class="mxc glass"><div class="h"><span class="p">${i+1}</span>
      <span class="nm" data-artist="${esc(r.name)}" title="查看艺人介绍页">${esc(r.name)}<span class="rel">${r.n}榜</span></span>
      <span class="av">${shownScore(r)}</span></div><div class="g">${cells}</div></div>`;
  }).join('');
}
const hintLoads=new Set();
function dbHint(qRaw,host){
  let el=document.getElementById(host);
  if(!el){ el=document.createElement('div'); el.id=host; el.className='dbhint'; }
  const q=String(qRaw||'').trim();
  if(q.length<1){ el.innerHTML=''; el.style.display='none'; return; }
  const field=document.getElementById(host==='mxNote'?'q':'bq2');
  if(!el.parentNode){
    const row=field?.closest(host==='mxNote'?'.focusbar':'.btools');
    row?.insertAdjacentElement('afterend',el);
  }
  // The shared search index contains verified public identities even before the
  // optional database has loaded. Keep those hits visible if that load fails.
  const hits=(window.__dbFuzzy?window.__dbFuzzy(q,8):[]);
  if(!window.__LIBV&&window.__ensureLib){
    if(!hits.length){el.innerHTML='<span class="lb">正在读取公开资料…</span>';el.style.display='';}
    if(!hintLoads.has(host)){
      hintLoads.add(host);
      window.__ensureLib().then(()=>{
        hintLoads.delete(host);
        if(field?.value.trim()&&window.__LIBV)dbHint(field.value,host);
      }).catch(()=>{
        hintLoads.delete(host);
        if(field?.value.trim()&&!window.__dbFuzzy?.(field.value,8)?.length)el.innerHTML='<span class="lb">暂未加载资料库，榜单筛选仍可使用。</span>';
      });
    }
    if(!hits.length)return;
  }
  if(!hits.length){ el.innerHTML=''; el.style.display='none'; return; }
  el.style.display='';
  el.innerHTML='<span class="lb">资料库命中</span>'+hits.map(x=>
    `<button type="button" class="chip" ${x.mid?'data-member-id="'+esc(x.mid)+'"':'data-artist="'+esc(x.name)+'"'}><b>${esc(x.name)}</b><i>${esc([x.type,x.mid?x.status:x.why].filter(Boolean).join(' · '))}</i></button>`).join('');

}
window.__dbHint=dbHint;
document.addEventListener('click',e=>{
  const c=e.target.closest&&e.target.closest('.dbhint .chip');
  if(!c)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(c.dataset.memberId){
    const id=c.dataset.memberId;
    if(window.KPMemberFacts?.get(id)||window.KPArtistIdentity?.get(id))window.__openMemberRoute?.(id);
    else window.__openMember?.(id);
  }
  else if(c.dataset.artist)window.__openHomeArtist?.(c.dataset.artist);
});
const mq=document.getElementById('q');
const onMatrixQuery=()=>{renderMatrix();dbHint(mq.value,'mxNote');};
mq.addEventListener('input',e=>{if(!e.isComposing)onMatrixQuery();});mq.addEventListener('compositionend',onMatrixQuery);
document.querySelectorAll('[data-n]').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('[data-n]').forEach(x=>x.classList.remove('on'));
  b.classList.add('on'); limit=+b.dataset.n; renderMatrix();
}));
renderMatrix();

/* ===== 分榜 tabs ===== */
const bar = document.getElementById('tabbar');
window.__tabs=S.tabs;
bar.innerHTML = S.tabs.map((t,i)=>`<button data-i="${i}" class="${i===0?'on':''}" style="--c:${t.color}"><i></i>${t.weeklyReference?t.name+"（周榜）":t.name}</button>`).join('');
let blimit=20, curBoard=Math.max(0,S.tabs.findIndex(t=>!t.referenceOnly&&t.rows?.length)), bq='', bsort='rank', fuzzyHit=false;
const nm=s=>String(s||'').toLowerCase().trim();
const SONG={};
function hl(txt){
  const s=String(txt||''); if(!bq) return esc(s);
  const i=s.toLowerCase().indexOf(bq); if(i<0) return esc(s);
  return esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+bq.length))+'</mark>'+esc(s.slice(i+bq.length));
}
const officialMove=r=>Number.isInteger(r.providerDailyDelta)?r.providerDailyDelta:null;
const moveVal=(r,t)=>t.weeklyReference?(Number.isInteger(r.lastWeek)&&r.lastWeek>0?r.lastWeek-r.rank:null):t.id==='flo'&&Number.isInteger(r.observedDelta)?r.observedDelta:t.referenceOnly&&Number.isInteger(r.sourcePreviousRank)&&r.sourcePreviousRank>0&&r.sourcePreviousRank-r.rank===r.sourceReportedDelta?r.sourceReportedDelta:stageTab(t)?null:typeof r.snapDelta==='number'&&S.snapshotComparison?.supported?.includes(t.id)?r.snapDelta:officialMove(r);
const moveNew=(r,t)=>t.weeklyReference?(!Number.isInteger(r.lastWeek)&&Number.isInteger(r.weeks)&&r.weeks>0):t.id==='flo'&&r.observedMovement==='new'||((stageTab(t)||t.referenceOnly)?r.sourceMovementText==='Re-entry':r.providerDailyStatus==='new'||r.providerDailyStatus==='reentry'||r.movement==='new_entry'||r.movement==='reentry'||(S.snapshotComparison?.supported?.includes(t.id)&&r.snapStatus==='new'));
function rowsFor(i){
  let out=S.tabs[i].rows.slice();
  if(bq){
    const q=_fold(bq);
    let hit=out.map(r=>({r,s:rowScore(r,String(bq))})).filter(x=>x.s>0);
    if(hit.some(x=>x.s>=45)) hit=hit.filter(x=>x.s>=45);
    hit.sort((a,b)=>b.s-a.s||a.r.rank-b.r.rank);
    out=hit.map(x=>x.r);
    fuzzyHit=hit.some(x=>x.s<45);
  } else fuzzyHit=false;
  const t=S.tabs[i],val=r=>moveVal(r,t);
  if(bsort==='up') out=out.filter(r=>typeof val(r)==='number'&&val(r)>0).sort((a,b)=>val(b)-val(a));
  if(bsort==='down') out=out.filter(r=>typeof val(r)==='number'&&val(r)<0).sort((a,b)=>val(a)-val(b));
  if(bsort==='new') out=out.filter(r=>moveNew(r,t));
  return out;
}
function ranksOf(r){
  const kt=nm(r.title);
  return S.tabs.map(t=>{
    
    const hit=t.rows.find(x=>nm(x.title)===kt&&homeRankSameIdentity(x.artist,r.artist));
    return {name:tabLabel(t),color:t.color,rank:hit?hit.rank:null};
  });
}
const artistKey=a=>{const direct=window.KPHomeArtists.known(a); if(direct)return _dia(direct).toLowerCase(); const k=_dia(nm(a)).replace(/@.*$/,'').replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim();const v=ALIAS[_aliasKey(a)]||ALIAS[k];return _dia(v||k).toLowerCase();};
/* 含分隔符但并非合作的单体名（保留原样，不拆分） */
const CRED_KEEP=['she & him','tyler, the creator','car, the garden','dan + shay','huntrix','huntr/x','k/da','sg 워너비','먼데이 키즈','앤 마리','10cm','wave to earth','hyukoh'];
function creditsOf(raw){
  const s=String(raw||'').trim();
  if(!s) return [];
  if(CRED_KEEP.includes(s.toLowerCase())) return [s];
  const protectedNames=[];
  const escapeRx=x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const identityPattern=new RegExp('(^|\\s*[,/&]\\s*|\\s+and\\s+)('+CRED_KEEP.slice().sort((a,b)=>b.length-a.length).map(escapeRx).join('|')+')(?=$|\\s*[,/&]\\s*|\\s+and\\s+|\\s*[(])','gi');
  const safe=s.replace(identityPattern,(_,sep,name)=>{const n=protectedNames.push(name)-1;return sep+'__KP_CREDIT_'+n+'__';});
  const parts=safe.split(/\s*[,&/]\s*|\s+and\s+/i).map(x=>x.replace(/__KP_CREDIT_(\d+)__/g,(_,i)=>protectedNames[Number(i)]||'').replace(/\s*\([^)]*\)\s*/g,' ').trim()).filter(Boolean);
  const out=[];
  parts.forEach(p=>{ if(p&&!out.includes(p)) out.push(p); });
  return out.length?out:[s];
}
const cleanArtist=a=>String(a||'').replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim()||String(a||'');
const Q=e=>encodeURIComponent(e);
const SRC={
  melon:q=>`https://www.melon.com/search/total/index.htm?q=${Q(q)}`,
  genie:q=>`https://www.genie.co.kr/search/searchMain?query=${Q(q)}`,
  bugs:q=>`https://music.bugs.co.kr/search/integrated?q=${Q(q)}`,
  flo:q=>`https://www.music-flo.com/search?keyword=${Q(q)}`,
  vibe:q=>`https://vibe.naver.com/search?query=${Q(q)}`,
  spotify_kr:q=>`https://open.spotify.com/search/${Q(q)}`,
  apple_kr:q=>`https://music.apple.com/kr/search?term=${Q(q)}`
};
const SRC_META={
  melon:{n:'Melon',c:'linear-gradient(135deg,#00cd3c,#0f9b46)'},
  genie:{n:'Genie',c:'linear-gradient(135deg,#3b6bff,#2a3fd0)'},
  bugs:{n:'Bugs',c:'linear-gradient(135deg,#ff7a3d,#e2452a)'},
  flo:{n:'FLO',c:'linear-gradient(135deg,#6c7bff,#3d46d8)'},
  vibe:{n:'VIBE',c:'linear-gradient(135deg,#ff3b6b,#d2164a)'},
  spotify_kr:{n:'Spotify',c:'linear-gradient(135deg,#1ed760,#0f9b45)'},
  apple_kr:{n:'Apple Music',c:'linear-gradient(135deg,#fa2d48,#c0122b)'},
  youtube:{n:'YouTube',c:'linear-gradient(135deg,#ff4b4b,#c00)'}
};
function playLinks(q){
  const order=['melon','genie','bugs','flo','vibe','spotify_kr','apple_kr','youtube'];
  return order.map(k=>{
    const m=SRC_META[k];
    const href=k==='youtube'?`https://www.youtube.com/results?search_query=${Q(q)}`:SRC[k](q);
    return `<a class="playlink" href="${href}" target="_blank" rel="noopener"><i class="lg" style="background:${m.c}"></i>${m.n}</a>`;
  }).join('');
}
/* 档位只显示该榜真实存在的深度：没有 TOP100/TOP200 就不给这个选项 */
function boardDepths(n){
  return n>0?[20,50,100].filter(v=>v<n).concat(n):[];
}
function syncLimits(t){
  const n=t.rows.length, depths=boardDepths(n);
  const chips=[...document.querySelectorAll('#blim .chip[data-bn]')];
  if(!chips.length) return;
  if(n>0) blimit=depths.find(v=>v>=blimit)??depths.at(-1);
  chips.forEach((c,i)=>{
    const v=depths[i];
    c.hidden=!v;c.style.display=v?'':'none';c.setAttribute('aria-hidden',v?'false':'true');
    c.dataset.bn=String(v??0);c.textContent=v?'TOP '+v:'';c._ok=v?1:0;
    c.classList.toggle('on',v===blimit);
  });
  const tip=document.getElementById('blimTip');
  if(tip){
    const l=document.documentElement.lang;
    const titles={'zh-CN':'收录','zh-TW':'收錄','zh-HK':'收錄','zh-MO':'收錄','en':'Ranks available','ko':'수록 순위'};
    tip.textContent=(titles[l]||titles['zh-CN'])+' · '+n;
  }
}
function renderBoard(i){
  curBoard=i;
  const t=S.tabs[i], hasDelta=t.rows.some(r=>moveVal(r,t)!==null), hasNew=t.rows.some(r=>moveNew(r,t));
  const showSort=k=>k==='rank'||(k==='new'?true:hasDelta);
  if(!showSort(bsort))bsort='rank';
  document.querySelectorAll('#bsortbar [data-bs]').forEach(el=>{
    const k=el.dataset.bs, available=showSort(k);
    el.hidden=!available;el.style.display=available?'':'none';
    el.classList.toggle('on',available&&k===bsort);
  });
  syncLimits(t);
  const rows=rowsFor(i), list=rows.slice(0,blimit);
  document.getElementById('boardBox').innerHTML = list.length? list.map((r,k)=>{
    const md=r.rank===1?'🥇':r.rank===2?'🥈':r.rank===3?'🥉':'';
    const d=moveVal(r,t), source=t.movementSource||t.name, src=' title="'+esc(source+' · '+S.prevDate+' → '+S.date)+'"';
    const rk=moveNew(r,t)?'<span class="rk new"'+src+'>'+esc((t.weeklyReference?'周榜 ':t.id==='flo'?'观察 ':t.referenceOnly?'参考 ':'')+(r.providerDailyStatus==='reentry'||r.sourceMovementText==='Re-entry'||t.weeklyReference&&r.weeks>1?'回榜':'新进'))+'</span>':
      r.providerDailyStatus==='reentry'?'<span class="rk new"'+src+'>RE</span>':
      d===null?'':d>0?'<span class="rk up"'+src+'>▲+'+d+'</span>':d<0?'<span class="rk dn"'+src+'>▼'+d+'</span>':'<span class="rk eq"'+src+'>=</span>';
    const workCredit=window.KPTrackCredits?.find(r.title,r.artist);
    const key=nm(r.title)+'|'+nm(r.artist);
    SONG[key]=`${r.title} - ${r.artist} · ${t.name} #${r.rank}`;
    return `<div class="bcell"><div class="brow ${r.rank<=3?'top':''}" data-k="${esc(key)}" data-board="${esc(t.id)}" data-rank="${r.rank}" style="--ac:${t.color};animation-delay:${Math.min(k,24)*16}ms">
      <span class="n">${r.rank}</span>
      <span class="info"><span class="t">${hl(r.title)}</span>${workCredit?'<small class="kp-recording-credit">'+esc(workCredit.label)+'</small>':""}${t.weeklyReference?'<small class="kp-recording-credit">上周 ' + esc(r.lastWeek??"—")+' · 在榜 ' + esc(r.weeks)+' 周 · 周观看量 ' + Number(r.views).toLocaleString()+'</small>':Number.isFinite(r.digitalIndex)?'<small class="kp-recording-credit">数字指数 ' + r.digitalIndex.toLocaleString("zh-CN",{minimumFractionDigits:2,maximumFractionDigits:2})+'</small>':""}<a class="a ar" data-ar="${esc(artistKey(r.artist))}" data-artist="${esc(r.artist)}">${hl(window.KPHomeArtists.display(r.artist))}</a></span>
      <span class="inb">在榜 ${ranksOf(r).filter(x=>x.rank).length}/${S.tabs.filter(x=>x.rows.length).length}</span>
      ${rk}<span class="md">${md}</span><span class="chev">›</span></div></div>`;
  }).join('') : `<div class="bempty">${(()=>{
      if(!bq) return esc(bsort==='new'?'本期无已核实新进或回榜；无可比数据时不作推定。':t.sub||'没有可显示的曲目');
      const q=_fold(bq);
      const other=S.tabs.map((t2,i)=>({t:t2,i,n:i===curBoard?0:t2.rows.filter(r=>rowScore(r,String(bq))>0).length})).filter(x=>x.n>0);
      const tip=other.length?`<div class="bxhint">其他榜有：${other.map(x=>`<a data-xb="${x.i}">${esc(x.t.name)} ${x.n}</a>`).join('、')}</div>`:'';
      return `本榜没有匹配「${esc(bq)}」的曲目，换个关键词试试${tip}`;
    })()}</div>`;
  const hit=document.getElementById('bhit');
  if(hit){ const tag=t.weeklyReference?"官方歌曲周榜 · ":stageTab(t)?'暂定实际 · 参考快照 · ':t.referenceOnly?(S.date>="2026-12-22"?(!t.rows.length?"待发布 · ":t.id==="melon"&&t.sub.includes("00:00 KST")?"零点参考 · ":"榜期待核参考 · "):t.id==="bugs"?"榜期待核参考 · ":t.id==="melon"&&t.sub.includes("00:00 KST")?"零点参考 · ":"19 日参考 · "):"";hit.title=t.referenceOnly?t.sub:"";hit.textContent=tag+(bq? `${rows.length} 命中${fuzzyHit?' · 模糊':''}` : `${Math.min(blimit,rows.length)} / ${t.rows.length}`); }
}
function switchBoard(i){
  i=(i+S.tabs.length)%S.tabs.length;
  bar.querySelectorAll('button').forEach((x,k)=>x.classList.toggle('on',k===i));
  renderBoard(i);
}
function findRow(k,boardId,rank){
  const hasSelection=typeof boardId==='string'&&boardId!==''&&String(rank??'')!=='';
  if(hasSelection){
    const t=S.tabs.find(x=>x.id===boardId);
    const r=t?.rows.find(x=>x.rank===Number(rank));
    return r&&nm(r.title)+'|'+nm(r.artist)===k?r:null;
  }
  for(const t of S.tabs){ const f=t.rows.find(x=>nm(x.title)+'|'+nm(x.artist)===k); if(f) return f; }
  return null;
}
function jumpToExactBoardRow(boardId,rank){
  const i=S.tabs.findIndex(t=>t.id===boardId), target=Number(rank);
  if(i<0||!S.tabs[i].rows.some(r=>r.rank===target))return false;
  const search=document.getElementById('bq2');
  if(search)search.value='';
  bq=''; bsort='rank'; fuzzyHit=false;
  blimit=boardDepths(S.tabs[i].rows.length).find(n=>n>=target)||S.tabs[i].rows.length;
  switchBoard(i);
  return true;
}

const bbox=document.getElementById('boardBox');
bbox.addEventListener('click',e=>{
  if(e.target.closest('.brow .t,.brow .a')) return;   // 交给详情面板的统一委托
  const row=e.target.closest('.brow'); if(!row) return;
  const t=row.querySelector('.t'); if(t) t.click();
});
bar.addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(b&&bar.contains(b))switchBoard(Number(b.dataset.i));});
document.querySelectorAll('[data-bn]').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('[data-bn]').forEach(x=>x.classList.remove('on'));
  b.classList.add('on'); blimit=+b.dataset.bn; renderBoard(curBoard);
}));
document.querySelectorAll('[data-bs]').forEach(c=>c.addEventListener('click',()=>{
  document.querySelectorAll('[data-bs]').forEach(x=>x.classList.remove('on'));
  c.classList.add('on'); bsort=c.dataset.bs; renderBoard(curBoard);
}));
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-xb]'); if(!a) return;
  const i=+a.dataset.xb; if(typeof switchBoard==='function'){ switchBoard(i); }
});
const bqi=document.getElementById('bq2');
if(bqi){const refreshQuery=()=>{bq=bqi.value.trim();renderBoard(curBoard);window.__dbHint?.(bqi.value,'bqNote');};bqi.addEventListener('input',e=>{if(!e.isComposing)refreshQuery();});bqi.addEventListener('compositionend',refreshQuery);}
function dice(){
  const bi=Math.floor(Math.random()*S.tabs.length); switchBoard(bi);
  const rows=rowsFor(bi).slice(0,20); if(!rows.length) return;
  const r=rows[Math.floor(Math.random()*rows.length)];
  requestAnimationFrame(()=>{
    const row=[...document.querySelectorAll('.brow')].find(x=>x.dataset.board===S.tabs[bi].id&&Number(x.dataset.rank)===r.rank);
    if(row){ row.scrollIntoView({block:'center'}); const t=row.querySelector('.t'); t&&t.click(); }
  });
}
const dbtn=document.getElementById('dice'); if(dbtn) dbtn.addEventListener('click',dice);
switchBoard(curBoard);

/* ===== Circle ===== */
document.getElementById('circBars').innerHTML = S.circle.map(r=>{
  const w = CIRC_MAX? Math.max(2, r.index/CIRC_MAX*100):0;
  return `<div class="cbar"><div class="lab"><em>${r.rank}</em><b>${sgLink(r.title,r.title,r.artist)} · ${arLink(r.artist)}</b>
    <span>${r.index?r.index.toLocaleString('en-US'):'—'}</span></div>
    <div class="track"><i style="width:${w}%"></i></div></div>`;
}).join('');
document.getElementById('circGl').innerHTML = S.circleGl.map(r=>{
  const w = S.glMax && typeof r.index==="number" && r.index>0 ? Math.max(2,r.index/S.glMax*100) : 0;
  return `<div class="cbar"><div class="lab"><em>${r.rank}</em><b>${sgLink(r.title,r.title,r.artist)} · ${arLink(r.artist)}</b>
    <span>${r.index?r.index.toLocaleString('en-US'):'—'}</span></div>
    <div class="track"><i style="width:${w}%;background:linear-gradient(90deg,#ff6ea8,#c39bff)"></i></div></div>`;
}).join('');

/* ===== YouTube 折线（数值标签） ===== */
function short(n){ if(Math.abs(n)>=1e8) return (n/1e8).toFixed(2)+'亿';
  if(Math.abs(n)>=1e4) return (n/1e4).toFixed(1)+'万'; return String(n); }
function fmt(n){ if(Math.abs(n)>=1e8) return (n/1e8).toFixed(2)+'亿';
  if(Math.abs(n)>=1e4) return (n/1e4).toFixed(1)+'万'; return String(n); }
function spark(vals,color){
  try{
  if(!Array.isArray(vals)||vals.length<2) return '';
  vals=vals.map(v=>{const n=+v;return isFinite(n)?n:0;});
  const w=260,h=66,pl=10,pr=10,pt=22,pb=5;
  const mn=Math.min(...vals), mx=Math.max(...vals), rng=(mx-mn)||1;
  const X=i=>pl+(w-pl-pr)*i/(vals.length-1||1);
  const Y=v=>pt+(h-pt-pb)*(1-(v-mn)/rng);
  const P=vals.map((v,i)=>[X(i),Y(v)]);
  const d='M'+P.map(p=>`${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L');
  const area=d+` L${P[P.length-1][0].toFixed(1)},${h} L${P[0][0].toFixed(1)},${h} Z`;
  const id='g'+Math.random().toString(36).slice(2,7);
  const peak=vals.indexOf(mx);
  const seen=new Set();
  const nearEnd=Math.abs(peak-(vals.length-1))<=2&&vals.length>3;
  const marks=(nearEnd?[[vals.length-1,'end']]:[[peak,'middle'],[vals.length-1,'end']]).filter(([i])=>{
      if(seen.has(i)) return false; seen.add(i); return true;
  }).map(([i,anc])=>{
    const p=P[i];
    const ty=Math.max(9,p[1]-6);
    return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.2" fill="${color}"/>
      <text x="${p[0].toFixed(1)}" y="${ty.toFixed(1)}" fill="#e2e6f2" font-size="8"
        text-anchor="${anc}" font-family="SF Mono,monospace">${short(vals[i])}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;margin-top:4px">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${color}" stop-opacity=".38"/>
      <stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
    <path d="${area}" fill="url(#${id})"/>
    <path d="${d}" fill="none" stroke="${color}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
    ${marks}</svg>`;
  }catch(e){ return ''; }
}
/* ===== 共用常量 ===== */
const LC=['#ff6ea8','#c39bff','#2ee6c0','#5b8cff','#ffc247','#ff8a5b'];
const ds=d=>String(d).slice(5);

/* ===== MV 总表（15 支合一，含真实日变化） ===== */
function mini(vals,color,idx){
  const W=86,H=24,P=2;
  const mx=Math.max(...vals), mn=Math.min(...vals), sp=(mx-mn)||1;
  const X=i=>P+(W-2*P)*(vals.length===1?.5:i/(vals.length-1));
  const Y=v=>H-P-(H-2*P)*((v-mn)/sp);
  const d='M'+vals.map((v,i)=>`${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' L');
  return `<svg class="mvmini"${idx==null?'':` data-i="${idx}"`} viewBox="0 0 ${W} ${H}"><path d="${d}" fill="none" stroke="${color}" stroke-width="1.6"
    stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(vals.length-1).toFixed(1)}" cy="${Y(vals[vals.length-1]).toFixed(1)}" r="2.2" fill="${color}"/></svg>`;
}
(function(){
  const box=document.getElementById('ytMaster'), rows=S.yt||[];
  if(!rows.length){box.innerHTML='<div class="footnote" style="padding:16px">暂无数据</div>';return;}
  const sign=v=>(v>0?'+':'')+v;
  const cls=v=>v>0?'up':v<0?'dn':'flat';
  const head=`<table class="mvtbl"><thead><tr>
    <th>#</th><th>MV</th><th style="text-align:right">${ds(rows[0].lastDate)} 播放</th>
    <th style="text-align:right">日变化</th><th style="text-align:right">Δ%</th>
    <th style="text-align:right">7 日</th><th style="text-align:right">窗口累计</th><th>走势</th>
  </tr></thead><tbody>`;
  const trs=rows.map((c,i)=>{
    const col=LC[i%LC.length];
    return `<tr data-mvid="${esc(artistKey(c.group))}" data-mvt="${esc(nm(c.title))}"><td class="pi">${i+1}</td>
      <td class="mt"><b>${sgLink(c.title,c.title,c.group)}</b><span>${arLink(c.group)} · ${c.vals.length} 天</span></td>
      <td class="num">${fmt(c.last)}</td>
      <td class="dd ${cls(c.d)}">${sign(c.d)>=0?'+':''}${fmt(c.d)}</td>
      <td class="dd ${cls(c.d)}">${c.pct>0?'+':''}${c.pct}%</td>
      <td class="dd ${c.d7==null?'flat':cls(c.d7)}">${c.d7==null?'—':(c.d7>0?'+':'')+c.d7+'%'}</td>
      <td class="num">${fmt(c.total)}</td>
      <td>${mini(c.vals,col,i)}</td></tr>`;
  }).join('');
  const cards=rows.map((c,i)=>`<div class="mvcard" data-mvid="${esc(artistKey(c.group))}" data-mvt="${esc(nm(c.title))}">
      <div class="h"><b>${i+1}. ${sgLink(c.title,c.title,c.group)}</b><em>${arLink(c.group)}</em></div>
      <div class="m">
        <div>${ds(c.lastDate)} 播放<b>${fmt(c.last)}</b></div>
        <div>日变化<b class="${cls(c.d)}">${c.d>=0?'+':''}${fmt(c.d)}</b></div>
        <div>Δ%<b class="${cls(c.d)}">${c.pct>0?'+':''}${c.pct}%</b></div>
      </div>
      <div class="m" style="margin-top:6px">
        <div>7 日<b class="${c.d7==null?'':cls(c.d7)}">${c.d7==null?'—':(c.d7>0?'+':'')+c.d7+'%'}</b></div>
        <div>累计<b>${fmt(c.total)}</b></div>
        <div>走势<b>${mini(c.vals,LC[i%LC.length],i)}</b></div>
      </div>
    </div>`).join('');
  box.innerHTML=head+trs+'</tbody></table><div class="mvcards">'+cards+'</div>';
})();

/* ===== 跨日变化 ===== */
(function(){
  const C=S.chg||{}, b=C.boards||[];
  const mel=b.find(x=>x.id==='melon'), rolling=S.snapshotComparison?.rollingObservation;
  const basis=mel?'Melon':rolling?'FLO 午夜观察':'Melon';
  const measure=mel||rolling||{};
  const kp=[
    {n:measure.up??'—',l:basis+' 上升',s:mel||rolling?'较 '+S.prevDate+' 前移':'未核实同口径数据',c:'up'},
    {n:measure.down??'—',l:basis+' 下降',s:mel||rolling?'较 '+S.prevDate+' 后退':'未核实同口径数据',c:'dn'},
    {n:measure.new??'—',l:basis+' 新进',s:mel||rolling?'上次快照不在 TOP100':'未核实同口径数据',c:'nw'},
    {n:measure.gone??measure.out??'—',l:basis+' 掉出',s:mel||rolling?'本次跌出 TOP100':'未核实同口径数据',c:'ot'}
  ];
  document.getElementById('chgKpi').innerHTML=kp.map(k=>
    `<div class="chgk ${k.c}"><div class="n">${k.n}</div><div class="l">${k.l}</div><div class="s">${k.s}</div></div>`).join('');
  document.getElementById('chgBoards').innerHTML=b.map(x=>`
    <div class="chgb"><div class="nm"><i style="background:${x.color}"></i>${x.name}</div>
      <div class="v">
        <div class="up">↑<b>${x.up}</b></div>
        <div class="dn">↓<b>${x.down}</b></div>
        <div class="nw">新<b>${x.new}</b></div>
        <div><span>掉</span><b>${x.gone}</b></div>
      </div></div>`).join('');
  const rows=(C.rows||[]);
  document.getElementById('chgRows').innerHTML = rows.length? rows.map((r,i)=>`
    <div class="chgrow">
      <span class="idx">${i+1}</span>
      <span class="tt">${sgLink(r.title,r.title,r.artist)}<em>${arLink(r.artist)}</em></span>
      <span class="rk">${r.prev}</span>
      <span class="rk">${r.cur}</span>
      <span class="dl ${r.d>0?'up':'dn'}">${r.d>0?'▲ +':'▼ '}${r.d>0?r.d:r.d}</span>
    </div>`).join('') : '<div class="footnote" style="padding:14px">'+(rolling?'FLO 相邻午夜滚动榜观察：'+rolling.up+'升、'+rolling.down+'降、'+rolling.same+'持平、'+rolling.new+'新进、'+rolling.out+'退出；非平台公布正式日榜升降。其他正式同日榜待核。':'同口径快照待核，无法计算变化。')+'</div>';
})();

/* ===== 玻璃动感滑杆 ===== */
(function(){
  const rg=document.getElementById('gintRange'), out=document.getElementById('gintVal');
  if(!rg) return;
  const apply=v=>{
    const k=(v/100).toFixed(2);
    document.documentElement.style.setProperty('--gint',k);
    out.textContent=v;
  };
  const saved=localStorage.getItem('kp_gint');
  if(saved!==null){rg.value=saved;}
  apply(+rg.value);
  rg.addEventListener('input',()=>{apply(+rg.value);localStorage.setItem('kp_gint',rg.value);});

  // 导航透明度：0=几乎全透明，100=不透明
  const nr=document.getElementById('navRange'), nv=document.getElementById('navVal');
  if(!nr) return;
  const applyNav=v=>{                                // v=不透明度 0-100：0 纯折射 / 50 雾化玻璃 / 100 实心
    const p=v/100;
    document.documentElement.style.setProperty('--navA',(p*0.215).toFixed(3));
    document.documentElement.style.setProperty('--navB',(0.08+p*0.13).toFixed(3));
    document.documentElement.style.setProperty('--navBlur',(p*11).toFixed(2)+'px');
    document.documentElement.style.setProperty('--navSat',(1.25+p*0.5).toFixed(2));
    document.documentElement.style.setProperty('--lkA',(0.055+p*0.16).toFixed(3));
    document.documentElement.style.setProperty('--navBright',(1+p*0.05).toFixed(3));
    document.documentElement.style.setProperty('--navO',p.toFixed(2));
    nv.textContent=v+'%';
  };
  const gf=document.getElementById('gfloat'), tg=document.getElementById('gtog');
  const ICO='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6.6" x2="17" y2="6.6"/><circle cx="7.4" cy="6.6" r="2.1"/><line x1="3" y1="13.4" x2="17" y2="13.4"/><circle cx="13" cy="13.4" r="2.1"/></svg>';
  if(gf&&tg){
    const _fs=localStorage.getItem('kp_gfold');
    let _user=false;
    if(_fs==='1'||(_fs===null&&innerWidth<=720)){ gf.classList.add('fold'); tg.innerHTML=ICO; }
    tg.addEventListener('click',e=>{ e.stopPropagation(); _user=true;
      const f=gf.classList.toggle('fold'); tg.innerHTML=f?ICO:'—';
      localStorage.setItem('kp_gfold',f?'1':'0'); });
    if(innerWidth<=720){ let _f=gf.classList.contains('fold');
      addEventListener('scroll',()=>{ if(_user) return; const y=scrollY;
        const want = y>520 || _f;
        if(want!==_f){ _f=want; gf.classList.toggle('fold',_f); tg.innerHTML=_f?ICO:'—'; } },{passive:true});
    }
  }
  const savedN=localStorage.getItem('kp_navO');
  if(savedN!==null) nr.value=savedN;
  applyNav(+nr.value);
  nr.addEventListener('input',()=>{applyNav(+nr.value);localStorage.setItem('kp_navO',nr.value);});
})();

/* ===== 播放量走势（真实日增） ===== */
const YK=S.ytKpi||{};
const MOB=window.innerWidth<720;
function fS(n){n=+n||0;const u=[[1e8,'亿'],[1e4,'万']];for(const [b,s] of u){if(n>=b){const x=n/b;return (x>=10?x.toFixed(0):x.toFixed(1).replace(/\.0$/,''))+s;}}return String(n);}
function fN(n){n=+n||0;return n>=1e8?(n/1e8).toFixed(2)+'亿':n>=1e4?(n/1e4).toFixed(1)+'万':String(n);}

document.getElementById('ytKpiBox').innerHTML=[
 {n:fN(YK.total),l:'累计总播放',s:(YK.days||0)+' 天 · 15 支 MV'},
 {n:fN(YK.avg),l:'日均播放',s:'窗口内平均'},
 {n:fN(YK.peak),l:'单日峰值',s:ds(YK.peakDay||'')+' 当日'},
 {n:(YK.days||0)+' 天',l:'统计窗口',s:'逐日差分 · 非估算'}
].map(k=>`<div class="ytk glass"><div class="n">${k.n}</div><div class="l">${k.l}</div><div class="s">${k.s}</div></div>`).join('');

/* --- 每日总播放量 --- */
(function(){
  const box=document.getElementById('ytTotalChart');
  const v=S.ytTotal||[], d=S.ytDays||[];
  if(!v.length){box.innerHTML='<div class="footnote">暂无播放数据</div>';return;}
  function render(){
  const CW=Math.max(300,Math.round(box.clientWidth||900));
  const tight=CW<520;
  const W=CW,H=Math.round(Math.min(270,Math.max(190,CW*0.26))),PL=tight?56:70,PR=tight?52:74,PT=30,PB=tight?32:38;
  const mx=Math.max(...v), lo=Math.min(...v)*0.92, hi=mx*1.06;
  const X=i=>PL+(W-PL-PR)*(v.length===1?.5:i/(v.length-1));
  const Y=x=>PT+(H-PT-PB)*(1-(x-lo)/(hi-lo));
  const pts=v.map((y,i)=>[X(i),Y(y)]);
  const line='M'+pts.map(q=>`${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' L');
  const area=line+`L${pts[pts.length-1][0].toFixed(1)},${H-PB} L${pts[0][0].toFixed(1)},${H-PB} Z`;
  const ticks=[0,.5,1].map(t=>lo+(hi-lo)*t);
  const grid=ticks.map(t=>`<line x1="${PL}" x2="${W-PR}" y1="${Y(t)}" y2="${Y(t)}" stroke="rgba(255,255,255,.08)" stroke-dasharray="3 5"/>
    <text x="${PL-9}" y="${Y(t)+4}" class="axl" font-size="${MOB?12:13}" text-anchor="end" font-family="SF Mono,monospace">${fN(Math.round(t))}</text>`).join('');
  const step=MOB?4:2;
  const xl=d.map((dd,i)=>i%step===0?`<text x="${X(i)}" y="${H-7}" class="xlb" font-size="${MOB?11:12}" text-anchor="middle" font-family="SF Mono,monospace">${ds(dd)}</text>`:'').join('');
  const peak=v.indexOf(mx), last=v.length-1;
  const near=Math.abs(pts[peak][1]-pts[last][1])<34;
  const labs=(peak===last?[[peak,'end',-10]]:[[peak,'middle',-10],[last,'end',near?28:-10]]).map(([i,anc,dy])=>{
    const q=pts[i];
    return `<text x="${q[0].toFixed(1)}" y="${(q[1]+dy).toFixed(1)}" class="plb" font-size="${MOB?12.5:14}" font-weight="700"
      text-anchor="${anc}" font-family="SF Mono,monospace">${fN(v[i])}</text>`;
  }).join('');
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" id="tsvg">
    <defs><linearGradient id="tg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ff6ea8" stop-opacity=".42"/><stop offset="1" stop-color="#ff6ea8" stop-opacity="0"/>
    </linearGradient></defs>
    ${grid}${xl}
    <path d="${area}" fill="url(#tg)"/>
    <path d="${line}" fill="none" stroke="#ff8fb8" stroke-width="${MOB?2.2:2.4}" stroke-linecap="round" stroke-linejoin="round"/>
    ${pts.map((q,i)=>`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${i===last?3.6:2.2}" class="cd" stroke="#ff8fb8" stroke-width="1.6"/>`).join('')}
    ${labs}
    <line id="tCross" x1="0" x2="0" y1="${PT}" y2="${H-PB}" stroke="rgba(255,255,255,.4)" stroke-dasharray="3 4" opacity="0"/>
    <circle id="tDot" r="4.5" fill="#fff" opacity="0"/>
    <rect id="tHit" x="${PL}" y="${PT}" width="${W-PL-PR}" height="${H-PT-PB}" fill="transparent" style="cursor:crosshair"/>
  </svg>`;
  const tip=document.createElement('div');tip.className='tip';box.appendChild(tip);
  const svg=box.querySelector('#tsvg'),hit=box.querySelector('#tHit'),
        cross=box.querySelector('#tCross'),dot=box.querySelector('#tDot');
  hit.addEventListener('pointermove',e=>{
    const r=svg.getBoundingClientRect();
    const vx=(e.clientX-r.left)/r.width*W;
    let i=Math.round((vx-PL)/((W-PL-PR)/Math.max(1,v.length-1)));
    i=Math.max(0,Math.min(v.length-1,i));
    const x=X(i),y=Y(v[i]);
    cross.setAttribute('x1',x);cross.setAttribute('x2',x);cross.setAttribute('opacity','1');
    dot.setAttribute('cx',x);dot.setAttribute('cy',y);dot.setAttribute('opacity','1');
    tip.style.left=(x/W*100)+'%';tip.style.top=(y/H*100)+'%';tip.style.opacity='1';
    tip.innerHTML=`<i>${d[i]}</i><br><b>${fN(v[i])}</b> 次`;
  });
  hit.addEventListener('pointerleave',()=>{
    tip.style.opacity='0';cross.setAttribute('opacity','0');dot.setAttribute('opacity','0');
  });
  }
  render();
  addEventListener('resize',()=>{clearTimeout(window.__yr1);window.__yr1=setTimeout(render,180)},{passive:true});
})();

/* --- Top6 单曲多线（线性/对数自适应） --- */
function niceStep(raw){const p=Math.pow(10,Math.floor(Math.log10(raw))),n=raw/p;
  return (n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*p;}
(function(){
  const box=document.getElementById('ytLinesChart'), lines=S.ytLines||[];
  if(!lines.length){box.innerHTML='<div class="footnote">暂无数据</div>';return;}
  const d0=S.ytDays||[];
  function render(){
  const CW=Math.max(300,Math.round(box.clientWidth||900)), tight=CW<520;
  const W=CW,H=Math.round(Math.min(300,Math.max(200,CW*0.29))),PL=tight?48:58,PR=tight?60:92,PT=24,PB=tight?32:38;
  const mx=Math.max(...lines.flatMap(l=>l.vals.filter(x=>x!=null)));
  const mn=Math.min(...lines.flatMap(l=>l.vals.filter(x=>x!=null)));
  const LIN = mx/Math.max(1,mn) < 2.6;              // 量级接近时用线性轴，读数更直观
  const L0=Math.log10(Math.max(1,mn*0.55)), L1=Math.log10(mx*1.45);
  const Y0=Math.max(0, mn*0.82), Y1=mx*1.06;
  const X=i=>PL+(W-PL-PR)*(d0.length===1?.5:i/(d0.length-1));
  const Y=x=> LIN
    ? PT+(H-PT-PB)*(1-(x-Y0)/((Y1-Y0)||1))
    : PT+(H-PT-PB)*(1-(Math.log10(Math.max(x,1))-L0)/((L1-L0)||1));
  let tk=[];
  if(LIN){ const st=niceStep((Y1-Y0)/4); for(let v=Math.ceil(Y0/st)*st; v<=Y1; v+=st) tk.push(v); }
  else { const e0=Math.floor(L0), e1=Math.ceil(L1);
    for(let e=e0;e<=e1;e++){ [1,3].forEach(k=>{const v=k*Math.pow(10,e);
      if(Math.log10(v)>L0+0.02&&Math.log10(v)<L1-0.02) tk.push(v);}); } }
  const grid=tk.map(v=>{const y=Y(v);return `<line x1="${PL}" x2="${W-PR}" y1="${y}" y2="${y}" stroke="rgba(255,255,255,.07)" stroke-dasharray="3 5"/>
    <text x="${PL-9}" y="${y+4}" class="axl" font-size="${MOB?12:14}" text-anchor="end" font-family="SF Mono,monospace">${fS(v)}</text>`}).join('');
  const step=MOB?4:3;
  const xl=d0.map((dd,i)=>i%step===0?`<text x="${X(i)}" y="${H-7}" class="xlb" font-size="${MOB?11:11.5}" text-anchor="middle" font-family="SF Mono,monospace">${ds(dd)}</text>`:'').join('');
  let paths=''; const endLbl=[];
  lines.forEach((l,k)=>{
    const col=LC[k%LC.length];
    const segs=[];let cur=[];
    l.vals.forEach((y,i)=>{ if(y==null){ if(cur.length>1)segs.push(cur); cur=[]; } else cur.push([X(i),Y(y)]); });
    if(cur.length>1) segs.push(cur);
    segs.forEach(sg=>{paths+=`<path d="M${sg.map(q=>`${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' L')}" fill="none"
      stroke="${col}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`;});
    const pts=l.vals.map((y,i)=>[X(i),Y(y??0)]).filter((q,ii)=>l.vals[ii]!=null);
    if(!pts.length) return;
    const lp=pts[pts.length-1];
    paths+=`<circle cx="${lp[0].toFixed(1)}" cy="${lp[1].toFixed(1)}" r="3" fill="${col}" stroke="#0b0d14" stroke-width="1.3"/>`;
    endLbl.push({x:lp[0],y:lp[1],col,v:l.vals[l.vals.length-1],k});
  });
  endLbl.sort((a,b)=>a.y-b.y);
  for(let i=1;i<endLbl.length;i++) if(endLbl[i].y-endLbl[i-1].y<19) endLbl[i].y=endLbl[i-1].y+19;
  const lbOver=endLbl.length?endLbl[endLbl.length-1].y-(H-PB-2):0;
  if(lbOver>0) endLbl.forEach(e=>e.y-=lbOver);
  endLbl.forEach(e=>{e.y=Math.max(PT+8,Math.min(H-PB-2,e.y));});
  const lbls=endLbl.map(e=>`<text x="${(e.x+7).toFixed(1)}" y="${(e.y+4).toFixed(1)}" fill="${e.col}" font-size="${MOB?10:11}"
    font-weight="700" font-family="SF Mono,monospace">${fS(e.v)}</text>`).join('');
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" style="overflow:hidden">${grid}${xl}${paths}${lbls}</svg>`;
  document.getElementById('ytLegend').innerHTML=lines.map((l,k)=>
    `<span><i style="background:${LC[k%LC.length]}"></i>${esc(l.name.slice(0,16))}</span>`).join('');
  const sumAt=f=>lines.reduce((a,l)=>a+(l.vals[Math.min(l.vals.length-1,f(l.vals.length))]||0),0);
  const last=sumAt(n=>n-1), prev=sumAt(n=>n-8);
  const chg=prev?(last-prev)/prev*100:0;
  document.getElementById('ytLineStats').innerHTML=
    `<div><b>${fS(last)}</b>6 支合计 · 最新日</div>`+
    `<div><b>${fS(Math.round(last/lines.length))}</b>单支日均</div>`+
    `<div><b class="${chg>=0?'up':'dn'}">${chg>=0?'+':''}${chg.toFixed(1)}%</b>较 7 日前</div>`;
  }
  render();
  addEventListener('resize',()=>{clearTimeout(window.__yr2);window.__yr2=setTimeout(render,180)},{passive:true});
})();

/* --- 累计 Top10 条形 --- */
(function(){
  const box=document.getElementById('ytBarsBox'), rows=S.ytBars||[];
  if(!rows.length){box.innerHTML='<div class="footnote">暂无数据</div>';return;}
  const mx=Math.max(...rows.map(r=>r.total));
  box.innerHTML=rows.map((r,i)=>{
    const w=Math.max(3,r.total/mx*100);
    const col=i<3?['#ffc247','#cfd4e4','#ff9d7a'][i]:'#8b93ad';
    return `<div class="bitem"><div class="bt"><span>${i+1}. ${esc(r.title)}</span>
      <b>${fN(r.total)}</b></div><div class="btrack"><i style="width:${w}%;background:linear-gradient(90deg,${col},rgba(255,255,255,.30))"></i></div></div>`;
  }).join('');
})();

/* --- 团体占比环图 --- */
(function(){
  const box=document.getElementById('ytDonut'), lg=document.getElementById('ytDLg'), rows=S.ytDonut||[];
  if(!rows.length){box.innerHTML='<div class="footnote">暂无数据</div>';return;}
  const total=rows.reduce((a,b)=>a+b.v,0), R=52, C=2*Math.PI*R;
  let off=0, arcs='';
  rows.forEach((r,i)=>{
    const len=C*(r.v/total);
    arcs+=`<circle cx="66" cy="66" r="${R}" fill="none" stroke="${LC[i%LC.length]}" stroke-width="17"
      stroke-dasharray="${len.toFixed(2)} ${(C-len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}"
      transform="rotate(-90 66 66)" opacity=".92"/>`;
    off+=len;
  });
  box.innerHTML=`<svg viewBox="0 0 132 132">${arcs}
    <text x="66" y="62" text-anchor="middle" fill="var(--tx)" font-size="13" font-weight="700" font-family="SF Mono,monospace">${fN(total)}</text>
    <text x="66" y="78" text-anchor="middle" class="axl2" font-size="8.5" font-family="SF Mono,monospace">TOTAL VIEWS</text></svg>`;
  lg.innerHTML=rows.map((r,i)=>`<div class="r"><i style="background:${LC[i%LC.length]}"></i>
    <span>${arLink(r.k)}</span><b>${(r.v/total*100).toFixed(1)}%</b></div>`).join('');
})();

/* --- Spotify 韩国累计播放 --- */
(function(){
  const box=document.getElementById('spBox'), rows=S.spBars||[];
  if(!rows.length){box.innerHTML='<div class="footnote">暂无数据</div>';return;}
  const mx=Math.max(...rows.map(r=>r.v));
  box.innerHTML=rows.map(r=>{
    const w=Math.max(3,r.v/mx*100);
    return `<div class="bitem"><div class="bt"><span>${sgLink(r.title,r.title,r.artist)} · ${arLink(r.artist)}</span>
      <b>${fN(r.v)}</b></div><div class="btrack"><i style="width:${w}%;background:linear-gradient(90deg,#1ed760,rgba(30,215,96,.22))"></i></div></div>`;
  }).join('');
})();


/* --- 音源趋势：单团多日轨迹（折线 + 内嵌数值标签） --- */
(function(){
  function artistChoices(rows){
    const groups=new Map(), out=[];
    const fill=(a,b)=>Array.from({length:Math.max(a?.length||0,b?.length||0)},(_,i)=>a?.[i]??b?.[i]??null);
    for(const row of rows){
      const name=window.KPHomeArtists.known(row.n);
      if(!name){out.push(row);continue;}
      if(!groups.has(name)){
        const rec={...row,n:name};groups.set(name,rec);out.push(rec);continue;
      }
      const rec=groups.get(name);
      rec.c=fill(rec.c,row.c);
      rec.p=Array.from({length:Math.max(rec.p?.length||0,row.p?.length||0)},(_,i)=>fill(rec.p?.[i],row.p?.[i]));
    }
    return out;
  }
  const box=document.getElementById('trendChart');
  if(!box) return;
  const note=document.getElementById('trendNote'), bar=document.getElementById('trBar'),
        modeBox=document.getElementById('trMode'), dayBox=document.getElementById('trDays'),
        sub=document.getElementById('trSub');
  const t=S.trend||{dates:[],boards:[],arts:[]};
  const dates=t.dates||[], B=t.boards||[];
  const KP=a=>!(window.isNonK&&window.isNonK(a.n));
  const arts=artistChoices((t.arts||[]).filter(KP));
  if(!dates.length||!arts.length){
    box.innerHTML='<div class="footnote">暂无多日快照，每日 23:10 归档后累积</div>';
    if(modeBox) modeBox.innerHTML=''; if(dayBox) dayBox.innerHTML=''; return;
  }
  const shortB=n=>n.replace('Apple Music KR','Apple KR').replace('Spotify KR','Spotify').replace('Spotify Global','Spotify GL');
  let cur=arts[0].n, mode='c';
  const chipN=6;
  const choices=arts.map(row=>({row,display:row.n})), top=choices.slice(0,chipN);
  bar.innerHTML=top.map(({row:a,display})=>`<button class="chip${a.n===cur?' on':''}" data-nm="${esc(a.n)}">${esc(display)}</button>`).join('')
    +`<select class="gsel" id="trSel"><option value="">全部艺人…</option>${choices.map(({row:a,display})=>`<option value="${esc(a.n)}">${esc(display)}</option>`).join('')}</select>`;
  modeBox.innerHTML=[{id:'c',name:'综合分',color:'#c39bff'}].concat(B.map(x=>({id:x.id,name:shortB(x.name),color:x.color})))
    .map(m=>`<button data-md="${m.id}" class="${m.id==='c'?'on':''}"><i style="background:${m.color}"></i>${esc(m.name)}</button>`).join('');

  const get=(a,md)=> md==='c' ? a.c : (a.p[B.findIndex(x=>x.id===md)]||[]);
  const mdColor=md=> md==='c' ? '#c39bff' : (B.find(x=>x.id===md)||{}).color||'#c39bff';
  const mdName=md=> md==='c' ? '综合分' : shortB((B.find(x=>x.id===md)||{}).name||'');

  function draw(){
    const a=arts.find(x=>x.n===cur)||arts[0];
    const display=window.KPHomeArtists.display(a.n);
    const raw=get(a,mode)||[], vals=dates.map((_,i)=>raw[i]??null), isC=(mode==='c');
    const W=Math.max(240,box.clientWidth||460), tight=W<640;
    const H=Math.round(Math.min(305,Math.max(225,W*.34))), PL=tight?38:52, PR=tight?20:26, PT=tight?34:44, PB=tight?33:40;
    const pts=vals.map((v,i)=>({i,v,x:PL+(W-PL-PR)*i/(dates.length-1)}));
    const got=pts.filter(p=>p.v!=null).map(p=>p.v);
    let lo=isC?Math.max(0,Math.min(...got)*0.9-1):Math.max(1,Math.min(...got)-1.5);
    let hi=isC?Math.min(101,Math.max(...got)*1.1+1):Math.min(101,Math.max(...got)+2.5);
    if(hi-lo<(isC?3:2.5)) hi=lo+(isC?3:2.5);
    const sy=v=> isC ? PT+(H-PT-PB)*Math.min(1,(v-lo)/(hi-lo))
                     : PT+(H-PT-PB)*Math.min(1,(Math.sqrt(v)-1)/(Math.sqrt(hi)-1));
    pts.forEach(p=>p.y=p.v==null?null:sy(p.v));
    const ticks=[0,.33,.66,1].map(f=>lo+(hi-lo)*f).map(v=>isC?Math.round(v*10)/10:Math.round(v));
    const grid=ticks.map(v=>`<line x1="${PL}" x2="${W-PR}" y1="${sy(v)}" y2="${sy(v)}" stroke="rgba(255,255,255,.075)" stroke-dasharray="3 5"/>
      <text x="${PL-8}" y="${sy(v)+3.5}" font-size="${MOB?10:10.6}" text-anchor="end" fill="var(--tx4)" font-family="SF Mono,monospace">${isC?v.toFixed(1):'#'+v}</text>`).join('');
    const step=Math.max(1,Math.ceil(dates.length/Math.max(3,Math.floor((W-PL-PR)/46))));
    const xl=dates.map((d,i)=>i%step===0?`<text x="${pts[i].x}" y="${H-8}" font-size="${MOB?10:10.6}" text-anchor="middle" fill="var(--tx4)" font-family="SF Mono,monospace">${d.slice(5)}</text>`:'').join('');

    let segs=[],seg=[];
    pts.forEach(p=>{ if(p.y!=null){seg.push(p)} else {if(seg.length)segs.push(seg); seg=[];} });
    if(seg.length) segs.push(seg);
    const col=mdColor(mode);
    const paths=segs.map(g=>`<path d="M${g.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L')}" fill="none" stroke="${col}"
        stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" class="trdraw"/>`).join('');
    const big=segs.slice().sort((x,y)=>y.length-x.length)[0];
    const flat=new Set(got).size<=1;
    const area=(!flat&&big&&big.length>1)?`<path d="M${big.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L')}
      L${big[big.length-1].x.toFixed(1)},${H-PB} L${big[0].x.toFixed(1)},${H-PB} Z" fill="url(#trArea)" class="trarea"/>`:'';
    const dots=pts.map(p=>{
      if(p.y==null) return `<text x="${p.x}" y="${H-PB-8}" fill="#3f4457" font-size="11" text-anchor="middle">—</text>`;
      return `<g class="trpt"><circle cx="${p.x}" cy="${p.y}" r="9" fill="rgba(255,255,255,.06)"/>
        <circle cx="${p.x}" cy="${p.y}" r="3.7" fill="${col}" stroke="#fff" stroke-width="1.2"/>
        <text x="${p.x}" y="${p.y<PT+22?p.y+19:Math.max(12,p.y-11)}" fill="var(--tx)" font-size="${MOB?11:12}" font-weight="700"
          text-anchor="middle" font-family="SF Mono,monospace">${isC?p.v.toFixed(1):p.v}</text></g>`;
    }).join('');
    box.innerHTML=`<svg viewBox="0 0 ${W} ${H}">
      <defs><linearGradient id="trArea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${col}" stop-opacity=".34"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>
      ${grid}${area}${paths}${dots}${xl}</svg>`;
    box.querySelectorAll('.trdraw').forEach(p=>{
      const L=p.getTotalLength();
      p.animate([{strokeDasharray:L,strokeDashoffset:L},{strokeDasharray:L,strokeDashoffset:0}],
        {duration:950,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'});
    });
    box.querySelectorAll('.trpt').forEach((g,i)=>{
      g.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],
        {duration:380,delay:120+i*52,easing:'ease-out',fill:'backwards'});
    });
    const ar=box.querySelector('.trarea');
    if(ar) ar.animate([{opacity:0},{opacity:.95}],{duration:700,delay:150,easing:'ease-out',fill:'backwards'});

    // 数据卡：每日值 + 当日最好榜位
    dayBox.innerHTML=dates.map((d,i)=>{
      const v=vals[i];
      const best=B.map((b,bi)=>({n:shortB(b.name),r:(a.p[bi]||[])[i]})).filter(x=>x.r).sort((x,y)=>x.r-y.r)[0];
      return v==null?`<div class="dcell miss"><span>${d.slice(5)}</span><b>—</b><u>未核实数据</u></div>`
        :`<div class="dcell"><span>${d.slice(5)}</span><b>${isC?v.toFixed(1):'#'+v}</b><u>${best?best.n+' #'+best.r:'—'}</u></div>`;
    }).join('');

    let inspect=document.getElementById('kp-trend-exact');
    if(!inspect){
      inspect=document.createElement('details');
      inspect.id='kp-trend-exact';inspect.style.marginBlock='12px';
      dayBox.before(inspect);
    }
    inspect.innerHTML='<summary style="cursor:pointer;padding:8px 0">查看逐日分数与平台榜位</summary>'
      +'<div style="overflow-x:auto"><table><caption>'+esc(a.n)+' · 按归档日和平台显示，无插值</caption>'
      +'<thead><tr><th scope="col">日期</th><th scope="col">综合分</th>'
      +B.map(b=>'<th scope="col">'+esc(b.name)+'</th>').join('')
      +'</tr></thead><tbody>'+dates.map((d,j)=>
        '<tr><th scope="row">'+esc(d)+'</th><td>'+esc(a.c?.[j]==null?'—':Number(a.c[j]).toFixed(1))+'</td>'
        +B.map((_,i)=>'<td>'+esc(a.p?.[i]?.[j]==null?'未核实数据':'#'+a.p[i][j])+'</td>').join('')+'</tr>'
      ).join('')+'</tbody></table></div>';

    // 变化摘要
    const first=vals.find(x=>x!=null), last=[...vals].reverse().find(x=>x!=null);
    let delta='';
    if(first!=null&&last!=null&&dates.length>1){
      const dv=+(first-last).toFixed(1);
      delta = dv>0?`<span style="color:#2ee6c0">↑${dv} 位</span>`:dv<0?`<span style="color:#ff6ea8">↓${Math.abs(dv)} 位</span>`:`<span style="color:var(--tx4)">持平</span>`;
    }
    sub.innerHTML=`${esc(String(a.n).split('(')[0].trim())} · ${mdName(mode)} · ${dates.length} 天 ${delta}`;
    note.textContent = isC
      ? `综合分 = 当日七榜位次均值（未上榜按 101 计），数值越小越强；点标注即当日综合分。`
      : `${mdName(mode)} 榜内位次，1 为榜首；空档表示当日未进该榜前 100。折线仅在连续在榜日相连。`;
  }

  function go(nm,md,anim){
    cur=nm; if(md) mode=md;
    bar.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c.dataset.nm===cur));
    modeBox.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.md===mode));
    draw();
    if(anim) box.animate([{opacity:.3,transform:'translateY(7px)'},{opacity:1,transform:'none'}],
      {duration:420,easing:'cubic-bezier(.2,.8,.2,1)'});
  }
  window.__trend=(nm,md)=>go(nm||cur,md,null);
  bar.addEventListener('click',e=>{const c=e.target.closest('.chip[data-nm]'); if(c) go(c.dataset.nm,null,true);});
  const sel=document.getElementById('trSel');
  if(sel) sel.addEventListener('change',e=>{ if(e.target.value) go(e.target.value,null,true); });
  modeBox.addEventListener('click',e=>{const b=e.target.closest('button[data-md]'); if(b) go(cur,b.dataset.md,true);});
  draw();
  if(typeof ResizeObserver==='function') {
      let chartWidth=box.clientWidth;
      new ResizeObserver(()=>{
        const next=box.clientWidth;
        if(next&&next!==chartWidth){chartWidth=next;draw();}
      }).observe(box);
    }
})();

/* ===== 状态 ===== */
document.getElementById('stBox').innerHTML = S.status.map(s=>`
  <div class="strow"><span class="led ${s.ok?'on':'off'}"></span>
    <span class="p">${s.platform}</span>
    <span class="c">${s.ok?esc(s.chain||'-'):'采集失败'}</span>
    <span class="r">${s.rows} 行</span></div>`).join('');
document.getElementById('okCnt').textContent = `${S.status.filter(s=>s.ok).length}/${S.status.length} 成功`;

