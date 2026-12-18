/* Only visualizes the explicitly labelled rolling-window reference data, never the daily result. */
(()=>{
const ref=document.getElementById('kp-mv-reference');
if(!ref||ref.dataset.mvWindowEnd!==document.documentElement.dataset.reportDate)return;
const host=ref.querySelector('[data-kpmv-bars]');
const source=[...ref.querySelectorAll('tbody tr')].map(row=>{
  const [rank,name,views]=row.children;
  return {rank:Number(rank.textContent),name:name.textContent.trim(),url:name.querySelector('a').href,views:Number(views.textContent.replaceAll(',',''))};
});
if(source.length!==50||source.some(x=>!Number.isInteger(x.views)||x.views<0||!x.url.startsWith('https://www.youtube.com/watch?v=')))return;
const labels={
 'zh-CN':['显示条数','前','次增量','打开官方 MV'],
 'zh-TW':['顯示筆數','前','次增量','開啟官方 MV'],
 'zh-HK':['顯示項數','首','次新觀看','開啟官方 MV'],
 'zh-MO':['顯示條數','前','次增量','開啟官方 MV'],
 en:['Show entries','Top','views gained','Open official MV'],
 ko:['표시 개수','상위','회 증가','공식 뮤직비디오 보기']
};
const node=(tag,t,parent,cls)=>{const n=document.createElement(tag);if(t!=null)n.textContent=t;if(cls)n.className=cls;parent?.append(n);return n;};
let limit=8,selected=1,started=false;
function paint(){
 const locale=document.documentElement.lang||'zh-CN',L=labels[locale]||labels['zh-CN'],nf=new Intl.NumberFormat(locale);
 const oldFocus=host.contains(document.activeElement)?document.activeElement.getAttribute('data-kpmv-control'):'';
 const chart=node('div',null,null,'kpmv-chart');
 chart.dataset.kpCopyOwned='yes';
 const ctl=node('label',L[0],node('div',null,chart,'kpmv-controls'));
 const sel=node('select',null,ctl);sel.setAttribute('aria-label',L[0]);sel.dataset.kpmvControl='limit';
 for(const n of [8,15,50]){const o=node('option',L[1]+' '+n,sel);o.value=n;}
 sel.value=String(limit);
 const rows=node('div',null,chart,'kpmv-rows');
 let active;
 const read=node('div',null,null,'kpmv-readout');read.setAttribute('aria-live','polite');
 const update=r=>{
  selected=r.rank;
  active?.setAttribute('aria-pressed','false');
  active=rows.querySelector('[data-mv-rank="'+selected+'"]');
  active?.setAttribute('aria-pressed','true');
  read.replaceChildren();
  node('b',r.name,read);
  node('span',' · +'+nf.format(r.views)+' '+L[2],read);
  const a=node('a',L[3],read);a.href=r.url;a.target='_blank';a.rel='noopener noreferrer';
 };
 for(const r of source.slice(0,limit)){
  const row=node('button',null,rows,'kpmv-row');row.type='button';row.dataset.mvRank=r.rank;row.dataset.kpmvControl='rank-'+r.rank;
  row.setAttribute('aria-pressed','false');row.setAttribute('aria-label',r.name+' · +'+nf.format(r.views)+' '+L[2]);
  node('span',String(r.rank).padStart(2,'0'),row,'kpmv-rank');
  const title=node('span',r.name,row,'kpmv-name');title.title=r.name;
  node('span',nf.format(r.views),row,'kpmv-value');
  const track=node('span',null,row,'kpmv-track');track.setAttribute('aria-hidden','true');
  const width=100*r.views/Math.max(1,source[0].views);
  node('i',null,track).style.width=width+'%';
  row.addEventListener('click',()=>update(r));
  row.addEventListener('keydown',e=>{if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return;e.preventDefault();
    const rank=e.key==='Home'?1:e.key==='End'?limit:r.rank+(e.key==='ArrowUp'?-1:1);
    rows.querySelector('[data-mv-rank="'+Math.max(1,Math.min(limit,rank))+'"]')?.focus();
  });
 }
 chart.append(read);update(source[Math.min(selected,limit)-1]);host.replaceChildren(chart);
 sel.addEventListener('change',()=>{limit=Number(sel.value);paint();});
 if(oldFocus)host.querySelector('[data-kpmv-control="'+oldFocus+'"]')?.focus();
}
function activate(){if(!ref.open||started)return;started=true;paint();}
ref.addEventListener('toggle',activate);
document.querySelector('a[href="#kp-mv-reference"]')?.addEventListener('click',()=>{ref.open=true;activate();});
document.addEventListener('kp:locale',()=>{if(started&&ref.open)paint()});
if(location.hash==='#kp-mv-reference'){ref.open=true;activate();}
})();
