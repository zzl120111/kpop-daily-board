
/* ===== 20.6 · 新闻增强（热度榜 / 情绪九分类 / 艺人日历） ===== */
const NPLUS=window.NPLUS=(window.KPReport.NPLUS||{});
/* ===== 20.6 · 百科增强（时间线 / 消歧 / 版本与数据日回溯） ===== */
const WPLUS=window.WPLUS=(window.KPReport.WPLUS||{});
/* ===== 22.0 · 月历数据（生日 / 出道 / 回归，KST 口径） ===== */
const CALP=window.CALP=(window.KPReport.CALP||{});
/* ===== 23.0 · 消歧复核（AI+百科证据结论） ===== */
const DRV=window.DRV=(window.KPReport.DRV||{});
/* ===== 23.0 · 团体成员年龄结构 ===== */
const GSTAT=window.GSTAT=(window.KPReport.GSTAT||{});
(function(){
  var E=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};

  /* ---------- 新闻热度榜 ---------- */
  (function(){
    var box=document.getElementById('nxHeat'); if(!box) return;
    var d=NPLUS||{}, H=d.heat||[];
    box.innerHTML = H.length ? H.map(function(x){
      var w=Math.round(((x.sc||0)/Math.max(1,(H[0]||{}).sc||1))*100);
      var age='';
      if(x.ageH!=null){ age = x.ageH<1 ? '刚发布' : (x.ageH<24 ? (x.ageH+'h 前') : '>24h'); }
      var dk=(x.decay==null?'':'×'+Number(x.decay).toFixed(2));
      return '<div class="nxr" title="'+E((x.sig||[]).join('｜'))+'"><b>'+(x.rank||'')+'</b>'
        +'<div class="tt"><span class="mc">'+E(x.mood)+'</span>'+E(x.t)
        +'<em>'+E(x.tag)+' · '+E(x.kind)+' · '+E(x.grade)+' 档 · '+(x.n||0)+' 家信源 · '+E(x.tm)
        +(age?' · <i class="nxag">'+E(age)+' '+E(dk)+'</i>':'')+'</em></div>'
        +'<div class="nxw"><div class="nxbw"><i style="--w:'+w+'%"></i></div><span class="nxs">热度 '+(x.sc||0).toFixed(1)
        +(x.raw&&x.raw!==x.sc?'<s>'+x.raw.toFixed(1)+'</s>':'')+'</span></div></div>';
    }).join('') : '<div class="ixnote">近 24 小时窗口内无新闻</div>';
    var N=document.getElementById('nxHeatN');
    var M=d.heatMeta||{};
    if(N) N.textContent=(H.length?H.length+' 条':'0 条')+' · 榜首 '+((H[0]||{}).sc||0)
      +' · 锚点 '+(M.anchor||'—')+' · 窗口 '+(M.win||24)+'h 滚动 · 窗口外 '+(M.drop||0)+' 条';
  })();

  /* ---------- 情绪九分类 ---------- */
  (function(){
    var box=document.getElementById('nxMood'); if(!box) return;
    var M=(NPLUS||{}).moods||[], mx=Math.max(1,Math.max.apply(null,M.map(function(m){return m.n;}))), tot=0;
    M.forEach(function(m){tot+=m.n;});
    box.innerHTML = M.length ? M.map(function(m){
      return '<div class="nxmr"><span>'+E(m.k)+'</span><div class="nxmb"><i style="--w:'+Math.round(m.n/mx*100)+'%"></i></div>'
        +'<em>'+m.n+' · '+m.pct+'%</em></div>';
    }).join('')+'<div class="ixnote" style="margin-top:6px">共 '+tot+' 条，单条只归一类；同条命中多类时取编辑归类优先</div>'
      : '<div class="ixnote">无数据</div>';
  })();

  /* ---------- 新闻好坏极性（好/坏/中性 + 代表条目） ---------- */
  (function(){
    var bar=document.getElementById('nxPolBar'), lg=document.getElementById('nxPolLegend'),
        lst=document.getElementById('nxPolList');
    if(!bar) return;
    var P=(NPLUS||{}).polarity||[], map={};
    P.forEach(function(x){map[x.k]=x;});
    var order=['pos','neg','neu'], label={pos:'好',neg:'坏',neu:'中性'};
    bar.innerHTML=P.map(function(x){
      return '<i class="'+x.k+'" style="width:'+x.pct+'%" title="'+label[x.k]+' '+x.n+'"></i>';
    }).join('');
    lg.innerHTML=order.map(function(k){
      var x=map[k]||{n:0,pct:0};
      return '<span><i style="background:'+(k==='pos'?'#22dcc0':k==='neg'?'#ff5c96':'rgba(150,165,200,.8)')+'"></i>'
        +label[k]+' '+x.n+' 条 · '+x.pct+'%</span>';
    }).join('');
    var items=((NPLUS||{}).polItems||[]).slice().sort(function(a,b){
      var ra={neg:0,pos:1,neu:2}; return ra[a.pol]-ra[b.pol];
    });
    lst.innerHTML=items.length?items.slice(0,8).map(function(x){
      var c=x.pol==='pos'?'#22dcc0':x.pol==='neg'?'#ff5c96':'rgba(150,165,200,.8)';
      return '<div class="nxmr"><span style="font-size:11px">'+E(x.t)+'</span>'
        +'<em><i style="display:inline-block;width:7px;height:7px;border-radius:50%;background:'+c+';margin-right:5px"></i>'
        +label[x.pol]+'</em></div>';
    }).join(''):'<div class="ixnote">无数据</div>';
    var cov=(NPLUS||{}).negCov||{};
    if(!cov.covered)
      lst.innerHTML+='<div class="ixnote" style="margin-top:6px">'+E(cov.note||'当日无可核验负面新闻')+'</div>';
  })();

  /* ---------- 评论情绪（框架 + 新闻极性代理） ---------- */
  (function(){
    var box=document.getElementById('nxComment'); if(!box) return;
    var C=(NPLUS||{}).commentMood||{};
    var px=C.proxy||{};
    var tot=(px.pos||0)+(px.neg||0)+(px.neu||0)||1;
    function w(k){return Math.round((px[k]||0)*100/tot);}
    box.innerHTML='<div class="polbar" style="margin-top:2px">'
      +'<i class="pos" style="width:'+w('pos')+'%"></i>'
      +'<i class="neg" style="width:'+w('neg')+'%"></i>'
      +'<i class="neu" style="width:'+w('neu')+'%"></i></div>'
      +'<div class="pollegend" style="margin-top:6px"><span>正向 '+w('pos')+'%</span>'
      +'<span>负向 '+w('neg')+'%</span><span>中性 '+w('neu')+'%</span></div>'
      +'<div class="ixnote" style="margin-top:8px">'+E(C.note||'')+'</div>'
      +'<div class="ixnote">候选评论源：'+((C.candidateSources||[]).map(E).join('；'))+'</div>';
  })();

  /* ---------- 近 7 日情绪走势（折线 + 内嵌数值标签） ---------- */
  (function(){
    var box=document.getElementById('nxTrend'); if(!box) return;
    var T=(NPLUS||{}).trends||[];
    if(T.length<2){ box.innerHTML='<div class="ixnote">趋势数据不足（需 ≥2 天）</div>'; return; }
    var keys=[], cnt={};
    T.forEach(function(d){ for(var k in (d.c||{})) cnt[k]=(cnt[k]||0)+(d.c[k]||0); });
    keys=Object.keys(cnt).filter(function(k){return cnt[k]>0;}).sort(function(a,b){return cnt[b]-cnt[a];}).slice(0,4);
    var C=['#7c8cff','#ff5c96','#22dcc0','#ffc861'];
    var mx=1; T.forEach(function(d){keys.forEach(function(k){mx=Math.max(mx,(d.c||{})[k]||0);});});
    function drawMood(){
    var W=Math.max(240,box.clientWidth||340), H=Math.round(Math.min(255,Math.max(170,W*.32)));
    var PL=29, PR=23, PT=19, PB=27;
    var iw=W-PL-PR, ih=H-PT-PB, st=T.length>1?iw/(T.length-1):iw;
    var y=function(v){return PT+ih-ih*(v/mx);};
    var svg='<svg viewBox="0 0 '+W+' '+H+'" style="height:auto" role="img" aria-label="近七日情绪走势">';
    svg+='<line x1="'+PL+'" y1="'+(PT+ih)+'" x2="'+(W-PR)+'" y2="'+(PT+ih)+'" stroke="rgba(140,160,220,.28)" stroke-width="1"/>';
    for(var g=0;g<=2;g++){var v=mx*g/2; svg+='<text x="'+(PL-4)+'" y="'+(y(v)+3)+'" text-anchor="end" font-size="10" fill="rgba(160,175,205,.6)">'+Math.round(v)+'</text>';}
    T.forEach(function(d,i){var xx=PL+st*i; svg+='<text x="'+xx+'" y="'+(H-8)+'" text-anchor="middle" font-size="10" fill="rgba(160,175,205,.6)">'+E(String(d.d||'').slice(5))+'</text>';});
    keys.forEach(function(k,ci){
      var pts=[];
      T.forEach(function(d,i){pts.push([PL+st*i,y((d.c||{})[k]||0)]);});
      var path=pts.map(function(p,i){return (i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1);}).join(' ');
      svg+='<path d="'+path+'" fill="none" stroke="'+C[ci%4]+'" stroke-width="1.8" stroke-linejoin="round"/>';
      pts.forEach(function(p,i){
        svg+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="2.4" fill="'+C[ci%4]+'"/>';
        svg+='<text x="'+p[0].toFixed(1)+'" y="'+(p[1]-5)+'" text-anchor="middle" font-size="10" fill="'+C[ci%4]+'">'+((T[i].c||{})[k]||0)+'</text>';
      });
    });
    svg+='</svg>';
    var lg=keys.map(function(k,ci){return '<span><i style="background:'+C[ci%4]+'"></i>'+E(k)+'</span>';}).join('');
    box.innerHTML=svg+'<div class="lg">'+lg+'</div>';
    }
    drawMood();
    if(typeof ResizeObserver==='function') {
      let chartWidth=box.clientWidth;
      new ResizeObserver(()=>{
        const next=box.clientWidth;
        if(next&&next!==chartWidth){chartWidth=next;drawMood();}
      }).observe(box);
    }
  })();

  /* ---------- 用户本地时间基准（日历/生日判定共用） ---------- */
  var KPT=(function(){
    function p2(n){return (n<10?'0':'')+n;}
    function key(d){return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());}
    function utc(){var m=-new Date().getTimezoneOffset(),s=m<0?'-':'+';m=Math.abs(m);
      return 'UTC'+s+p2(Math.floor(m/60))+':'+p2(m%60);}
    function nextBday(md,by,now){
      var p=String(md||'').split('-'),mo=+p[0],dd=+p[1]; if(!mo||!dd) return null;
      var n=now||new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate());
      var c=new Date(t.getFullYear(),mo-1,dd);
      if(c.getTime()<t.getTime()) c=new Date(t.getFullYear()+1,mo-1,dd);
      return {off:Math.round((c-t)/86400000),age:(by?c.getFullYear()-by:0),
              md:p2(c.getMonth()+1)+'-'+p2(c.getDate())};
    }
    function kstKey(now){
      var n=now||new Date(), m=-n.getTimezoneOffset();
      var k=new Date(n.getTime()+(540-m)*60000);
      return key(k);
    }
    function kstDiff(){
      var m=-new Date().getTimezoneOffset(), d=(m-540)/60;
      if(d===0) return '你与韩国同时区（KST UTC+9）';
      var h=Math.abs(d), hs=(h%1?h.toFixed(1).replace('.5',' 小时 30 分'):h+' 小时');
      return d<0 ? '你比韩国慢 '+hs : '你比韩国快 '+hs;
    }
    return {key:key,utc:utc,nextBday:nextBday,p2:p2,kstKey:kstKey,kstDiff:kstDiff};
  })();
  window.KPTime=KPT;

  /* ---------- 艺人月历（本地时间网格，事件为 KST 口径） ---------- */
  (function(){
    var grid=document.getElementById('mcal'); if(!grid) return;
    var detail=document.getElementById('mcDetail'), mtitle=document.getElementById('mcTitle'),
        tz=document.getElementById('mcTz'), calN=document.getElementById('nxCalN');
    var B=(CALP||{}).bdays||[], DD=window.KPHomeArtists.unique((CALP||{}).debuts||[],'name'), CB=(CALP||{}).cbs||[];
    var now0=new Date(), viewY=now0.getFullYear(), viewM=now0.getMonth(),
        selISO=KPT.key(now0), lastLocal=KPT.key(now0), lastKst=KPT.kstKey(now0);
    var DOW=['日','一','二','三','四','五','六'];

    function _blk(nm){ try{ return !!(window.__followAPI && window.__followAPI.hasBlack(nm||'')); }catch(e){ return false; } }
    function buildMap(){
      var start=new Date(viewY,viewM-1,1), stop=new Date(viewY,viewM+2,0), map={};
      function add(iso,ev){ (map[iso]=map[iso]||[]).push(ev); }
      B.forEach(function(b){
        if(_blk(b.name)) return;
        var p=b.md.split('-'),mo=+p[0],dd=+p[1];
        for(var y=start.getFullYear();y<=stop.getFullYear();y++){
          var dt=new Date(y,mo-1,dd);
          if(dt>=start&&dt<=stop)
            add(KPT.key(dt),{type:'b',name:b.name,g:b.g,id:b.id,by:b.by,age:y-b.by});
        }
      });
      DD.forEach(function(d){
        if(_blk(d.name)) return;
        var p=d.date.split('-'),mo=+p[1],dd=+p[2],dy=+p[0];
        for(var y=start.getFullYear();y<=stop.getFullYear();y++){
          var dt=new Date(y,mo-1,dd);
          if(dt>=start&&dt<=stop)
            add(KPT.key(dt),{type:'d',name:d.name,co:d.co,deb:dy,ann:y-dy});
        }
      });
      CB.forEach(function(c){
        if(_blk(c.title)) return;
        if(c.date>=KPT.key(start)&&c.date<=KPT.key(stop))
          add(c.date,{type:'c',title:c.title,kind:c.kind,sources:c.sources||[]});
      });
      return map;
    }

    function renderGrid(){
      var map=buildMap(), first=new Date(viewY,viewM,1), lead=(first.getDay()+7)%7;
      var begin=new Date(viewY,viewM,1-lead), cur=KPT.key(new Date()), kst=KPT.kstKey(new Date());
      var html='';
      for(var w=0;w<7;w++) html+='<span class="dow">'+DOW[w]+'</span>';
      for(var i=0;i<42;i++){
        var d=new Date(begin.getFullYear(),begin.getMonth(),begin.getDate()+i),
            iso=KPT.key(d), inM=d.getMonth()===viewM, evs=map[iso]||[];
        var dots=evs.slice(0,3).map(function(e){return '<i class="'+e.type+'"></i>';}).join('');
        if(evs.length>3) dots+='<b style="font-size:8px;color:var(--tx3)">+'+(evs.length-3)+'</b>';
        var cls='cell'+(inM?'':' out')+(iso===cur?' today':'')+(iso===kst?' kst':'')+(iso===selISO?' sel':'');
        html+='<div class="'+cls+'" data-iso="'+iso+'"><span class="dn">'+d.getDate()+'</span>'
              +'<span class="dots">'+dots+'</span></div>';
      }
      grid.innerHTML=html;
      mtitle.textContent=viewY+' 年 '+(viewM+1)+' 月';
      tz.innerHTML='本地 '+KPT.utc()+' · '+KPT.kstDiff()
        +' · 金框＝KST 今天（'+KPT.kstKey(new Date()).slice(5)+'），事件按韩国日期排期';
    }

    function evHtml(e){
      var pin='<i class="pin" style="background:'+(e.type==='b'?'#ff5c96':e.type==='c'?'#5c8cff':'#f5b942')+'"></i>';
      if(e.type==='b'){
        var btn=e.id?'<button data-m="'+E(e.id)+'">查看成员页</button>':'';
        return '<div class="ev">'+pin+'<div><b>'+E(_evDisp(e))+'</b> 生日 · '+E(window.KPHomeArtists.display(e.g))
          +'<em>'+e.by+' 年生 · 当日满 '+e.age+' 岁</em>'+btn+'</div></div>';
      }
      if(e.type==='d'){
        return '<div class="ev">'+pin+'<div><b>'+E(e.name)+'</b> 出道纪念 · 第 '+e.ann+' 周年'
          +'<em>'+E(e.co||'')+' · '+e.deb+' 年出道</em>'
          +'<button data-a="'+E(e.name)+'">查看团体</button></div></div>';
      }
      var src=(e.sources||[]).map(function(s){return E(s.name);}).join('、');
      return '<div class="ev">'+pin+'<div><b>'+E(e.title)+'</b>'
        +'<em>'+E(e.kind)+(src?' · 信源 '+src:'')+'</em><button data-news>查看新闻区</button></div></div>';
    }

    function renderDetail(){
      var map=buildMap(), evs=map[selISO]||[], d=new Date(selISO+'T00:00:00');
      var head='<h4>'+selISO+' 星期'+DOW[d.getDay()]
        +' <small>（KST 同日 '+selISO+'；若你与韩国有时差，金框日为韩国口径）</small></h4>';
      detail.innerHTML=head+(evs.length?evs.map(evHtml).join('')
        :'<div class="ev"><div><em>该日暂无已核验事件；回归/预告排期以官方公告为准，不预填</em></div></div>');
    }

    function renderAll(){ renderGrid(); renderDetail(); }

    grid.addEventListener('click',function(e){
      var c=e.target.closest('.cell[data-iso]'); if(!c) return;
      selISO=c.dataset.iso; renderGrid(); renderDetail();
    });
    detail.addEventListener('click',function(e){
      var m=e.target.closest('button[data-m]'), a=e.target.closest('button[data-a]'),
          n=e.target.closest('button[data-news]');
      if(m&&window.__openMember) window.__openMember(m.dataset.m);
      else if(a&&window.openArtist) window.openArtist(a.dataset.a);
      else if(n){ var ns=document.getElementById('news'); if(ns) ns.scrollIntoView({behavior:'smooth'}); }
    });
    document.getElementById('mcPrev').addEventListener('click',function(){
      viewM--; if(viewM<0){viewM=11;viewY--;} renderAll();
    });
    document.getElementById('mcNext').addEventListener('click',function(){
      viewM++; if(viewM>11){viewM=0;viewY++;} renderAll();
    });
    document.getElementById('mcToday').addEventListener('click',function(){
      var n=new Date(); viewY=n.getFullYear(); viewM=n.getMonth();
      selISO=KPT.key(n); renderAll();
    });

    /* 事件条目统一显示名：成员条目按 id 取官方外名，团体/回归保留原名 */
    function _evDisp(e){
      if(e.id && window.dispMemName){
        var mb=(window.__MEMBK||{})[e.id];
        if(mb){ var d=window.dispMemName(null,mb); if(d) return d; }
        var L=(window.__LIB&&window.__LIB.MEML)||[];
        var m=L.find(function(x){return x.id===e.id;});
        if(m){ var d2=window.dispMemName(m); if(d2) return d2; }
      }
      return e.name||'';
    }

    /* ---------- 专题首页：KST 当天的生日/回归/出道纪念 ---------- */
    function special(){
      var wrap=document.getElementById('specialHome'), kst=KPT.kstKey(new Date()),
          map=buildMap(), all=map[kst]||[];
      /* 黑名单：被拉黑艺人/团体的生日·回归·出道纪念专题卡不展出 */
      var evs=all.filter(function(e){
        var nm=e.type==='c'?(e.title||''):(e.name||'');
        return !(window.__followAPI&&window.__followAPI.hasBlack(nm));
      });
      var html='';
      evs.forEach(function(e){
        if(e.type==='b'){
          html+='<div class="spcard birth"><div class="kicker">Birthday · 生日首页</div>'
            +'<h3>'+E(_evDisp(e))+' 的 '+e.age+' 岁生日</h3>'
            +'<p>'+E(e.g)+' · '+e.by+' 年生 · 韩国时间 '+kst+'（你的本地 '+KPT.key(new Date())+'）</p>'
            +'<div class="row">'+(e.id?'<button data-sm="'+E(e.id)+'">打开成员页</button>':'')+'</div></div>';
        }else if(e.type==='c'){
          html+='<div class="spcard cb"><div class="kicker">Comeback · 回归首页</div>'
            +'<h3>'+E(e.title)+'</h3><p>'+E(e.kind)+' · 韩国时间 '+kst+'</p>'
            +'<div class="row"><button data-sn>查看新闻区</button></div></div>';
        }else{
          html+='<div class="spcard ann"><div class="kicker">Debut Anniversary · 出道纪念首页</div>'
            +'<h3>'+E(e.name)+' 出道 '+e.ann+' 周年</h3>'
            +'<p>'+E(e.co||'')+' · '+e.deb+' 年出道 · 韩国时间 '+kst+'</p>'
            +'<div class="row"><button data-sa="'+E(e.name)+'">打开团体页</button></div></div>';
        }
      });
      if(html){ wrap.innerHTML=html; wrap.style.display='block'; }
      else wrap.style.display='none';
    }
    document.getElementById('specialHome').addEventListener('click',function(e){
      var sm=e.target.closest('button[data-sm]'), sa=e.target.closest('button[data-sa]'),
          sn=e.target.closest('button[data-sn]');
      if(sm&&window.__openMember) window.__openMember(sm.dataset.sm);
      else if(sa&&window.openArtist) window.openArtist(sa.dataset.sa);
      else if(sn){ var ns=document.getElementById('news'); if(ns) ns.scrollIntoView({behavior:'smooth'}); }
    });

    /* ---------- 我的日程：关注艺人未来 14 天生日/回归/出道纪念（已屏蔽不感兴趣） ---------- */
    function _followKeys(){
      var fa=window.__followAPI, list=(fa&&fa.list?fa.list():[])||[];
      return list.map(n=>artistKey(n)).filter(Boolean);
    }
    function _isFollowed(nm, fkeys){
      if(!fkeys.length) return false;
      var k=artistKey(nm);
      if(fkeys.indexOf(k)>=0) return true;
      return fkeys.some(f=>f&&(k.indexOf(f)>=0||f.indexOf(k)>=0));
    }
    function mineSchedule(){
      var wrap=document.getElementById('mySchedule'); if(!wrap) return;
      var fkeys=_followKeys();
      var map=buildMap(), today=KPT.key(new Date());
      var end=new Date(); end.setDate(end.getDate()+13); var endISO=KPT.key(end);
      var items=[];
      Object.keys(map).forEach(function(iso){
        if(iso<today||iso>endISO) return;
        (map[iso]||[]).forEach(function(e){
          var nm=e.type==='c'?(e.title||''):(e.name||'');
          if(_blk(nm)) return;
          if(!_isFollowed(e.type==='c'?e.title:e.name,fkeys)) return;
          items.push({iso:iso,ev:e});
        });
      });
      items.sort(function(a,b){return a.iso<b.iso?-1:1;});
      if(!fkeys.length||!items.length){ wrap.style.display='none'; wrap.innerHTML=''; return; }
      var rows=items.slice(0,8).map(function(it){
        var e=it.ev, iso=it.iso, d=new Date(iso+'T00:00:00'), md=iso.slice(5);
        var tag=e.type==='b'?'b':e.type==='c'?'c':'d';
        var tagTxt=e.type==='b'?'生日':e.type==='c'?'回归':'出道';
        var name=e.type==='c'?e.title:_evDisp(e), detail='';
        var btn='';
        if(e.type==='b'){ detail=(e.g||'')+' · 满 '+e.age+' 岁'; btn=e.id?'<button data-m="'+E(e.id)+'">成员页</button>':''; }
        else if(e.type==='d'){ detail=(e.co||'')+' · 出道 '+e.ann+' 周年'; btn='<button data-a="'+E(e.name)+'">团体页</button>'; }
        else { detail=E(e.kind||'回归'); btn='<button data-sn>新闻</button>'; }
        return '<div class="ms-row"><div class="ms-date"><b>'+md.slice(3)+'</b><i>'+DOW[d.getDay()]+'</i></div>'
          +'<div class="ms-main"><b>'+E(name)+'</b><i>'+E(detail)+'</i></div>'
          +'<span class="ms-tag '+tag+'">'+tagTxt+'</span>'+btn+'</div>';
      }).join('');
      wrap.innerHTML='<div class="ms-head"><b>我的日程</b><span>关注艺人未来 14 天 · 已屏蔽不感兴趣</span></div>'+rows;
      wrap.style.display='block';
    }
    window.__refreshSchedule=function(){ mineSchedule(); };
    document.getElementById('mySchedule').addEventListener('click',function(e){
      var m=e.target.closest('button[data-m]'), a=e.target.closest('button[data-a]'),
          sn=e.target.closest('button[data-sn]');
      if(m&&window.__openMember) window.__openMember(m.dataset.m);
      else if(a&&window.openArtist) window.openArtist(a.dataset.a);
      else if(sn){ var ns=document.getElementById('news'); if(ns) ns.scrollIntoView({behavior:'smooth'}); }
    });

    renderAll(); special(); mineSchedule();
    /* 跨零点：本地日或 KST 日变化即重算，页面不刷新也不过期 */
    setInterval(function(){
      var l=KPT.key(new Date()), k=KPT.kstKey(new Date());
      if(l!==lastLocal||k!==lastKst){ lastLocal=l; lastKst=k; renderAll(); special(); mineSchedule(); }
    },60000);
    document.addEventListener('visibilitychange',function(){
      if(document.hidden) return;
      var l=KPT.key(new Date()), k=KPT.kstKey(new Date());
      if(l!==lastLocal||k!==lastKst){ lastLocal=l; lastKst=k; renderAll(); special(); mineSchedule(); }
    });
  })();

  /* ---------- 百科增强：时间线 ---------- */
  (function(){
  function artistChoices(rows,field){
    const slots=new Map(), out=[];
    for(const row of rows){
      const display=window.KPHomeArtists.known(row[field]);
      if(!display){out.push({row,display:row[field]});continue;}
      if(!slots.has(display)){
        const rec={row:{...row,ev:[...(row.ev||[])]},display};
        slots.set(display,rec);out.push(rec);continue;
      }
      const rec=slots.get(display).row;
      const seen=new Set(rec.ev.map(e=>JSON.stringify([e.y,e.t])));
      for(const e of row.ev||[]){const key=JSON.stringify([e.y,e.t]);if(!seen.has(key)){rec.ev.push(e);seen.add(key);}}
    }
    return out;
  }
    const WT=artistChoices((WPLUS||{}).timeline||[],'name');

    var chips=document.getElementById('wxChips'), line=document.getElementById('wxLine');
    var N=document.getElementById('wxTsN');
    var nb=WT.filter(function(t){return t.row.src==='bk';}).length;
    if(N) N.textContent=WT.length+' 个实体（对比集 '+WT.filter(function(t){return t.row.src==='compare';}).length+' + 资料库补齐 '+nb+'）· 出道 / 成员变动 / 成员编制';
    if(!chips||!line) return;
    if(!WT.length){ chips.innerHTML=''; line.innerHTML='<li>无数据</li>'; return; }
    chips.innerHTML=WT.map(function(t,i){return '<b data-i="'+i+'" class="'+(i===0?'on':'')+'">'+E(t.display)+'</b>';}).join('');
    function paint(i){
      var {row:t,display}=WT[i]||WT[0];
      line.innerHTML=(t.ev||[]).map(function(e){
        return '<li><b>'+E(e.y)+'</b>'+E(e.t)+'<em>'+E(e.s)+'</em></li>';
      }).join('')||'<li>暂无事件</li>';
      const currentGen=window.__gen?.genOf?.(display);
      if(N) N.textContent=(display||'')+' · '+E(currentGen?(window.__gen?.lab?.[currentGen]||currentGen):(t.gen||(window.__LIBV?'未定世代':(window.__LIBERR?'資料未載入':'代際讀取中'))))+' · '+E(t.co||'公司待补')+' · 覆盖 '+WT.length+' 实体';
    }
    chips.addEventListener('click',function(e){
      var b=e.target.closest('b[data-i]'); if(!b) return;
      Array.prototype.forEach.call(chips.children,function(x){x.classList.remove('on');});
      b.classList.add('on'); paint(+b.dataset.i);
    });
    paint(0);
  })();

  /* ---------- 同名消歧 ---------- */
  (function(){
    var box=document.getElementById('wxDis'); if(!box) return;
    var D=(WPLUS||{}).disamb||[];
    var RV=(DRV||{}).items||[];
    var VLAB={same_person:'复核 · 同一人',split:'复核 · 不同人',same_writing:'复核 · 书写差异'};
    var ALAB={merge:'建议归并',keep_split:'维持拆分',normalize:'自动归一'};
    function reviewOf(d){
      for(var i=0;i<RV.length;i++){
        var r=RV[i];
        if(r.kind===d.kind && String(d.k).indexOf(r.k)>=0) return r;
      }
      return null;
    }
    box.innerHTML = D.length ? D.map(function(d,i){
      var cs=(d.cands||[]).map(function(c){return E(c.title||c.id)+'@'+E(c.g||'');}).join(' · ');
      var r=reviewOf(d), c=r&&r.conclusion;
      var tag;
      if(r&&r.status==='reviewed'&&c){
        var cls=c.verdict==='same_person'?'dok':(c.verdict==='same_writing'?'dok':'dwait');
        tag='<i class="'+cls+'">'+VLAB[c.verdict]+' · '+ALAB[c.action]+'</i>';
      } else tag=d.safe?'<i class="dok">可自动合并</i>':'<i class="dwait">待复核</i>';
      var rec=d.rec?'<br><b>建议主条目</b> '+E(d.rec)+(d.merge&&d.merge.length?' <em class="dm">并入 '+d.merge.map(E).join('、')+'</em>':'')+'':'';
      var rvTxt=(r&&c)?'<div class="drvbox"><b>复核结论</b> '+E(c.reason)
        +'<br><em>证据：'+E((c.evidence||[]).join(' · '))+' · '+E(c.reviewed_at)+'</em></div>':'';
      return '<div class="dr"><h4>'+E(d.k)+'<span>'+E(d.kind)+'</span>'+tag+'</h4>'
        +'<p><b>候选</b> '+cs+rec+'<br>'+E(d.note||d.hint)+'</p>'
        +rvTxt
        +'<button class="dbtn" data-i="'+i+'">复制合并候选</button></div>';
    }).join('') : '<div class="ixnote">未发现同名冲突</div>';
    var N=document.getElementById('wxDbN');
    if(N){
      var pend=RV.filter(function(r){return r.status==='pending';}).length;
      N.textContent=D.length+' 组冲突 · '+(D.length-pend)+' 组已复核 · 待复核 '+pend+' 组';
    }
    box.addEventListener('click',function(e){
      var b=e.target.closest('.dbtn'); if(!b) return;
      var d=D[+b.dataset.i]||{}; var txt=d.patch||'';
      var done=function(ok){ b.textContent=ok?'已复制 · 运行 dbadm.py import':'复制失败，请手选'; setTimeout(function(){b.textContent='复制合并候选';},2200); };
      try{
        if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){done(1);},function(){done(0);}); }
        else { var ta=document.createElement('textarea'); ta.value=txt; document.body.appendChild(ta); ta.select();
               done(document.execCommand('copy')); document.body.removeChild(ta); }
      }catch(err){ done(0); }
    });
  })();

  /* ---------- 版本回溯 ---------- */
  (function(){
    var box=document.getElementById('wxVer'); if(!box) return;
    var V=((WPLUS||{}).versions||[]).slice().reverse();
    box.innerHTML = V.length ? V.map(function(v){
      return '<div class="vr"><b>v'+E(v.v)+'</b><em>'+E(v.ts)+'</em><span>'+E(v.s||'（无摘要）')+'</span></div>';
    }).join('')+'<div class="ixnote" style="margin-top:6px">说明：20.0–20.5 段日志已按 10 天留存窗口清理，现存三份日志（当前 / 归档 / 备份）之间有空档，缺失版本不回填、不推测。</div>'
      : '<div class="ixnote">无版本记录</div>';
    var N=document.getElementById('wxVerN'); if(N) N.textContent=V.length+' 个现存条目 · 合并三份更新日志（当前 / 归档 / 备份）';
  })();

  /* ---------- 数据日回溯 ---------- */
  (function(){
    var box=document.getElementById('wxDays'); if(!box) return;
    var D=((WPLUS||{}).datadays||[]).slice().reverse();
    box.innerHTML = D.length ? D.map(function(d){
      return '<div class="vd"><b>'+E(d.d)+'</b><span>平台 '+d.plat+' 个 · '+d.rows+' 行 · 快照文件 '+d.files+' 个 · 新闻 '+d.news+' 条</span></div>';
    }).join('') : '<div class="ixnote">无逐日快照</div>';
  })();
})();
