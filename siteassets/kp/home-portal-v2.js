
/* 门户总览：首页聚合（今日快照 + 八大入口 + 音源 TOP5 + 要闻），全部复用已注入的构建期数据 */
(function(){
  const esc=v=>String(v==null?'':v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const sn=document.getElementById('pSnap'); if(!sn) return;
  const ST=window.S||{}, P=window.GENPAGES||{}, Q=window.QUALITY||{}, X=window.INDEX||{};
  const NI=(window.NEWSIDX||[]);
  window.__portal={ok:true};

  const copy={"zh-CN":{"date":"日报刊期","built":"生成时间","charts":"榜单","total":"索引实体","graph":"关系图谱","coverage":"热度覆盖","leader":"历史热度快照榜首","graphUnit":"节点","edgeUnit":"条关系","chartUnit":"张榜","recordUnit":"条","groupUnit":"组","chartTile":"榜单记录","deltaTile":"快照升降","focusTile":"跨榜对照","genTile":"团体代际","libTile":"艺人资料库","indexTile":"艺人索引","newsTile":"本期新闻","followTile":"我的关注","chartNote":"{n} 张榜，含不同统计周期","deltaNote":"只比较同口径留存快照","focusNote":"组艺人跨榜对照","genNote":"已分类团体，按艺名去重","libNote":"资料完整率","indexNote":"组艺人已纳入热度索引","newsNote":"按来源核验","followNote":"仅保存在当前浏览器","sourceTitle":"数据口径","sourceNote":"本期发布内容以经核验的公开数据为准。档案日期不等于结算日期；未查证不显示为零。","sourceLink":"查看各榜期及出处","statusTitle":"来源状态","archive":"留存快照；具体采样时间未核实","prior":"VIBE 日榜：上一天统计","circle":"Circle 周榜；按公布的统计周期","missing":"未核实同日数据","songTitle":"本期音源 TOP 5","newsTitle":"本期新闻","weighted":"跨榜加权","chronological":"按发布时间"},"zh-TW":{"date":"日報刊期","built":"產製時間","charts":"榜單","total":"索引項目","graph":"關係圖譜","coverage":"熱度涵蓋","leader":"歷史熱度快照榜首","graphUnit":"節點","edgeUnit":"項關係","chartUnit":"份榜單","recordUnit":"筆","groupUnit":"組","chartTile":"榜單紀錄","deltaTile":"快照升降","focusTile":"跨榜對照","genTile":"團體世代","libTile":"藝人資料庫","indexTile":"藝人索引","newsTile":"本期新聞","followTile":"我的追蹤","chartNote":"{n} 份榜單，統計期間各異","deltaNote":"僅比較口徑相同的留存快照","focusNote":"組藝人跨榜對照","genNote":"已分類團體，不重複計算藝名","libNote":"資料完整率","indexNote":"組藝人已納入熱度索引","newsNote":"依資料來源查核","followNote":"僅儲存在目前的瀏覽器","sourceTitle":"統計口徑","sourceNote":"本期採用可查核的公開資料。存檔日期不等於結算日期；未查證的項目不標為零。","sourceLink":"查看榜期與資料來源","statusTitle":"資料來源狀態","archive":"留存快照；實際擷取時間未確認","prior":"VIBE 日榜：前一天的統計","circle":"Circle 週榜；依公告統計期間","missing":"當天資料尚未查證","songTitle":"本期音源前五名","newsTitle":"本期新聞","weighted":"跨榜加權","chronological":"依發布時間排列"},"zh-HK":{"date":"日報刊期","built":"編製時間","charts":"排行榜","total":"索引項目","graph":"關係圖譜","coverage":"熱度涵蓋","leader":"歷史熱度存檔首位","graphUnit":"節點","edgeUnit":"項關係","chartUnit":"個排行榜","recordUnit":"項","groupUnit":"組","chartTile":"排行榜紀錄","deltaTile":"存檔升跌","focusTile":"跨榜對照","genTile":"組合世代","libTile":"藝人資料庫","indexTile":"藝人索引","newsTile":"本期新聞","followTile":"我關注的藝人","chartNote":"{n} 個排行榜，統計時段各有不同","deltaNote":"只比較相同準則的排行榜存檔","focusNote":"組藝人跨榜對照","genNote":"已分類組合，藝名不重複計算","libNote":"資料完整度","indexNote":"組藝人已列入熱度索引","newsNote":"按資料來源核實","followNote":"只儲存在此瀏覽器","sourceTitle":"統計準則","sourceNote":"本期只用可核實的公開資料。存檔日期不等於結算日期；未核實的項目不列作零。","sourceLink":"查看排行榜統計時段及來源","statusTitle":"資料來源狀況","archive":"排行榜存檔；確實擷取時間未核實","prior":"VIBE 日榜：前一日統計","circle":"Circle 周榜；以公布的統計時段為準","missing":"未核實同日數據","songTitle":"本期歌曲排行榜首五位","newsTitle":"本期新聞","weighted":"跨榜加權","chronological":"按刊出時間排列"},"zh-MO":{"date":"日報刊期","built":"編製時間","charts":"排行榜","total":"索引項目","graph":"關係圖譜","coverage":"熱度涵蓋","leader":"歷史熱度存檔首位","graphUnit":"節點","edgeUnit":"項關係","chartUnit":"個排行榜","recordUnit":"項","groupUnit":"組","chartTile":"排行榜紀錄","deltaTile":"存檔升跌","focusTile":"跨榜對照","genTile":"組合世代","libTile":"藝人資料庫","indexTile":"藝人索引","newsTile":"本期消息","followTile":"我關注的藝人","chartNote":"{n} 個排行榜，分屬不同統計期間","deltaNote":"只比較同一準則的排行榜存檔","focusNote":"組藝人跨榜對照","genNote":"已分類組合，藝名不重複計算","libNote":"資料完整度","indexNote":"組藝人已列入熱度索引","newsNote":"按資料來源核實","followNote":"只儲存在當前瀏覽器","sourceTitle":"統計準則","sourceNote":"本期使用可核實的公開資料。存檔日期不等於結算日期；未核實的項目不列作零。","sourceLink":"查閱排行榜統計期間及資料來源","statusTitle":"資料來源情況","archive":"排行榜存檔；具體採集時間未核實","prior":"VIBE 日榜：上一日統計","circle":"Circle 周榜；以公佈的統計期間為準","missing":"未核實同日數據","songTitle":"本期歌曲排行榜首五位","newsTitle":"本期消息","weighted":"跨榜加權","chronological":"按公佈時間排列"},"en":{"date":"Issue date","built":"Generated","charts":"Charts","total":"Indexed entities","graph":"Relationship graph","coverage":"Activity coverage","leader":"Historical activity leader","graphUnit":"nodes","edgeUnit":"links","chartUnit":"charts","recordUnit":"entries","groupUnit":"groups","chartTile":"Chart entries","deltaTile":"Snapshot movement","focusTile":"Cross-chart view","genTile":"Generations","libTile":"Artist database","indexTile":"Artist index","newsTile":"News in this issue","followTile":"My follows","chartNote":"{n} charts across different reporting periods","deltaNote":"Compares matching archived snapshots only","focusNote":"artists in the cross-chart view","genNote":"Classified groups, deduplicated by artist name","libNote":"Profile completeness","indexNote":"groups indexed for activity","newsNote":"Checked against sources","followNote":"Saved in this browser only","sourceTitle":"How the data is reported","sourceNote":"This issue uses verifiable public data. Archive dates may differ from final chart dates. Unverified values are not shown as zero.","sourceLink":"See chart periods and sources","statusTitle":"Source status","archive":"Archived snapshot; exact capture time unverified","prior":"VIBE daily chart: previous day","circle":"Circle weekly chart: official reporting period","missing":"Same-day data unverified","songTitle":"Top five across charts","newsTitle":"News in this issue","weighted":"Weighted across charts","chronological":"By publication time"},"ko":{"date":"일보 날짜","built":"생성 시각","charts":"차트","total":"색인 항목","graph":"관계 그래프","coverage":"인기도 집계 범위","leader":"이전 인기도 스냅샷 1위","graphUnit":"노드","edgeUnit":"관계","chartUnit":"개 차트","recordUnit":"건","groupUnit":"팀","chartTile":"차트 기록","deltaTile":"스냅샷 순위 변동","focusTile":"차트 간 비교","genTile":"그룹 세대","libTile":"아티스트 데이터베이스","indexTile":"아티스트 색인","newsTile":"이번 호 뉴스","followTile":"팔로우 목록","chartNote":"집계 기간이 서로 다른 차트 {n}개","deltaNote":"기준이 같은 보관 스냅샷만 비교","focusNote":"팀의 차트 기록 비교","genNote":"활동명 중복을 제외한 분류 그룹","libNote":"프로필 완성률","indexNote":"팀이 인기도 색인에 포함됨","newsNote":"출처 확인","followNote":"이 브라우저에만 저장","sourceTitle":"집계 기준","sourceNote":"이 호는 확인할 수 있는 공개 자료를 사용합니다. 보관 날짜와 차트 집계 날짜는 다를 수 있습니다. 미확인 수치는 0으로 표시하지 않습니다.","sourceLink":"차트 집계 기간 및 출처 보기","statusTitle":"출처 상태","archive":"보관 스냅샷 · 정확한 수집 시각 미확인","prior":"VIBE 일간 차트 · 전날 집계","circle":"Circle 주간 차트 · 공식 집계 기간","missing":"당일 데이터 미확인","songTitle":"통합 차트 상위 5곡","newsTitle":"이번 호 뉴스","weighted":"차트별 가중치 적용","chronological":"공개 시각순"}};
  const tabs=(ST.tabs||[]).filter(t=>t.rows?.length), extra=[ST.circle,ST.circleGl].filter(v=>v?.length);
  const rows=[...tabs.map(t=>t.rows),...extra].reduce((a,t)=>a+t.length,0), charts=tabs.length+extra.length;
  const kp=window.KPHomeArtists, shownMatrix=typeof homeMatrix==='undefined'?ST.matrix||[]:homeMatrix;
  const genSum=new Set(Object.values(P.pages||{}).flatMap(p=>(p.rows||[]).filter(r=>r.t!=='个人歌手').map(r=>kp.display(r.n)))).size;
  const heat=X.heat||{},G=X.graph||{},top=(heat.top||[])[0];
  const compared=[...document.querySelectorAll('#chg [data-snapshot-to="'+ST.date+'"] dl.kp-move-counts')];
  const counts=compared.reduce((out,dl)=>{
    const dd=dl.querySelectorAll('dd');return {up:out.up+Number(dd[2].textContent),down:out.down+Number(dd[3].textContent)};
  },{up:0,down:0});
  const bar=v=>'<div class="pt-b"><i style="width:'+Math.round(Math.max(0,Math.min(100,v*100)))+'%"></i></div>';
  const set=(sel,txt)=>{const n=document.querySelector(sel);if(n){n.dataset.kpCopyOwned="yes";n.textContent=txt;}};
  function refresh(){
    const l=copy[document.documentElement.lang]||copy['zh-CN'];
    const follow=window.__followAPI?.list()?.length||0;
    const pills=[[l.date,ST.date||'—'],[l.built,ST.built||'—'],[l.charts,charts+' '+l.chartUnit+' · '+rows+' '+l.recordUnit],[l.total,(X.total||Q.total||0)+' '+l.recordUnit],[l.graph,(G.nodes||0)+' '+l.graphUnit+' / '+(G.edges||0)+' '+l.edgeUnit],[l.coverage,(heat.covered||0)+' '+l.groupUnit]];
    sn.dataset.kpCopyOwned="yes";
    sn.innerHTML=pills.map(([k,v])=>'<span class="sp">'+esc(k)+'<b>'+esc(v)+'</b></span>').join('')
      +(top?'<span class="sp hot">'+esc(heat.day||'')+' '+esc(l.leader)+'<b>'+esc(kp.display(top.n))+'</b></span>':'');
    const tiles=[
      ['chartTile','#kpi',rows,l.chartNote.replace('{n}',charts),1],
      ['deltaTile','#chg',compared.length?'↑'+counts.up+' ↓'+counts.down:'—',l.deltaNote,(counts.up+counts.down)/(rows||1)],
      ['focusTile','#focus',shownMatrix.length,l.focusNote,shownMatrix.length/50],
      ['genTile','#generations',genSum,l.genNote,1],
      ['libTile','#quality',(Q.coverage||0)+'%',l.libNote,(Q.coverage||0)/100],
      ['indexTile','#index',heat.covered||0,l.indexNote,(heat.covered||0)/(X.total||1)],
      ['newsTile','#news',NI.length,l.newsNote,Math.min(1,NI.length/20)],
      ['followTile','#mine',follow,l.followNote,Math.min(1,follow/10)]
    ];
    const t=document.getElementById('pTile');t.dataset.kpCopyOwned="yes";
    for(const [k,h,v,n,b] of tiles){
      let e=t.querySelector('a[data-go="'+h+'"]');
      if(!e){e=document.createElement('a');e.className='ptile';e.href=h;e.dataset.go=h;t.append(e);}
      if(k==='libTile'&&e.querySelector('.pt-i')){e.querySelector('.pt-i').textContent=l[k];e.querySelector('.pt-n').textContent=n;}
      else e.innerHTML='<span class="pt-i">'+esc(l[k])+'</span><span class="pt-v">'+esc(v)+'</span><span class="pt-n">'+esc(n)+'</span>'+bar(b);
    }
    set('#kpDataScopeTitle',l.sourceTitle);set('#kpDataScopeNote',l.sourceNote);set('#kpDataScopeLink',l.sourceLink);
    set('#kpProviderTitle',l.statusTitle);
    const nameMap={melon:'Melon',bugs:'Bugs!',flo:'FLO',genie:'Genie',apple_kr:'Apple Music KR',vibe:'VIBE',circle_chart:'Circle Digital',circle_global:'Circle Global K-pop',spotify_kr:'Spotify KR',youtube_rank:'YouTube'};
    const statuses=document.getElementById('stBox');if(statuses){
      statuses.dataset.kpCopyOwned="yes";
      statuses.innerHTML=(ST.status||[]).map(r=>{
        const type=!r.ok?'missing':r.platform==='vibe'?'prior':r.platform.startsWith('circle_')?'circle':'archive';
        const period=type==='prior'||type==='circle'?String(r.chain||'').match(/\d{2}\/\d{2}(?:[–-]\d{2}\/\d{2})?/)?.[0]:null;
        return '<div class="strow"><span class="led '+(r.ok?'on':'off')+'"></span><span class="p">'+esc(nameMap[r.platform]||r.platform)+'</span><span class="c">'+esc(r.verifiedScope?.[document.documentElement.lang]||r.verifiedScope?.["zh-CN"]||l[type])+(period?' · '+esc(period):'')+'</span><span class="r">'+(r.ok?esc(r.rows+' '+l.recordUnit):'—')+'</span></div>';
      }).join('');
    }
    set('#kpSongTitle',l.songTitle);set('#kpPortalNewsTitle',l.newsTitle);
    set('#pSongDay',(ST.date||'—')+' · '+l.weighted);
    set('#pNewsN',NI.length+' '+l.recordUnit+' · '+l.chronological);
  }
  document.addEventListener('kp:locale',refresh);
  refresh();

  /* 今日音源：各平台名次加权，榜首折算后取前 5 */
  const W={melon:1,genie:.8,bugs:.7,flo:.6,vibe:.5,spotify_kr:.7,apple_kr:.6};
  const songs=shownMatrix.map(function(m){
    let s=0,ch=0,best=999;
    Object.keys(m.ranks||{}).forEach(function(k){const r=m.ranks[k];
      if(r&&r>0){ s+=(W[k]||.5)*(101-r); ch++; if(r<best) best=r; }});
    return {n:m.name,s:s,ch:ch,best:best,t:(m.titles||{}).melon||''};
  }).filter(o=>o.ch>0).sort((a,b)=>b.s-a.s).slice(0,5);
  const t0=document.getElementById('pSongDay');

  document.getElementById('pSongs').innerHTML=songs.length?songs.map(function(o,i){
    return '<div class="prow"><b>'+(i+1)+'</b><span class="tt" title="'+esc(o.t||o.n)+'">'+esc(kp.display(o.n))+'</span>'
      +'<em>#'+esc(o.best)+' · '+esc(o.ch)+' 榜</em></div>';
  }).join(''):'<div class="ixnote">今日无榜单数据</div>';

  /* 今日要闻：取索引前 4 条，点击跳新闻区 */

  document.getElementById('pNews').innerHTML=NI.length?NI.slice(0,4).map(function(x,i){
    return '<div class="prow news" data-i="'+esc(x.i)+'" role="button" tabindex="0">'
      +'<b>'+(i+1)+'</b><span class="tt" title="'+esc(x.t)+'"><span class="ptag">'+esc(x.tag||x.k||'要闻')+'</span>'+esc(x.t)+'</span>'
      +'<em>'+esc((x.tm||'').replace(' KST',''))+'</em></div>';
  }).join(''):'<div class="ixnote">今日无新闻</div>';

  function jump(h){const el=document.querySelector(h); if(el){el.scrollIntoView({behavior:'smooth',block:'start'});}}
  document.getElementById('pNews').addEventListener('click',function(e){
    const r=e.target.closest&&e.target.closest('.prow.news'); if(!r) return; jump('#news');
  });
  document.getElementById('pNews').addEventListener('keydown',function(e){
    if(e.key!=='Enter'&&e.key!==' ') return;
    if(e.target.closest&&e.target.closest('.prow.news')){e.preventDefault(); jump('#news');}
  });
})();
