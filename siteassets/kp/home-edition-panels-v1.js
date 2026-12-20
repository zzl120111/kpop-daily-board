(()=>{
 const S=window.KPReport?.S,P=S?.verifiedPanels;if(!P)return;
 const get=id=>document.getElementById(id), safe=s=>String(s??'').replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
 const copy={
  "zh-CN":["Melon 官方日榜前十 · 12 月 18 日 → 19 日","涨","跌","持平","前十新进","前十掉出","前十无新进","前十无掉出","仅比较同榜型的前十；Genie 另列平台公布的涨跌。","按各榜已核实的收录范围显示；··· 为节选未见，— 为未核实数据。榜期不一，不计综合分。","榜单覆盖","最高榜位","其他采样时段不能用于计算本期涨跌。"],
  "zh-TW":["Melon 官方日榜前十名 · 12 月 18 日至 19 日","上升","下降","持平","新進前十","跌出前十","前十名無新進","無曲目跌出前十","只比較同榜的前十名；Genie 另列平台公布的升降。","依各榜已查證的收錄範圍列示；··· 為節錄未見，— 為資料未查證。統計期不同，不計綜合分數。","榜單涵蓋","名次","不同採樣時段不得用來計算本期升降。"],
  "zh-HK":["Melon 官方日榜首十位 · 12 月 18 日至 19 日","上升","下跌","持平","新上首十位","跌出首十位","首十位無新上榜","無歌曲跌出首十位","只比較同一排行榜首十位；Genie 另列平台公佈的升跌。","按各榜已核實的收錄範圍列出；··· 為節錄未見，— 為數據未核實。統計期不同，不計綜合分數。","排行榜涵蓋","名次","不同擷取時段不可用來計算本期升跌。"],
  "zh-MO":["Melon 官方日榜前十位 · 12 月 18 日至 19 日","上升","下跌","持平","新進前十位","跌出前十位","前十位無新入榜","無歌曲跌出前十位","只比較同榜前十位；Genie 另列平台公佈的升跌。","依各榜已核實的收錄範圍顯示；··· 為節錄未見，— 為資料未核實。統計期間不同，不計綜合分數。","排行榜覆蓋","名次","不同採集時段不納入本期升跌計算。"],
  en:["Melon official daily top 10 · Dec 18 → 19","Up","Down","Unchanged","Entered top 10","Left top 10","No top-10 entries","No top-10 exits"," compares matching top-10 excerpts only; Genie changes are as published by the platform.","Verified excerpts only. ··· = not in the excerpt; — = data unverified. Reporting windows differ, so no composite score is calculated.","Chart coverage","Best rank","Different sampling windows cannot be used to calculate movement."],
  ko:["멜론 공식 일간 상위 10곡 · 12월 18일 → 19일","상승","하락","유지","상위 10위 진입","상위 10위 이탈","상위 10위 신규 진입 없음","상위 10위 이탈 없음","동일 차트의 상위 10곡만 비교합니다. 지니는 플랫폼이 공개한 변동을 별도로 표시합니다.","확인된 차트 범위만 표시합니다. ··· = 발췌 범위 밖, — = 자료 미확인. 집계 기간이 달라 종합 점수는 계산하지 않습니다.","차트 수록 범위","순위","수집 시간이 다른 자료는 순위 변동 계산에 사용하지 않습니다."]
 };
 const val=()=>copy[document.documentElement.lang]||copy["zh-CN"];
 const write=(el,t,html)=>{if(!el)return;el.setAttribute('data-kp-copy-owned','');if(html)el.innerHTML=t;else el.textContent=t;};
 const counts=()=>window.KPEditionCoverage||[];
 const row=(r,i)=>'<div class="chgrow"><span class="idx">'+i+'</span><span class="tt">'+safe(r.title)+'<em>'+safe(r.artist)+'</em></span><span class="rk">'+r.previous_rank+'</span><span class="rk">'+r.rank+'</span><span class="dl '+(r.delta>0?'up':r.delta<0?'dn':'')+'">'+(r.delta>0?'↑ +':r.delta<0?'↓ ':'')+r.delta+'</span></div>';
 const bar=(name,n,max,attr='')=>'<div class="brow2" '+attr+'><span class="lb">'+safe(name)+'</span><span class="trk"><i style="width:'+Math.min(100,100*n/(max||1))+'%"></i></span><span class="nm">'+n+'</span></div>';
 function render(){
  const l=val(),c=P.melon.counts,tabs=S.tabs.filter(x=>x.rows.length);
  write(get('kp-chg-scope'),l[8].trim().replace(/^compares/,'Melon compares'));
  write(get('kp-ins-scope'),l[9]);write(get('kp-lab-scope'),l[8].trim().replace(/^compares/,'Melon compares'));
  write(get('kp-matrix-scope'),l[9]);write(get('chgKpi'),[[l[1],c.up],[l[2],c.down],[l[3],c.same],[l[4],P.melon.entries],[l[5],P.melon.exits]].map(([name,v])=>'<div class="chgk"><div class="n">'+v+'</div><div class="l">'+safe(name)+'</div></div>').join(''),true);
  write(get('chgBoards'),[['Melon',c],['Genie',P.genie.counts]].map(([name,r])=>'<div class="chgb"><div class="nm">'+name+(name==='Genie'?' · '+(document.documentElement.lang==='en'?'published deltas':''):'')+'</div><div class="v"><div>↑<b>'+r.up+'</b></div><div>↓<b>'+r.down+'</b></div><div>＝<b>'+r.same+'</b></div></div></div>').join(''),true);
  write(get('kp-chg-head'),l[0]);write(get('chgRows'),P.melon.rows.slice().sort((a,b)=>Math.abs(b.delta)-Math.abs(a.delta)||a.rank-b.rank).map((r,i)=>row(r,i+1)).join(''),true);
  write(get('cmpPrev'),'12/18 → 12/19');write(get('cmpNew'),l[6]);write(get('cmpOut'),l[7]);write(get('cmpUp'),P.melon.rows.filter(r=>r.delta>0).map((r,i)=>row(r,i+1)).join(''),true);
  write(get('insPlat'),tabs.map(t=>bar(t.name,t.rows.length,Math.max(...tabs.map(x=>x.rows.length)))).join(''),true);
  write(get('insArt'),counts().slice(0,8).map(r=>bar(r.name,r.n,tabs.length)).join(''),true);
  write(get('insDates'),'<a class="dchip" href="./daily/'+P.from+'.html">'+P.from+'</a> <span class="dchip on">'+P.to+'</span>',true);
  write(get('insNote'),l[10]+': '+tabs.length+' · '+l[12]);write(get('fNote'),l[9]);write(get('kp-focus-score'),l[11]); 
 }
 document.addEventListener('kp:locale',render);render();
})();
