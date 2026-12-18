const DATA_BASE="https://raw.githubusercontent.com/zzl120111/kpop-daily-data/main";
const $=s=>document.querySelector(s);
const state={manifest:null,policy:null,db:null,view:"overview",groups:[],entities:[],selectedEntity:null,entityKindFilter:"all",groupFilter:"all",query:"",registries:null,obsManifest:null,observations:[],chartLoaded:false,chartLoading:false,chartAttempted:false,chartLoadSummary:null,chartPlatform:"",chartMetric:"rank",chartEntityIds:[],socialLoaded:false,socialLoading:false,socialData:null};
const SOCIAL_BASE="https://raw.githubusercontent.com/zzl120111/kpop-daily-board/main/";
const titles={overview:"数据总览",charts:"榜单与趋势",groups:"艺人百科",songs:"歌曲与发行",social:"社交数据",news:"新闻与事件",quality:"数据质量"};
const fmt=n=>new Intl.NumberFormat("zh-CN").format(n||0);
const metricLabel=m=>({rank:"排名",views:"播放量 / 观看量",cumulative_streams:"累计播放量",streams:"播放量",chart_score:"榜单指数",likes:"点赞",comments:"评论",followers:"粉丝数",popularity:"平台热度指数"}[m]||m);
const escapeHtml=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function setStatus(t,ok=false){$("#connection-label").textContent=t;$(".pulse").style.background=ok?"var(--green)":"var(--yellow)";}
function cdnFallback(url){
 const m=url.match(/^https:\/\/raw\.githubusercontent\.com\/([^/]+)\/([^/]+)\/([^/]+)\/(.+)$/);
 return m?"https://cdn.jsdelivr.net/gh/"+m[1]+"/"+m[2]+"@"+m[3]+"/"+m[4]:null;
}
async function fetchResource(url,kind="json"){
 let firstError;
 try{const r=await fetch(url,{cache:"no-store"});if(!r.ok)throw new Error("HTTP "+r.status+" "+url);return kind==="json"?r.json():r.text();}
 catch(e){firstError=e;}
 const fallback=cdnFallback(url);
 if(fallback){try{const r=await fetch(fallback,{cache:"no-store"});if(!r.ok)throw new Error("HTTP "+r.status+" "+fallback);return kind==="json"?r.json():r.text();}catch(e){throw new Error(String(firstError.message||firstError)+"; CDN fallback: "+String(e.message||e));}}
 throw firstError;
}
async function getJson(url){return fetchResource(url,"json");}

async function refresh(){
 setStatus("正在读取公开数据");
 try{
  const [artist,platforms,sources,obsManifest]=await Promise.all([
   getJson(DATA_BASE+"/public/artist-library.json"),
   getJson(DATA_BASE+"/registries/platforms.json"),getJson(DATA_BASE+"/registries/sources.json"),
   getJson(DATA_BASE+"/observations/index.json")
  ]);
  const publicArchiveDays=[...new Set((obsManifest.files||[]).map(f=>String(f.path||"").match(/archive\/(\d{4}-\d{2}-\d{2})\.jsonl$/)?.[1]).filter(Boolean))].sort();
  state.manifest={updated:obsManifest.updated_at||"",days:publicArchiveDays.map(date=>({date}))};
  state.artistManifest=artist;state.policy=artist.generation_policy||null;
  state.registries={platforms,sources};state.obsManifest=obsManifest;
  const names=Object.keys(artist.shards||{});
  const chunks=await Promise.all(names.map(async name=>[name,await getJson(DATA_BASE+"/"+artist.shards[name])]));
  const db={v:artist.source_version,updated:artist.source_updated};for(const pair of chunks)db[pair[0]]=pair[1];
  state.db=db;state.entities=buildEncyclopedia(db);state.groups=state.entities.filter(e=>["group","band"].includes(e.kind)&&e.genScope==="kpop_group").map(e=>({generation:{n:e.generation.number,label:e.generation.label}}));
  state.publicMeta=await getJson(DATA_BASE+"/public/artist-library-manifest.json").catch(()=>null);
  setStatus("公开数据中心已连接",true);
  $("#system-notice").innerHTML="<b>公开数据中心已连接</b><span>艺人百科、团体与成员档案、歌曲关联、历史音源观测及社交归档均从公开数据文件读取；访问者无需口令或本地解密。</span>";
  render();loadSocialData();
 }catch(e){setStatus("数据中心连接失败");$("#system-notice").innerHTML="<b>数据读取失败</b><span>"+escapeHtml(e.message)+"。请检查数据仓库公开文件。</span>";render();}
}
function groupType(rec){const t=String(rec.type||"").toLowerCase();if(/个人|solo|歌手/.test(t)&&!/组合|团体/.test(t))return false;if(/多团体|厂牌|label/.test(t))return false;if(/团|组合|乐队|group|band|duo|企划/.test(t))return true;const m=String(rec.mem||rec.members||"").split(/[、·,，/\s]+/).filter(Boolean);return m.length>=2;}
function getDebut(rec){const v=String(rec.deb||rec.debut||rec.official_debut_date||"").trim();const m=v.match(/(19|20)\d{2}/);return m?{year:Number(m[0]),raw:v,precision:/^\d{4}$/.test(v)?"year":/\d{4}[-/.年]\d{1,2}/.test(v)?"month-or-better":"partial"}:null;}
function gen(rec){if(rec?.gen_scope!=="kpop_group")return {n:null,label:"不适用",status:"not_applicable"};const d=getDebut(rec);if(!d)return {n:null,label:"待核实",status:"warn"};const y=d.year,a=[[1996,2002,1,"一代"],[2003,2011,2,"二代"],[2012,2017,3,"三代"],[2018,2022,4,"四代"],[2023,9999,5,"五代"]],g=a.find(x=>y>=x[0]&&y<=x[1]);return g?{n:g[2],label:g[3],precision:d.precision,status:d.precision==="year"?"warn":"ok"}:{n:null,label:"早期 / 待核实",status:"warn"};}
function loadGroups(db){const rows=[];const seen=new Set();for(const table of ["bk","prof"]){const obj=db?.[table];if(!obj||typeof obj!=="object")continue;for(const [key,rec] of Object.entries(obj)){if(!rec||typeof rec!=="object"||!groupType(rec))continue;const name=rec.zh||rec.name||key;const id=String(rec.id||key).toLowerCase();const dedup=table+":"+id;if(seen.has(dedup))continue;seen.add(dedup);rows.push({id,name,key,table,company:rec.co||"未记录",debut:rec.deb||"未记录",generation:gen(rec),type:rec.type||"团体",members:rec.mem||rec.members||""});}}return rows;}

function card(label,value,foot,accent=""){return '<article class="card"><div class="stat-label">'+label+'</div><div class="stat-value '+accent+'">'+value+'</div><div class="stat-foot">'+foot+'</div></article>';}
function section(title,sub){return '<div class="section-head"><div><h2>'+title+'</h2><p>'+sub+'</p></div></div>';}
function generationBars(){const gs=state.policy?.generations||[];const counts=gs.map(g=>({g,count:state.groups.filter(x=>x.generation.n===g.number).length}));const max=Math.max(1,...counts.map(x=>x.count));return '<div class="bar-list">'+counts.map(x=>'<div class="bar-row"><span>'+x.g.label+'</span><div class="bar-track"><div class="bar-fill" style="width:'+(x.count/max*100)+'%"></div></div><span class="bar-count">'+fmt(x.count)+'</span></div>').join("")+'</div>';}
function overview(){
 const m=state.manifest||{},a=state.artistManifest||{},days=m.days||[],files=state.obsManifest?.files||[],records=files.reduce((n,x)=>n+Number(x.records||0),0),platforms=new Set(files.map(x=>x.platform_id)).size,social=state.socialData||{};
 return '<div class="grid stats">'+card("公开历史归档",fmt(days.length),"无需解密的 JSONL 历史快照")+card("历史观测分区",fmt(files.length),"已登记的 JSONL 数据分区")+card("观测记录",fmt(records),"各平台原始记录，不跨平台合并")+card("覆盖平台",fmt(platforms),"排名、播放量及其他指标")+'</div>'+
 section("数据仓库连接状态","以下数字来自已读取的公开索引，不使用静态占位数值。")+
 '<div class="grid two-col"><article class="card"><div class="panel-title">数据清单</div><div class="data-list">'+
 '<div class="data-item"><span>公开观测索引更新时间</span><b>'+escapeHtml(m.updated||"未读取")+'</b></div>'+
 '<div class="data-item"><span>最新公开归档日期</span><b>'+escapeHtml(days.at(-1)?.date||"未读取")+'</b></div>'+
 '<div class="data-item"><span>艺人数据库版本</span><b>'+escapeHtml(("公开资料库 v"+(a.source_version||"—")))+'</b></div>'+
 '<div class="data-item"><span>艺人库记录量</span><b>'+fmt(Object.values(a.tables||{}).reduce((x,y)=>x+Number(y||0),0))+'</b></div>'+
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
function songsView(){
 const rows=state.observations||[],catalog=state.db?.songs?.s||{};
 if(!state.chartLoaded)return section("歌曲与发行","读取 843 条歌曲目录记录及平台历史观测。")+'<div class="empty"><b>正在读取歌曲历史数据</b>正在加载数据仓库的 JSONL 分区。</div>';
 const map=new Map();for(const r of rows){const id=r.entity_id||r.entity_name;if(!id)continue;let x=map.get(id);if(!x){x={id,name:r.entity_name||id,platforms:new Set(),metrics:new Set(),dates:[],records:0};map.set(id,x);}x.platforms.add(r.platform_id);x.metrics.add(r.metric);x.dates.push(r.event_date);x.records++;}
 const items=[...map.values()].sort((a,b)=>b.records-a.records),songs=Object.entries(catalog).map(([key,v])=>({key,...(v||{})})).sort((a,b)=>String(a.t||a.key).localeCompare(String(b.t||b.key)));
 const latest=rows.reduce((m,x)=>x.event_date>m?x.event_date:m,"—"),earliest=rows.reduce((m,x)=>x.event_date<m?x.event_date:m,"—");
 const catalogRows=songs.slice(0,500).map(x=>'<tr><td><b>'+escapeHtml(x.t||x.key)+'</b><div class="panel-sub">'+escapeHtml(x.key)+'</div></td><td>'+escapeHtml((x.ar||[]).join("、"))+'</td><td>'+fmt(Object.keys(x.p||{}).length)+'</td><td>'+escapeHtml(x.f||"—")+' — '+escapeHtml(x.l||"—")+'</td><td>'+escapeHtml(x.bp||"—")+' · '+escapeHtml(x.b??"—")+'</td></tr>').join("");
 return section("歌曲与发行","合并歌曲目录与音源历史观测；各平台指标独立保存，不跨平台相加。")+
 '<div class="grid stats">'+card("歌曲目录",fmt(songs.length),"已恢复歌曲实体")+card("观测歌曲 / 视频",fmt(items.length),"按 entity_id 去重")+card("观测记录",fmt(rows.length),"JSONL 历史记录")+card("实际观测区间",escapeHtml(earliest+" — "+latest),"仅展示仓库中可验证的历史日期")+'</div>'+
 '<div class="section-head"><div><h2>歌曲目录</h2><p>展示歌曲标题、艺人关联、覆盖平台与观察区间。</p></div></div>'+
 '<div class="table-wrap"><table><thead><tr><th>歌曲</th><th>艺人 / 团体</th><th>平台数</th><th>观察区间</th><th>最佳记录</th></tr></thead><tbody>'+catalogRows+'</tbody></table></div>'+
 '<div class="section-head"><div><h2>历史观测汇总</h2><p>排名、播放量、累计播放量等数据保留各自平台与指标。</p></div></div>'+
 '<div class="table-wrap"><table><thead><tr><th>歌曲 / 视频</th><th>平台数</th><th>指标类型</th><th>观测记录</th><th>覆盖日期</th></tr></thead><tbody>'+
 items.slice(0,500).map(x=>'<tr><td><b>'+escapeHtml(x.name)+'</b><div class="panel-sub">'+escapeHtml(x.id)+'</div></td><td>'+x.platforms.size+'</td><td>'+escapeHtml([...x.metrics].map(metricLabel).join("、"))+'</td><td>'+fmt(x.records)+'</td><td>'+escapeHtml(x.dates.reduce((a,b)=>a<b?a:b))+' — '+escapeHtml(x.dates.reduce((a,b)=>a>b?a:b))+'</td></tr>').join("")+
 '</tbody></table></div>';
}
function socialView(){
 const d=state.socialData||{};
 if(!state.socialLoaded)return section("社交数据","读取现有分块社交数据库、账号目录及历史月度指标。")+'<div class="empty"><b>正在读取社交数据</b>正在加载账号、历史指标和来源状态。</div>';
 const latest=new Map();
 for(const r of (d.metrics||[])){const k=[r.entity_id,r.platform,r.metric].join("|"),old=latest.get(k);if(!old||String(r.observed_at||"")>String(old.observed_at||""))latest.set(k,r);}
 const rows=[...latest.values()];
 const platformCounts=Object.entries(d.manifest?.platforms||{}).map(([p,x])=>'<div class="data-item"><span>'+escapeHtml(p)+' · 历史指标</span><b>'+fmt(x.metricCount||0)+'</b></div>').join("");
 const accounts=d.accounts||[],entities=d.entities||[],status=d.collectionStatus||{};
 const accountRows=accounts.map(x=>'<tr><td>'+escapeHtml(x.entity_id)+'</td><td>'+escapeHtml(x.platform)+'</td><td>'+(x.url?'<a href="'+escapeHtml(x.url)+'" target="_blank" rel="noopener">'+escapeHtml(x.handle||x.url)+'</a>':escapeHtml(x.handle||"未记录"))+'</td><td>'+escapeHtml(x.verification||"未核实")+'</td><td>'+escapeHtml(x.provenance?.checked_at||"—")+'</td></tr>').join("");
 const entityRows=entities.slice(0,150).map(x=>{const name=String(x.display_name||x.entity_id||"").toLowerCase(),match=(state.entities||[]).find(e=>[e.name,...e.aliases].some(a=>String(a).toLowerCase()===name));const gen=x.entity_type==="solo"?"不适用":(match?match.generation.label:"待核实");return '<tr><td>'+escapeHtml(x.display_name||x.entity_id)+'</td><td>'+escapeHtml(x.entity_type||"—")+'</td><td>'+escapeHtml(x.official_debut_date||"—")+'</td><td>'+escapeHtml(gen)+'</td><td>'+escapeHtml(x.agency||"—")+'</td></tr>';}).join("");
 const readiness=Object.entries(status.platforms||d.manifest?.platforms||{}).map(([p,v])=>'<div class="data-item"><span>'+escapeHtml(p)+'</span><b>'+escapeHtml(typeof v==="string"?v:(v.connectorStatus||"已登记"))+'</b></div>').join("");const readinessNotes=(status.readiness||[]).map(x=>'<li>'+escapeHtml(x)+'</li>').join("");
 return section("社交数据","读取账号映射、实体目录、平台月度快照和连接状态。第三方档案快照不等同实时 API；缺少授权的数据不会推测或填零。")+(d.errors?.length?'<div class="callout">部分文件读取失败：'+escapeHtml(d.errors.slice(0,8).join("；"))+(d.errors.length>8?"；另有 "+(d.errors.length-8)+" 项":"")+'</div>':"")+
 '<div class="grid stats">'+card("艺人 / 团体档案",fmt(entities.length),"社交实体分块")+card("账号映射",fmt(accounts.length),"账号与平台对应关系")+card("历史指标",fmt(d.metrics?.length||0),"平台月度快照")+card("公开评论",fmt(d.comments?.length||0),"不保存评论者身份")+'</div>'+
 '<div class="grid two-col"><article class="card"><div class="panel-title">平台历史指标覆盖</div><div class="data-list">'+platformCounts+'</div></article><article class="card"><div class="panel-title">采集连接状态</div><div class="data-list">'+readiness+'</div><p class="panel-sub">最新采集：'+escapeHtml(status.generated_at||d.manifest?.generated_at||"未记录")+' · 错误：'+fmt(d.errors?.length||0)+'</p><ul class="panel-sub">'+readinessNotes+'</ul></article></div>'+
 '<div class="section-head"><div><h2>社交账号映射</h2><p>仅展示已登记账号；候选账号不会伪装成已验证账号。</p></div></div>'+
 '<div class="table-wrap"><table><thead><tr><th>实体</th><th>平台</th><th>账号</th><th>核验状态</th><th>核验日期</th></tr></thead><tbody>'+accountRows+'</tbody></table></div>'+
 '<div class="section-head"><div><h2>艺人 / 团体目录</h2><p>临时社交实体 ID 与百科实体分开保存，未完成身份映射前不强行合并。</p></div></div>'+
 '<div class="table-wrap"><table><thead><tr><th>实体</th><th>类型</th><th>出道日期</th><th>代际标签</th><th>公司</th></tr></thead><tbody>'+entityRows+'</tbody></table></div>'+
 '<div class="section-head"><div><h2>平台最新指标</h2><p>趋势只对同一实体、平台、指标的多日期观测绘制。</p></div></div>'+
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


function entityKind(r){const t=String(r?.type||"").toLowerCase();if(/个人歌手|个人艺人|个人|solo|singer|rapper|艺人/.test(t))return "solo";if(/厂牌|多团体|multi.group|label/.test(t))return "organization";if(/乐队|band/.test(t))return "band";if(/团体|组合|男团|女团|混声|企划|二人组|group|duo/.test(t))return "group";return String(r?.mem||r?.members||"").split(/[、·,，;；\s]+/).filter(Boolean).length>=2?"group":"artist";}
function entityDebut(r){return String(r?.official_debut_date||r?.deb||r?.debut||r?.date||"").trim();}
function entityGeneration(e){if(!["group","band"].includes(e.kind))return {label:"不适用",number:null,status:"not_applicable"};if(["non_kpop","project_parent","not_applicable"].includes(e.genScope))return {label:"不适用",number:null,status:"not_applicable"};if(e.genScope!=="kpop_group")return {label:"待核实",number:null,status:"unverified"};const m=(e.debut||"").match(/(?:19|20)\d{2}/);if(!m)return {label:"待核实",number:null,status:"unverified"};const y=+m[0],a=[[1996,2002,1,"一代"],[2003,2011,2,"二代"],[2012,2017,3,"三代"],[2018,2022,4,"四代"],[2023,9999,5,"五代"]],g=a.find(x=>y>=x[0]&&y<=x[1]);return g?{label:g[3],number:g[2],status:/^\d{4}$/.test(e.debut)?"year_precision":"assigned"}:{label:"早期 / 待核实",number:null,status:"unverified"};}
function buildEncyclopedia(db){
 const map=new Map(),seen=new Set(),aliasIndex=new Map(),registry=Array.isArray(db?.entity_registry?.records)?db.entity_registry.records:[],links=Array.isArray(db?.entity_registry?.links)?db.entity_registry.links:[],linkMap=new Map();
 const norm=x=>String(x||"").normalize("NFKC").toLowerCase().replace(/[^0-9a-z\u3400-\u9fff\uac00-\ud7a3]/g,"");
 const overrides=Array.isArray(db?.group_overrides?.overrides)?db.group_overrides.overrides:[];
 for(const tableName of ["prof","bk"]){
  for(const [key,record] of Object.entries(db?.[tableName]||{})){
   const names=new Set([key,record?.name,record?.zh,record?.en,record?.aka,...(Array.isArray(record?.keys)?record.keys:[])].map(norm).filter(Boolean));
   for(const o of overrides){
    const targets=new Set([norm(o.entity_id),...(o.aliases||[]).map(norm)].filter(Boolean));
    if(![...names].some(n=>targets.has(n)))continue;
    record.gen_scope=o.gen_scope||"unverified";record.gen=o.generation||"待核实";record.generation_label=record.gen;
    record.generation_status=record.gen_scope==="kpop_group"&&record.gen!=="待核实"?"assigned":"unverified";
    record.deb=o.official_debut_date||record.deb;record.gen_note=o.reason||"";record.gen_override_status=o.status||"review_required";
   }
  }
 }

 const owners=new Map();
 for(const t of ["bk","prof"]){for(const [k,r] of Object.entries(db?.[t]||{})){const values=new Set([k,r?.zh,r?.name,r?.en,r?.aka,...(Array.isArray(r?.keys)?r.keys:[])].map(norm).filter(Boolean));for(const v of values){if(!owners.has(v))owners.set(v,{bk:new Set(),prof:new Set()});owners.get(v)[t].add(k);}}}
 const ambiguous=new Set(Object.keys(db?.ambig||{}).map(norm));
 const aliasesByCanonical=new Map();for(const [alias,canonical] of Object.entries(db?.alias||{})){const c=norm(canonical),al=norm(alias);if(!c||!al||ambiguous.has(c)||ambiguous.has(al))continue;if(!aliasesByCanonical.has(c))aliasesByCanonical.set(c,[]);aliasesByCanonical.get(c).push(alias);}
 const safeAlias=v=>{if(!v||ambiguous.has(v))return false;const o=owners.get(v);return !o||(o.bk.size<=1&&o.prof.size<=1);};
 for(const l of links)if(l.bk&&l.prof){linkMap.set("bk:"+l.bk,l.entity_id);linkMap.set("prof:"+l.prof,l.entity_id);}
 function add(id,t,k,r,meta={}){
  if(!r||typeof r!=="object")return;
  const raw=[k,r.zh,r.name,r.en,r.aka,...(Array.isArray(r.keys)?r.keys:[]),...(Array.isArray(meta.aliases)?meta.aliases:[])].filter(Boolean);
  for(const v of [...raw]){const n=norm(v);if(n)for(const alias of aliasesByCanonical.get(n)||[])raw.push(alias);}
  if(!id){for(const v of raw){
   const n=norm(v),candidate=safeAlias(n)&&aliasIndex.get(n),prior=candidate&&map.get(candidate);
   if(!prior)continue;
   const datePrefix=d=>d.match(/^(?:19|20)\d{2}(?:-\d{2}(?:-\d{2})?)?/)?.[0]||"";
   const companyKey=c=>norm(c).replace(/(?:entertainment|娱乐|娛樂|엔터테인먼트)$/u,"");
   const a=datePrefix(prior.debut||""),b=datePrefix(entityDebut(r));
   const aCompany=companyKey(prior.company),bCompany=companyKey(r.co||r.company||r.label);
   if(a&&b&&!a.startsWith(b)&&!b.startsWith(a)&&aCompany&&bCompany&&aCompany!==bCompany)continue;
   id=candidate;break;
  }}
  id=String(id||"kp:"+t+":"+k);
  if(!map.has(id))map.set(id,{id,name:meta.name||r.zh||r.name||r.en||k,aliases:new Set(),records:[],tables:new Set(),debut:meta.debut||entityDebut(r),type:meta.type||r.type||"",company:"",members:"",site:"",kind:"artist",genScope:r.gen_scope||meta.gen_scope||"unverified"});
  const e=map.get(id);if(e.genScope==="unverified"&&r.gen_scope)e.genScope=r.gen_scope;
  e.records.push({table:t,key:k,rec:r});e.tables.add(t);
  for(const v of raw){e.aliases.add(String(v));const n=norm(v);if(safeAlias(n)&&!aliasIndex.has(n))aliasIndex.set(n,id);}
  if(!e.debut)e.debut=entityDebut(r);if(!e.type)e.type=r.type||meta.type||"";if(!e.company)e.company=r.co||r.company||r.label||"";if(!e.members)e.members=r.mem||r.members||"";if(!e.site)e.site=r.site||r.website||r.url||"";if(!e.name||e.name===k)e.name=meta.name||r.zh||r.name||r.en||k;seen.add(t+":"+k);
 }
 for(const r of registry){const t=String(r.source_table||""),k=String(r.source_key||""),rec=db?.[t]?.[k];if(rec)add(r.entity_id,t,k,rec,r);else if(r.entity_id)add(r.entity_id,t||"registry",k||r.name,r,r);}
 for(const t of ["bk","prof"]){const table=db?.[t];if(table&&typeof table==="object")for(const [k,r] of Object.entries(table))if(!seen.has(t+":"+k))add(linkMap.get(t+":"+k),t,k,r);}
 const creditOwners=new Map();
 for(const e of map.values())for(const name of [e.name,...e.aliases]){
  const key=songCreditKey(name);if(!key||ambiguous.has(norm(name)))continue;
  if(!creditOwners.has(key))creditOwners.set(key,new Set());
  creditOwners.get(key).add(e.id);
 }
 for(const e of map.values()){e.aliases=[...e.aliases];e.kind=entityKind({type:e.type,mem:e.members});e.generation=entityGeneration(e);e.searchText=[e.name,e.type,e.company,e.debut,...e.aliases].join(" ").toLowerCase();e.bio=findBio(db,e);e.membersList=findMembers(db,e);e.songs=findSongs(db,e,creditOwners);e.conflicts=entityConflicts(e);e.image=entityImage(e);}
 return [...map.values()].sort((a,b)=>a.name.localeCompare(b.name));
}
function findBio(db,e){const keys=new Set([e.name,...e.aliases].map(x=>String(x).toLowerCase())),rows=db?.bio;if(Array.isArray(rows))return rows.filter(x=>keys.has(String(x?.name||x?.artist||x?.key||"").toLowerCase())||(Array.isArray(x?.keys)&&x.keys.some(k=>keys.has(String(k).toLowerCase()))));if(rows&&typeof rows==="object")return Object.entries(rows).filter(([k,v])=>keys.has(k.toLowerCase())||keys.has(String(v?.name||v?.artist||"").toLowerCase())).map(([key,v])=>({key,...(v&&typeof v==="object"?v:{text:v})}));return [];}
function findMembers(db,e){
 const found=new Map(),norm=x=>String(x||"").normalize("NFKC").toLowerCase().replace(/[^0-9a-z\u3400-\u9fff\uac00-\ud7a3]/g,"");
 const aliases=new Set([e.name,...e.aliases,...e.records.map(x=>x.key)].map(norm).filter(Boolean)),table=db?.memx||{},rel=db?.membk||{};
 function add(name,detail){if(!name)return;const n=String(name).trim();if(n.length<2)return;const k=norm(n);if(!k)return;const old=found.get(k)||{};found.set(k,{name:n,detail:detail||old.detail||null});}
 const directNames=String(e.members||"").split(/[、·,，;；/\n]+/).map(x=>x.trim()).filter(Boolean);
 const rows=Array.isArray(rel)?rel.map((v,i)=>[String(i),v]):Object.entries(rel);
 for(const [key,val] of rows){
  const obj=val&&typeof val==="object"&&!Array.isArray(val)?val:{};
  const groupRef=norm(obj.group||obj.group_name||obj.parent_group||obj.group_id||obj.bk||obj.team||obj.g||"");
  const suffix=norm(String(key).includes("@")?String(key).split("@").pop():"");
  if((groupRef&&aliases.has(groupRef))||(suffix&&aliases.has(suffix))){
   if(Array.isArray(val))val.forEach(v=>add(v?.name||v?.member_name||v,v));
   else if(obj.name||obj.member_name||obj.member)add(obj.name||obj.member_name||obj.member,obj);
   else if(typeof val==="string")add(val,null);
  }
 }
 if(!found.size)directNames.forEach(name=>add(name,null));
 for(const [key,val] of Object.entries(table)){
  const obj=val&&typeof val==="object"?val:{},name=obj.name||obj.zh||obj.member_name||key;
  const k=norm(name);if(found.has(k))found.set(k,{...found.get(k),detail:{...(found.get(k).detail||{}),...obj}});
 }
 return [...found.values()].map(x=>({name:x.name,detail:x.detail}));
}
// Track-title aliases (songs.s[].al) are never artist credits.
function songCreditKey(value){return typeof value==="string"?value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu,""):"";}
function findSongs(db,e,owners){
 const src=db?.songs?.s||db?.songs,rows=Array.isArray(src)?src:Object.entries(src||{}).map(([key,v])=>({key,...(v&&typeof v==="object"?v:{title:v})}));
 const isIdentity=name=>String(name||"")===e.id;
 const isUniqueName=name=>{const ids=owners.get(songCreditKey(name));return ids?.size===1&&ids.has(e.id);};
 return rows.filter(r=>{
  if(!r||typeof r!=="object")return false;
  if([r.entity_id,r.group_id,r.artist_id].some(isIdentity))return true;
  const credits=[r.group,r.artist,r.artist_name,...(Array.isArray(r.artists)?r.artists:[]),...(Array.isArray(r.ar)?r.ar:[])];
  return credits.some(credit=>credit&&typeof credit==="object"
   ? [credit.entity_id,credit.group_id,credit.artist_id].some(isIdentity)||isUniqueName(credit.name)
   : isUniqueName(credit));
 }).slice(0,100);
}
function entityConflicts(e){const out=[];for(const field of ["deb","type","co","mem","style","site","name","zh","en"]){const vals=e.records.map(x=>({table:x.table,key:x.key,value:x.rec[field]})).filter(x=>x.value!=null&&String(x.value).trim());if(new Set(vals.map(x=>String(x.value))).size>1)out.push({field,values:vals});}return out;}
function entityImage(e){for(const x of e.records){const v=x.rec.img||x.rec.image||x.rec.photo||x.rec.pic||x.rec.avatar||x.rec.cover;if(typeof v==="string"&&(v.startsWith("https://")||v.startsWith("http://")))return v;}return "";}
function entityField(e,fs){for(const x of e.records)for(const f of fs)if(x.rec[f]!=null&&String(x.rec[f]).trim())return String(x.rec[f]);return "";}
function kindLabel(k){return ({group:"团体",band:"乐队",solo:"个人艺人",artist:"艺人",organization:"企划 / 厂牌"})[k]||"艺人";}
function groupsView(){
 const all=state.entities||[],q=state.query.toLowerCase().trim(),kind=state.entityKindFilter||"all",gf=state.groupFilter||"all",sel=state.selectedEntity?all.find(x=>x.id===state.selectedEntity):null;
 const list=all.filter(e=>(kind==="all"||(kind==="groups"&&["group","band"].includes(e.kind))||(kind==="solo"&&["solo","artist"].includes(e.kind))||(kind==="org"&&e.kind==="organization"))&&(gf==="all"||(gf==="unknown"&&e.generation.status==="unverified")||String(e.generation.number)===gf)&&(!q||e.searchText.includes(q)));
 const groups=all.filter(e=>["group","band"].includes(e.kind)&&e.genScope==="kpop_group"),fourth=groups.filter(e=>e.generation.number===4).length,fifth=groups.filter(e=>e.generation.number===5).length;
 const head=section("K-POP 艺人百科","统一检索团体、个人、乐队与企划实体；使用稳定实体 ID，保留跨表冲突和别名来源。");
 const stats='<div class="grid stats">'+card("百科实体",fmt(all.length),"实体索引与原始表")+card("团体 / 乐队",fmt(groups.length),"不把个人艺人计入代际")+card("四代团体",fmt(fourth),"2018–2022 常见划分")+card("五代团体",fmt(fifth),"2023 年起常见划分")+'</div>';
 if(sel)return head+stats+'<div class="entity-back"><button class="btn secondary" id="entity-back">← 返回列表</button><span class="panel-sub">'+escapeHtml(sel.id)+'</span></div>'+entityDetailView(sel);
 const toolbar='<div class="ency-toolbar"><input class="search" id="entity-search" placeholder="搜索团体、艺人、韩文名、英文名或别名…" value="'+escapeHtml(state.query)+'"><select class="select" id="entity-kind"><option value="all">全部实体</option><option value="groups">团体 / 乐队</option><option value="solo">个人艺人</option><option value="org">企划 / 厂牌</option></select><select class="select" id="generation-filter"><option value="all">全部代际</option><option value="1">一代</option><option value="2">二代</option><option value="3">三代</option><option value="4">四代</option><option value="5">五代</option><option value="unknown">待核实</option></select><span class="tag">'+fmt(list.length)+' 条结果</span></div>';
 const cards=list.slice(0,600).map(e=>'<button class="entity-card" data-entity-id="'+escapeHtml(e.id)+'">'+(e.image?'<img class="entity-avatar" src="'+escapeHtml(e.image)+'" alt="" loading="lazy">':'<span class="entity-avatar entity-avatar-fallback">'+escapeHtml(e.name.slice(0,1))+'</span>')+'<span class="entity-card-main"><b>'+escapeHtml(e.name)+'</b><small>'+escapeHtml(e.type||kindLabel(e.kind))+' · '+escapeHtml(e.company||"公司未记录")+'</small><small>出道：'+escapeHtml(e.debut||"待核实")+'</small></span><span class="tag">'+escapeHtml(e.generation.label)+'</span></button>').join("");
 return head+stats+toolbar+'<div class="entity-grid">'+(cards||'<div class="empty">没有匹配记录。</div>')+'</div>'+(list.length>600?'<p class="panel-sub">显示前 600 项，请缩小搜索范围。</p>':"");}
function entityDetailView(e){
 const scopeLabel=e.genScope==="kpop_group"?"K-pop 团体，参与代际判定":e.genScope==="non_kpop"?"非 K-pop 艺人，不参与代际":e.genScope==="project_parent"?"企划母体，不参与代际":e.generation.status==="unverified"?"K-pop 身份或出道资料待核实":e.kind==="solo"?"个人艺人，不参与代际":"不适用";
 const meta=[["所属公司",e.company],["出道日期",e.debut],["实体类型",e.type||kindLabel(e.kind)],["官方主页",e.site],["原始数据表",[...e.tables].join(" / ")],["别名数量",e.aliases.length],["代际判定范围",scopeLabel]].map(([k,v])=>'<div class="entity-meta-item"><span>'+escapeHtml(k)+'</span><b>'+escapeHtml(v||"未记录")+'</b></div>').join("");
 const desc=entityField(e,["intro","description","bio","summary","profile","about","desc","lead","sub"]),bio=e.bio.map(x=>{const v=x.text||x.txt||x.bio||x.content||x.description||x.intro||x.summary||"";return v?'<p>'+escapeHtml(v)+'</p>':"";}).join("");
 const members=e.membersList.length?e.membersList.map(m=>'<article class="member-card"><b>'+escapeHtml(m.name)+'</b><span class="panel-sub">'+escapeHtml(m.detail?.birth||m.detail?.birth_date||m.detail?.dob||"生日未记录")+'</span><span class="panel-sub">'+escapeHtml(m.detail?.nationality||m.detail?.country||"国籍未记录")+'</span></article>').join(""):'<div class="empty">未能从当前数据库可靠解析成员关系。</div>';
 const songs=e.songs.length?'<div class="table-wrap"><table><thead><tr><th>作品</th><th>首次观测</th><th>类型</th></tr></thead><tbody>'+e.songs.map(x=>'<tr><td>'+escapeHtml(x.title||x.name||x.canonical_title||x.t||x.key||"未命名")+'</td><td>'+escapeHtml(x.release_date||x.date||x.f||"未记录")+'</td><td>'+escapeHtml(x.type||x.kind||"未标注")+'</td></tr>').join("")+'</tbody></table></div>':'<div class="empty">当前百科包没有足够的明确作品关联记录。</div>';
 const aliases=e.aliases.map(x=>'<span class="tag">'+escapeHtml(x)+'</span>').join(" ");
 const conflicts=e.conflicts.length?'<div class="table-wrap"><table><thead><tr><th>字段</th><th>原始表</th><th>保留值</th></tr></thead><tbody>'+e.conflicts.flatMap(c=>c.values.map(v=>'<tr><td>'+escapeHtml(c.field)+'</td><td>'+escapeHtml(v.table+":"+v.key)+'</td><td>'+escapeHtml(v.value)+'</td></tr>')).join("")+'</tbody></table></div>':'<span class="tag ok">未发现跨表字段冲突</span>';
 const hero=e.image?'<img class="entity-hero-image" src="'+escapeHtml(e.image)+'" alt="">':'<div class="entity-hero-image entity-avatar-fallback">'+escapeHtml(e.name.slice(0,1))+'</div>';
 return '<div class="entity-hero">'+hero+'<div><div class="eyebrow">ARTIST PROFILE</div><h2>'+escapeHtml(e.name)+'</h2><p>'+escapeHtml(e.type||kindLabel(e.kind))+' · '+escapeHtml(e.generation.label)+'</p><div class="entity-aliases">'+aliases+'</div></div></div><div class="entity-meta-grid">'+meta+'</div>'+
 '<div class="grid two-col"><article class="card"><div class="panel-title">艺人简介</div>'+(desc?'<p>'+escapeHtml(desc)+'</p>':bio||'<p class="panel-sub">暂无简介文本。</p>')+'</article><article class="card"><div class="panel-title">身份判定</div><p class="panel-sub">代际范围：'+escapeHtml(scopeLabel)+'。代际只按团体正式出道日期计算，不使用歌曲年份或媒体标签。日期状态：'+escapeHtml(e.generation.status)+'</p></article></div>'+
 '<div class="section-head"><div><h2>成员资料</h2><p>仅展示数据库中可匹配的成员。</p></div></div><div class="member-grid">'+members+'</div>'+
 '<div class="section-head"><div><h2>音乐作品</h2><p>按明确实体关联提取。</p></div></div>'+songs+
 '<div class="section-head"><div><h2>别名与身份映射</h2></div></div><div class="entity-aliases">'+aliases+'</div>'+
 '<div class="section-head"><div><h2>跨表冲突审计</h2><p>冲突值并列保留，不静默覆盖。</p></div></div>'+conflicts;
}
function lockedEncyclopedia(){return section("K-POP 艺人百科","公开艺人数据库尚未加载。")+"<div class='empty'><b>艺人百科数据尚未加载</b>请刷新数据中心；访问者不需要解密口令。</div>";}

function quality(){
 const all=state.entities||[],profiles=Object.values(state.db?.prof||{}),kpopProfiles=profiles.filter(r=>r.gen_scope==="kpop_group"),nonKpopProfiles=profiles.filter(r=>r.gen_scope==="non_kpop"),groups=all.filter(e=>["group","band"].includes(e.kind)&&e.genScope==="kpop_group"),counts={};
 for(const r of kpopProfiles){const k=r.gen||"待核实";counts[k]=(counts[k]||0)+1;}
 const audit=state.db?.audit||{},warnings=audit.warnings||[],overrides=state.db?.group_overrides?.overrides||[],conflicts=all.reduce((n,e)=>n+e.conflicts.length,0),ambiguous=Object.keys(state.db?.ambig||{}).length;
 return section("数据质量审计","原始资料表与去重后实体分开统计；代际只适用于明确标记的 K-pop 团体。")+
 '<div class="grid stats">'+card("百科实体",fmt(all.length),"跨表别名安全合并后")+card("K-pop 团体档案",fmt(kpopProfiles.length),"PROF 原始档案数")+card("非 K-pop 档案",fmt(nonKpopProfiles.length),"不参与代际判定")+card("跨表字段冲突",fmt(conflicts),"保留原值并列，不静默覆盖")+card("代际人工覆盖",fmt(overrides.length),"已核实 / 待核实边界案例")+'</div>'+
 '<div class="grid two-col"><article class="card"><div class="panel-title">K-pop 团体原始代际分布</div><div class="data-list">'+Object.entries(counts).map(([k,v])=>'<div class="data-item"><span>'+escapeHtml(k)+'</span><b>'+fmt(v)+' 个档案</b></div>').join("")+'</div><p class="panel-sub">一代约 1996–2002；二代约 2003–2011；三代约 2012–2017；四代约 2018–2022；五代自 2023 年起。粉丝圈常见范围，非官方统一标准。</p></article><article class="card"><div class="panel-title">数据质量与边界</div><div class="data-list"><div class="data-item"><span>实体级 K-pop 团体</span><b>'+fmt(groups.length)+'</b></div><div class="data-item"><span>待核实原始档案</span><b>'+fmt(kpopProfiles.filter(r=>r.gen==="待核实").length)+'</b></div><div class="data-item"><span>歧义别名保留</span><b>'+fmt(ambiguous)+'</b></div><div class="data-item"><span>已合并简介重复项</span><b>'+fmt(audit.bio_duplicate_records_merged?.length||0)+'</b></div></div><p class="panel-sub">资料库版本：'+escapeHtml(state.artistManifest?.source_version||"—")+' · 更新时间：'+escapeHtml(state.artistManifest?.source_updated||"—")+'</p></article></div>'+
 '<div class="section-head"><div><h2>来源审计提示</h2><p>保留存在争议或需要人工复核的事项，不自动强行归类。</p></div></div>'+
 '<div class="data-list">'+warnings.map(x=>'<article class="card" style="margin:8px 0"><p>'+escapeHtml(x)+'</p></article>').join("")+'</div>'+
 '<div class="section-head"><div><h2>代际覆盖与边界案例</h2><p>逐项记录确认依据；待核实案例不会被强行计入代际。</p></div></div>'+
 '<div class="data-list">'+overrides.map(x=>'<article class="card" style="margin:8px 0"><b>'+escapeHtml(x.entity_id)+'</b><p>'+escapeHtml(x.reason)+'</p><span class="panel-sub">'+escapeHtml(x.status||"review_required")+' · '+escapeHtml(x.generation||"待核实")+'</span></article>').join("")+'</div>'+
 '<p class="callout">非 K-pop 艺人、个人歌手、企划母体均标记为「不适用」。无法确认的团体显示「待核实」。第六代尚未形成稳定共识，因此不建立第六代分类。</p>';
}
async function fetchText(url){return fetchResource(url,"text");}
function parseJsonl(t){return t.split(/\r?\n/).filter(Boolean).map(line=>{try{return JSON.parse(line)}catch(e){return null}}).filter(Boolean);}
function chartCopyKey(row){
 if(row.metric!=="rank"||!Number.isInteger(row.value)||typeof row.entity_name!=="string"||!row.entity_name.trim())return null;
 return JSON.stringify([row.platform_id,row.event_date,row.value,row.entity_name.normalize("NFKC").trim().toLowerCase()]);
}
function joinObservationPartitions(parts){
 const archiveCopies=new Set();
 for(const part of parts)if(/^archive\/\d{4}-\d{2}-\d{2}\.jsonl$/.test(part.path)){
  for(const row of part.rows){const key=chartCopyKey(row);if(key)archiveCopies.add(key);}
 }
 const dedup=new Map();
 let suppressed=0;
 for(const part of parts)for(const row of part.rows){
  if(!row.entity_id||!row.platform_id||!row.metric||!row.event_date)continue;
  // A backfill from the old daily HTML is a copy, not a second occurrence of an identical rank.
  const copy=chartCopyKey(row);
  if(copy&&String(row.observation_id||"").startsWith("legacy:")&&archiveCopies.has(copy)){suppressed++;continue;}
  const ids=[row.entity_id,row.platform_id,row.metric,row.event_date];
  // Preserve separate ranked entries without merging on the song's canonical ID alone.
  if(row.metric==="rank")ids.push(row.value,row.chart_entry_id||"");
  const key=JSON.stringify(ids),old=dedup.get(key);
  if(!old||String(row.collected_at||"")>String(old.collected_at||""))dedup.set(key,row);
 }
 return {rows:[...dedup.values()],suppressed};
}
async function loadChartData(){
 if(state.chartLoaded||state.chartLoading||state.chartAttempted||!state.obsManifest)return;
 state.chartLoading=true;state.chartAttempted=true;
 try{
  const files=state.obsManifest.files||[];
  const results=await Promise.all(files.map(async f=>{
   try{return {path:f.path,rows:parseJsonl(await fetchText(DATA_BASE+"/observations/"+f.path)),error:null};}
   catch(e){return {path:f.path,rows:[],error:e.message};}
  }));
  const failures=results.filter(x=>x.error),loaded=results.filter(x=>!x.error);
  const joined=joinObservationPartitions(results);
  const observations=joined.rows.filter(r=>String(r.event_date)>="2026-11-01").sort((a,b)=>a.event_date.localeCompare(b.event_date));
  if(!observations.length)throw new Error("公开历史分区未读取到有效记录；成功文件 "+loaded.length+"/"+files.length+(failures.length?"；失败："+failures.slice(0,5).map(x=>x.path).join("、"):""));
  state.observations=observations;
  state.chartLoadSummary={files:files.length,loaded:loaded.length,failed:failures.length,failedPaths:failures.map(x=>x.path),records:observations.length,suppressedArchiveCopies:joined.suppressed};
  state.chartLoaded=true;
 }catch(e){state.chartError=e.message;state.chartLoaded=false;}
 finally{state.chartLoading=false;if(["charts","songs"].includes(state.view))render();}
}
function chartsView(){
 const rows=state.observations||[];if(!state.chartLoaded)return section("榜单与趋势","逐个平台读取排名与播放量历史；不跨平台合并数据。")+'<div class="empty"><b>'+(state.chartLoading?"正在读取历史观测":"历史观测暂不可用")+'</b>'+escapeHtml(state.chartError||"正在加载 JSONL 分区。")+'</div>';
 const platforms=[...new Set(rows.map(x=>x.platform_id))].sort(),platform=state.chartPlatform&&platforms.includes(state.chartPlatform)?state.chartPlatform:(state.chartPlatform=platforms[0]||"");
 const metrics=[...new Set(rows.filter(x=>x.platform_id===platform).map(x=>x.metric))].sort(),metric=metrics.includes(state.chartMetric)?state.chartMetric:(state.chartMetric=metrics.includes("rank")?"rank":metrics[0]||"rank");
 const pool=new Map();for(const r of rows.filter(x=>x.platform_id===platform&&x.metric===metric)){let v=pool.get(r.entity_id);if(!v)pool.set(r.entity_id,v={id:r.entity_id,name:r.entity_name||r.entity_id,count:0});v.count++;}
 const items=[...pool.values()].sort((a,b)=>b.count-a.count);if(!state.chartEntityIds.length)state.chartEntityIds=items.slice(0,10).map(x=>x.id);state.chartEntityIds=state.chartEntityIds.filter(id=>pool.has(id)).slice(0,10);
 const chosen=state.chartEntityIds.map(id=>pool.get(id)).filter(Boolean),series=chosen.map(item=>({item,rows:rows.filter(x=>x.platform_id===platform&&x.metric===metric&&x.entity_id===item.id).sort((a,b)=>a.event_date.localeCompare(b.event_date))}));
 const dates=[...new Set(series.flatMap(x=>x.rows.map(r=>r.event_date)))].sort(),vals=series.flatMap(x=>x.rows.map(r=>Number(r.value)).filter(Number.isFinite)),lo=vals.length?Math.min(...vals):0,hi=vals.length?Math.max(...vals):1,W=1000,H=360,L=58,R=22,T=20,B=44;
 const X=i=>L+(dates.length<=1?0:i*(W-L-R)/(dates.length-1)),Y=v=>T+(hi===lo?(H-T-B)/2:(metric==="rank"?(v-lo)/(hi-lo):1-(v-lo)/(hi-lo)))*(H-T-B),colors=["#7c9cff","#ff9d67","#62d6b2","#d39bff","#ffd166","#ff729f","#7bdff2","#b2f7a5","#cdb4db","#f1fa8c"];
 let graph='<line x1="'+L+'" y1="'+T+'" x2="'+L+'" y2="'+(H-B)+'" stroke="currentColor" opacity=".35"/><line x1="'+L+'" y1="'+(H-B)+'" x2="'+(W-R)+'" y2="'+(H-B)+'" stroke="currentColor" opacity=".35"/>';
 for(let i=0;i<5;i++){const val=metric==="rank"?lo+(hi-lo)*i/4:hi-(hi-lo)*i/4;graph+='<text x="'+(L-8)+'" y="'+(T+(H-T-B)*i/4+4)+'" text-anchor="end" font-size="11" fill="currentColor">'+(metric==="rank"?Math.round(val):Number(val.toFixed(1)))+'</text>';}
 const every=Math.max(1,Math.ceil(dates.length/7));dates.forEach((d,i)=>{if(i===0||i===dates.length-1||i%every===0)graph+='<text x="'+X(i)+'" y="'+(H-12)+'" text-anchor="middle" font-size="11" fill="currentColor">'+d.slice(5)+'</text>';});
 const legend=[];series.forEach((ser,i)=>{const pts=ser.rows.map(r=>({x:X(dates.indexOf(r.event_date)),y:Y(Number(r.value)),d:r.event_date,v:r.value})).filter(p=>p.x>=L);if(pts.length){graph+='<polyline fill="none" stroke="'+colors[i%10]+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" points="'+pts.map(p=>p.x+","+p.y).join(" ")+'"/>';pts.forEach(p=>{graph+='<circle cx="'+p.x+'" cy="'+p.y+'" r="3" fill="'+colors[i%10]+'"><title>'+escapeHtml(ser.item.name)+' · '+p.d+': '+p.v+'</title></circle>';});}legend.push('<span class="chart-legend-item"><i style="background:'+colors[i%10]+'"></i>'+escapeHtml(ser.item.name)+'</span>');});
 const platformNames={archive_snapshot:"历史归档快照（非独立平台）",apple_music_kr:"Apple Music 韩国",apple_music:"Apple Music",vibe:"VIBE",spotify_kr:"Spotify 韩国",melon:"Melon",genie:"Genie",flo:"FLO",circle_global:"Circle Global",circle_chart:"Circle Chart",bugs:"Bugs!",youtube:"YouTube"},platformTitle=p=>platformNames[p]||p;const pOpts=platforms.map(p=>'<option value="'+escapeHtml(p)+'" '+(p===platform?'selected':'')+'>'+escapeHtml(platformTitle(p))+'</option>').join(""),mOpts=metrics.map(m=>'<option value="'+escapeHtml(m)+'" '+(m===metric?"selected":"")+'>'+escapeHtml(metricLabel(m))+'</option>').join(""),eOpts=items.slice(0,300).map(v=>'<option value="'+escapeHtml(v.id)+'" '+(state.chartEntityIds.includes(v.id)?"selected":"")+'>'+escapeHtml(v.name)+' ('+v.count+')</option>').join("");
 return section("榜单与趋势","选择平台、指标和最多 10 首歌曲 / 视频；排名与播放量分别绘制。")+(state.chartLoadSummary?.failed?'<p class="callout">部分分区读取失败：'+state.chartLoadSummary.failed+'/'+state.chartLoadSummary.files+'；成功读取 '+state.chartLoadSummary.loaded+' 个分区，图表仅使用实际读到的记录。</p>':'<p class="callout">图表仅展示公开数据仓库中可验证的日期；缺失日期不使用模拟数据补造。</p>')+
 '<div class="chart-controls"><label>平台<select id="chart-platform">'+pOpts+'</select></label><label>指标<select id="chart-metric">'+mOpts+'</select></label><label class="chart-song-picker">歌曲 / 视频（最多 10 项）<select id="chart-entities" multiple size="6">'+eOpts+'</select></label></div>'+
 '<div class="card chart-card"><div class="chart-head"><div><b>'+escapeHtml(platform)+' · '+escapeHtml(metricLabel(metric))+'</b><p class="panel-sub">'+dates.length+' 个观测日期 · '+series.reduce((n,x)=>n+x.rows.length,0)+' 条记录 · '+chosen.length+'/10 项</p></div><span class="tag">不跨平台合并</span></div><svg class="history-chart" viewBox="0 0 1000 360" role="img" aria-label="历史曲线">'+graph+'</svg><div class="chart-legend">'+legend.join("")+'</div></div>';
}
async function loadSocialData(){
 if(state.socialLoaded||state.socialLoading)return;state.socialLoading=true;
 try{const m=await getJson(SOCIAL_BASE+"social/data/manifest.json"),entities=[],accounts=[],metrics=[],comments=[],errors=[],jobs=[];
 for(const e of m.entities||[])jobs.push([e.path,entities]);for(const p of Object.values(m.platforms||{})){if(p.accountPath)jobs.push([p.accountPath,accounts]);for(const x of p.metrics||[])jobs.push([x.path,metrics]);if(p.commentsPath)jobs.push([p.commentsPath,comments]);}
 const loaded=await Promise.all(jobs.map(async j=>{try{const v=await getJson(SOCIAL_BASE+j[0]);return [j[1],Array.isArray(v.records)?v.records:[]];}catch(e){errors.push(j[0]+": "+e.message);return [j[1],[]];}}));for(const x of loaded)x[0].push(...x[1]);
 let news=[],collectionStatus={};try{const n=await getJson(SOCIAL_BASE+(m.news?.latest_path||""));news=n.records||[];}catch(e){errors.push("news: "+e.message);}try{collectionStatus=await getJson(SOCIAL_BASE+"social/data/collection-status.json");}catch(e){errors.push("collection-status: "+e.message);}
 state.socialData={manifest:m,entities,accounts,metrics,comments,news,collectionStatus,errors};state.socialLoaded=true;
 }catch(e){state.socialData={manifest:{},entities:[],accounts:[],metrics:[],comments:[],news:[],collectionStatus:{},errors:[e.message]};state.socialLoaded=true;}
 finally{state.socialLoading=false;if(["social","news","overview"].includes(state.view))render();}
}
function render(){
 const v=state.view;$("#page-title").textContent=titles[v];document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===v));
 const root=$("#view");
 root.innerHTML=v==="overview"?overview():v==="charts"?chartsView():v==="groups"?(state.db?groupsView():lockedEncyclopedia()):v==="songs"?songsView():v==="social"?socialView():v==="news"?newsView():v==="quality"?quality():overview();
 if(v==="charts"||v==="songs")loadChartData();
 if(v==="social"||v==="news")loadSocialData();
 const search=$("#entity-search");if(search)search.addEventListener("input",e=>{state.query=e.target.value;const p=e.target.selectionStart;render();const n=$("#entity-search");if(n){n.focus();n.setSelectionRange(p,p);}});
 const filter=$("#generation-filter");if(filter)filter.addEventListener("change",e=>{state.groupFilter=e.target.value;render();});
 const kind=$("#entity-kind");if(kind)kind.addEventListener("change",e=>{state.entityKindFilter=e.target.value;render();});
 const back=$("#entity-back");if(back)back.addEventListener("click",()=>{state.selectedEntity=null;render();});
 document.querySelectorAll("[data-entity-id]").forEach(el=>el.addEventListener("click",()=>{state.selectedEntity=el.dataset.entityId;render();}));
 const cp=$("#chart-platform");if(cp)cp.addEventListener("change",e=>{state.chartPlatform=e.target.value;state.chartEntityIds=[];render();});
 const cm=$("#chart-metric");if(cm)cm.addEventListener("change",e=>{state.chartMetric=e.target.value;state.chartEntityIds=[];render();});
 const ce=$("#chart-entities");if(ce)ce.addEventListener("change",e=>{state.chartEntityIds=[...e.target.selectedOptions].slice(0,10).map(o=>o.value);render();});
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>{state.view=b.dataset.view;state.query="";$("#sidebar").classList.remove("open");render();}));
$("#refresh").addEventListener("click",refresh);
$("#mobile-menu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#today").textContent=new Intl.DateTimeFormat("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
refresh();
