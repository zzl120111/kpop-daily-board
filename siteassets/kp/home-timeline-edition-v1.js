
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
    var P=Array.isArray((NPLUS||{}).polarity)?NPLUS.polarity:[], map={};
    if(!P.length){bar.innerHTML='';lg.innerHTML='<span class="ixnote">暂无可核实的极性分类样本。</span>';lst.innerHTML='';return;}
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
    const koreaDate=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'});
    function kstKey(now){return koreaDate.format(now||new Date());}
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
    var now0=new Date(), koreanISO=KPT.kstKey(now0), viewY=Number(koreanISO.slice(0,4)), viewM=Number(koreanISO.slice(5,7))-1,
        selISO=koreanISO, lastLocal=KPT.key(now0), lastKst=koreanISO;
    const reportDay=document.documentElement.dataset.reportDate;
    const archive=/\/daily\/\d{4}-\d{2}-\d{2}\.html$/i.test(location.pathname);
    const copy={"zh-CN":{"birthday":"生日","comeback":"回归","debut":"出道纪念","release":"新歌发行","teaser":"预告","schedule":"我的日程","live":"未来 14 天的关注艺人日程，不计入本期日报","korean":"韩国时间","local":"本地时间","member":"查看成员","group":"查看团体","news":"查看新闻","sources":"来源","noEvent":"当天没有已核实的行程。","koreaCalendar":"行程按韩国日期显示","report":"本期日刊"},"zh-TW":{"birthday":"生日","comeback":"回歸","debut":"出道紀念","release":"新歌發行","teaser":"預告","schedule":"我的行程","live":"未來 14 天的追蹤藝人行程，與本期日報分開","korean":"韓國時間","local":"本地時間","member":"查看成員","group":"查看團體","news":"查看新聞","sources":"資料來源","noEvent":"這天沒有已查核的行程。","koreaCalendar":"行程以韓國日期為準","report":"本期日刊"},"zh-HK":{"birthday":"生日","comeback":"回歸","debut":"出道周年","release":"推出新歌","teaser":"預告","schedule":"我的日程","live":"未來 14 日的關注藝人日程，不屬本期日報","korean":"韓國時間","local":"本地時間","member":"查看成員","group":"查看組合","news":"查看新聞","sources":"資料來源","noEvent":"當日未有已核實的日程。","koreaCalendar":"日程按韓國日期顯示","report":"本期日報"},"zh-MO":{"birthday":"生日","comeback":"回歸","debut":"出道周年","release":"推出新歌","teaser":"預告","schedule":"我的行程","live":"未來 14 日的關注藝人行程，不列入本期日報","korean":"韓國時間","local":"本地時間","member":"查閱成員","group":"查閱組合","news":"查閱新聞","sources":"資料來源","noEvent":"當日暫無已核實的行程。","koreaCalendar":"行程按韓國日期編排","report":"本期日報"},"en":{"birthday":"Birthday","comeback":"Comeback","debut":"Debut anniversary","release":"New music","teaser":"Teaser","schedule":"My upcoming events","live":"Followed artists · next 14 days · not part of this issue","korean":"Korea time","local":"Local time","member":"View member","group":"View group","news":"View news","sources":"Sources","noEvent":"No verified events for this date.","koreaCalendar":"Events use the date in Korea","report":"This issue"},"ko":{"birthday":"생일","comeback":"컴백","debut":"데뷔 기념일","release":"신곡 발매","teaser":"예고","schedule":"내 일정","live":"팔로우한 아티스트의 향후 14일 일정 · 이 호에 포함되지 않음","korean":"한국 시간","local":"현지 시간","member":"멤버 보기","group":"그룹 보기","news":"뉴스 보기","sources":"출처","noEvent":"확인된 일정이 없습니다.","koreaCalendar":"일정은 한국 날짜 기준입니다","report":"이번 호"}};
    const locale=()=>copy[document.documentElement.lang]?document.documentElement.lang:'zh-CN';
    const tr=k=>copy[locale()][k];
    const fmt=(d,options)=>new Intl.DateTimeFormat(locale(),options).format(d);
    const day=d=>new Date(d+'T00:00:00');
    const age=n=>locale()==='en'?'Age '+n:locale()==='ko'?n+'세':n+(locale()==='zh-CN'?' 岁':' 歲');
    const year=n=>locale()==='en'?'Born '+n:locale()==='ko'?n+'년생':n+' 年生';
    const anniversary=n=>locale()==='en'?n+' years since debut':locale()==='ko'?'데뷔 '+n+'주년':locale()==='zh-TW'?'出道 '+n+' 週年':'出道 '+n+' 周年';
    const kind=e=>tr(({发歌:'release',回归:'comeback',预告:'teaser'})[e.kind]||'comeback');
    const workTitle=e=>e.localized_title?.[locale()]||(locale()==='zh-CN'?e.title:(e.title?.match(/《([^》]+)》/)?.[1]||kind(e)));
    for(const id of ['specialHome','mySchedule','mcDetail','mcTz','mcTitle','mcal']){
      const el=document.getElementById(id);if(el)el.dataset.kpCopyOwned='yes';
    }

    function _blk(nm){ try{ return !!(window.__followAPI && window.__followAPI.hasBlack(nm||'')); }catch(e){ return false; } }
    function buildMap(base){
      var y=base?base.getFullYear():viewY,m=base?base.getMonth():viewM;
      var start=new Date(y,m-1,1), stop=new Date(y,m+2,0), map={};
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
          add(c.date,{type:'c',title:c.title,kind:c.kind,sources:c.sources||[],localized_title:c.localized_title});
      });
      return map;
    }

    function renderGrid(){
      var map=buildMap(), first=new Date(viewY,viewM,1), lead=(first.getDay()+7)%7;
      var begin=new Date(viewY,viewM,1-lead), cur=KPT.key(new Date()), kst=KPT.kstKey(new Date());
      var html='';
      for(var w=0;w<7;w++) html+='<span class="dow">'+E(fmt(new Date(2026,0,4+w),{weekday:'short'}))+'</span>';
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
      mtitle.textContent=fmt(new Date(viewY,viewM,1),{year:'numeric',month:'long'});
      tz.textContent=tr('local')+' '+KPT.utc()+' · '+tr('korean')+' '+KPT.kstKey(new Date())+' · '+tr('koreaCalendar');
    }

    function evHtml(e){
      var pin='<i class="pin" style="background:'+(e.type==='b'?'#ff5c96':e.type==='c'?'#5c8cff':'#f5b942')+'"></i>';
      if(e.type==='b'){
        var btn=e.id?'<button data-m="'+E(e.id)+'">'+E(tr('member'))+'</button>':'';
        return '<div class="ev">'+pin+'<div><b>'+E(_evDisp(e))+'</b> '+E(tr('birthday'))+' · '+E(window.KPHomeArtists.display(e.g))
          +'<em>'+E(year(e.by))+' · '+E(age(e.age))+'</em>'+btn+'</div></div>';
      }
      if(e.type==='d'){
        return '<div class="ev">'+pin+'<div><b>'+E(e.name)+'</b> '+E(anniversary(e.ann))
          +'<em>'+E(e.co||'')+' · '+e.deb+'</em><button data-a="'+E(e.name)+'">'+E(tr('group'))+'</button></div></div>';
      }
      var src=(e.sources||[]).map(function(s){return E(s.name);}).join(' · ');
      return '<div class="ev">'+pin+'<div><b>'+E(workTitle(e))+'</b>'
        +'<em>'+E(kind(e))+(src?' · '+E(tr('sources'))+' '+src:'')+'</em><button data-news>'+E(tr('news'))+'</button></div></div>';
    }

    function renderDetail(){
      var map=buildMap(), evs=map[selISO]||[], d=day(selISO);
      var head='<h4>'+E(fmt(d,{year:'numeric',month:'long',day:'numeric',weekday:'long'}))
        +' <small>'+E(tr('koreaCalendar'))+'</small></h4>';
      detail.innerHTML=head+(evs.length?evs.map(evHtml).join('')
        :'<div class="ev"><div><em>'+E(tr('noEvent'))+'</em></div></div>');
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
      selISO=KPT.kstKey(new Date());viewY=Number(selISO.slice(0,4));viewM=Number(selISO.slice(5,7))-1;renderAll();
    });

    /* 事件条目统一显示名：成员条目按 id 取官方外名，团体/回归保留原名 */
    function _evDisp(e){
      // Official DAY6 profile credits: https://day6.jype.com/Mobile/DiscographyView?AamSeq=279&AmSeq=0&PgIndex=0
      if(e.id==='姜永晛@day6')return locale()==='ko'?'영케이':(['zh-CN','zh-TW','zh-HK','zh-MO'].includes(locale())?'姜永晛':'Young K');
      const verified=e.id?window.KPMemberFacts?.get(e.id):null;
      if(verified && !['zh-CN'].includes(locale()))return locale()==='ko'?(verified.native||verified.stage):(verified.stage||verified.native||e.name);
      if(e.id && window.dispMemName){
        var mb=(window.__MEMBK||{})[e.id];
        if(mb){ var d=window.dispMemName(null,mb); if(d) return d; }
        var L=(window.__LIB&&window.__LIB.MEML)||[];
        var m=L.find(function(x){return x.id===e.id;});
        if(m){ var d2=window.dispMemName(m); if(d2) return d2; }
      }
      return e.name||'';
    }

    /* Home birthdays follow Seoul; dates in archived editions stay archival. */
    function special(){
      var wrap=document.getElementById('specialHome'), kst=archive?reportDay:KPT.kstKey(new Date());
      if(!/^\d{4}-\d{2}-\d{2}$/.test(kst||''))return;
      var map=buildMap(day(kst)), all=map[kst]||[];
      var evs=all.filter(function(e){return e.type!=='c'&&!_blk(e.name);});
      var html='';
      evs.forEach(function(e){
        var short=(archive?tr('report')+' · ':'')+tr('korean')+' '+kst;
        if(e.type==='b'){
          html+='<div class="spcard birth"><div class="kicker">'+E(tr('birthday'))+'</div>'
            +'<h3>'+E(_evDisp(e))+' · '+E(age(e.age))+'</h3>'
            +'<p>'+E(e.g)+' · '+E(year(e.by))+' · '+E(short)+'</p>'
            +'<div class="row">'+(e.id?'<button data-sm="'+E(e.id)+'">'+E(tr('member'))+'</button>':'')+'</div></div>';
        }else if(e.type==='c'){
          html+='<div class="spcard cb"><div class="kicker">'+E(kind(e))+'</div>'
            +'<h3>'+E(e.title)+'</h3><p>'+E(short)+'</p>'
            +'<div class="row"><button data-sn>'+E(tr('news'))+'</button></div></div>';
        }else{
          html+='<div class="spcard ann"><div class="kicker">'+E(tr('debut'))+'</div>'
            +'<h3>'+E(e.name)+' · '+E(anniversary(e.ann))+'</h3>'
            +'<p>'+E(e.co||'')+' · '+e.deb+' · '+E(short)+'</p>'
            +'<div class="row"><button data-sa="'+E(e.name)+'">'+E(tr('group'))+'</button></div></div>';
        }
      });
      wrap.dataset.spotlightDate=kst;
      if(archive)wrap.dataset.issueDate=kst;
      wrap.innerHTML=html;wrap.style.display=html?'block':'none';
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
      var today=KPT.kstKey(new Date()), base=day(today), map=buildMap(base);
      var end=day(today); end.setDate(end.getDate()+13); var endISO=KPT.key(end);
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
        var tagTxt=e.type==='b'?tr('birthday'):e.type==='c'?kind(e):tr('debut');
        var name=e.type==='c'?workTitle(e):_evDisp(e), detail='';
        var btn='';
        if(e.type==='b'){ detail=(e.g||'')+' · '+age(e.age)+''; btn=e.id?'<button data-m="'+E(e.id)+'">'+E(tr('member'))+'</button>':''; }
        else if(e.type==='d'){ detail=(e.co||'')+' · '+anniversary(e.ann)+''; btn='<button data-a="'+E(e.name)+'">'+E(tr('group'))+'</button>'; }
        else { detail=kind(e); btn='<button data-sn>'+E(tr('news'))+'</button>'; }
        return '<div class="ms-row"><div class="ms-date"><b>'+md.slice(3)+'</b><i>'+E(fmt(d,{weekday:'short'}))+'</i></div>'
          +'<div class="ms-main"><b>'+E(name)+'</b><i>'+E(detail)+'</i></div>'
          +'<span class="ms-tag '+tag+'">'+tagTxt+'</span>'+btn+'</div>';
      }).join('');
      wrap.innerHTML='<div class="ms-head"><b>'+E(tr('schedule'))+'</b><span>'+E(tr('live'))+'</span></div>'+rows;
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

    function refreshLocale(){renderAll();special();mineSchedule();}
    document.addEventListener('kp:locale',refreshLocale);
    refreshLocale();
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

  /* Verified events are shared with the artist/member views; no legacy merge control. */
  (function(){
    const box=document.getElementById("wxChips"),list=document.getElementById("wxLine"),
     status=document.getElementById("wxTsN"),audit=document.getElementById("wxDis"),an=document.getElementById("wxDbN");
    const timeline=window.KPVerifiedChronology;
    if(audit)audit.textContent="旧同名记录待逐条核验；不会仅凭名字相同合并档案。";
    if(an)an.textContent="不自动合并";
    if(!box||!list)return;
    if(!timeline?.records?.length){box.textContent="";list.innerHTML="<li>暂无可靠来源可展示</li>";return;}
    const mk=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;return el;};
    function paint(id){
      const v=timeline.get(id);if(!v)return;
      for(const b of box.querySelectorAll("button[data-chronology-id]"))b.setAttribute("aria-pressed",String(b.dataset.chronologyId===id));
      list.innerHTML=timeline.list(id);
      const action=mk("button","打开对应艺人页");action.type="button";action.dataset.verifiedArtist=v.id;
      action.addEventListener("click",()=>window.openArtist?.(v.name));
      const last=mk("li","");last.append(action);list.append(last);
    }
    box.replaceChildren(...timeline.records.map(r=>{
      const b=mk("button",r.name);b.type="button";b.dataset.chronologyId=r.id;b.addEventListener("click",()=>paint(r.id));return b;
    }));
    if(status)status.textContent=timeline.records.length+" 个艺人 · 均有事件出处";
    paint(timeline.records[0].id);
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
