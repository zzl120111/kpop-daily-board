
/* ===== 图表明细弹窗 ===== */
(function(){
  const wrap=document.getElementById('dlgWrap'), box=document.getElementById('dlgBox');
  const T=document.getElementById('dlgTitle'), SUB=document.getElementById('dlgSub'), BODY=document.getElementById('dlgBody');
  let _lf=null;
  function close(){wrap.classList.remove('on');document.body.style.overflow='';wrap.setAttribute('aria-hidden','true');
    if(_lf&&_lf.focus){try{_lf.focus({preventScroll:true});}catch(e){}_lf=null;}}
  wrap.addEventListener('click',e=>{if(e.target.closest('[data-close]'))close();});
  const _obs=new MutationObserver(()=>{ if(wrap.classList.contains('on')&&!wrap.dataset.f){
      wrap.dataset.f='1'; _lf=document.activeElement;
      setTimeout(()=>{const x=box.querySelector('.x'); if(x)x.focus({preventScroll:true});},50);
    } else if(!wrap.classList.contains('on')){ delete wrap.dataset.f; } });
  _obs.observe(wrap,{attributes:true,attributeFilter:['class']});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});

  function niceStep(raw){const p=Math.pow(10,Math.floor(Math.log10(raw||1))),n=raw/p;
    return (n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*p;}

  let seq=0;

  /* 弹窗折线：与「每日总播放量」同一视觉语言（渐变面积 / 环形点 / 峰值与末值内嵌数值 / 悬停十字准线 + 浮层） */
  function drawChart(dates,series){
    const uid='d'+(++seq);
    const W=MOB?420:900, H=MOB?300:392;
    const PL=MOB?44:74, PT=MOB?44:46, PB=MOB?52:66;
    const single=series.length===1;
    const PR=MOB?(single?40:66):118;
    const all=series.flatMap(s=>s.vals.filter(v=>v!=null));
    let mn=Math.min(...all), mx=Math.max(...all);
    if(!isFinite(mn)){mn=0;mx=1;}
    let lo, hi;
    if(single){ lo=0; hi=(mx||1)*1.12; }
    else { if(mn===mx){mn*=0.9;mx=mx*1.1||1;}
      lo=Math.max(0,mn-(mx-mn)*0.22); hi=mx+(mx-mn)*0.20||mx*1.1+1; }
    if(hi<=lo) hi=lo+1;
    const X=i=>PL+(W-PL-PR)*(dates.length===1?0.5:i/(dates.length-1));
    const Y=v=>PT+(H-PT-PB)*(1-(v-lo)/(hi-lo));

    let ticks=[];
    if(single) ticks=[0,.5,1].map(k=>lo+(hi-lo)*k);
    else {const st=niceStep((hi-lo)/4.2); for(let v=Math.ceil(lo/st)*st; v<hi; v+=st) ticks.push(v);}
    const grid=ticks.map(v=>{const y=Y(v);
      return `<line x1="${PL}" x2="${W-PR}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,.075)" stroke-dasharray="3 5"/>
      <text x="${PL-10}" y="${(y+4).toFixed(1)}" class="axl" font-size="${MOB?11:12}" text-anchor="end" font-family="SF Mono,monospace">${fS(v)}</text>`;}).join('');

    const stepX=Math.max(1,Math.ceil(dates.length/(MOB?5:9)));
    const lastI=dates.length-1;
    const xl=dates.map((d,i)=>{
      const isLast=i===lastI;
      const keep=isLast||(i%stepX===0 && (lastI-i)>stepX*0.7);
      return keep?`<text x="${X(i).toFixed(1)}" y="${H-(MOB?12:20)}" class="xlb" font-size="${MOB?10.5:11}" text-anchor="middle" font-family="SF Mono,monospace">${d.slice(5)}</text>`:'';
    }).join('');

    const defs=[], areas=[], paths=[], dots=[], labs=[], hot=[];
    series.forEach((s,k)=>{
      const col=s.color||LC[k%LC.length];
      const pts=s.vals.map((v,i)=>v==null?null:[X(i),Y(v)]).filter(Boolean);
      if(!pts.length) return;
      const ln='M'+pts.map(q=>`${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' L');
      const base=(H-PB).toFixed(1);
      if(series.length<=2){                       // 1~2 条线才铺渐变面积，避免多线叠色糊成一片
        defs.push(`<linearGradient id="${uid}g${k}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${col}" stop-opacity="${single?0.40:0.26}"/>
          <stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient>`);
        areas.push(`<path d="${ln}L${pts[pts.length-1][0].toFixed(1)},${base} L${pts[0][0].toFixed(1)},${base} Z" fill="url(#${uid}g${k})"/>`);
      } else {                                    // 多线用柔光晕替代填充，保持通透
        defs.push(`<filter id="${uid}f${k}" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5"/></filter>`);
        areas.push(`<path d="${ln}" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round"
          stroke-linejoin="round" opacity=".18" filter="url(#${uid}f${k})"/>`);
      }
      paths.push(`<path d="${ln}" fill="none" stroke="${col}" stroke-width="${single?2.4:2.1}" stroke-linecap="round" stroke-linejoin="round"
        opacity="${single?1:.95}"/>`);
      pts.forEach((q,i)=>{const last=i===pts.length-1;
        dots.push(`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${last?3.7:2.3}" class="cd" stroke="${col}" stroke-width="1.6"/>`);});
      hot.push(col);
      const lp=pts[pts.length-1];
      if(lp) labs.push({i:s.vals.length-1,x:lp[0],y:lp[1],col,v:s.vals[s.vals.length-1],n:s.name});
    });

    let lblHtml='';
    if(single){
      const v=series[0].vals, arr=v;
      const mxv=Math.max(...arr.map(x=>x==null?-Infinity:x));
      const peak=arr.indexOf(mxv), last=arr.length-1;
      const near=Math.abs(Y(mxv)-Y(arr[last]))<34;
      const set = peak===last?[[peak,'end',-12,-8]]
        :[[peak,'middle',-12,0],[last,(near&&!MOB)?'start':'end',(near&&!MOB)?4:-10,(near&&!MOB)?15:0]];
      lblHtml=set.filter(([i])=>arr[i]!=null).map(([i,anc,dy,dx])=>{
        const x=X(i)+(dx||0), y=Y(arr[i]);
        return `<text x="${x.toFixed(1)}" y="${(y+dy).toFixed(1)}" class="plb" font-size="${MOB?12.5:14}" font-weight="700"
          text-anchor="${anc}" font-family="SF Mono,monospace">${fN(arr[i])}</text>`;
      }).join('');
    } else {
      if(MOB&&labs.length>4){ const keep=new Set(labs.slice().sort((a,b)=>b.v-a.v).slice(0,4).map(e=>e.n)); for(let i=labs.length-1;i>=0;i--) if(!keep.has(labs[i].n)) labs.splice(i,1); }
      labs.sort((a,b)=>a.y-b.y);
      const lh=MOB?15:17, top=PT+8, bot=H-PB-2;
      for(let i=1;i<labs.length;i++) if(labs[i].y-labs[i-1].y<lh) labs[i].y=labs[i-1].y+lh;
      const over=labs.length?labs[labs.length-1].y-bot:0;
      if(over>0) labs.forEach(e=>e.y-=over);
      labs.forEach(e=>{e.y=Math.max(top,Math.min(bot,e.y));});
      lblHtml=labs.map(e=>`<text x="${(e.x+9).toFixed(1)}" y="${e.y.toFixed(1)}" fill="${e.col}" font-size="${MOB?10.5:11.5}" font-weight="700"
        font-family="SF Mono,monospace">${fN(e.v)}</text>`).join('');
    }

    defs.push(`<clipPath id="${uid}c"><rect x="${PL}" y="${PT-6}" width="${W-PL-PR}" height="${H-PT-PB+12}"/></clipPath>`);
    const html=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" style="overflow:hidden">
      <defs>${defs.join('')}</defs>
      <g clip-path="url(#${uid}c)">${areas.join('')}${paths.join('')}${dots.join('')}</g>
      ${grid}${xl}${lblHtml}
      <line class="dCross" x1="0" x2="0" y1="${PT}" y2="${H-PB}" stroke="rgba(255,255,255,.45)" stroke-dasharray="3 4" opacity="0"/>
      ${series.map((s,k)=>`<circle class="dHot" r="4.6" fill="#fff" stroke="${s.color||LC[k%LC.length]}" stroke-width="2" opacity="0"/>`).join('')}
      <rect class="dHit" x="${PL}" y="${PT}" width="${W-PL-PR}" height="${H-PT-PB}" fill="transparent" style="cursor:crosshair"/>
    </svg>`;
    return {html,X,Y,W,H,PL,PR,PT,PB};
  }

  function bindChart(host,geo,dates,series){
    const svg=host.querySelector('svg'); if(!svg) return;
    const tip=document.createElement('div'); tip.className='tip'; host.appendChild(tip);
    const cross=svg.querySelector('.dCross');
    const hots=[...svg.querySelectorAll('.dHot')];
    const hit=svg.querySelector('.dHit');
    hit.addEventListener('pointermove',e=>{
      const r=svg.getBoundingClientRect();
      const vx=(e.clientX-r.left)/r.width*geo.W;
      let i=Math.round((vx-geo.PL)/((geo.W-geo.PL-geo.PR)/Math.max(1,dates.length-1)));
      i=Math.max(0,Math.min(dates.length-1,i));
      const x=geo.X(i);
      cross.setAttribute('x1',x);cross.setAttribute('x2',x);cross.setAttribute('opacity','1');
      let rows='',anchorY=null;
      series.forEach((s,k)=>{
        const v=s.vals[i]; const col=s.color||LC[k%LC.length];
        if(v==null){hots[k].setAttribute('opacity','0');return;}
        const y=geo.Y(v);
        hots[k].setAttribute('cx',x);hots[k].setAttribute('cy',y);hots[k].setAttribute('opacity','1');
        if(anchorY==null) anchorY=y;
        rows+=`<span style="display:block;white-space:nowrap"><i style="color:${col}">●</i> ${esc(s.name)} <b>${fN(Math.round(v))}</b></span>`;
      });
      if(anchorY==null) return;
      const hr=host.getBoundingClientRect(), sr=svg.getBoundingClientRect();
      const px=(sr.left-hr.left)+x/svg.viewBox.baseVal.width*sr.width;
      const py=(sr.top-hr.top)+anchorY/svg.viewBox.baseVal.height*sr.height;
      const tw=tip.offsetWidth||200, th=tip.offsetHeight||80;
      let left=Math.min(Math.max(px-tw/2,4),Math.max(4,hr.width-tw-4));
      let top=py-th-12;
      if(top<4) top=py+16;
      if(top+th>hr.height-2) top=Math.max(4,hr.height-th-2);
      tip.style.left=left+'px';tip.style.top=top+'px';tip.style.opacity='1';tip.style.transform='none';
      tip.style.maxWidth=Math.max(120,Math.min(260,hr.width-16))+'px';
      tip.innerHTML=`<i>${dates[i]}</i>${rows}`;
    });
    hit.addEventListener('pointerleave',()=>{
      tip.style.opacity='0';cross.setAttribute('opacity','0');hots.forEach(h=>h.setAttribute('opacity','0'));
    });
  }

  window.__openDlg=function(title,sub,html){T.textContent=title;SUB.textContent=sub||'';BODY.innerHTML=html;
    wrap.classList.add('on');document.body.style.overflow='hidden';};

  function showChart(title,sub,dates,series,highlightLast){
    if(!dates||!dates.length){return;}
    T.textContent=title; SUB.textContent=sub||'';
    const geo=drawChart(dates,series);
    let html=geo.html;
    if(series.length<=4 && dates.length<=20){
      html+='<table class="dtbl"><thead><tr><th>日期</th>'+
        series.map(s=>`<th>${esc(s.name)}</th>`).join('')+'</tr></thead><tbody>'+
        dates.map((d,i)=>`<tr class="${highlightLast&&i===dates.length-1?'hl':''}"><td>${d}</td>`+
          series.map(s=>`<td>${s.vals[i]==null?'—':fN(Math.round(s.vals[i]))}</td>`).join('')+'</tr>').join('')+
        '</tbody></table>';
    }
    BODY.innerHTML=html;
    BODY.style.position='relative';
    bindChart(BODY,geo,dates,series);
    wrap.classList.add('on'); document.body.style.overflow='hidden';
  }

  // 总播放量
  const tc=document.getElementById('ytTotalChart');
  if(tc){tc.classList.add('chart-click');tc.style.position='relative';
    tc.addEventListener('click',()=>showChart('每日总播放量',
      `TOP15 MV 合计 · ${(S.ytDays||[]).length} 个完整结算日`,S.ytDays||[],
      [{name:'合计',vals:S.ytTotal||[],color:'#ff8fb8'}],true));}

  // Top6 单曲
  const lc=document.getElementById('ytLinesChart');
  if(lc){lc.classList.add('chart-click');lc.style.position='relative';
    lc.addEventListener('click',()=>showChart('Top 6 单曲日播放',
      '点击查看逐日走势与数值表',S.ytDays||[],
      (S.ytLines||[]).map((l,i)=>({name:l.name,vals:l.vals,color:LC[i%LC.length]})),true));}

  // 综合走势
  const rc=document.getElementById('trendChart');
  if(rc){rc.classList.add('chart-click');rc.style.position='relative';
    rc.addEventListener('click',()=>{const tr=S.trend||{};
      showChart('音源综合走势',`综合分 = 七榜位次均值 · ${(tr.dates||[]).length} 天快照`,tr.dates||[],
        (tr.series||[]).slice(0,6).map((s,i)=>({name:s.name,vals:s.vals,color:LC[i%LC.length]})),true);});}


  // 单团聚焦（7 平台位次）
  const fc=document.getElementById('fChart');
  if(fc){fc.classList.add('chart-click');fc.style.position='relative';
    fc.addEventListener('click',()=>{
      const d=window.__focusData?window.__focusData():null; if(!d||!d.a) return;
      const a=d.a;
      const rows=d.ch.map(c=>`<tr><td><i style="display:inline-block;width:7px;height:7px;border-radius:50%;
        background:${c.color};margin-right:7px"></i>${esc(c.name)}</td>
        <td>${a.ranks[c.id]?('#'+a.ranks[c.id]):'—'}</td>
        <td style="text-align:left">${esc(a.titles[c.id]||'—')}</td></tr>`).join('');
      T.textContent=a.name;
      SUB.textContent=`${a.n}/7 榜在榜 · 最高 #${Math.min(...Object.values(a.ranks))} · 综合分 ${a.avg.toFixed(1)}`;
      BODY.innerHTML=`<table class="dtbl"><thead><tr><th>平台</th><th style="width:90px">位次</th><th style="text-align:left;width:auto">曲目</th></tr></thead>
        <tbody>${rows}</tbody></table>`;
      wrap.classList.add('on');document.body.style.overflow='hidden';
    });}

  // MV 走势小图
  const mv=document.getElementById('ytMaster');
  if(mv) mv.addEventListener('click',e=>{
    const s=e.target.closest('svg.mvmini'); if(!s) return;
    const i=+s.dataset.i, c=(S.yt||[])[i]; if(!c) return;
    showChart(c.title,`${c.group} · 单日播放走势 · 累计 ${fN(c.total)}`,
      c.dates||[], [{name:c.group,vals:c.vals,color:LC[i%LC.length]}],true);
  });
})();
