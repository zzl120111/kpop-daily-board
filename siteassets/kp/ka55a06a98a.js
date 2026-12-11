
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
const S = {"date": "2026-10-10", "built": "2026-12-11 21:06", "matrix": [], "tabs": [{"id": "melon", "name": "Melon", "sub": "TOP100 日榜", "color": "#00cd3c", "rows": []}, {"id": "genie", "name": "Genie", "sub": "实时榜", "color": "#2d6cff", "rows": []}, {"id": "bugs", "name": "Bugs", "sub": "实时榜", "color": "#ff5a1f", "rows": []}, {"id": "flo", "name": "FLO", "sub": "实时榜", "color": "#5b3fd6", "rows": []}, {"id": "vibe", "name": "VIBE", "sub": "实时榜", "color": "#ff2d55", "rows": []}, {"id": "spotify_kr", "name": "Spotify KR", "sub": "每日榜", "color": "#1db954", "rows": []}, {"id": "apple_kr", "name": "Apple Music KR", "sub": "Top100", "color": "#fa2d48", "rows": []}], "circle": [], "circleGl": [], "glMax": 1, "yt": [], "status": [], "ones": {}, "ytDays": [], "ytTotal": [], "ytLines": [], "ytBars": [], "ytDonut": [], "ytKpi": {"total": 0, "avg": 0, "peak": 0, "peakDay": "", "days": 0}, "spBars": [], "trend": {"dates": [], "series": []}, "prevDate": "", "chg": {"boards": [], "rows": [], "date": ""}, "ytTop": {"pool": 0, "source": "", "candidates": 0}, "arch": [{"d": "2026-12-10", "cur": false, "url": "https://zzl120111.github.io/kpop-daily-board/daily/2026-12-10.html"}, {"d": "2026-12-09", "cur": false, "url": "https://zzl120111.github.io/kpop-daily-board/daily/2026-12-09.html"}, {"d": "2026-12-08", "cur": false, "url": "https://zzl120111.github.io/kpop-daily-board/daily/2026-12-08.html"}]};
const KPI = [];
const CIRC_MAX = 1;
const CH = S.tabs.map(t=>({id:t.id,name:t.name,color:t.color}));
/* ==== 署名纠错：同一企划下的子团 / 合作曲归属（人工核对，勿删） ==== */
const ARTFIX={'neon':'A2O LITE','superstar':'A2O SOUL'};
const _kfix=s=>String(s||'').toLowerCase().replace(/\([^)]*\)/g,' ').replace(/[^0-9a-z\uac00-\ud7a3]/g,'');
S.tabs.forEach(t=>(t.rows||[]).forEach(r=>{const fx=ARTFIX[_kfix(r.title)];if(fx&&/a2o/i.test(r.artist||''))r.artist=fx;}));
S.tabs.forEach(t=>(t.rows||[]).forEach(r=>{r.artist=canonArtist(r.artist);}));
const PAL = ['#ff6ea8','#8b5cff','#2ee6c0','#ffc247','#5b8cff','#ff9f5a','#c1a8ff'];
const esc = s => String(s ?? '').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const arLink = (n,cls) => `<span class="alink ${cls||''}" data-artist="${esc(n)}" title="查看艺人介绍页">${esc(n)}</span>`;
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
  const _skey=s=>String(s||'').toLowerCase().replace(/\(.*?\)/g,' ').replace(/[^0-9a-z\uac00-\ud7a3]+/g,'');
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
  const _sub=(q,t)=>{ if(!q||!t) return false; let i=0; for(const c of t){ if(c===q[i]){ i++; if(i===q.length) return true; } } return false; };
  const _ALC=new Map();
  function songAliases(t){
    const k=_fold(String(t||'').replace(/[（(][^)）]*[)）]/g,''));
    if(_ALC.has(k)) return _ALC.get(k);
    const out=[String(t||''), String(t||'').replace(/[（(][^)）]*[)）]/g,'')];
    if(SONG_AL[k]) out.push(...SONG_AL[k]);
    _ALC.set(k,out); return out;
  }
  /* 单条字符串打分：3=连续命中 2=跳字模糊 */
  function _s1(alias,q){
    const f=_fold(alias);
    if(!f) return 0;
    if(f.includes(q)) return 3;
    if(q.length>=3 && _sub(q,f)) return 2;
    return 0;
  }
  /* 一组别名打分 */
  function _scr(aliases,q){
    if(!q) return 0; let best=0;
    const toks=String(q).split(/\s+/).filter(Boolean);
    for(const a of aliases){ const s=_s1(a,q); if(s>best) best=s; if(best===3) return 3; }
    if(toks.length>1 && toks.every(t=>aliases.some(a=>_fold(a).includes(_fold(t))))) return 2.5;
    return best;
  }
  function artistAliases(name){ return String(aliasBlob(name)).split(' ').concat([name, cleanArtist(name)]); }
  function rowScore(r,qRaw){
    const s1=_scr(songAliases(r.title),qRaw), s2=_scr(artistAliases(r.artist),qRaw);
    return Math.max(s1,s2);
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
    <div class="tt">${sgLink(k.title,k.title,k.artist)}</div>
    <div class="ar">${arLink(k.artist)}</div>
    <div class="big">1</div>
    <div class="kgo">查看榜单 →</div>
  </div>`).join('');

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
const topArtists = S.matrix.slice(0,12).map(m=>m.name);
const map = new Map(S.matrix.map(m=>[m.name,m]));
let cur = topArtists[0];
document.getElementById('focusBar').innerHTML =
  topArtists.map(n=>`<button class="chip${n===cur?' on':''}" data-nm="${esc(n)}">${esc(n.split('(')[0].trim())}</button>`).join('') +
  `<select class="gsel" id="allSel"><option value="">全部艺人…</option>${S.matrix.map(m=>`<option value="${esc(m.name)}">${esc(m.name)}</option>`).join('')}</select>`;

function drawFocus(name){
  const a = map.get(name); if(!a) return;
  cur = name;
  document.querySelectorAll('#focusBar .chip').forEach(c=>c.classList.toggle('on', c.dataset.nm===name));
  document.getElementById('fName').innerHTML = arLink(a.name);
  document.getElementById('fAvg').textContent = a.avg.toFixed(1);
  const best = Math.min(...Object.values(a.ranks));
  document.getElementById('fMeta').textContent = `${a.n}/7 榜在榜 · 最高 #${best}`;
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
  const miss = pts.filter(p=>!p.rk).map(p=>p.c.name);
  document.getElementById('fNote').textContent =
    `位次取该艺人在各榜的最高位曲目${miss.length?`；${miss.join('、')} 未进前 100，折线在此断开`:''}。折线仅反映当日位次，趋势需连续多日数据累积。`;

  document.getElementById('fList').innerHTML = CH.map(c=>{
    const rk = a.ranks[c.id], tt = a.titles[c.id];
    const pct = rk? Math.max(4, Math.min(100, 100-(rk-1)*1.05)) : 0;
    const sn = c.name.replace('Apple Music KR','Apple KR').replace('Spotify KR','Spotify');
    return `<div class="frow"><i>${sn}</i>
      <span class="tt">${rk?esc(tt):'未进前 100'}</span>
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
  `<th>艺人 / 最高位曲目</th>` + CH.map(c=>`<th style="color:${c.color}">${c.name}</th>`).join('') + `<th>综合分</th>`;
let limit = 20;
function hexA(hex,a){const n=parseInt(hex.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a.toFixed(2)})`}
function heat(color,rank){ if(!rank) return 'transparent';
  return hexA(color, Math.max(.07, Math.min(.5, 1-(rank-1)/40))); }
function renderMatrix(){
  const q = document.getElementById('q').value.trim().toLowerCase();
  const rows = S.matrix.filter(r=>!q || _scr(artistAliases(r.name),q)>0 || Object.values(r.titles).some(t=>_scr(songAliases(t),q)>0)).slice(0,limit);
  document.getElementById('mbody').innerHTML = rows.map((r,i)=>{
    const cells = CH.map(c=>{
      const rk=r.ranks[c.id], tt=r.titles[c.id];
      if(!rk) return `<td><span class="na">—</span></td>`;
      return `<td style="background:${heat(c.color,rk)}"><span class="cell">
        <span class="rk" style="color:${rk<=10?c.color:'var(--tx2)'}">${rk}</span>
        <span class="st">${sgLink(tt,tt,r.name)}</span></span></td>`;
    }).join('');
    const pct = Math.max(4, Math.min(100, 100-(r.avg-1)*3.2));
    return `<tr><td><div class="an"><span class="pos">${i+1}</span>
        <span class="aname" data-artist="${esc(r.name)}" title="查看艺人介绍页"><b>${esc(r.name)}</b><span class="rel">${r.n}榜</span></span></div></td>
      ${cells}
      <td><span style="display:inline-flex;align-items:center;gap:8px">
        <span class="avgbar"><i style="width:${pct}%"></i></span>
        <span style="font-family:var(--mono);font-size:11px;color:var(--tx2)">${r.avg.toFixed(1)}</span></span></td></tr>`;
  }).join('');

  document.getElementById('mxCards').innerHTML = rows.map((r,i)=>{
    const cells = CH.map(c=>{
      const rk = r.ranks[c.id];
      return `<b><i>${c.name}</i><span style="color:${rk?(rk<=10?c.color:'var(--tx2)'):'#454b5e'}">${rk?rk:'—'}</span></b>`;
    }).join('');
    return `<div class="mxc glass"><div class="h"><span class="p">${i+1}</span>
      <span class="nm" data-artist="${esc(r.name)}" title="查看艺人介绍页">${esc(r.name)}<span class="rel">${r.n}榜</span></span>
      <span class="av">${r.avg.toFixed(1)}</span></div><div class="g">${cells}</div></div>`;
  }).join('');
}
function dbHint(qRaw,host){
  let el=document.getElementById(host);
  if(!el){ el=document.createElement('div'); el.id=host; el.className='dbhint'; }
  const q=String(qRaw||'').trim();
  if(q.length<1){ el.innerHTML=''; el.style.display='none'; return; }
  const hits=(window.__dbFuzzy?window.__dbFuzzy(q,8):[]);
  if(!hits.length){ el.innerHTML=''; el.style.display='none'; return; }
  el.style.display='';
  el.innerHTML='<span class="lb">资料库命中</span>'+hits.map(x=>
    `<span class="chip" data-artist="${esc(x.name)}"><b>${esc(x.name)}</b><i>${esc([x.type,x.why].filter(Boolean).join(' · '))}</i></span>`).join('');
  if(!el.parentNode){
    const anchor=document.getElementById(host==='mxNote'?'mbody':'bq2');
    if(anchor&&anchor.parentNode) anchor.parentNode.insertBefore(el,host==='mxNote'?anchor:anchor.nextSibling);
  }
}
window.__dbHint=dbHint;
document.addEventListener('click',e=>{
  const c=e.target.closest&&e.target.closest('.dbhint .chip');
  if(c&&c.dataset.artist&&window.openArtist) window.openArtist(c.dataset.artist);
});
document.getElementById('q').addEventListener('input',()=>{ renderMatrix(); dbHint(document.getElementById('q').value,'mxNote'); });
document.querySelectorAll('[data-n]').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('[data-n]').forEach(x=>x.classList.remove('on'));
  b.classList.add('on'); limit=+b.dataset.n; renderMatrix();
}));
renderMatrix();

/* ===== 分榜 tabs ===== */
const bar = document.getElementById('tabbar');
window.__tabs=S.tabs;
bar.innerHTML = S.tabs.map((t,i)=>`<button data-i="${i}" class="${i===0?'on':''}" style="--c:${t.color}"><i></i>${t.name}</button>`).join('');
let blimit=20, curBoard=0, bq='', bsort='rank', fuzzyHit=false;
const nm=s=>String(s||'').toLowerCase().trim();
const SONG={};
function hl(txt){
  const s=String(txt||''); if(!bq) return esc(s);
  const i=s.toLowerCase().indexOf(bq); if(i<0) return esc(s);
  return esc(s.slice(0,i))+'<mark>'+esc(s.slice(i,i+bq.length))+'</mark>'+esc(s.slice(i+bq.length));
}
function rowsFor(i){
  let out=S.tabs[i].rows.slice();
  if(bq){
    const q=_fold(bq);
    let hit=out.map(r=>({r,s:rowScore(r,String(bq))})).filter(x=>x.s>0);
    if(hit.some(x=>x.s>=2.5)) hit=hit.filter(x=>x.s>=2.5);
    hit.sort((a,b)=>b.s-a.s||a.r.rank-b.r.rank);
    out=hit.map(x=>x.r);
    fuzzyHit=hit.some(x=>x.s<2.5);
  } else fuzzyHit=false;
  if(bsort==='up') out=out.filter(r=>typeof r.d==='number'&&r.d>0).sort((a,b)=>b.d-a.d);
  if(bsort==='down') out=out.filter(r=>typeof r.d==='number'&&r.d<0).sort((a,b)=>a.d-b.d);
  if(bsort==='new') out=out.filter(r=>typeof r.d!=='number'||r.d===null);
  return out;
}
function ranksOf(r){
  const kt=nm(r.title), ka=nm(r.artist);
  return S.tabs.map(t=>{
    const hit=t.rows.find(x=>nm(x.title)===kt&&nm(x.artist)===ka)||t.rows.find(x=>nm(x.title)===kt);
    return {name:t.name,color:t.color,rank:hit?hit.rank:null};
  });
}
const artistKey=a=>{const k=_dia(nm(a)).replace(/\(.*?\)/g,'').replace(/\s+/g,' ').trim();const v=ALIAS[_aliasKey(a)]||ALIAS[k];return _dia(v||k).toLowerCase();};
/* 含分隔符但并非合作的单体名（保留原样，不拆分） */
const CRED_KEEP=['she & him','tyler, the creator','car, the garden','dan + shay','huntrix','huntr/x','sg 워너비','먼데이 키즈','앤 마리','10cm','wave to earth','hyukoh'];
function creditsOf(raw){
  const s=String(raw||'').trim();
  if(!s) return [];
  if(CRED_KEEP.includes(s.toLowerCase())) return [s];
  const parts=s.split(/\s*[,&/]\s*|\s+and\s+/i).map(x=>x.replace(/\s*\([^)]*\)\s*/g,' ').trim()).filter(Boolean);
  const out=[];
  parts.forEach(p=>{ if(p&&!out.includes(p)) out.push(p); });
  if(out.length>1){
    /* 企划名与子团同现（如 A2O & A2O LITE）不算合作：只保留子团 */
    const ks=out.map(x=>artistKey(x));
    if(ks.includes('a2o')){
      const sub=out.filter((x,i)=>/^a2o (lite|soul)$/.test(ks[i]));
      if(sub.length) return sub;
    }
  }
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
function syncLimits(t){
  const n=t.rows.length;
  const chips=[...document.querySelectorAll('#blim .chip[data-bn]')];
  if(!chips.length) return;
  const base=+chips[0].dataset.bn;
  const avail=chips.map(c=>+c.dataset.bn).filter(v=>v<=n);
  chips.forEach(c=>{
    const v=+c.dataset.bn;
    const ok=(v<=n)||v===base;
    c.hidden=!ok;
    c.style.display=ok?'':'none';
    c.setAttribute('aria-hidden',ok?'false':'true');
  });
  const max=avail.length?Math.max(...avail):base;
  if(blimit>max) blimit=max;
  chips.forEach(c=>{ if(+c.dataset.bn<=n) c._ok=1; else c._ok=0; });
  const tip=document.getElementById('blimTip');
  if(tip){
    const list=chips.filter(c=>c._ok).map(c=>c.dataset.bn);
    tip.textContent=`本榜收录 ${n} 位 · 可看 ${list.join(' / ')}`;
  }
  chips.forEach(c=>c.classList.toggle('on',+c.dataset.bn===blimit));
}
function renderBoard(i){
  curBoard=i;
  syncLimits(S.tabs[i]);
  const t=S.tabs[i], rows=rowsFor(i), list=rows.slice(0,blimit);
  document.getElementById('boardBox').innerHTML = list.length? list.map((r,k)=>{
    const md=r.rank===1?'🥇':r.rank===2?'🥈':r.rank===3?'🥉':'';
    const d=(r.d===undefined)?null:r.d;
    const rk=(S.prevDate&&d!==null)
      ? (d>0?`<span class="rk up">▲+${d}</span>`:d<0?`<span class="rk dn">▼${d}</span>`:`<span class="rk eq">—</span>`)
      : (S.prevDate?`<span class="rk new">NEW</span>`:'');
    const key=nm(r.title)+'|'+nm(r.artist);
    SONG[key]=`${r.title} - ${r.artist} · ${t.name} #${r.rank}`;
    return `<div class="bcell"><div class="brow ${r.rank<=3?'top':''}" data-k="${esc(key)}" style="--ac:${t.color};animation-delay:${Math.min(k,24)*16}ms">
      <span class="n">${r.rank}</span>
      <span class="info"><span class="t">${hl(r.title)}</span><a class="a ar" data-ar="${esc(artistKey(r.artist))}">${hl(r.artist)}</a></span>
      <span class="inb">在榜 ${ranksOf(r).filter(x=>x.rank).length}/7</span>
      ${rk}<span class="md">${md}</span><span class="chev">›</span></div></div>`;
  }).join('') : `<div class="bempty">${(()=>{
      if(!bq) return '没有可显示的曲目';
      const q=_fold(bq);
      const other=S.tabs.map((t2,i)=>({t:t2,i,n:i===curBoard?0:t2.rows.filter(r=>rowScore(r,String(bq))>0).length})).filter(x=>x.n>0);
      const tip=other.length?`<div class="bxhint">其他榜有：${other.map(x=>`<a data-xb="${x.i}">${esc(x.t.name)} ${x.n}</a>`).join('、')}</div>`:'';
      return `本榜没有匹配「${esc(bq)}」的曲目，换个关键词试试${tip}`;
    })()}</div>`;
  const hit=document.getElementById('bhit');
  if(hit) hit.textContent = bq? `${rows.length} 命中${fuzzyHit?' · 模糊':''}` : `${Math.min(blimit,t.rows.length)} / ${t.rows.length}`;
}
function switchBoard(i){
  i=(i+S.tabs.length)%S.tabs.length;
  bar.querySelectorAll('button').forEach((x,k)=>x.classList.toggle('on',k===i));
  renderBoard(i);
}
function findRow(k){
  for(const t of S.tabs){ const f=t.rows.find(x=>nm(x.title)+'|'+nm(x.artist)===k); if(f) return f; }
  return null;
}
const bbox=document.getElementById('boardBox');
bbox.addEventListener('click',e=>{
  if(e.target.closest('.brow .t,.brow .a')) return;   // 交给详情面板的统一委托
  const row=e.target.closest('.brow'); if(!row) return;
  const t=row.querySelector('.t'); if(t) t.click();
});
bar.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>switchBoard(+b.dataset.i)));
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
if(bqi) bqi.addEventListener('input',()=>{ bq=bqi.value.trim().toLowerCase(); renderBoard(curBoard); if(window.__dbHint) window.__dbHint(bqi.value,'bqNote'); });
function dice(){
  const bi=Math.floor(Math.random()*S.tabs.length); switchBoard(bi);
  const rows=rowsFor(bi).slice(0,20); if(!rows.length) return;
  const r=rows[Math.floor(Math.random()*rows.length)];
  requestAnimationFrame(()=>{
    const row=[...document.querySelectorAll('.brow')].find(x=>x.dataset.k===nm(r.title)+'|'+nm(r.artist));
    if(row){ row.scrollIntoView({block:'center'}); const t=row.querySelector('.t'); t&&t.click(); }
  });
}
const dbtn=document.getElementById('dice'); if(dbtn) dbtn.addEventListener('click',dice);
renderBoard(0);

/* ===== Circle ===== */
document.getElementById('circBars').innerHTML = S.circle.map(r=>{
  const w = CIRC_MAX? Math.max(2, r.index/CIRC_MAX*100):0;
  return `<div class="cbar"><div class="lab"><em>${r.rank}</em><b>${sgLink(r.title,r.title,r.artist)} · ${arLink(r.artist)}</b>
    <span>${r.index?r.index.toLocaleString('en-US'):'—'}</span></div>
    <div class="track"><i style="width:${w}%"></i></div></div>`;
}).join('');
document.getElementById('circGl').innerHTML = S.circleGl.map(r=>{
  const w = Math.max(2, r.index/(S.glMax||1)*100);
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
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="width:100%;height:66px;display:block;margin-top:4px">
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
    <th style="text-align:right">7 日</th><th style="text-align:right">14 日累计</th><th>走势</th>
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
  const mel=b.find(x=>x.id==='melon')||{up:0,down:0,new:0,gone:0};
  const kp=[
    {n:mel.up,l:'Melon 上升',s:'较 '+S.prevDate+' 前移',c:'up'},
    {n:mel.down,l:'Melon 下降',s:'较 '+S.prevDate+' 后退',c:'dn'},
    {n:mel.new,l:'Melon 新进榜',s:'上次快照不在 TOP100',c:'nw'},
    {n:mel.gone,l:'Melon 掉榜',s:'本次跌出 TOP100',c:'ot'}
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
    </div>`).join('') : '<div class="footnote" style="padding:14px">前一日快照缺失，无法计算变化。</div>';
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

/* --- 音源综合走势 --- */
(function(){
  const box=document.getElementById('trendChart'), t=S.trend||{dates:[],series:[]}, note=document.getElementById('trendNote');
  const dates=t.dates||[], series=(t.series||[]).slice(0,6);
  if(!dates.length){box.innerHTML='<div class="footnote">暂无快照</div>';return;}
  if(dates.length<2){
    const today=series.map(x=>({n:x.name,v:x.vals[x.vals.length-1]})).filter(x=>x.v!=null);
    box.innerHTML='<div class="blist">'+today.map((r,i)=>{
      const w=Math.max(4,Math.min(100,r.v/30*100));
      return `<div class="bitem"><div class="bt"><span>${i+1}. ${esc(r.n)}</span><b>均位 ${r.v.toFixed(1)}</b></div>
        <div class="btrack"><i style="width:${w}%;background:linear-gradient(90deg,#c39bff,rgba(195,155,255,.22))"></i></div></div>`;
    }).join('')+'</div>';
    note.textContent='当前仅 1 天快照（'+dates[0]+'）。每日 23:10 归档后自动累积，第 2 天起切换为多日走势线；均位=七榜位次均值，越小越强。';
    return;
  }
  const tw=t=>[...String(t)].reduce((a,c)=>a+(c.charCodeAt(0)>0x2e80?11.4:6.7),0);
  const lbl=n=>{let t=String(n).replace(/[（(][^）)]*[）)]/g,'').trim()||String(n),out='';
    for(const c of t){if(tw(out+c)>92)return out+'…';out+=c}return out};
  const nameW=Math.max(40,...series.map(s=>tw(lbl(s.name))));
  const W=MOB?460:920,H=dates.length<4?(MOB?150:170):(MOB?240:250),PL=MOB?44:52,
        PR=MOB?52:Math.min(150,Math.round(nameW)+16),PT=18,PB=MOB?24:30;
  const all=series.flatMap(s=>s.vals.filter(x=>x!=null));
  const hi=Math.min(101,Math.max(...all)*1.25+3), lo=0;
  const X=i=>PL+(W-PL-PR)*(dates.length===1?.5:i/(dates.length-1));
  const Y=x=>PT+(H-PT-PB)*(1-(x-lo)/(hi-lo));
  const grid=[0,.5,1].map(f=>{const y=Y(hi*f);return `<line x1="${PL}" x2="${W-PR}" y1="${y}" y2="${y}" stroke="rgba(255,255,255,.07)" stroke-dasharray="3 5"/>
    <text x="${PL-8}" y="${y+4}" class="axl" font-size="${MOB?11:12}" text-anchor="end" font-family="SF Mono,monospace">${(hi*f).toFixed(0)}</text>`}).join('');
  const step=MOB?4:2;
  const xl=dates.map((dd,i)=>i%step===0?`<text x="${X(i)}" y="${H-7}" class="xlb" font-size="${MOB?11:11.5}" text-anchor="middle" font-family="SF Mono,monospace">${ds(dd)}</text>`:'').join('');
  let body='';const labels=[];
  series.forEach((s,k)=>{
    const col=LC[k%LC.length];
    const pts=s.vals.map((y,i)=>y==null?null:[X(i),Y(y)]).filter(Boolean);
    if(pts.length>1) body+=`<path d="M${pts.map(q=>`${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' L')}" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round"/>`;
    body+=`<circle cx="${pts[0][0].toFixed(1)}" cy="${pts[0][1].toFixed(1)}" r="2.6" fill="${col}"/>`;
    const lp=pts[pts.length-1];
    body+=`<circle cx="${lp[0].toFixed(1)}" cy="${lp[1].toFixed(1)}" r="3" fill="${col}" stroke="#0b0d14" stroke-width="1.2"/>`;
    if(!MOB) labels.push({y:lp[1],x:lp[0]+7,col,name:lbl(s.name)});
  });
  /* 末端标签避让：按 y 排序后强制最小间距，越界则回拉 */
  if(labels.length){
    labels.sort((a,b)=>a.y-b.y);
    const GAP=15, top=PT+5, bot=H-PB+2;
    labels.forEach((l,i)=>{ if(i&&l.y-labels[i-1].y<GAP) l.y=labels[i-1].y+GAP; });
    if(labels[labels.length-1].y>bot){
      labels[labels.length-1].y=bot;
      for(let i=labels.length-2;i>=0;i--) if(labels[i+1].y-labels[i].y<GAP) labels[i].y=labels[i+1].y-GAP;
    }
    labels.forEach(l=>{ l.y=Math.max(top,l.y); });
    labels.forEach(l=>{
      body+=`<text x="${l.x.toFixed(1)}" y="${(l.y+3.8).toFixed(1)}" fill="${l.col}" font-size="11.5" font-family="SF Mono,monospace">${esc(l.name)}</text>`;
    });
  }
  box.innerHTML=`<svg viewBox="0 0 ${W} ${H}">${grid}${xl}${body}</svg>`;
  note.textContent=`统计窗口 ${dates[0]} ~ ${dates[dates.length-1]}，共 ${dates.length} 天。数值为七榜位次均值（未上榜按 101 计），越小越强。`;
})();

/* ===== 状态 ===== */
document.getElementById('stBox').innerHTML = S.status.map(s=>`
  <div class="strow"><span class="led ${s.ok?'on':'off'}"></span>
    <span class="p">${s.platform}</span>
    <span class="c">${s.ok?esc(s.chain||'-'):'采集失败'}</span>
    <span class="r">${s.rows} 行</span></div>`).join('');
document.getElementById('okCnt').textContent = `${S.status.filter(s=>s.ok).length}/${S.status.length} 成功`;

