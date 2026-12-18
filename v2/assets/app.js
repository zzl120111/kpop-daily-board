const DATA_BASE="https://raw.githubusercontent.com/zzl120111/kpop-daily-data/main";
const $=s=>document.querySelector(s);
const state={manifest:null,policy:null,db:null,view:"overview",groups:[],groupFilter:"all",query:"",registries:null,obsManifest:null,observations:[],chartLoaded:false,chartPlatform:"",chartMetric:"rank",chartEntity:""};
const titles={overview:"数据总览",charts:"榜单与趋势",groups:"团体数据库",songs:"歌曲与发行",social:"社交数据",news:"新闻与事件",quality:"数据质量"};
const fmt=n=>new Intl.NumberFormat("zh-CN").format(n||0);
const metricLabel=m=>({rank:"排名",views:"每日播放量",cumulative_streams:"累计播放量",streams:"播放量",chart_score:"榜单指数",likes:"点赞",comments:"评论",followers:"粉丝数",popularity:"平台热度指数"}[m]||m);
const escapeHtml=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function setStatus(t,ok=false){$("#connection-label").textContent=t;$(".pulse").style.background=ok?"var(--green)":"var(--yellow)";}
async function getJson(url){const r=await fetch(url,{cache:"no-store"});if(!r.ok)throw new Error("HTTP "+r.status+" "+url);return r.json();}
async function refresh(){setStatus("正在读取公开数据");try{const [daily,artist,policy,platforms,sources,obsManifest,publicDb,publicMeta]=await Promise.all([getJson(DATA_BASE+"/index.json"),getJson(DATA_BASE+"/db/index.json"),getJson(DATA_BASE+"/schemas/generation-policy.json"),getJson(DATA_BASE+"/registries/platforms.json"),getJson(DATA_BASE+"/registries/sources.json"),getJson(DATA_BASE+"/observations/index.json"),getJson(DATA_BASE+"/public/artist-library.json"),getJson(DATA_BASE+"/public/artist-library-manifest.json")]);state.manifest=daily;state.artistManifest=artist;state.policy=policy;state.registries={platforms,sources};state.obsManifest=obsManifest;state.db=publicDb;state.publicMeta=publicMeta;state.groups=loadGroups(publicDb);state.chartLoaded=false;setStatus("公开数据已加载",true);$("#system-notice").innerHTML="<b>公开艺人数据库已自动加载</b><span>所有访客读取同一份公开 JSON；解密在数据仓库自动化后台完成。</span>";render();}catch(e){setStatus("公开数据加载失败");$("#system-notice").innerHTML="<b>公开数据暂不可用</b><span>"+escapeHtml(e.message)+"。请确认后台发布任务已成功运行。</span>";render();}}
function groupType(rec){const t=String(rec.type||"").toLowerCase();if(/个人|solo|歌手/.test(t)&&!/组合|团体/.test(t))return false;if(/多团体|厂牌|label/.test(t))return false;if(/团|组合|乐队|group|band|duo|企划/.test(t))return true;const m=String(rec.mem||rec.members||"").split(/[、·,，/\s]+/).filter(Boolean);return m.length>=2;}
function getDebut(rec){const v=String(rec.deb||rec.debut||rec.official_debut_date||"").trim();const m=v.match(/(19|20)\d{2}/);return m?{year:Number(m[0]),raw:v,precision:/^\d{4}$/.test(v)?"year":/\d{4}[-/.年]\d{1,2}/.test(v)?"month-or-better":"partial"}:null;}
function gen(rec){const d=getDebut(rec);if(!d)return {n:null,label:"待核实",status:"warn"};const g=(state.policy?.generations||[]).find(x=>x.start&&d.year>=Number(x.start.slice(0,4))&&(!x.end||d.year<=Number(x.end.slice(0,4))));if(!g)return {n:null,label:"待划分",status:"warn"};return {n:g.number,label:g.label_zh,precision:d.precision,status:d.precision==="year"?"warn":"ok"};}
function loadGroups(db){const rows=[];const seen=new Set();for(const table of ["bk","prof"]){const obj=db?.[table];if(!obj||typeof obj!=="object")continue;for(const [key,rec] of Object.entries(obj)){if(!rec||typeof rec!=="object"||!groupType(rec))continue;const name=rec.zh||rec.name||key;const id=String(rec.id||key).toLowerCase();const dedup=table+":"+id;if(seen.has(dedup))continue;seen.add(dedup);rows.push({id,name,key,table,company:rec.co||"未记录",debut:rec.deb||"未记录",generation:gen(rec),type:rec.type||"团体",members:rec.mem||rec.members||""});}}return rows;}

function card(label,value,foot,accent=""){return '<article class="card"><div class="stat-label">'+label+'</div><div class="stat-value '+accent+'">'+value+'</div><div class="stat-foot">'+foot+'</div></article>';}
function section(title,sub){return '<div class="section-head"><div><h2>'+title+'</h2><p>'+sub+'</p></div></div>';}
function generationBars(){const gs=state.policy?.generations||[];const counts=gs.map(g=>({g,count:state.groups.filter(x=>x.generation.n===g.number).length}));const max=Math.max(1,...counts.map(x=>x.count));return '<div class="bar-list">'+counts.map(x=>'<div class="bar-row"><span>'+x.g.label_zh+'</span><div class="bar-track"><div class="bar-fill" style="width:'+(x.count/max*100)+'%"></div></div><span class="bar-count">'+fmt(x.count)+'</span></div>').join("")+'</div>';}
function overview(){
 const m=state.manifest||{},a=state.artistManifest||{},days=m.days||[],files=state.obsManifest?.files||[],records=files.reduce((n,x)=>n+Number(x.records||0),0),platforms=new Set(files.map(x=>x.platform_id)).size,social=state.socialData||{};
 return '<div class="grid stats">'+card("历史日报快照",fmt(days.length),"加密日报清单中的日期")+card("历史观测分区",fmt(files.length),"已登记的 JSONL 数据分区")+card("观测记录",fmt(records),"各平台原始记录，不跨平台合并")+card("覆盖平台",fmt(platforms),"排名、播放量及其他指标")+'</div>'+
 section("数据仓库连接状态","以下数字来自已读取的公开索引，不使用静态占位数值。")+
 '<div class="grid two-col"><article class="card"><div class="panel-title">数据清单</div><div class="data-list">'+
 '<div class="data-item"><span>日报索引更新时间</span><b>'+escapeHtml(m.updated||"未读取")+'</b></div>'+
 '<div class="data-item"><span>最新日报日期</span><b>'+escapeHtml(days.at(-1)?.date||"未读取")+'</b></div>'+
 '<div class="data-item"><span>艺人数据库版本</span><b>'+escapeHtml(a.latest||"加密包索引已读取")+'</b></div>'+
 '<div class="data-item"><span>艺人库记录量</span><b>'+fmt(Object.values(a.entries||{}).reduce((x,y)=>x+Number(y||0),0))+'</b></div>'+
 '<div class="data-item"><span>观测索引更新时间</span><b>'+escapeHtml(state.obsManifest?.updated_at||"未读取")+'</b></div>'+
 '<div class="data-item"><span>平台注册表</span><b>'+fmt(state.registries?.platforms?.platforms?.length||0)+'</b></div>'+
 '</div></article><article class="card"><div class="panel-title">已恢复数据模块</div><div class="data-list">'+
 '<div class="data-item"><span>歌曲 / 音源历史</span><b>'+fmt(records)+' 条观测</b></div>'+
 '<div class="data-item"><span>社交账号目录</span><b>'+fmt(social.accounts?.length||0)+' 个账号</b></div>'+
 '<div class="data-item"><span>社交历史指标</span><b>'+fmt(social.metrics?.length||0)+' 条记录</b></div>'+
 '<div class="data-item"><span>新闻归档</span><b>'+fmt(social.news?.length||0)+' 条线索</b></div>'+
 '<div class="data-item"><span>艺人数据库明文发布</span><b>'+(state.publicMeta?"已发布":"尚待后台发布")+'</b></div>'+
 '</div></article></div>'+
 section("快速入口","已存在的数据直接进入相应模块查看。")+
 '<div class="grid three-col"><article class="card"><div class="panel-title">榜单与趋势</div><p class="panel-sub">查看各音源平台排名曲线、播放量曲线和原始记录。</p><span class="tag ok">'+fmt(records)+' 条观测可用</span></article>'+
 '<article class="card"><div class="panel-title">社交数据</div><p class="panel-sub">账号目录、平台月度快照、来源与采集状态。</p><span class="tag '+(social.metrics?.length?"ok":"warn")+'">'+fmt(social.metrics?.length||0)+' 条历史指标</span></article>'+
 '<article class="card"><div class="panel-title">新闻与事件</div><p class="panel-sub">RSS 发现归档；待原始来源核验。</p><span class="tag '+(social.news?.length?"ok":"warn")+'">'+fmt(social.news?.length||0)+' 条新闻线索</span></article></div>';
}
function groupsView(){const filtered=state.groups.filter(g=>(state.groupFilter==="all"||(state.groupFilter==="unknown"?g.generation.n===null:String(g.generation.n)===state.groupFilter))&&(!state.query||[g.name,g.key,g.company,g.type].join(" ").toLowerCase().includes(state.query.toLowerCase())));return section("团体数据库","从现有百科资料提取候选，不把个人歌手或厂牌容器自动分类为团体。")+'<div class="toolbar"><input class="search" id="group-search" placeholder="搜索团体、别名、公司…" value="'+escapeHtml(state.query)+'"><select class="select" id="generation-filter"><option value="all">全部代际</option>'+(state.policy?.generations||[]).map(g=>'<option value="'+g.number+'" '+(state.groupFilter===String(g.number)?"selected":"")+'>'+g.label_zh+'</option>').join("")+'<option value="unknown" '+(state.groupFilter==="unknown"?"selected":"")+'>待核实</option></select><span class="tag">'+fmt(filtered.length)+' 条候选</span></div><div class="table-wrap"><table><thead><tr><th>团体</th><th>代际</th><th>出道日期（原始值）</th><th>所属公司</th><th>资料来源表</th></tr></thead><tbody>'+filtered.slice(0,500).map(g=>'<tr><td><b>'+escapeHtml(g.name)+'</b><div class="panel-sub">'+escapeHtml(g.type)+'</div></td><td><span class="tag '+g.generation.status+'">'+escapeHtml(g.generation.label)+'</span></td><td>'+escapeHtml(g.debut)+'</td><td>'+escapeHtml(g.company)+'</td><td><span class="tag">'+g.table+'</span></td></tr>').join("")+'</tbody></table></div>'+(filtered.length>500?'<p class="panel-sub">当前最多显示 500 条，请使用搜索筛选。</p>':"")+(filtered.length===0?'<div class="empty">没有匹配记录。</div>':"");}

function chartsView(){
  const files=state.obsManifest?.files||[];
  if(!files.length)return section("榜单与趋势","统一观测数据的排名、播放量和社交指标时间序列。")+'<div class="empty"><b>尚无已入库的标准化观测记录</b>数据管道和平台注册表已建立。待采集器写入真实数据后，这里会自动生成各平台独立曲线；不会用模拟数据填充。</div><div class="grid three-col"><article class="card"><div class="panel-title">排名曲线</div><div class="panel-sub">按平台、歌曲和日期查看名次变化。</div></article><article class="card"><div class="panel-title">播放量曲线</div><div class="panel-sub">Spotify、YouTube 等平台独立统计，不跨平台相加。</div></article><article class="card"><div class="panel-title">来源追溯</div><div class="panel-sub">每个观测值保留来源、采集时间和可信度。</div></article></div>';
  const platforms=[...new Set(files.map(x=>x.platform_id))];
  const selected=state.chartPlatform||platforms[0]||"";
  const metrics=[...new Set(files.filter(x=>x.platform_id===selected).flatMap(x=>x.metrics||[]))];
  return section("榜单与趋势","排名与播放量按平台分开呈现。所有数值均来自 observations 数据库。")+
  '<div class="toolbar"><select class="select" id="chart-platform">'+platforms.map(x=>'<option value="'+escapeHtml(x)+'" '+(x===selected?"selected":"")+'>'+escapeHtml(x)+'</option>').join("")+'</select><select class="select" id="chart-metric">'+metrics.map(x=>'<option value="'+escapeHtml(x)+'" '+(x===state.chartMetric?"selected":"")+'>'+escapeHtml(x)+'</option>').join("")+'</select><select class="select" id="chart-entity"><option value="">选择实体</option></select><span class="tag">近90天</span></div>'+
  '<article class="card" id="chart-stage"><div class="empty"><b>正在读取观测数据</b>从数据中心加载时间序列。</div></article>'+
  '<div class="section-head"><div><h2>观测明细</h2><p>显示图表对应的原始记录，不进行跨平台汇总。</p></div></div><div id="chart-table"></div>';
}
async function loadChartData(){
  if(state.chartLoaded)return;
  const files=(state.obsManifest?.files||[]).filter(f=>f.max_date>=new Date(Date.now()-90*86400000).toISOString().slice(0,10));
  if(!files.length){state.chartLoaded=true;return;}
  try{
    const parts=await Promise.all(files.map(async f=>{
      const res=await fetch(DATA_BASE+"/observations/"+f.path,{cache:"no-store"});
      if(!res.ok)throw new Error("读取观测分区失败："+f.path+" HTTP "+res.status);
      return (await res.text()).split(/\r?\n/).filter(Boolean).map(x=>JSON.parse(x));
    }));
    state.observations=parts.flat();state.chartLoaded=true;
    const platform=$("#chart-platform")?.value||state.chartPlatform||files[0].platform_id;
    state.chartPlatform=platform;
    bindChartControls();
    renderChartPanel();
    if(state.view==="songs")render();
  }catch(e){state.chartLoaded=true;const chartTarget=$("#chart-stage");if(chartTarget)chartTarget.innerHTML='<div class="error">'+escapeHtml(e.message)+'</div>';}
}
function bindChartControls(){
  const p=$("#chart-platform"),m=$("#chart-metric"),e=$("#chart-entity");
  if(!p||!m||!e)return;
  const platforms=[...new Set(state.observations.map(x=>x.platform_id))].sort();
  p.innerHTML=platforms.map(x=>'<option value="'+escapeHtml(x)+'">'+escapeHtml(x)+'</option>').join("");
  p.value=platforms.includes(state.chartPlatform)?state.chartPlatform:(platforms[0]||"");
  state.chartPlatform=p.value;
  const metricsFor=platform=>[...new Set(state.observations.filter(x=>x.platform_id===platform).map(x=>x.metric))];
  const entitiesFor=(platform,metric)=>[...new Set(state.observations.filter(x=>x.platform_id===platform&&x.metric===metric).map(x=>x.entity_name||x.entity_id))];
  function refreshMetrics(){
    const metrics=metricsFor(p.value);m.innerHTML=metrics.map(x=>'<option value="'+escapeHtml(x)+'">'+escapeHtml(metricLabel(x))+'</option>').join("");
    if(metrics.includes(state.chartMetric))m.value=state.chartMetric;else state.chartMetric=metrics[0]||"rank";
    refreshEntities();
  }
  function refreshEntities(){
    const entities=entitiesFor(p.value,m.value);e.innerHTML='<option value="">选择实体</option>'+entities.map(x=>'<option value="'+escapeHtml(x)+'">'+escapeHtml(x)+'</option>').join("");
    if(entities.includes(state.chartEntity))e.value=state.chartEntity;else state.chartEntity=entities[0]||"";
    renderChartPanel();
  }
  p.onchange=()=>{state.chartPlatform=p.value;refreshMetrics();};
  m.onchange=()=>{state.chartMetric=m.value;refreshEntities();};
  e.onchange=()=>{state.chartEntity=e.value;renderChartPanel();};
  p.dataset.bound="1";refreshMetrics();
}
function renderChartPanel(){
  const root=$("#chart-stage"),table=$("#chart-table"),p=$("#chart-platform")?.value||state.chartPlatform,m=$("#chart-metric")?.value||state.chartMetric,e=$("#chart-entity")?.value||state.chartEntity;
  if(!root)return;
  const rows=state.observations.filter(x=>x.platform_id===p&&x.metric===m&&(!e||(x.entity_name||x.entity_id)===e)&&typeof x.value==="number").sort((a,b)=>a.event_date.localeCompare(b.event_date));
  if(!rows.length){root.innerHTML='<div class="empty"><b>该筛选条件暂无数值记录</b>可能只有缺失状态记录，或当前实体尚未积累时间序列。</div>';if(table)table.innerHTML="";return;}
  const daily=new Map();for(const r of rows){const old=daily.get(r.event_date);if(!old||String(r.collected_at||"")>=String(old.collected_at||""))daily.set(r.event_date,r);}
  const pts=[...daily.values()].sort((a,b)=>a.event_date.localeCompare(b.event_date));
  const W=900,H=280,L=58,R=20,T=18,B=42,plotW=W-L-R,plotH=H-T-B;
  const vals=pts.map(x=>Number(x.value)),min=Math.min(...vals),max=Math.max(...vals),span=max-min||1;
  const isRank=m==="rank";
  const xy=pts.map((x,i)=>({x:L+(pts.length===1?plotW/2:i/(pts.length-1)*plotW),y:T+(isRank?(Number(x.value)-min)/span:(max-Number(x.value))/span)*plotH,r:x}));
  const line=xy.map(p=>p.x.toFixed(1)+","+p.y.toFixed(1)).join(" ");
  const grid=[0,1,2,3,4].map(i=>{const y=T+i*plotH/4;const v=isRank?min+i*span/4:max-i*span/4;return '<line x1="'+L+'" y1="'+y+'" x2="'+(W-R)+'" y2="'+y+'" stroke="#34435c" stroke-dasharray="3 5"/><text x="'+(L-9)+'" y="'+(y+4)+'" text-anchor="end" fill="#91a0b8" font-size="10">'+fmt(v)+'</text>';}).join("");
  const circles=xy.map(p=>'<circle cx="'+p.x+'" cy="'+p.y+'" r="4" fill="#65d8d0" stroke="#0e1728" stroke-width="2"><title>'+escapeHtml(p.r.event_date)+' · '+fmt(p.r.value)+' · '+escapeHtml(p.r.status)+'</title></circle>').join("");
  const ticks=[pts[0],pts[Math.floor((pts.length-1)/2)],pts[pts.length-1]].filter((x,i,a)=>a.findIndex(y=>y.event_date===x.event_date)===i);
  const labels=ticks.map(x=>{const p=xy.find(z=>z.r.event_date===x.event_date);return '<text x="'+p.x+'" y="'+(H-13)+'" text-anchor="middle" fill="#91a0b8" font-size="10">'+escapeHtml(x.event_date.slice(5))+'</text>';}).join("");
  root.innerHTML='<div class="chart-head"><div><b>'+escapeHtml((pts.find(x=>x.entity_name)?.entity_name)||e||p)+'</b><div class="panel-sub">'+escapeHtml(p)+' · '+escapeHtml(metricLabel(m))+' · '+escapeHtml(pts.find(x=>x.unit)?.unit||'')+' · '+pts.length+' 个日期点</div></div><span class="tag ok">真实观测</span></div><svg class="chart-svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+escapeHtml(p)+' '+escapeHtml(m)+' history chart">'+grid+'<polyline points="'+line+'" fill="none" stroke="#9b8cff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+circles+labels+'</svg><div class="chart-legend"><span>最新值：<b>'+fmt(pts.at(-1).value)+'</b></span><span>最小值：'+fmt(min)+'</span><span>最大值：'+fmt(max)+'</span></div>';
  if(table)table.innerHTML='<div class="table-wrap"><table><thead><tr><th>日期</th><th>平台</th><th>指标</th><th>单位/口径</th><th>数值</th><th>状态</th><th>采集时间</th><th>来源</th></tr></thead><tbody>'+pts.slice().reverse().slice(0,100).map(x=>'<tr><td>'+escapeHtml(x.event_date)+'</td><td>'+escapeHtml(x.platform_id)+'</td><td>'+escapeHtml(metricLabel(x.metric))+'</td><td>'+escapeHtml(x.unit||'—')+'</td><td>'+fmt(x.value)+'</td><td><span class="tag '+(x.status==="verified"?"ok":"warn")+'">'+escapeHtml(x.status)+'</span></td><td>'+escapeHtml(x.collected_at)+'</td><td>'+(x.source_url&&(x.source_url.startsWith("http://")||x.source_url.startsWith("https://"))?'<a href="'+escapeHtml(x.source_url)+'" target="_blank" rel="noopener">来源</a>':escapeHtml(x.source||"未记录"))+'</td></tr>').join("")+'</tbody></table></div>';
}

function placeholder(name,desc){return section(name,desc)+'<div class="empty"><b>该模块尚未接入真实数据</b>重构过程中不会使用静态示例、随机数字或虚构曲线冒充平台数据。下一步将建立独立数据表和采集接口。</div>';}

const SOCIAL_ROOT_URL="https://raw.githubusercontent.com/zzl120111/kpop-daily-board/main";
async function loadSocialData(){
 if(state.socialLoaded||state.socialLoading)return;
 state.socialLoading=true;
 try{
  const manifest=await getJson(SOCIAL_ROOT_URL+"/social/data/manifest.json");
  const tasks=[];
  for(const [platform,cfg] of Object.entries(manifest.platforms||{})){
   if(cfg.accountPath)tasks.push(getJson(SOCIAL_ROOT_URL+"/"+cfg.accountPath).then(x=>({kind:"accounts",records:x.records||[]})));
   for(const part of (cfg.metrics||[]))tasks.push(getJson(SOCIAL_ROOT_URL+"/"+part.path).then(x=>({kind:"metrics",records:x.records||[]})));
   if(cfg.connectorPath)tasks.push(getJson(SOCIAL_ROOT_URL+"/"+cfg.connectorPath).then(x=>({kind:"connectors",records:[x]})));
  }
  for(const ent of (manifest.entities||[]))tasks.push(getJson(SOCIAL_ROOT_URL+"/"+ent.path).then(x=>({kind:"entities",records:x.records||[]})));
  if(manifest.news?.latest_path)tasks.push(getJson(SOCIAL_ROOT_URL+"/"+manifest.news.latest_path).then(x=>({kind:"news",records:x.records||[]})));
  const settled=await Promise.allSettled(tasks);
  const data={manifest,accounts:[],metrics:[],connectors:[],entities:[],news:[],errors:[]};
  for(const item of settled){if(item.status!=="fulfilled"){data.errors.push(String(item.reason));continue;}const x=item.value;data[x.kind].push(...x.records);}
  data.metrics.sort((a,b)=>String(b.observed_at||"").localeCompare(String(a.observed_at||"")));
  data.news.sort((a,b)=>Date.parse(b.published_at||0)-Date.parse(a.published_at||0));
  state.socialData=data;state.socialLoaded=true;
 }catch(e){state.socialData={errors:[String(e)],accounts:[],metrics:[],connectors:[],entities:[],news:[]};state.socialLoaded=true;}
 finally{state.socialLoading=false;render();}
}
function songsView(){
 const rows=state.observations||[];
 if(!state.chartLoaded)return section("歌曲与音源数据","读取 observations 历史分区；各平台排名、播放量与指数独立保存。")+'<div class="empty"><b>正在恢复歌曲历史数据</b>正在读取数据仓库中的历史观测分区。</div>';
 const map=new Map();
 for(const r of rows){const id=r.entity_id||r.entity_name;if(!id)continue;let x=map.get(id);if(!x){x={id,name:r.entity_name||id,platforms:new Set(),metrics:new Set(),dates:[],records:0};map.set(id,x);}x.platforms.add(r.platform_id);x.metrics.add(r.metric);x.dates.push(r.event_date);x.records++;}
 const items=[...map.values()].sort((a,b)=>b.records-a.records);
 const latest=rows.reduce((m,x)=>x.event_date>m?x.event_date:m,"—");
 return section("歌曲与音源历史","来自已入库的历史观测记录；不同平台、不同指标独立呈现，不跨平台相加。")+
 '<div class="grid stats">'+card("歌曲 / 视频实体",fmt(items.length),"按 entity_id 去重")+card("观测记录",fmt(rows.length),"已读取的 JSONL 历史记录")+card("覆盖平台",fmt(new Set(rows.map(x=>x.platform_id)).size),"音源与视频平台")+card("最新观测日期",escapeHtml(latest),"按 event_date 统计")+'</div>'+
 '<div class="table-wrap"><table><thead><tr><th>歌曲 / 视频</th><th>平台数</th><th>指标类型</th><th>观测记录</th><th>覆盖日期</th></tr></thead><tbody>'+
 items.slice(0,500).map(x=>'<tr><td><b>'+escapeHtml(x.name)+'</b><div class="panel-sub">'+escapeHtml(x.id)+'</div></td><td>'+x.platforms.size+'</td><td>'+escapeHtml([...x.metrics].map(metricLabel).join("、"))+'</td><td>'+fmt(x.records)+'</td><td>'+escapeHtml(x.dates.reduce((a,b)=>a<b?a:b))+' — '+escapeHtml(x.dates.reduce((a,b)=>a>b?a:b))+'</td></tr>').join("")+
 '</tbody></table></div>'+(items.length>500?'<p class="panel-sub">显示前 500 项；完整数据仍保留在观测库中。</p>':"");
}
function socialView(){
 const d=state.socialData||{};
 if(!state.socialLoaded)return section("社交数据","读取已有分块社交数据库、账号目录及历史月度指标。")+'<div class="empty"><b>正在读取社交数据</b>正在加载账号、历史指标和来源状态。</div>';
 const latest=new Map();
 for(const r of (d.metrics||[])){const k=[r.entity_id,r.platform,r.metric].join("|");if(!latest.has(k))latest.set(k,r);}
 const rows=[...latest.values()];
 const platformCounts=Object.entries(d.manifest?.platforms||{}).map(([p,x])=>'<div class="data-item"><span>'+escapeHtml(p)+' · 历史指标</span><b>'+fmt(x.metricCount||0)+'</b></div>').join("");
 return section("社交数据","读取现有账号目录和月度快照。第三方档案快照不等同实时 API；缺少授权的数据不会推测或填零。")+
 '<div class="grid stats">'+card("实体档案",fmt(d.entities?.length||0),"来自实体分块")+card("账号映射",fmt(d.accounts?.length||0),"含验证状态")+card("历史指标记录",fmt(d.metrics?.length||0),"按平台 / 月份分区")+card("新闻线索",fmt(d.news?.length||0),"RSS 发现结果，尚非事实核验")+'</div>'+
 '<div class="grid two-col"><article class="card"><div class="panel-title">平台数据覆盖</div><div class="data-list">'+platformCounts+'</div></article><article class="card"><div class="panel-title">采集说明</div><p class="callout">关注者、订阅者、互动率均保留原平台与采集日期。趋势只对同一实体、平台、指标的多日期观测绘制。</p><p class="panel-sub">读取错误：'+fmt(d.errors?.length||0)+' 项；缺失指标不视为 0。</p></article></div>'+
 '<div class="section-head"><div><h2>社交账号与最新指标</h2><p>指标来自已存档快照；账号链接与来源保留供追溯。</p></div></div>'+
 '<div class="table-wrap"><table><thead><tr><th>艺人 / 团体</th><th>平台</th><th>指标</th><th>数值</th><th>观察日期</th><th>精度</th><th>来源</th></tr></thead><tbody>'+
 rows.slice(0,400).map(x=>'<tr><td>'+escapeHtml(x.display_name||x.entity_id)+'</td><td>'+escapeHtml(x.platform)+'</td><td>'+escapeHtml(x.metric)+'</td><td>'+fmt(x.value)+'</td><td>'+escapeHtml(x.observed_at||"—")+'</td><td>'+escapeHtml(x.precision||"未标注")+'</td><td>'+(x.source_url?'<a href="'+escapeHtml(x.source_url)+'" target="_blank" rel="noopener">来源</a>':"—")+'</td></tr>').join("")+
 '</tbody></table></div>';
}
function newsView(){
 const d=state.socialData||{};
 if(!state.socialLoaded)return section("新闻与事件","读取现有新闻发现归档。新闻线索和已核验事实分开标识。")+'<div class="empty"><b>正在读取新闻归档</b>正在加载最近一次 RSS 新闻发现结果。</div>';
 const rows=d.news||[];
 return section("新闻与事件","新闻来自 Google News RSS 发现归档，仅作为线索；引用前需核对原始发布方，不能直接视为已核实事实。")+
 '<div class="grid stats">'+card("新闻线索",fmt(rows.length),"最新归档 "+escapeHtml(d.manifest?.news?.generated_at||"未记录"))+card("关联艺人",fmt(new Set(rows.map(x=>x.entity_id).filter(Boolean)).size),"按临时实体 ID 统计")+card("新闻来源",fmt(new Set(rows.map(x=>x.source).filter(Boolean)).size),"发布方去重")+card("数据状态",rows.length?"已读取":"暂无记录","未进行自动事实确认")+'</div>'+
 '<div class="data-list">'+rows.slice(0,300).map(x=>'<article class="card" style="margin:10px 0"><div class="panel-sub">'+escapeHtml(x.entity_name||"未关联艺人")+' · '+escapeHtml(x.source||"未知来源")+' · '+escapeHtml(x.published_at||"时间未记录")+'</div><div class="panel-title">'+(x.url?'<a href="'+escapeHtml(x.url)+'" target="_blank" rel="noopener">'+escapeHtml(x.title||"无标题")+'</a>':escapeHtml(x.title||"无标题"))+'</div><p class="panel-sub">发现方式：RSS；状态：待原始来源核验</p></article>').join("")+'</div>';
}

function quality(){const q=state.artistManifest?.data_quality||{};const conflicts=q.cross_table_conflicts||[];const missing=q.missing_group_debut_dates||{};return section("数据质量审计","读取现有数据中心 manifest 中已记录的审计结果。")+'<div class="grid stats">'+card("跨表字段冲突",fmt(conflicts.length),"现有 manifest 记录的冲突条数","stat-accent")+card("别名碰撞",fmt(q.duplicate_alias_collision_count||0),"仅作为审计候选，不自动合并")+card("BK 缺失出道日期",fmt(missing.bk?.length||0),"需要逐项核验")+card("PROF 缺失出道日期",fmt(missing.prof?.length||0),"需要逐项核验")+'</div><div class="grid two-col" style="margin-top:14px"><article class="card"><div class="panel-title">代际旧数据统计</div><div class="data-list">'+Object.entries(q.generation_counts||{}).map(([k,v])=>'<div class="data-item"><span>'+k+' · 团体数</span><b>'+fmt(v.groups)+'</b></div><div class="data-item"><span>'+k+' · 旧五代标签</span><b>'+fmt(v.fifth)+'</b></div><div class="data-item"><span>'+k+' · 旧六代标签</span><b>'+fmt(v.sixth)+'</b></div>').join("")+'</div></article><article class="card"><div class="panel-title">审计结论</div><p class="callout">旧库仍使用「五代=2018–2022、六代=2023+」字段。新架构会将其保留为 legacy 标签，并按新的连续代际政策重新计算；不能直接覆盖旧字段。</p><p class="panel-sub">审计时间：'+escapeHtml(q.checked_at||"未记录")+'</p></article></div><div class="section-head"><div><h2>跨表冲突样例</h2><p>来源值冲突必须保留，不自动选择一方覆盖。</p></div></div><div class="table-wrap"><table><thead><tr><th>BK 记录</th><th>字段</th><th>BK 值</th><th>PROF 值 / 原因</th></tr></thead><tbody>'+conflicts.slice(0,80).map(x=>'<tr><td>'+escapeHtml(x.bk)+'</td><td>'+escapeHtml(x.field||"别名")+'</td><td>'+escapeHtml(x.bk_value||"—")+'</td><td>'+escapeHtml(x.profile_value||x.reason||"—")+'</td></tr>').join("")+'</tbody></table></div>';}
function render(){
 const v=state.view;$("#page-title").textContent=titles[v];
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===v));
 const root=$("#view");
 root.innerHTML=v==="overview"?overview():v==="charts"?chartsView():v==="songs"?songsView():v==="social"?socialView():v==="news"?newsView():v==="groups"?(state.db?groupsView():'<div class="empty"><b>艺人资料库尚未发布</b>已读取加密数据库索引，但公开展示副本尚未生成。</div>'):v==="quality"?quality():overview();
 if(v==="charts"||v==="songs")loadChartData();
 if(v==="social"||v==="news")loadSocialData();
 const search=$("#group-search");if(search)search.addEventListener("input",e=>{state.query=e.target.value;const pos=e.target.selectionStart;render();const next=$("#group-search");next.focus();next.setSelectionRange(pos,pos);});
 const filter=$("#generation-filter");if(filter)filter.addEventListener("change",e=>{state.groupFilter=e.target.value;render();});
}
document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===v));const root=$("#view");root.innerHTML=v==="overview"?overview():v==="charts"?chartsView():v==="groups"?(state.db?groupsView():'<div class="empty"><b>公开艺人资料库尚未生成</b>后台发布任务完成后，所有访客均可直接查看。</div>'):v==="quality"?quality():v==="songs"?placeholder("歌曲与发行","统一歌曲 ID、版本去重、发行日期和音源平台表现。"):v==="social"?placeholder("社交数据","Instagram、TikTok、YouTube、X 等平台的账号与历史观测。"):placeholder("新闻与事件","新闻来源、发布时间、事件分类、实体关联与核验状态。");if(v==="charts"){bindChartControls();loadChartData();}const s=$("#group-search");if(s)s.addEventListener("input",e=>{state.query=e.target.value;const pos=e.target.selectionStart;render();const ns=$("#group-search");ns.focus();ns.setSelectionRange(pos,pos);});const f=$("#generation-filter");if(f)f.addEventListener("change",e=>{state.groupFilter=e.target.value;render();});}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>{state.view=b.dataset.view;state.query="";$("#sidebar").classList.remove("open");render();}));
$("#refresh").addEventListener("click",refresh);$("#mobile-menu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#today").textContent=new Intl.DateTimeFormat("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());refresh();
