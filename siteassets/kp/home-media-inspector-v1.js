/* Exact public snapshot readouts for YouTube and Spotify. No data mutation. */
(() => {
  'use strict';
  const S=window.S;
  if(!S || document.querySelector('[data-kp-media-inspector]')) return;
  const $=id=>document.getElementById(id), ar=x=>Array.isArray(x)?x:[];
  const good=x=>typeof x==='number'&&Number.isFinite(x)&&x>=0;
  const number=new Intl.NumberFormat('zh-CN',{maximumFractionDigits:20});
  const fmt=x=>good(x)?number.format(x):'—';
  const elem=(tag,t,parent)=>{const x=document.createElement(tag);if(t!=null)x.textContent=t;if(parent)parent.append(x);return x;};
  const ytsrc='站内存档的 Kworb YouTube 单视频日播放差分；来源日后可能修订，不是 YouTube 官方实时数据。';
  const srcVideo=id=>typeof id==='string'&&/^[A-Za-z0-9_-]{11}$/.test(id)?'https://kworb.net/youtube/video/'+id+'.html':null;
  const style=elem('style',`
    .kp-media-readout{margin:.65rem 0 .4rem;padding:.72rem .8rem;border:1px solid var(--line2,#667085);border-radius:11px;background:var(--surf1,rgba(127,127,127,.11));color:var(--tx,#e6eaf5);font-size:13px;min-width:0;overflow-wrap:anywhere}
    .kp-media-readout p{margin:.2rem 0 .5rem}
    .kp-media-readout .kpm-controls{display:flex;flex-wrap:wrap;gap:.5rem;margin:.4rem 0}
    .kp-media-readout label{display:flex;align-items:center;gap:.35rem;max-width:100%;min-width:0}
    .kp-media-readout select{max-width:min(34ch,65vw);min-height:33px;color:inherit;background:var(--surf2,#252a3b);border:1px solid var(--line2,#667085);border-radius:7px;padding:2px 5px;font:inherit}
    html[data-theme="light"] .kp-media-readout select{background:#f4f2fa}
    .kp-media-readout summary{width:fit-content;min-height:30px;cursor:pointer;font-weight:650}
    .kp-media-readout :is(summary,select):focus-visible,[data-kpm-plot]:focus-visible{outline:2px solid var(--cyan,#8c79ff);outline-offset:2px}
    .kp-media-readout .kpm-scroll{max-width:100%;overflow-x:auto}
    .kp-media-readout table{border-collapse:collapse;width:100%;line-height:1.45;font-variant-numeric:tabular-nums}
    .kp-media-readout th,.kp-media-readout td{padding:5px 7px;text-align:left;border-bottom:1px solid var(--line2,#667085)}
    .kp-media-readout tr[aria-current="true"]{background:var(--surf2,rgba(127,127,127,.14))}
    .kp-media-readout td.kpm-num{white-space:nowrap;text-align:right}
    .kp-media-readout small{display:block;color:var(--tx3,#a3abbf);line-height:1.5}
    .kp-media-readout a{color:inherit;text-decoration:underline}
  `,document.head);
  style.dataset.kpMediaInspector='ready';
  function mount(id,label,source){
    const host=$(id); if(!host)return null;
    const b=elem('section',null);b.className='kp-media-readout';b.id='kp-media-'+id;b.setAttribute('aria-label',label);
    (id==='ytDonut'?host.closest('.donut')||host:host).after(b);elem('strong',label,b);
    const controls=elem('div',null,b);controls.className='kpm-controls';
    const out=elem('p','',b);out.className='kpm-value';out.setAttribute('aria-live','polite');out.setAttribute('aria-atomic','true');
    const details=elem('details',null,b);elem('summary','展开全部精确数据',details);
    const scroll=elem('div',null,details);scroll.className='kpm-scroll';
    scroll.tabIndex=0;scroll.setAttribute('role','region');scroll.setAttribute('aria-label',label+'表格');
    elem('small',source,b);
    function pick(label,values){
      const lab=elem('label',label,controls), select=elem('select',null,lab);
      select.setAttribute('aria-label',label);
      option(select,values);
      return select;
    }
    function table(head,rows,current){
      const t=elem('table',null); const tr=elem('tr',null,elem('thead',null,t)), body=elem('tbody',null,t);
      head.forEach(h=>{elem('th',h,tr).scope='col';}); rows.forEach((row,i)=>{
        const r=elem('tr',null,body);if(i===current)r.setAttribute('aria-current','true');
        row.forEach((value,n)=>{const cell=elem(n===0?'th':'td',value,r);if(n===0)cell.scope='row';else cell.className='kpm-num';});
      });scroll.replaceChildren(t);
    }
    return {b,host,out,controls,details,pick,table,scroll};
  }
  function option(select,values){select.replaceChildren(...values.map((v,i)=>{const x=elem('option',v);x.value=String(i);return x;}));}
  function plot(host,n,use){
    if(!host||!n)return;
    host.dataset.kpmPlot='1';host.tabIndex=0;
    host.setAttribute('aria-label','图表，用左右方向键或点击选择日期；精确数值在图表下方');
    host.addEventListener('keydown',e=>{
      if(e.target!==host||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
      e.preventDefault();use(e.key==='Home'?0:e.key==='End'?n-1:null,e.key==='ArrowLeft'?-1:1);
    });
    host.addEventListener('click',e=>{
      const svg=e.target.closest('svg');
      if(!svg||!host.contains(svg))return;
      const h=[...svg.querySelectorAll('line[x1][x2]')].map(l=>[+l.getAttribute('x1'),+l.getAttribute('x2'),+l.getAttribute('y1'),+l.getAttribute('y2')])
        .filter(l=>l[2]===l[3]&&l[1]>l[0]).sort((a,b)=>(b[1]-b[0])-(a[1]-a[0]))[0];
      const ctm=svg.getScreenCTM();
      if(!h||!ctm)return;
      const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(ctm.inverse());
      e.preventDefault();e.stopImmediatePropagation();
      use(Math.max(0,Math.min(n-1,Math.round((pt.x-h[0])/(h[1]-h[0])*(n-1)))));
    },true);
  }
  function timed(id,label,dates,series,coverage){
    const ui=mount(id,label,ytsrc);if(!ui)return;
    if(!dates.length||!series.length){ui.out.textContent='没有可用日期或数据（—）。';ui.details.hidden=true;return;}
    const who=series.length>1?ui.pick('选择作品',['全部',...series.map(s=>s.name)]):null;
    const day=ui.pick('选择日期',dates);day.value=String(dates.length-1);
    function render(){
      const i=Number(day.value), list=who&&Number(who.value)>0?[series[Number(who.value)-1]]:series;
      const d=dates[i], avail=coverage?.get(d);
      ui.out.textContent=d+' · '+list.map(r=>r.name+' '+fmt(r.byDay.get(d))+' 次').join('；');
      if(avail&&yt.length){
        ui.out.textContent+=' · '+avail[0]+'/'+yt.length+' 支 MV';
        if(avail[1].length){const tip=elem('span','（缺 '+avail[1].join('、')+'）',ui.out);tip.className='kpm-missing';}
      }
      ui.table(['日期',...list.map(s=>s.name+'（次）'),...(coverage?['已收录 MV']:[])],
        dates.map(d=>[d,...list.map(s=>fmt(s.byDay.get(d))),...(coverage?[(coverage.get(d)?.[0]??'—')+'/'+yt.length]:[])]),i);
    }
    day.addEventListener('change',render);who?.addEventListener('change',render);
    plot(ui.host,dates.length,(n,delta)=>{day.value=String(n??Math.max(0,Math.min(dates.length-1,Number(day.value)+delta)));render();});
    render();
  }
  const yt=ar(S.yt), dates=ar(S.ytDays), byVideo=new Map(yt.map(v=>[v.vid,v]));
  const map=(d,v)=>new Map(ar(d).map((date,i)=>[date,ar(v)[i]]));
  const histories=yt.map(v=>({title:v.title,values:map(v.dates,v.vals)}));
  const coverage=histories.length?new Map(dates.map(d=>{
    const missing=histories.filter(v=>!good(v.values.get(d))).map(v=>v.title);
    return [d,[histories.length-missing.length,missing]];
  })):null;
  const totalCaption=$('ytTotalChart')?.closest('.panel')?.querySelector('h3 small');
  if(totalCaption)totalCaption.textContent='收录 MV 合计 · 不含无记录视频';
  timed('ytTotalChart','每日总播放量 · 精确值',dates,[{name:'本站收录 MV 合计',byDay:map(dates,S.ytTotal)}],coverage);
  timed('ytLinesChart','Top 6 单曲日播放 · 精确值',dates,ar(S.ytLines).map(l=>({name:byVideo.get(l.vid)?.title||l.name,byDay:map(l.dates,l.vals)})));
  const videos=mount('ytMaster','单支 MV · 日期明细',ytsrc);
  if(videos&&yt.length){
    const who=videos.pick('选择 MV',yt.map(v=>v.title)),day=videos.pick('选择日期',[]);
    const links=elem('p','',videos.b);links.className='kpm-video-source';
    function redraw(changedFilm){
      const v=yt[Number(who.value)],d=ar(v.dates), values=ar(v.vals);
      if(changedFilm){option(day,d); day.value=String(d.length-1);}
      const i=Number(day.value);
      videos.out.textContent=(d[i]||'日期未收录')+' · '+v.title+' · '+fmt(values[i])+' 次日播放';
      videos.table(['日期','日播放（次）'],d.map((x,j)=>[x,fmt(values[j])]),i);
      links.replaceChildren();
      const url=srcVideo(v.vid);if(url){const a=elem('a','查看 Kworb 单视频来源',links); a.href=url;a.target='_blank';a.rel='noopener noreferrer';}
    }
    who.addEventListener('change',()=>redraw(true));day.addEventListener('change',()=>redraw(false));
    videos.host.addEventListener('click',e=>{
      const spark=e.target.closest('svg.mvmini[data-i]');
      if(!spark||!yt[Number(spark.dataset.i)])return;
      e.preventDefault();e.stopImmediatePropagation();
      who.value=spark.dataset.i;redraw(true);
      const box=spark.getBoundingClientRect(), k=ar(yt[Number(who.value)].dates).length;
      if(k&&box.width){day.value=String(Math.max(0,Math.min(k-1,Math.round((e.clientX-box.left)/box.width*(k-1)))));redraw(false);}
      videos.b.scrollIntoView({block:'nearest'});
    },true);
    redraw(true);
  }
  function period(id,label,rows,name,columns,values,source,clickSelector,clickHost){
    const ui=mount(id,label,source); if(!ui)return;
    if(!rows.length){ui.out.textContent='暂无这一口径的原始数值（—）。';ui.details.hidden=true;return;}
    const sel=ui.pick('选择条目',rows.map(name));
    function render(){
      const n=Number(sel.value),v=values(rows[n],n);
      ui.out.textContent=name(rows[n])+' · '+v.map((item,i)=>columns[i]+' '+item).join(' · ');
      ui.table(['条目',...columns],rows.map((r,i)=>[name(r),...values(r,i)]),n);
    }
    sel.addEventListener('change',render);
    const host=clickHost||ui.host;
    host.addEventListener('click',e=>{
      const item=e.target.closest(clickSelector);
      if(!item||!host.contains(item)||e.target.closest('[data-artist],[data-song]'))return;
      const i=[...host.querySelectorAll(clickSelector)].indexOf(item);if(!rows[i])return;
      sel.value=String(i);render();
    });
    render();
  }
  period('ytBarsBox','窗口累计榜 · 精确值',ar(S.ytBars),r=>r.title,['窗口累计（次）','已覆盖日数'],r=>[fmt(r.total),fmt(r.days)],ytsrc+' 累计为当前数据窗口所收录日播放量之和。','div.bitem');
  const donuts=ar(S.ytDonut), denom=donuts.every(r=>good(r.v))?donuts.reduce((s,r)=>s+r.v,0):null;
  period('ytDonut','团体播放占比 · 精确值',donuts,r=>r.k,['窗口累计（次）','占当前饼图样本'],r=>[fmt(r.v),denom&&good(r.v)?(r.v/denom*100).toFixed(2)+'%':'—'],ytsrc+' 分母为图中已收录团体的播放合计。','circle');
  const sp=ar(S.spBars);
  if(sp.length){
    period('spBox','Spotify 韩国累计播放 · 精确值',sp,r=>r.title+' · '+r.artist,['累计播放（次）'],r=>[fmt(r.v)],'来源：站内 Kworb Spotify 韩国累计播放快照，不是日增。','div.bitem');
  }else{
    const host=$('spBox');if(host)host.textContent='本站这期未取得 Spotify 韩国累计播放量（—），下方为当期原始榜位，不代表播放量。';
    const b=ar(S.tabs).find(t=>t.id==='spotify_kr');
    period('spBox','Spotify 韩国榜 · '+(S.date||'未注明日期'),ar(b?.rows),r=>r.title+' · '+r.artist,['原始榜位','累计播放（次）'],r=>[good(r.rank)?'#'+fmt(r.rank):'—','—'],'来源：本站归档的 Spotify 韩国榜；此快照未提供累计播放次数。','[data-no-observation]');
  }
})();
