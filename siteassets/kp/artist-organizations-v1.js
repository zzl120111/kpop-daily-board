/* Source-scoped organization roles. Load after artist-details-v7.js. */
(() => {
  'use strict';
  const words={"title":["公司与厂牌","公司與廠牌","公司與廠牌","公司與廠牌","Companies and labels","소속사와 레이블"],"agency":["经纪公司／团体所属","經紀公司／團體所屬","經理人公司／組合所屬","經紀公司／組合所屬","Agency / group affiliation","소속사"],"label":["运营厂牌","營運廠牌","營運廠牌","營運廠牌","Operating label","운영 레이블"],"parent":["上级集团","上層集團","上層集團","上層集團","Parent group","모기업"],"plan":["音乐企划背景","音樂企劃背景","音樂企劃背景","音樂企劃背景","Music project","음악 프로젝트"],"release":["《NEON》发行与版权","《NEON》發行與版權","《NEON》發行與版權","《NEON》發行與版權","NEON · Release and rights","NEON · 발매 및 권리"],"producer":["发行企划方","發行企劃方","發行企劃方","發行企劃方","Release production","발매 기획사"],"distributor":["发行方","發行商","發行商","發行商","Distributor","유통사"],"copyright":["录音版权署名（℗）","錄音著作權標示（℗）","錄音版權署名（℗）","錄音版權署名（℗）","Sound recording credit (℗)","음원 저작권 표기 (℗)"],"unscoped":["公司记录（关系待核）","公司紀錄（關係待查）","公司紀錄（關係待核實）","公司紀錄（關係待核實）","Company record (relationship unverified)","회사 기록 (관계 미확인)"],"source":["来源","來源","來源","來源","Source","출처"]};
  Object.assign(words,{"memberAgency":["成员经纪公告","成員經紀公告","成員經理人公司公告","成員經紀公告","Member management announcements","멤버 소속사 발표"],"formerAgency":["曾属经纪公司","曾屬經紀公司","曾屬經理人公司","曾屬經紀公司","Former agency","이전 소속사"],"apinkRelease":["《RE : LOVE》发行版权","《RE : LOVE》發行著作權","《RE : LOVE》發行版權","《RE : LOVE》發行版權","RE : LOVE · Release rights","RE : LOVE · 발매 권리"],"apinkSingle":["《It Girl》发行资料","《It Girl》發行資料","《It Girl》發行資料","《It Girl》發行資料","It Girl · Release credits","It Girl · 발매 정보"],"formerTransition":["四位成员另签，郑恩地续约；郑恩地后来也离开。","四位成員另簽，鄭恩地續約；鄭恩地其後亦離開。","四位成員另簽，鄭恩地續約；鄭恩地其後亦離開。","四位成員另簽，鄭恩地續約；鄭恩地其後亦離開。","Four members signed elsewhere; Jeong Eun Ji initially renewed and later left too.","멤버 네 명은 이적했고 정은지는 재계약 후 이후에 이적했습니다."]});
  Object.assign(words,{apinkBubibu:["《BUBIBU》发行版权","《BUBIBU》發行著作權","《BUBIBU》發行版權","《BUBIBU》發行版權","BUBIBU · Release rights","BUBIBU · 발매 권리"],licensee:["获授权方","獲授權方","獲授權方","獲授權方","Licensee","라이선스 계약사"]});
  const langs=['zh-CN','zh-TW','zh-HK','zh-MO','en','ko'];
  const tr=k=>words[k]?.[Math.max(0,langs.indexOf(document.documentElement.lang))]||k;
  const setWord=(el,k)=>{el.dataset.kpOrgWord=k;el.setAttribute('data-kp-copy-owned','');el.textContent=tr(k);return el;};
  document.addEventListener('kp:locale',()=>document.querySelectorAll('[data-kp-org-word]').forEach(el=>{el.textContent=tr(el.dataset.kpOrgWord);}));
  const labelKeys={'艺人经纪／团体所属':'agency','运营厂牌':'label','上级集团':'parent','音乐企划背景':'plan','发行企划方':'producer','发行方':'distributor','录音版权署名（℗）':'copyright','成员经纪公告':'memberAgency','曾属经纪公司':'formerAgency','获授权方':'licensee'};
  const HYBE=['HYBE','HYBE 官方业务页','https://hybecorp.com/en/company/business'];
  const BTS=['BIGHIT MUSIC','BIGHIT MUSIC 官方公告','https://weverse.io/bts/notice/32916'];
  const ILLIT=['BELIFT LAB','BELIFT LAB 官方艺人资料','https://beliftlab.com/artist/profile/ILLIT?lang=ko'];
  const ENHYPEN=['BELIFT LAB','BELIFT LAB 官方艺人资料','https://beliftlab.com/artist/profile/ENHYPEN?lang=en'];
  const MELON='https://www.melon.com/album/detail.htm?albumId=14644795';
  const groupRoles=(agency,label=agency)=>[['艺人经纪／团体所属',agency],['运营厂牌',label],['上级集团',HYBE]];
  const releaseRoles=[
    ['发行企划方',['A2O Entertainment','Melon 正式发行页 · 기획사',MELON]],
    ['发行方',['Genie Music、STONE MUSIC','Melon 正式发行页 · 발매사',MELON]],
    ['录音版权署名（℗）',['℗ 2026 A2O Entertainment','Apple Music 正式发行页','https://music.apple.com/us/album/neon-single/6820428726?uo=4']]
  ];
  const apinkMembers='Park Chorong, Yoon Bomi, Kim Namjoo, Oh Hayoung';
  const apinkIst='https://www.soompi.com/article/1741297wpp/apinks-jeong-eun-ji-parts-ways-with-ist-entertainment-after-14-years';
  const apinkChoi='https://www.soompi.com/article/1583380wpp/apinks-chorong-bomi-namjoo-and-hayoung-sign-with-new-agency';
  const apinkWith='https://www.soompi.com/article/1750878wpp/apinks-park-chorong-yoon-bomi-kim-namjoo-and-oh-hayoung-sign-with-new-agency';
  const apinkSingle='https://music.bugs.co.kr/album/291011';
  const entries=new Map([
    ['APINK',{roles:[
      ['成员经纪公告',['WITH US Entertainment · '+apinkMembers+' · 2025-06-10','WITH US',apinkWith]],
      ['成员经纪公告',['BILLIONS · Jeong Eun Ji · 2025-05','BILLIONS',apinkIst]],
      ['曾属经纪公司',['Choi Creative Lab · '+apinkMembers+' · 2023-04 → 2025-06','Choi Creative Lab',apinkChoi]],
      ['曾属经纪公司',['IST Entertainment · 2023-04 / 2025','IST',apinkIst,'formerTransition']]
    ], releases:[
      ['apinkRelease','2026-01-05',[['录音版权署名（℗）',['℗ 2026 With US Entertainment','Apple Music','https://music.apple.com/us/album/re-love-ep/1862911444']]]],
      ['apinkBubibu','2012-07-06',[['录音版权署名（℗）',['℗ A Cube Ent.','Apple Music','https://music.apple.com/us/album/bubibu-single/1075706382']],['获授权方',['Kakao M Corp.','Apple Music','https://music.apple.com/us/album/bubibu-single/1075706382']]]],
      ['apinkSingle','2011-06-23',[['发行企划方',['Above Music','Bugs',apinkSingle]],['发行方',['Beyond Music','Bugs',apinkSingle]]]]
    ]}],
    ['BTS',{roles:groupRoles(BTS,[BTS[0],HYBE[1],HYBE[2]])}],
    ['ILLIT',{roles:groupRoles(ILLIT,[ILLIT[0],HYBE[1],HYBE[2]])}],
    ['ENHYPEN',{roles:groupRoles(ENHYPEN,[ENHYPEN[0],HYBE[1],HYBE[2]])}],
    ['NMIXX',{roles:[['艺人经纪／团体所属',['JYP Entertainment','JYP','https://nmixx.jype.com/profile']]]}],
    ['DAY6',{roles:[['艺人经纪／团体所属',['JYP Entertainment','JYP','https://day6.jype.com/profile']]]}],
    ['A2O',{roles:[['音乐企划背景',['A2O Entertainment','Melon A2O 艺人资料 · 音乐企划','https://www.melon.com/artist/detail.htm?artistId=4531271']]],release:true}],
    ['A2O LITE',{roles:[['艺人经纪／团体所属',['A2O Entertainment','Melon 艺人资料 · 소속사','https://www.melon.com/artist/detail.htm?artistId=5217450']]],release:true}]
  ]);
  const alias=new Map([['防弹少年团','BTS'],['방탄소년단','BTS'],['아일릿','ILLIT'],['엔하이픈','ENHYPEN'],['엔믹스','NMIXX'],['데이식스','DAY6'],['A2OLITE','A2O LITE'],['防彈少年團','BTS'],['에이핑크','APINK']]);
  const node=(tag,text,cls)=>{const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;return el;};
  function box(title,roles,date=title==='release'?'2026-10-13':'') {
    const section=node('section',null,'kp-org');
    section.setAttribute('data-kp-copy-owned','');
    const heading=setWord(node('h2',null,'ih'),title);
    section.append(heading);
    if(date){const time=node('time',date,'kp-org-date');time.dateTime=date;section.append(time);}
    roles.forEach(([role,[value,label,url,note]])=>{
      const row=node('div',null,'ir');
      const link=setWord(node('a',null,'kp-org-source'),'source');
      link.href=url; link.target='_blank'; link.rel='noopener noreferrer';
      const valueBox=node('span',null);valueBox.append(node('span',value),link);
      if(note){valueBox.append(document.createElement('br'),setWord(node('small',null),note));}
      row.append(setWord(node('b',null),labelKeys[role]),valueBox);section.append(row);
    });
    return section;
  }
  function start() {
    const body=document.getElementById('dpBody'),crumb=document.getElementById('dpCrumb');
    if(!body||!crumb||body.dataset.kpOrgReady)return;
    body.dataset.kpOrgReady='1';
    const norm=s=>s.normalize('NFKC').trim().replace(/\s+/g,' ').toUpperCase();
    const sync=()=>{
      if(body.querySelector('.kp-org'))return;
      body.querySelectorAll('[data-kp-org-word="unscoped"]').forEach(el=>{el.textContent=tr('unscoped');});
      const artist=body.querySelector('.wtitle[data-kp-artist-key]');
      if(artist){
        const key=norm(artist.dataset.kpArtistKey), fact=entries.get(alias.get(key)||key);
        if(!fact)return;
        const grid=body.querySelector('.wgrid .winfobox');
        if(!grid)return;
        const raw=grid.querySelector('[data-kp-org-unscoped]');
        if(raw&&fact.roles.some(([role])=>labelKeys[role]==='agency'))raw.remove();
        grid.append(box('title',fact.roles));
        if(fact.release)grid.append(box('release',releaseRoles));
        for(const [title,date,roles] of fact.releases||[])grid.append(box(title,roles,date));
      } else if (/^单曲\s*·\s*NEON$/i.test(crumb.textContent.trim())) {
        const credit=body.querySelector('.kp-work-credit');
        if(credit && [...credit.querySelectorAll('[data-artist]')].some(a=>norm(a.dataset.artist)==='A2O LITE'))
          credit.after(box('release',releaseRoles));
      }
    };
    const observer=new MutationObserver(sync);
    observer.observe(body,{childList:true});
    observer.observe(crumb,{childList:true});
    sync();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
