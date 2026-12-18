/* K-PULSE information architecture layer.
 * Additive DOM organization only: keeps existing section IDs, data loaders, chart code,
 * encrypted-data/WebCrypto pipeline, collectors and source records unchanged.
 */
(function(){
 'use strict';
 const GROUPS=[
  {id:'daily',n:'01',title:'今日动态',desc:'关注、时间轴、跨日变化、数据洞察与日环比',sections:['mine','tl','chg','ins','lab'],open:true},
  {id:'charts',n:'02',title:'榜单与播放',desc:'单团聚焦、榜首、跨榜矩阵、分榜、Circle 与 MV 播放',sections:['focus','kpi','matrix','boards','circle','yt']},
  {id:'artists',n:'03',title:'艺人与资料库',desc:'社交情报、世代、资料库状态、全域索引与百科增强',sections:['homeSocial','generations','quality','index','wikienh']},
  {id:'analysis',n:'04',title:'进阶分析',desc:'音源长尾、异动告警、雷达与多团比较',sections:['sound','compare']},
  {id:'news',n:'05',title:'新闻与日程',desc:'新闻流、热度、情绪、评论与艺人月历',sections:['news','newsenh']},
  {id:'governance',n:'06',title:'数据口径与运行状态',desc:'数据来源、统计口径、抓取状态与更新记录',sections:['meta']}
 ];
 const NAV=[['总览','portal'],['今日','daily'],['榜单','charts'],['艺人','artists'],['分析','analysis'],['新闻','news'],['数据','governance']];
 const $=(s,r=document)=>r.querySelector(s);
 function addNav(){
  const old=$('.navin');if(!old||$('#kpIaNav'))return;
  const logo=$('#logoBtn'),nav=document.createElement('div');nav.className='kp-ia-nav';nav.id='kpIaNav';
  NAV.forEach(([label,target])=>{
   const b=document.createElement('button');b.type='button';b.className='kp-ia-nav-btn';b.textContent=label;
   b.addEventListener('click',()=>{if(target==='portal'){$('#portal')?.scrollIntoView({behavior:'smooth',block:'start'});return;}openGroup(target,true)});
   nav.appendChild(b);
  });
  const util=document.createElement('div');util.className='kp-ia-util';
  const compact=document.createElement('button');compact.type='button';compact.id='kpIaCompact';compact.textContent='精简视图';compact.setAttribute('aria-pressed','false');
  compact.addEventListener('click',()=>{
   const on=document.body.classList.toggle('kp-compact');compact.setAttribute('aria-pressed',String(on));compact.textContent=on?'完整视图':'精简视图';
   try{localStorage.setItem('kpulse.ia.compact',on?'1':'0')}catch(e){}
  });
  util.appendChild(compact);nav.appendChild(util);
  if(logo)logo.after(nav);else old.appendChild(nav);
  old.classList.add('kp-ia-oldnav');
 }
 function organizeSections(){
  const main=$('#wrapmain'),portal=$('#portal');if(!main||!portal||$('#kpIaSectionGroups'))return;
  const root=document.createElement('div');root.id='kpIaSectionGroups';root.className='kp-section-groups';
  GROUPS.forEach(g=>{
   const details=document.createElement('details');details.className='kp-section-group';details.id='kp-group-'+g.id;details.open=!!g.open;
   const summary=document.createElement('summary');
   summary.innerHTML='<span class="kp-group-index">'+g.n+'</span><span style="min-width:0;flex:1"><span class="kp-group-title">'+g.title+'</span><span class="kp-group-desc">'+g.desc+'</span></span><span class="kp-group-count">'+g.sections.length+' 个模块</span>';
   const body=document.createElement('div');body.className='kp-group-body';
   g.sections.forEach(id=>{const section=document.getElementById(id);if(section)body.appendChild(section)});
   details.append(summary,body);root.appendChild(details);
   details.addEventListener('toggle',()=>{if(details.open)requestAnimationFrame(()=>{window.dispatchEvent(new Event('resize'));document.dispatchEvent(new CustomEvent('kpulse:section-group-open',{detail:{group:g.id}}))})});
  });
  ['specialHome','mySchedule'].forEach(id=>{const el=document.getElementById(id);if(el)root.prepend(el)});
  portal.after(root);
  const overview=document.createElement('div');overview.className='kp-ia-overview';overview.innerHTML='<div><strong>功能分区</strong><br><span>今日总览保留在首页；深度模块按主题折叠，点击导航即可展开。</span></div><div class="kp-ia-shortcuts"></div>';
  const shortcuts=$('.kp-ia-shortcuts',overview);
  GROUPS.forEach(g=>{const b=document.createElement('button');b.type='button';b.textContent=g.title;b.addEventListener('click',()=>openGroup(g.id,true));shortcuts.appendChild(b)});
  root.before(overview);
  document.addEventListener('click',e=>{
   const a=e.target.closest('a[href^="#"]');if(!a)return;
   const target=document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1)));if(!target)return;
   const group=target.closest('.kp-section-group');if(group)group.open=true;
  });
 }
 function openGroup(id,scroll){
  const d=$('#kp-group-'+id);if(!d)return;d.open=true;
  if(scroll)requestAnimationFrame(()=>d.scrollIntoView({behavior:'smooth',block:'start'}));
 }
 function init(){
  addNav();organizeSections();
  let compact=false;try{compact=localStorage.getItem('kpulse.ia.compact')==='1'}catch(e){}
  if(compact){document.body.classList.add('kp-compact');const b=$('#kpIaCompact');if(b){b.textContent='完整视图';b.setAttribute('aria-pressed','true')}}
  if(!$('#kpSkipContent')){const a=document.createElement('a');a.id='kpSkipContent';a.href='#portal';a.textContent='跳转到今日总览';a.style.cssText='position:absolute;left:-9999px;top:5px;z-index:9999;padding:8px 12px;background:#fff;color:#111;border-radius:8px';a.addEventListener('focus',()=>a.style.left='8px');a.addEventListener('blur',()=>a.style.left='-9999px');document.body.prepend(a)}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();