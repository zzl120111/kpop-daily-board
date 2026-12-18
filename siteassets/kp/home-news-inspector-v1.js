/* K-PULSE numeric drill-downs. Read build-time snapshots; never write source data. */
(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const el=(tag,t)=>{const e=document.createElement(tag);if(t!=null)e.textContent=t;return e;};
  const num=(v,unit='')=>typeof v==='number'&&Number.isFinite(v)?String(v)+unit:'未提供';
  const value=(o,k,unit='')=>num(o && Object.hasOwn(o,k)?o[k]:undefined,unit);
  const label={group:'团体',member:'成员',artist:'艺人',person_card:'人物卡',pos:'正向',neg:'负向',neu:'中性'};
  const fmt=k=>label[k]||String(k);
  function panel(anchor,id,title,note) {
    if(!anchor || $(id)) return;
    const p=el('details');p.id=id;p.className='kp-numeric-inspector';
    p.style.cssText='margin-top:12px;padding:9px;border:1px solid var(--line, #8885);border-radius:8px;min-width:0;max-width:100%;box-sizing:border-box';
    const summary=el('summary',title+' · 查看数值');summary.style.cursor='pointer';p.append(summary);
    p.append(el('p',note));anchor.after(p);return p;
  }
  function table(root,caption,heads,rows) {
    const sc=el('div');sc.style.cssText='overflow:auto;max-width:100%;margin-top:8px';sc.tabIndex=0;
    sc.setAttribute('role','region');sc.setAttribute('aria-label',caption);
    const t=el('table');t.style.cssText='width:100%;text-align:left;border-collapse:separate;border-spacing:6px';
    t.append(el('caption',caption));const head=el('thead'),tr=el('tr');
    for(const h of heads){const th=el('th',h);th.scope='col';tr.append(th);}head.append(tr);t.append(head);
    const body=el('tbody');rows.forEach(row=>{const tr=el('tr');row.forEach((v,i)=>{const td=el(i?'td':'th',v);if(!i)td.scope='row';tr.append(td);});body.append(tr);});
    if(!rows.length){const r=el('tr'),d=el('td','此筛选下无记录');d.colSpan=heads.length;r.append(d);body.append(r);}
    t.append(body);sc.append(t);root.append(sc);
  }
  function drill(mark,accessibleName,action) {
    if(!mark)return;
    mark.tabIndex=0;mark.setAttribute('role','button');mark.setAttribute('aria-label',accessibleName);mark.style.cursor='pointer';
    mark.addEventListener('click',action);
    mark.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();action();}});
  }
  function filter(root,labelText,options,onPick,wanted) {
    const label=el('label',labelText+' '),s=el('select');
    for(const [k,v] of options){const o=el('option',v);o.value=k;s.append(o);}
    if(wanted!==undefined)s.value=wanted;
    label.append(s);root.append(label);s.addEventListener('change',()=>onPick(s.value));return s;
  }
  const news=window.NPLUS;
  if(news){
    const trend=Array.isArray(news.trends)?news.trends:[];
    const trendBox=$('nxTrend');
    if(trendBox){
      // Preserve the original graph only where every plotted count is explicit.
      const keys=[...new Set(trend.flatMap(d=>Object.keys(d.c||{})))];
      if(trend.some(r=>keys.some(k=>typeof r.c?.[k]!=='number'))){
        trendBox.replaceChildren(el('p','本批归档有缺值，不用 0 补线。可在下方按日期查阅已提供的数值。'));
      }
      const p=panel(trendBox,'kp-news-daily-values','逐日新闻分类','单位：条；来自新闻归档编辑分类，不是评论情绪。未提供不等于 0。');
      if(p && trend.length){
        let day='',category='';const out=el('div');
        const draw=()=>{out.replaceChildren();const set=day?trend.filter(r=>r.d===day):trend;
          const cols=category?[[category,category]]:keys.map(k=>[k,k]);
          table(out, '归档分类计数', ['日期','新闻总数',...cols.map(x=>x[1])],
            set.map(r=>[r.d,value(r,'n',' 条'), ...cols.map(([k])=>value(r.c,k,' 条'))]));};
        const ds=filter(p,'日期',[['','全部日期'],...trend.map(r=>[r.d,r.d])],v=>{day=v;draw();});
        filter(p,'分类',[['','全部分类'],...keys.map(k=>[k,k])],v=>{category=v;draw();});
        p.append(out);draw();
        if(trendBox.querySelector('svg')&&trend.length>=2){
          const svg=trendBox.querySelector('svg');
          // Geometry tracks the actual chart's 340px viewBox, plot left=28, right=10.
          const pick=idx=>{day=trend[idx].d;ds.value=day;p.open=true;draw();ds.focus({preventScroll:true});};
          svg.style.cursor='crosshair';
          svg.addEventListener('click',e=>{const b=svg.getBoundingClientRect();if(!b.width)return;
            const x=(e.clientX-b.left)*340/b.width, idx=Math.max(0,Math.min(trend.length-1,Math.round((x-28)/302*(trend.length-1))));
            pick(idx);});
        }
      }
    }
    const heat=panel($('nxHeat'),'kp-news-heat-values','新闻热度评分','热度是构建期加权得分，不是浏览量或评论数；排名取滚动窗口 '+num(news.heatMeta?.win,' 小时')+'，锚点 '+(news.heatMeta?.anchor||'未提供')+'。');
    if(heat){
      const src=Array.isArray(news.heat)?news.heat:[];
      const out=el('div');
      const draw=f=>{out.replaceChildren();table(out,'报道评分明细',
        ['新闻','名次','最终得分','时效衰减前','衰减系数','来源数','分档','快照发布时间','评分依据'],
        src.filter(x=>!f||x.grade===f).map(x=>[x.t||'未提供',value(x,'rank'),value(x,'sc',' 分'),value(x,'raw',' 分'),
          value(x,'decay'),value(x,'n',' 家'),x.grade||'未提供',x.tm||'未提供',Array.isArray(x.sig)?x.sig.join(' / '):'未提供']));};
      const heatFilter=filter(heat,'信源档位',[['','全部档位'],...[...new Set(src.map(x=>x.grade).filter(Boolean))].map(x=>[x,x])],draw);
      heat.append(out);draw('');
      const marks=[...($('nxHeat')?.querySelectorAll('.nxr')||[])];
      marks.forEach((mark,i)=>{
        const b=el('button','明细');b.type='button';b.setAttribute('aria-label','查看新闻评分：'+(src[i]?.t||String(i+1)));
        b.addEventListener('click',()=>{heat.open=true;heatFilter.value='';draw('');
          const row=out.querySelectorAll('tbody tr')[i];row?.scrollIntoView({block:'nearest',inline:'nearest'});
          if(row){row.tabIndex=-1;row.focus({preventScroll:true});}});
        (mark.querySelector('.nxw')||mark).append(b);
      });
    }
    const mood=panel($('nxMood'),'kp-news-mood-values','滚动窗口的新闻类别','单位：条及所占比例；这是热度窗口分类，不是公众评论，不同于下方按日统计。');
    if(mood){
      const rows=(news.moods||[]).map(x=>[x.k,value(x,'n',' 条'),value(x,'pct','%')]);
      table(mood,'新闻类别',['类别','报道数','窗口占比'],rows);
      [...($('nxMood')?.querySelectorAll('.nxmr')||[])].forEach((mark,i)=>{if(!rows[i])return;
        drill(mark,'查看 '+rows[i].join(' · '),()=>{mood.open=true;mood.querySelectorAll('tbody tr')[i]?.scrollIntoView({block:'nearest'});});
      });
    }
    const pol=panel($('nxPolList'),'kp-news-polarity-values','新闻极性','新闻样本 '+(news.date||'日期未提供')+' · 编辑/词表极性，不代表评论意见。');
    if(pol){
      const src=news.polarity||[], items=news.polItems||[];
      const out=el('div');
      const draw=k=>{out.replaceChildren();table(out,'新闻极性分布',['类别','报道数','占比'],
        src.filter(x=>!k||x.k===k).map(x=>[fmt(x.k),value(x,'n',' 条'),value(x,'pct','%')]));
        table(out,'分类报道样本',['报道','归类','时间','来源数'],items.filter(x=>!k||x.pol===k)
          .map(x=>[x.t||'未提供',fmt(x.pol),x.tm||'未提供',value(x,'n',' 家')]));};
      const ps=filter(pol,'极性',[['','全部类别'], ...src.map(x=>[x.k,fmt(x.k)])],draw);
      pol.append(out);draw('');
      [...($('nxPolBar')?.querySelectorAll('i')||[])].forEach((seg,i)=>{
        const k=src[i]?.k;if(!k)return;
        seg.tabIndex=0;seg.setAttribute('role','button');seg.setAttribute('aria-label','查看'+fmt(k)+'新闻具体数值');
        const fn=()=>{pol.open=true;ps.value=k;draw(k);ps.focus({preventScroll:true});};
        seg.addEventListener('click',fn);seg.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn();}});
      });
    }
    const comment=$('nxComment'), C=news.commentMood;
    if(comment && C?.ready===false){
      comment.replaceChildren(el('p','未采集可核验的评论样本，不能显示评论数量或百分比。'));
      const p=panel(comment,'kp-news-comment-proxy','另看新闻极性代理','以下是新闻样本，绝非真实评论、公众好感率或社交平台投票。');
      if(p&&C.proxy)table(p,'新闻样本代理 · 不可作评论数据',['类别','新闻样本数'],
        ['pos','neg','neu'].map(k=>[fmt(k),value(C.proxy,k,' 条')]));
    }
  }
  const q=window.QUALITY;
  if(q){
    const p=panel($('qVl'),'kp-quality-values','资料库审计数值','构建时点 '+(q.generated||'未提供')+'。字段齐全和可溯源是两个不同指标。'+(q.rule||''));
    if(p){
      const kinds=Object.entries(q.entities||{});const out=el('div');
      const draw=k=>{out.replaceChildren();
        table(out,'审计字段和覆盖',['实体类型','实体总数','字段全齐数','完整率','核心字段数'],
          kinds.filter(([x])=>!k||x===k).map(([x,o])=>[fmt(x),value(o,'n',' 条'),value(o,'full',' 条'),value(o,'rate','%'),value(o,'fields',' 项')]));
        table(out,'已列出的缺失字段',['实体类别 / 字段','缺失记录数'],
          (q.missing||[]).filter(([x])=>!k||x.startsWith(k+':')).map(([x,n])=>[fmt(x.split(':')[0])+' / '+x.split(':')[1],num(n,' 条')]));};
      const qs=filter(p,'实体类型',[['','全部类型'],...kinds.map(([x])=>[x,fmt(x)])],draw);
      [...($('qBar')?.querySelectorAll('.qrow')||[])].forEach((mark,i)=>{
        const r=q.missing?.[i];if(!r)return;const [k,key]=r[0].split(':');
        drill(mark,'查看 '+fmt(k)+' '+key+'：'+num(r[1],' 条缺失'),()=>{
          p.open=true;if(kinds.some(([x])=>x===k)){qs.value=k;draw(k);}qs.focus({preventScroll:true});
        });
      });
      p.append(out);draw('');
      const tiers={official:'官方',chart:'榜单',media:'媒体',aggregate:'聚合',unverified:'无来源'};
      table(p,'审计来源类别',['来源标签','记录数'],Object.entries(q.verify||{}).map(([k,v])=>[tiers[k]||k,num(v,' 条')]));
      table(p,'整库统计',['指标','数值'],[['实体总数',value(q,'total',' 条')],['字段全齐数',value(q,'full',' 条')],['字段完整率',value(q,'coverage','%')],['溯源覆盖率',value(q,'trace_rate','%')],['待复核',value(q,'pending',' 条')]]);
    }
  }
  const ix=window.INDEX;
  if(ix){
    const p=panel($('ixKind'),'kp-index-values','全域索引分布与图谱','同一归档的索引类型数和图谱连接数；不是播放量或艺人数。生成 '+(ix.generated||'未提供')+'。');
    if(p){
      const d=Object.entries(ix.kinds||{}), out=el('div');
      const draw=k=>{out.replaceChildren();table(out,'索引分布',['实体类别','索引条数'],
        d.filter(([x])=>!k||x===k).map(([x,v])=>[fmt(x),num(v,' 条')]));};
      const is=filter(p,'实体类别',[['','全部类别'],...d.map(([x])=>[x,fmt(x)])],draw);p.append(out);draw('');
      [...($('ixKind')?.querySelectorAll('.qrow')||[])].forEach((mark,i)=>{
        const k=['group','member','artist','person_card'][i];if(!d.some(([x])=>x===k))return;
        drill(mark,'查看 '+fmt(k)+'索引：'+value(ix.kinds,k,' 条'),()=>{
          p.open=true;is.value=k;draw(k);is.focus({preventScroll:true});
        });
      });
      table(p,'图谱规模',['指标','数量'],[['节点',value(ix.graph,'nodes',' 个')],['连接',value(ix.graph,'edges',' 条')]]);
      table(p,'公司枢纽',['公司','连接数'],(ix.companies||[]).map(x=>[x.n||'未提供',value(x,'d',' 条')]));
    }
  }
})();
