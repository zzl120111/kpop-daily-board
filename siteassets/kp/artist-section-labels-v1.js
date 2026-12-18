/* Normalize labels and titles only. Names, works, source prose and IDs are never translated. */
(function(root){
 "use strict";
 const table={
  "基本信息":["基本資訊","基本資料","基本资料","基本訊息"],
  "演艺经历":["演藝經歷","演藝經曆","演艺生涯","演藝生涯"],"早年经历":["早年經歷","早年生活"],
  "个人生活":["個人生活"],"社会活动":["社會活動"],"主要作品":["作品年表","代表作品"],
  "人物评价":["人物評價"],"获奖记录":["獲獎記錄","获奖纪录","獲獎紀錄","荣誉记录","榮譽記錄","榮譽紀錄","獎項紀錄","奖项记录"]
 };
 const tags=new Map(Object.entries(table).flatMap(([k,a])=>[k,...a].map(v=>[v,k])));
 const escapeRE=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const re=new RegExp('(^|[\\s。！？；：;!?])('+[...tags.keys()].sort((a,b)=>b.length-a.length).map(escapeRE).join('|')+')[\\s\\u3000]*[:：]','gm');
 const fieldsMap=Object.freeze({"藝名":"艺名","原文藝名":"原文艺名","別名":"别名","暱稱":"昵称","國籍":"国籍","職業":"职业","經紀公司":"经纪公司","唱片公司":"唱片公司","所屬團體":"所属组合","所属团体":"所属组合","所屬組合":"所属组合","正式組合":"正式组合","限定組合":"限定组合","隊內職務":"队内职务","隊內擔當":"队内职务","队内担当":"队内职务","畢業院校":"毕业院校","音樂類型":"音乐类型","音樂流派":"音乐流派","所獲獎項":"所获奖项","粉絲名稱":"粉丝名称","過往團體":"过往团体","特長":"特长","應援色":"应援色","語言":"语言","備註":"备注","出道時間":"出道时间","本名備註":"本名备注"});
 const kindChars=Object.freeze({"團":"团","組":"组","隊":"队","樂":"乐","聲":"声","個":"个","劃":"划","聲":"声","虛":"虚","擬":"拟","藝":"艺","實":"实","劇":"剧","結":"结","製":"制","員":"员","動":"动","聯":"联","稱":"称","體":"体","劃":"划"});
 function sections(raw){
  const text=String(raw??''), out=[];let from=0,label='';
  for(const m of text.matchAll(re)){
   const begin=m.index+m[1].length;const body=text.slice(from,begin).trim();if(body)out.push({label,body});
   label=tags.get(m[2]);from=m.index+m[0].length;
  }
  const body=text.slice(from).trim();if(body)out.push({label,body});return out;
 }
 function fields(raw){
  const out=Object.create(null), entries=Object.entries(raw||{});
  for(const [k,v] of entries) if(!Object.hasOwn(fieldsMap,k)||fieldsMap[k]===k)out[k]=v;
  for(const [k,v] of entries){
   const key=Object.hasOwn(fieldsMap,k)?fieldsMap[k]:k;if(key===k)continue;
   if(!Object.hasOwn(out,key)||out[key]==null||out[key]==='')out[key]=v;
   else if(JSON.stringify(out[key])!==JSON.stringify(v))out[key+'（'+k+'）']=v;
  }
  return out;
 }
 const type=s=>String(s??'').replace(/[團組隊樂聲個劃虛擬藝實劇結製員動聯稱體]/g,c=>kindChars[c]);
 const api=Object.freeze({sections,fields,type});
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 else root.KPArtistLabels=api;
})(typeof window==='undefined'?globalThis:window);
