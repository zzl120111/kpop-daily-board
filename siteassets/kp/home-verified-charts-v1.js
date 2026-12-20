(()=>{
  const S=window.KPReport?.S;if(!S?.verifiedPanels||S.date!=='2026-12-19')return;
  const q=id=>document.getElementById(id), by=(s)=>document.querySelector(s);
  const E=s=>String(s??'').replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const tabs=S.tabs.filter(t=>t.rows?.length), rows=S.verifiedPanels.melon.rows, matrix=window.KPEditionCoverage||[];
  const lang=()=>document.documentElement.lang;
  const packs={
  "zh-CN":["19 日已核实榜单覆盖","已收录条数","各平台榜位","原榜期不同，不计算综合分。","18 至 19 日 Melon 日榜前十","历史图表（截至旧刊）","选择 2–3 组艺人","原排序","最高榜位","MV 跨日观察 · 非韩国自然日","在本期节选中未见","未核实该平台","曲目","播放净增"],
  "zh-TW":["19 日已查證的榜單涵蓋","已收錄筆數","各平台榜位","統計期不同，不計綜合分數。","18 至 19 日 Melon 日榜前十名","歷史圖表（截至舊刊）","選擇 2–3 組藝人","原榜次序","最高名次","MV 跨日觀察 · 非韓國曆日","本期節錄未見","平台資料未查證","曲目","播放淨增"],
  "zh-HK":["19 日已核實的排行榜涵蓋","已收錄項數","各平台排名","統計時段不同，不計綜合分數。","18 至 19 日 Melon 日榜首十位","歷史圖表（截至舊刊）","選擇 2–3 個組合","原榜排名","最高名次","MV 跨日觀察 · 非韓國曆日","本期節錄未見","平台數據未核實","歌曲","淨增播放"],
  "zh-MO":["19 日已核實的排行榜覆蓋","已收錄項數","各平台名次","統計期間不同，不計綜合分數。","18 至 19 日 Melon 日榜前十位","歷史圖表（截至舊刊）","選擇 2–3 個組合","原榜排序","最高名次","MV 跨日觀察 · 非韓國曆日","本期節錄未見","平台資料未核實","曲目","播放淨增"],
  en:["Verified Dec 19 chart coverage","Entries captured","Platform ranks","Reporting windows differ; no composite score.","Melon daily top 10, Dec 18–19","Historical charts in the archived issue","Select 2–3 acts","Original chart rank","Best rank","MV observation across dates · not a KST calendar day","Not in this excerpt","Platform data unverified","Track","Net gain in views"],
  ko:["12월 19일 확인된 차트 범위","수록 항목 수","플랫폼별 순위","집계 기간이 달라 종합 점수는 계산하지 않습니다.","12월 18~19일 멜론 일간 상위 10곡","이전 호의 과거 차트","아티스트 2~3팀 선택","원본 순위","최고 순위","MV 날짜 경계 관측 · 한국 달력일 집계 아님","발췌 범위에서 확인되지 않음","플랫폼 자료 미확인","곡","조회수 순증"]
  };
  const L=()=>packs[lang()]||packs["zh-CN"];
  const write=(e,value,html=true)=>{if(!e)return;e.setAttribute('data-kp-copy-owned','');if(html)e.innerHTML=value;else e.textContent=value;};
  const active=new Set(matrix.filter(r=>/^(ILLIT|RESCENE)$/i.test(r.name)).map(r=>r.name));
  const chartRows=()=>tabs.map(t=>'<label class="brow2" title="'+E(t.verifiedScope?.[lang()]||t.sub)+'"><span class="lb">'+E(t.name)+'</span><meter min="0" max="'+Math.max(...tabs.map(s=>s.rows.length))+'" value="'+t.rows.length+'" aria-label="'+E(t.name+' '+L()[1])+'"></meter><span class="nm">'+t.rows.length+'</span></label>').join('');
  const movementTable=()=>'<div class="twrap"><table class="wtab"><caption>'+E(L()[4])+'</caption><thead><tr><th>'+E(L()[12])+'</th><th>18</th><th>19</th><th>Δ</th></tr></thead><tbody>'+rows.map(r=>'<tr><th scope="row">'+E(r.title)+'</th><td>'+r.previous_rank+'</td><td>'+r.rank+'</td><td>'+((r.delta>0?'+':'')+r.delta)+'</td></tr>').join('')+'</tbody></table></div>';
  let picked=rows.find(r=>r.delta>0)||rows[0];
  const drawIndex=()=>{
   const time=(k)=>21+k*20, a=time(picked.previous_rank), b=time(picked.rank);
   write(q('ixChips'),rows.map(r=>'<button class="chip'+(r===picked?' on':'')+'" data-kp-index-rank="'+r.rank+'" aria-pressed="'+(r===picked)+'">'+E(r.title)+'</button>').join(''));
   write(q('ixChart'),'<svg viewBox="0 0 620 245" width="100%" height="245" role="img" aria-label="'+E(L()[4]+' · '+picked.title)+'"><path stroke="currentColor" stroke-opacity=".22" fill="none" d="M65 42V224H560"/><path stroke="#af95ff" stroke-width="4" fill="none" d="M120 '+a+'L500 '+b+'"/><g fill="#af95ff"><circle cx="120" cy="'+a+'" r="6"/><circle cx="500" cy="'+b+'" r="6"/></g><g fill="currentColor" font-size="13"><text x="110" y="'+(a-12)+'">#'+picked.previous_rank+'</text><text x="490" y="'+(b-12)+'">#'+picked.rank+'</text><text x="90" y="243">12/18</text><text x="476" y="243">12/19</text></g></svg>');
   write(q('ixReadout'),E(picked.title)+' · #'+picked.previous_rank+' → #'+picked.rank);
  };
  const drawCompare=()=>{
   write(q('cmHint'),L()[6],false);
   const known=/^(ILLIT|아일릿|RESCENE|리센느|A2O LITE|BESTIE|베스티|ATEEZ|에이티즈|IVE|아이브|PLAVE|플레이브|BTS|방탄소년단|NMIXX|엔믹스|I\.O\.I|아이오아이|CORTIS|SEVENTEEN|TWS|aespa|NewJeans|LE SSERAFIM|STRAY KIDS|BLACKPINK|TWICE)(?:\s*\([^)]*\))?$/iu;
   const list=matrix.filter(r=>known.test(r.name)), activeRows=list.filter(r=>active.has(r.name));
   write(q('cmChips'),list.map(r=>'<button class="chip'+(active.has(r.name)?' on':'')+'" data-kp-compare-act="'+E(r.name)+'" aria-pressed="'+active.has(r.name)+'">'+E(r.name)+'</button>').join(''));
   write(q('cmTable'),'<div class="twrap"><table class="wtab"><caption>'+E(L()[2])+'</caption><thead><tr><th>'+E(L()[7])+'</th>'+activeRows.map(r=>'<th>'+E(r.name)+'</th>').join('')+'</tr></thead><tbody>'+tabs.map(t=>'<tr><th scope="row" title="'+E(t.verifiedScope?.[lang()]||t.sub)+'">'+E(t.name)+'</th>'+activeRows.map(r=>r.ranks[t.id]?'<td>#'+r.ranks[t.id]+' · '+E(r.titles[t.id])+'</td>':'<td title="'+E(L()[10])+'">···</td>').join('')+'</tr>').join('')+'</tbody></table></div>');
  };
  function render(){
   write(q('kp-index-scope'),L()[3],false);
   write(q('kp-sound-scope'),L()[3],false);
   write(q('kp-compare-scope'),L()[3],false);
   for(const id of ['kp-index-coverage-title','kp-sound-coverage-title'])write(q(id),L()[0],false);
   write(q('kp-index-trend-title'),L()[4],false);
   write(q('kp-index-ranks-title'),L()[2],false);
   write(q('kp-sound-historical-title'),L()[5],false);
   write(q('ixN'),chartRows());write(q('ixTop'),movementTable());drawIndex();drawCompare();write(q('sdCov'),chartRows());
   write(q('kp-mv-chart'),'<p>'+E(L()[9])+'</p><label class="brow2"><span class="lb">Stray Kids · Irreplaceable</span><meter aria-label="'+E(L()[13])+'" min="0" max="10000000" value="7541787"></meter><span class="nm">7,541,787</span></label>');
   const mv=S.mvReference, words={"zh-CN":"19 日为截至韩国时间 18:15 的过去 24 小时；前两项沿用来源日期。不是韩国自然日净增，不与上图相加。","zh-TW":"19 日為截至韓國時間 18:15 的過去 24 小時；前兩筆沿用來源日期。不是韓國曆日淨增，不與上圖相加。","zh-HK":"19 日數字為截至韓國時間 18:15 的過去 24 小時；前兩項沿用來源日期。並非韓國曆日淨增，不與上圖相加。","zh-MO":"19 日數值為截至韓國時間 18:15 的過去 24 小時；前兩項沿用來源日期。不屬韓國曆日淨增，不與上圖合計。","en":"Dec 19 is the trailing 24 hours as of 18:15 KST. Earlier entries retain the source's date labels. This is not a KST calendar-day total and is not added to the chart above.","ko":"19일 수치는 한국 시간 18:15까지 최근 24시간입니다. 앞선 두 값은 출처의 날짜를 따릅니다. 한국 달력일 집계가 아니며 위 그래프와 합산하지 않습니다."};
   if(mv?.series?.length) {
     const max=Math.max(...mv.series.map(x=>x.views)), f=n=>n.toLocaleString(lang()||"zh-CN");
     write(q('kp-mv-secondary'),'<h4>ChartsList · Stray Kids · Irreplaceable</h4><p>'+E(words[lang()]||words["zh-CN"])+'</p>'
       +mv.series.map(r=>'<label class="brow2"><span class="lb">'+E(r.source_date_label)+'</span><meter aria-label="'+E(r.source_date_label)+'" min="0" max="'+max+'" value="'+r.views+'"></meter><span class="nm">'+f(r.views)+'</span></label>').join('')
       +'<p><a href="'+E(mv.source)+'" rel="noopener noreferrer" target="_blank">ChartsList ↗</a></p>');
   }
  }
  q('ixChips')?.addEventListener('click',e=>{const b=e.target.closest('[data-kp-index-rank]');if(!b)return;picked=rows.find(r=>r.rank===+b.dataset.kpIndexRank)||picked;drawIndex();});
  q('cmChips')?.addEventListener('click',e=>{const b=e.target.closest('[data-kp-compare-act]');if(!b)return;const k=b.dataset.kpCompareAct;if(active.has(k))active.delete(k);else if(active.size<3)active.add(k);drawCompare();});
  document.addEventListener('kp:locale',render);render();
})();
