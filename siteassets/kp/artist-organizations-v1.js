/* Source-scoped organization roles. Load after artist-details-v7.js. */
(() => {
  'use strict';
  const asOf='2026-12-18';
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
  const entries=new Map([
    ['BTS',{roles:groupRoles(BTS,[BTS[0],HYBE[1],HYBE[2]])}],
    ['ILLIT',{roles:groupRoles(ILLIT,[ILLIT[0],HYBE[1],HYBE[2]])}],
    ['ENHYPEN',{roles:groupRoles(ENHYPEN,[ENHYPEN[0],HYBE[1],HYBE[2]])}],
    ['A2O',{roles:[['音乐企划背景',['A2O Entertainment','Melon A2O 艺人资料 · 音乐企划','https://www.melon.com/artist/detail.htm?artistId=4531271']]],release:true}],
    ['A2O LITE',{roles:[['艺人经纪／团体所属',['A2O Entertainment','Melon 艺人资料 · 소속사','https://www.melon.com/artist/detail.htm?artistId=5217450']]],release:true}]
  ]);
  const alias=new Map([['防弹少年团','BTS'],['방탄소년단','BTS'],['아일릿','ILLIT'],['엔하이픈','ENHYPEN']]);
  const node=(tag,text,cls)=>{const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;return el;};
  function box(title,roles,summary) {
    const box=node('section',null,'winfobox kp-org');
    box.setAttribute('aria-label',title);
    box.style.marginBlock='12px';
    box.append(node('h2',title,'ih'));
    roles.forEach(([role,[value,label,url]])=>{
      const row=node('div',null,'ir');
      const link=node('a',label);
      link.href=url; link.target='_blank'; link.rel='noopener noreferrer';
      const valueBox=node('span',value+' · ');
      valueBox.append(link);row.append(node('b',role),valueBox);box.append(row);
    });
    const note=node('p',summary+'。核对日期：'+asOf+'。','wnote');
    box.append(note);
    return box;
  }
  function start() {
    const body=document.getElementById('dpBody'),crumb=document.getElementById('dpCrumb');
    if(!body||!crumb||body.dataset.kpOrgReady)return;
    body.dataset.kpOrgReady='1';
    const norm=s=>s.normalize('NFKC').trim().replace(/\s+/g,' ').toUpperCase();
    const sync=()=>{
      if(body.querySelector('.kp-org'))return;
      const m=crumb.textContent.match(/^艺人\s*·\s*(.+)$/);
      if(m){
        const key=norm(m[1]), fact=entries.get(alias.get(key)||key);
        if(!fact)return;
        const grid=body.querySelector('.wgrid .winfobox');
        if(!grid)return;
        grid.append(box('公司与厂牌（已核对）',fact.roles,'团体层面的关系不自动套用到成员个人合同，未核实关系不填写'));
        if(fact.release)grid.append(box('代表发行《NEON》公司信息',releaseRoles,'仅适用于 2026-10-13 原版发行；发行方和录音版权署名不等于经纪公司'));
      } else if (/^单曲\s*·\s*NEON$/i.test(crumb.textContent.trim())) {
        const credit=body.querySelector('.kp-work-credit');
        if(credit && [...credit.querySelectorAll('[data-artist]')].some(a=>norm(a.dataset.artist)==='A2O LITE'))
          credit.after(box('《NEON》发行与版权',releaseRoles,'仅适用于 2026-10-13 原版发行；不套用到同名单曲或其他版本'));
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
