/* Only publish reviewed aggregates from permitted public sources, never raw comments. */
(()=>{
 "use strict";
 const el=document.querySelector("#kpCommentObservation");
 if(!el||document.documentElement.dataset.reportDate!=="2026-12-18")return;
 const counts={positive:3,negative:0,neutral:1,unclear:0};
 const n=Object.values(counts).reduce((a,b)=>a+b,0);
 const source="https://www.reddit.com/r/illit/comments/1ynuc68/pop_holiday_ver_is_outttt_what_do_we_all_think/";
 const copy={
  "zh-CN":["公开留言观察","发行后小样本","正面","负面","中立／未评价","无法判断","查看公开讨论","查看本期发行报道","只读该讨论串公开可见的 4 条回复，不计主帖或点赞。无法确认回复的完整韩国时间，不能算作 18 日全天数据，也不代表全网。"],
  "zh-TW":["公開留言觀察","發行後小樣本","正面","負面","中立／未評價","無法判定","查看公開討論","查看本期發行報導","僅閱讀該討論串公開可見的 4 則回覆，不計原貼文或按讚數。無法確認所有回覆的韓國時間，不代表 18 日全天或整體民意。"],
  "zh-HK":["公開留言觀察","新歌推出後的小樣本","正面","負面","中立／未有評價","未能判斷","查看公開討論","查看本期新歌報道","只看討論串公開可見的 4 則回覆，不計原帖或讚好數。未能核實所有回覆的韓國時間，並非 18 日全日統計，亦不代表整體意見。"],
  "zh-MO":["公開留言觀察","新歌推出後的小樣本","正面","負面","中立／未有評價","未能判斷","查閱公開討論","查閱本期新歌消息","只統計討論帖公開可見的 4 則回覆，不計原帖或讚好數。未能核實所有回覆的韓國時間，並非 18 日全日數據，也不代表整體意見。"],
  en:["Public comment snapshot","Small post-release sample","Positive","Negative","Neutral / no verdict","Unclear","Open the public discussion","Read this issue’s release coverage","Four visible replies in a single fan thread. The original post and votes were excluded. The replies’ exact dates in Korea were not verified. This is neither a full-day December 18 count nor representative of all listeners."],
  ko:["공개 댓글 반응","발매 후 소규모 표본","긍정","부정","중립·평가 없음","판단 불가","공개 토론 보기","이번 호 발매 기사 보기","팬 게시글 한 곳에서 공개 답글 4개만 확인했습니다. 원글과 추천 수는 제외했습니다. 답글의 정확한 한국 날짜는 확인되지 않았으며 18일 전체나 모든 청취자의 반응을 대표하지 않습니다."]
 };
 function render(){
  const [title,scope,positive,negative,neutral,unclear,open,news,note]=copy[document.documentElement.lang]||copy["zh-CN"];
  const tones=["#148963","#cd4a63","#b37a26","#64748b"],labels=[positive,negative,neutral,unclear];
  el.querySelector("h3").textContent=title;
  el.querySelector("[data-sample-scope]").textContent=scope;
  el.querySelector("[data-sample-note]").textContent=note;
  el.querySelector("[data-sample-source]").textContent=open;el.querySelector("[data-sample-source]").href=source;
  el.querySelector("[data-sample-article]").textContent=news;
  el.querySelector("[data-sample-summary]").replaceChildren(...Object.values(counts).map((count,i)=>{
   const li=document.createElement("li");li.style.cssText="display:flex;align-items:center;gap:8px;min-width:0";
   const label=document.createElement("span");label.style.flex="1";label.textContent=labels[i];
   const val=document.createElement("strong");val.textContent=count;
   const meter=document.createElement("meter");meter.min=0;meter.max=n;meter.value=count;meter.style.cssText="width:52px;accent-color:"+tones[i];meter.setAttribute("aria-label",labels[i]);
   li.append(label,val,meter);return li;
  }));
  el.querySelector("[data-sample-total]").textContent="n="+n;
 }
 document.addEventListener("kp:locale",render);render();
})();
