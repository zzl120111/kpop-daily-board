/* Verified chronology: shared by the encyclopedia and artist drawer. */
(()=>{
 const records=[{"id":"jung-kook","name":"Jung Kook","aliases":["Jungkook","정국","田柾国","田柾國"],"events":[{"id":"jung-kook-seven","date":"2023-07-14","type":"solo-release","label":"个人单曲发行","work":"Seven","publisher":"BIGHIT MUSIC","source":"https://weverse.io/bts/notice/14227"}]},{"id":"day6","name":"DAY6","aliases":["데이식스"],"events":[{"id":"day6-the-day","date":"2015-09-07","type":"debut-release","label":"团体出道作品","work":"The Day","publisher":"JYP Entertainment","source":"https://day6.jype.com/discography/t509gr5j"},{"id":"day6-debut-lineup","date":"2015-09-07","type":"debut-lineup","label":"出道发行名单","work":"SUNGJIN · Jae · YOUNG K · JUN HYEOK · WONPIL · DOWOON","publisher":"JYP Entertainment","source":"https://day6.jype.com/discography/t509gr5j"}]},{"id":"nmixx","name":"NMIXX","aliases":["엔믹스"],"events":[{"id":"nmixx-ad-mare","date":"2022-02-22","type":"debut-release","label":"团体出道作品","work":"AD MARE","publisher":"JYP Entertainment","source":"https://nmixx.jype.com/discography/514qe3en"}]},{"id":"a2o-lite","name":"A2O LITE","aliases":["A2OLITE"],"events":[{"id":"a2o-lite-neon","date":"2026-10-13","type":"collaborative-release","label":"合作单曲发行，不作为团体出道","work":"NEON · A2O × A2O LITE","publisher":"Melon","source":"https://www.melon.com/artist/detail.htm?artistId=5217450"}]}];
 const key=v=>String(v??"").normalize("NFKC").toLowerCase().replace(/[\s._-]+/g,"");
 const idx=new Map();
 for(const r of records)for(const v of [r.id,r.name,...r.aliases])idx.set(key(v),r);
 const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const get=name=>idx.get(key(name))||null;
 function list(name){const r=get(name);if(!r)return "";return r.events.map(e=>'<li data-verified-event="'+esc(e.id)+'"><b>'+esc(e.date)+'</b> <span class="kp-event-type">'+esc(e.label)+'</span> · <span class="kp-event-work">'+esc(e.work)+'</span> · <a href="'+esc(e.source)+'" target="_blank" rel="noopener noreferrer">'+esc(e.publisher)+'</a></li>').join("");}
 window.KPVerifiedChronology=Object.freeze({get,list,records});
})();
