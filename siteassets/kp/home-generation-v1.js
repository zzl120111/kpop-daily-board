
/* 世代研判：构建期把配置/团体/日志算好，这里只渲染；切换世代不请求网络 */
(function(){
  const G=window.GENPAGES||{cfg:[],pages:{},dist:{},log:[]};
  const bar=document.getElementById('gvBar'); if(!bar) return;
  const meta=document.getElementById('gvMeta'), note=document.getElementById('gvNote');
  const list=document.getElementById('gvList'), cnt=document.getElementById('gvCnt');
  const timeBox=document.getElementById('gvTime'), timeNote=document.getElementById('gvTimeNote');
  const logBox=document.getElementById('gvLog'), rule=document.getElementById('gvRule');
  const kp=window.KPHomeArtists, cfg=G.cfg||[];
  const pages=Object.fromEntries(Object.entries(G.pages||{}).map(([code,p])=>{
    const rows=kp.unique((p.rows||[]).filter(r=>r.t!=='个人歌手'),'n',(a,b)=>{
      const quality=row=>(row.c==='high'?30:row.c==='mid'?20:10)+(row.deb?3:0)+(row.co?1:0);
      return quality(a)>quality(b);
    });
    return [code,{...p,rows,n:rows.length}];
  }));
  const listed=Object.values(pages).flatMap(p=>p.rows.map(r=>kp.display(r.n)));
  const total=new Set(listed).size;
  const CF={high:'hi',mid:'mid',low:'low'};
  const esc=v=>String(v==null?'':v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function stat(g){
    const d=pages[g.code]?.n||0;
    return d;
  }
  cfg.forEach(g=>{
    const b=document.createElement('button');
    b.className='chip'+(g.code==='gen5'?' on':'');
    b.textContent=(g.label||g.code)+(g.status==='reserved'?' · 预留':'')+' '+(g.status==='reserved'?'':stat(g));
    b.dataset.code=g.code;
    if(g.status==='reserved') b.disabled=true;
    b.addEventListener('click',()=>{ if(b.disabled) return; pick(g.code); });
    bar.appendChild(b);
  });
  function pick(code){
    bar.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c.dataset.code===code));
    const g=cfg.find(x=>x.code===code)||{};
    const p=pages[code]||{rows:[],n:0,years:[]};
    const span=(g.start?g.start:'?')+'–'+(g.end?g.end:'?');
    const stTxt={settled:'区间已稳定',open:'开口代',reserved:'预留位'}[g.status]||'';
    meta.innerHTML='<span class="gv-tag">'+esc(span)+'</span>'
      +'<span class="gv-tag">'+esc(stTxt)+'</span>'
      +'<span>该代团体 <b>'+p.n+'</b> 组 · 资料库 KPOP 合计 '+esc(total)+' 组</span>'
      +(g.tags&&g.tags.length?'<span class="gv-tag">'+esc(g.tags.join(' · '))+'</span>':'');
    note.innerHTML='<span>'+esc(g.label||g.code)+'</span> · <span>'+esc(g.note||'')+'</span>'
      +'<br><span>'+esc('规则版本 '+(G.rule_version||''))+'</span> · <span>'+esc('未定世代 '+(G.unknown||0)+' 组 / 成员 '+(G.unknown_members||0))+'</span>'
      +' · <span>个人歌手不计入团体</span> · <span>'+esc('非 KPOP 已排除 '+(G.nonk||0)+' 项（不打世代、不进筛选）')+'</span>';
    cnt.textContent=(p.n||0)+' 组 · 按出道年排序';
    let rows=p.rows||[];
    let h='';
    rows.slice(0,80).forEach(r=>{
      const badge=r.d?'<span class="gv-badge low">争议</span>'
        :(r.sp==='boundary'?'<span class="gv-badge mid">边界年</span>'
        :'<span class="gv-badge '+(CF[r.c]||'low')+'">'+(r.c||'low')+'</span>');
      h+='<div class="gv-row"><b><button type="button" class="alink" data-artist="'+esc(r.n)+'">'+esc(r.n)+'</button></b>'
        +'<span class="gv-mut">'+esc(r.co||'—')+'</span>'
        +'<span class="gv-mut">'+esc(r.deb||('—'))+'</span>'
        +'<span class="gv-hide">'+badge+'</span></div>';
    });
    if(!h) h='<div class="gv-note">该代暂无可用资料条目</div>';
    if(rows.length>80) h+='<div class="gv-note">仅显示前 80 组，其余 '+ (rows.length-80) +' 组可在资料库检索</div>';
    list.innerHTML=h;
    const ys={}; rows.forEach(r=>{ if(r.y) ys[r.y]=(ys[r.y]||0)+1; });
    const keys=Object.keys(ys).map(Number).sort((a,b)=>a-b);
    const mx=Math.max(1,...keys.map(k=>ys[k]));
    timeBox.innerHTML=keys.length?keys.map(k=>'<i style="height:'+Math.round(ys[k]/mx*104)+'px" title="'+k+' 年 '+ys[k]+' 组"><em>'+String(k).slice(2)+'</em></i>').join(''):'';
    timeNote.textContent=keys.length?('覆盖 '+keys[0]+'–'+keys[keys.length-1]+' · 共 '+rows.length+' 组，柱高按该代最大值归一'):'无可用出道年';
    rule.textContent=(G.rule_version||'gen-rules')+' · 配置驱动';
    const logs=G.log||[];
    logBox.innerHTML=logs.length?logs.map(x=>'<div class="gv-li"><b>'+esc(x.change||'')+'</b>'
      +'<div class="t">'+esc(x.ts||'')+' · '+esc(x.rule_version||'')+(x.src&&x.src.length?' · 依据：'+esc(x.src.join('、')):'')+'</div>'
      +(x.reason?'<div class="t">'+esc(x.reason)+'</div>':'')+'</div>').join(''):'<div class="gv-note">暂无迭代记录</div>';
  }
  pick('gen5');
})();
