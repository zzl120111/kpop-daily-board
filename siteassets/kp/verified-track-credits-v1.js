/* Verified recording-level credits. Never use an unscoped song title as a join key. */
(() => {
 const norm = s => String(s||'').normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ');
 const neon = Object.freeze({
   id: 'melon-album-14644795:neon',
   title: 'NEON',
   names: Object.freeze(['A2O','A2O LITE']),
   albumDate: '2026-10-13',
   label: '联合署名：A2O（音乐企划）× A2O LITE（团体）',
   sources: Object.freeze([
     {name:'Melon 发行页',url:'https://www.melon.com/album/detail.htm?albumId=14644795'},
     {name:'Apple Music 发行页',url:'https://music.apple.com/us/album/neon-single/6820428726'}
   ])
 });
 const keys=new Set(['a2o','a2o lite','a2o, a2o lite','a2o & a2o lite','a2o × a2o lite','a2o,a2o lite','a2o&a2o lite']);
 const find=(title,raw)=>norm(title)==='neon'&&keys.has(norm(raw))?neon:null;
 window.KPTrackCredits=Object.freeze({find});
})();
