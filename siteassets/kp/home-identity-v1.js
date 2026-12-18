/* Official homepage identity registry. Whole credits only: never strip a qualifier,
split a collaboration, or collapse member IDs. See docs/home-artist-identities.md. */
(function(w){
 const entries = [
 ["AFTER SCHOOL","애프터스쿨"],
 ["BBGIRLS","브브걸","BB Girls","Brave Girls","브레이브걸스","브레이브 걸스"],
 ["FIESTAR","피에스타"],
 ["TUIDE","튜이드"],
 [
  "NewJeans",
  "뉴진스",
  "New Jeans",
  "NewJeans (뉴진스)",
  "뉴진스 (NewJeans)"
 ],
 [
  "BTS",
  "방탄소년단",
  // Search aliases attested by Weverse Magazine in Apple Music (zh-Hant-TW), not replacement chart credits.
  // https://music.apple.com/tw/playlist/pl.360ad7f478f2409a81bb4525e03fe1e8
  "防彈少年團",
  "防弹少年团",
  "BTS (방탄소년단)",
  "방탄소년단 (BTS)"
 ],
 [
  "ILLIT",
  "아일릿",
  "ILLIT (아일릿)",
  "아일릿 (ILLIT)"
 ],
 [
  "Nerd Connection",
  "너드커넥션",
  "Nerd Connection (너드커넥션)",
  "너드커넥션 (Nerd Connection)"
 ],
 [
  "CODE KUNST",
  "코드 쿤스트",
  "코드쿤스트",
  "CODE KUNST (코드 쿤스트)",
  "코드 쿤스트 (CODE KUNST)"
 ],
 [
  "RESCENE",
  "리센느",
  "RESCENE (리센느)",
  "리센느 (RESCENE)"
 ],
 [
  "CORTIS",
  "코르티스",
  "CORTIS (코르티스)",
  "코르티스 (CORTIS)"
 ],
 [
  "IVE",
  "아이브",
  "IVE (아이브)",
  "아이브 (IVE)"
 ],
 [
  "NMIXX",
  "엔믹스",
  "NMIXX (엔믹스)",
  "엔믹스 (NMIXX)"
 ],
 [
  "KiiiKiii",
  "키키",
  "KiiiKiii (키키)",
  "키키 (KiiiKiii)"
 ],
 [
  "ENHYPEN",
  "엔하이픈",
  "ENHYPEN (엔하이픈)",
  "엔하이픈 (ENHYPEN)"
 ],
 [
  "aespa",
  "에스파",
  "aespa (에스파)",
  "에스파 (aespa)"
 ],
 [
  "BESTie",
  "베스티",
  "베스티 (BESTie)",
  "BESTie (베스티)"
 ],
 [
  "AKMU",
  "악뮤",
  "악동뮤지션",
  "乐童音乐家",
  "樂童音樂家",
  "Akdong Musician"
 ],
 [
  "BIGBANG",
  "빅뱅",
  "Big Bang"
 ],
 [
  "ATEEZ",
  "에이티즈"
 ],
 [
  "DAY6",
  "데이식스"
 ],
 [
  "Hearts2Hearts",
  "하츠투하츠"
 ],
 [
  "TOMORROW X TOGETHER",
  "투모로우바이투게더",
  "투모로우 바이 투게더",
  "TXT"
 ],
 [
  "EXO",
  "엑소"
 ],
 [
  "GOT7",
  "갓세븐"
 ],
 [
  "TWS",
  "투어스"
 ],
 [
  "PLAVE",
  "플레이브"
 ],
 [
  "BLACKPINK",
  "블랙핑크"
 ],
 [
  "LE SSERAFIM",
  "르세라핌"
 ],
 [
  "BOYNEXTDOOR",
  "보이넥스트도어"
 ],
 [
  "MAMAMOO",
  "마마무"
 ],
 [
  "I.O.I",
  "아이오아이"
 ],
 [
  "EPIK HIGH",
  "에픽하이"
 ],
 [
  "Girls' Generation",
  "소녀시대",
  "少女时代",
  "少女時代",
  "SNSD"
 ],
 [
  "JANNABI",
  "잔나비"
 ],
 [
  "The Black Skirts",
  "검정치마"
 ],
 [
  "Dynamic Duo",
  "다이나믹 듀오",
  "다이나믹듀오",
  "Dynamicduo"
 ],
 [
  "MeloMance",
  "멜로망스"
 ],
 [
  "Davichi",
  "다비치"
 ],
 [
  "Monday Kiz",
  "먼데이 키즈"
 ],
 [
  "Forestella",
  "포레스텔라"
 ],
 [
  "BOL4",
  "볼빨간사춘기"
 ],
 [
  "B1A4",
  "비원에이포"
 ],
 [
  "KATSEYE",
  "캣츠아이"
 ],
 [
  "A2O LITE",
  "A2O 라이트"
 ],
 [
  "SEVENTEEN",
  "세븐틴"
 ],
 [
  "Stray Kids",
  "스트레이 키즈",
  "스트레이키즈"
 ],
 [
  "TWICE",
  "트와이스"
 ],
 [
  "Red Velvet",
  "레드벨벳"
 ],
 [
  "RIIZE",
  "라이즈"
 ],
 [
  "NCT DREAM",
  "엔시티 드림"
 ],
 [
  "NCT 127",
  "엔시티 127"
 ],
 [
  "ITZY",
  "있지"
 ],
 [
  "ZEROBASEONE",
  "제로베이스원",
  "ZB1"
 ],
 [
  "KISS OF LIFE",
  "키스오브라이프",
  "키스 오브 라이프"
 ],
 [
  "UNIS",
  "유니스"
 ],
 [
  "izna",
  "이즈나"
 ],
 [
  "BABYMONSTER",
  "베이비몬스터"
 ],
 [
  "MEOVV",
  "미야오"
 ],
 [
  "ALLDAY PROJECT",
  "올데이 프로젝트"
 ],
 [
  "XG",
  "엑스지"
 ],
 [
  "LEE MU JIN",
  "이무진"
 ],
 [
  "IU",
  "아이유"
 ],
 [
  "Jung Kook",
  "정국",
  "Jungkook"
 ],
 [
  "YENA",
  "최예나"
 ],
 [
  "TAEYEON",
  "태연"
 ],
 [
  "HANRORO",
  "한로로"
 ],
 [
  "HWASA",
  "화사"
 ],
 [
  "KANG DANIEL",
  "강다니엘"
 ],
 [
  "Paul Kim",
  "폴킴"
 ],
 [
  "Sung Si Kyung",
  "성시경"
 ],
 [
  "Jung Seung Hwan",
  "정승환"
 ],
 [
  "Lim Young Woong",
  "임영웅"
 ],
 [
  "Choi Yu Ree",
  "최유리"
 ],
 [
  "Heize",
  "헤이즈"
 ],
 [
  "ROSÉ",
  "로제"
 ],
 [
  "Roy Kim",
  "로이킴"
 ],
 [
  "Car, the Garden",
  "카더가든"
 ],
 [
  "LEE CHANGSUB",
  "이창섭"
 ],
 [
  "JO JAZZ",
  "조째즈"
 ],
 [
  "Huh Gak",
  "허각"
 ],
 [
  "Crush",
  "크러쉬"
 ]
];
 const norm=v=>String(v??'').normalize('NFKC').replace(/[’‘]/g,"'").toLowerCase().trim()
   .replace(/\s+/g,' ').replace(/\s*\(\s*/g,' (').replace(/\s*\)/g,')');
 const lookup=new Map(), names=new Map();
 function set(label,canonical){
  const k=norm(label);
  if(lookup.has(k)&&lookup.get(k)!==canonical) throw Error('Conflicting artist alias: '+label);
  lookup.set(k,canonical);
 }
 for(const row of entries){
  const [first,...other]=row;
  for(const label of row) set(label,first);
  // A bilingual form is valid only if both sides already name this exact same entity.
  for(const a of row)for(const b of row)if(a!==b&&!a.includes('(')&&!b.includes('('))set(a+' ('+b+')',first);
  names.set(first,row);
 }
 const known=v=>lookup.get(norm(v));
 const display=v=>known(v)||v;
 function unique(rows,field,prefer){
   const slot=new Map(),out=[];
   for(const row of rows||[]){
     const canon=known(row[field]);
     if(!canon){out.push(row);continue;}
     if(!slot.has(canon)){slot.set(canon,out.length);out.push({...row,[field]:canon});}
     else {const i=slot.get(canon);if(prefer?.(row,out[i]))out[i]={...row,[field]:canon};}
   }
   return out;
 }
 const distinct=values=>[...new Set((values||[]).map(display))];
 w.KPHomeArtists=Object.freeze({norm,known,display,unique,distinct,aliases:v=>[...(names.get(known(v))||[])],count:names.size});
})(window);
