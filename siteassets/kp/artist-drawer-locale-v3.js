/* Artist drawer: localize editorial chrome; keep untranslated source material intact. */
(()=>{
'use strict';
const caption={
 en:['Read original wording','Original wording'],ko:['원문 펼치기','원문'],
 'zh-CN':['查看原文','原文'],'zh-TW':['展開查看原文','原始文字'],
 'zh-HK':['展開查閱原文','原文'],'zh-MO':['展開查閱原文','原文']};
const known={
 '上报说明仅用于区分同名，档案内容取自榜单与官方资料。':['Reader reports distinguish artists with the same name. This profile uses chart data and official sources.','독자 제보는 동명이인 구분에만 쓰며, 프로필은 차트와 공식 자료를 따릅니다.','讀者回報只用於區分同名藝人，檔案內容取自榜單及官方資料。','讀者通報只用作區分同名藝人，檔案採用排行榜及官方資料。','讀者回報只用於區分同名藝人，檔案採用排行榜及官方資料。'],
 '代际按出道年份闭区间判定，规则存于数据配置并可迭代重算；无法确认出道年份的团体不参与，不做推测。':['Generations use inclusive debut-year ranges defined by the current catalog rules. Groups without a confirmed debut year are not classified.','세대는 자료실 규칙에 따라 양 끝 연도를 포함한 데뷔 연도 범위로 분류합니다. 데뷔 연도가 확인되지 않은 그룹은 분류하지 않습니다.','世代依資料庫規則，按包含起訖年的出道年份區間分類；無法確認出道年份的團體不分類。','世代按資料庫所定的出道年份範圍分類，包含首尾兩年；未能確認出道年份的組合不作分類。','世代按資料庫的出道年份區間分類，包含起訖年份；未能確認出道年份的團體不分類。'],
 '按公开资料归集，仅列可核实的颁奖机构与奖项名；条目按原始资料顺序排列，不等同于完整获奖史。':['This list follows the public sources’ original order and includes only verifiable award organizers and award names. It is not a complete awards history.','확인 가능한 시상 기관과 상만 원자료 순서대로 나열합니다. 전체 수상 이력은 아닙니다.','依公開資料原始順序，只列可查證的頒獎機構與獎項；並非完整得獎紀錄。','按公開資料原有次序，只列可核實的頒獎機構及獎項；並非完整得獎紀錄。','按公開資料原有次序，只列可核實的頒獎機構與獎項；並非完整獲獎紀錄。'],
 '该成员暂无独立的百度百科词条可引用，此处给出所属团体的公开资料；成员个人档案待补。':['No separate Baidu Baike entry is available for this member. This section shows public information about their group instead.','인용할 수 있는 바이두백과 개인 항목이 없어 소속 그룹의 공개 자료를 표시합니다.','暫無可引用的百度百科個人條目，此處先列出所屬團體的公開資料。','暫無可引用的百度百科個人條目，此處先列出所屬組合的公開資料。','暫無可引用的百度百科個人條目，此處先列出所屬團體的公開資料。'],
 '点击艺名进入成员页；生日与担当以公开资料为准，未核实项以「—」标注。':['Select a stage name to open the member profile. Birthdays and roles use public sources; unverified fields show “—”.','활동명을 누르면 멤버 프로필이 열립니다. 생일과 역할은 공개 자료를 따르며, 미확인 항목은 “—”로 표시합니다.','點選藝名開啟成員檔案。生日與團內定位依公開資料；未確認欄位標為「—」。','按藝名開啟成員檔案。生日及隊內角色以公開資料為準；未核實欄位以「—」標示。','點擊藝名開啟成員檔案。生日與隊內角色以公開資料為準；未核實欄位標為「—」。'],
 '上表仅列现役阵容，已退团成员单列于下方并以「退团」标注，不计入现役人数。':['The table above lists current members only. Former members are marked and listed separately below, and are not included in the current count.','위 표에는 현재 멤버만 표시합니다. 이전 멤버는 아래에 별도로 표시하며 현재 인원에 포함하지 않습니다.','上表只列現任成員；離團成員在下方另列並標記，不計入現任人數。','上表只列現任成員；離隊成員在下方另列並標示，不計入現任人數。','上表只列現任成員；離團成員在下方另列並標示，不計入現任人數。'],
 '该团体成员的生平与队内担当暂未取得可靠公开来源，仅列出署名；点击名字可进入成员页查看团体成绩与同团跳转。':['Reliable public biographies and group roles are not available for these members. Their credited names are listed; select one to see group performance and other member profiles.','멤버 약력과 역할을 확인할 공개 출처가 없어 표기된 이름만 나열합니다. 이름을 누르면 그룹 성적과 다른 멤버 프로필을 볼 수 있습니다.','成員生平及團內定位尚無可靠公開來源，僅列署名。點選姓名可查看團體成績及同團成員。','成員生平及隊內角色尚無可靠公開來源，僅列署名。按姓名可查看組合成績及同隊成員。','成員生平及隊內角色尚無可靠公開來源，僅列署名。點擊姓名可查看團體成績及同團成員。'],
 '基本资料':['Basic profile','기본 프로필','基本資料'],
 '小档案':['Profile summary','프로필 요약','小檔案'],
 '艺人简介':['Artist biography','아티스트 소개','藝人簡介'],
 '演艺履历：':['Career history:','활동 이력:','演藝履歷：'],
 '百科档案':['Encyclopedia profile','백과 프로필','百科檔案'],
 '所属团体概况':['About the group','소속 그룹 소개','所屬團體概況'],
 '关联入口':['Related links','관련 링크','相關連結','相關連結','相關連結'],
 '队内担当':['Role in group','팀 내 역할','團內定位','隊內角色','隊內角色'],
 '国籍':['Nationality','국적','國籍'],
 '类型':['Type','유형','類型'],
 '状态':['Status','상태','狀態'],
 '队长':['Leader','리더','隊長'],
 '领唱':['Lead vocalist','리드 보컬','領唱'],
 '主唱':['Main vocalist','메인 보컬','主唱'],
 '官方公开生日':['Officially listed birthday','공식 공개 생일','官方公開生日'],
 '旧档案待复核':['Legacy record not rechecked','이전 기록 재검토 대기','舊檔案待查核','舊檔案待核實','舊檔案待核實'],
 '出生地':['Birthplace','출생지','出生地'],
 '外文名':['Name in another language','외국어 이름','外文名'],
 '其他写法':['Alternate spellings','다른 표기','其他寫法'],
 '暂无可靠公开来源':['No reliable public source yet','신뢰할 만한 공개 출처 없음','尚無可靠公開來源'],
 '生涯年表':['Career timeline','활동 연표','演藝生涯年表','演藝歷程','演藝生涯年表'],
 '出道':['Debut','데뷔','出道'],
 '世代':['Generation','세대','世代'],
 '出道作品':['Debut release','데뷔 작품','出道作品'],
 '今日新闻 →':['News in this issue →','이번 호 뉴스 →','本期新聞 →','本期新聞 →','本期消息 →'],
 '阵容变动':['Lineup changes','멤버 구성 변동','陣容變動'],
 '团体成员':['Group member','그룹 멤버','團體成員'],
 '团体前成员':['Former group member','전 그룹 멤버','團體前成員'],
 '个人署名作品':['Solo credits','개인 명의 작품','個人署名作品'],
 '个人活动与作品':['Solo activities and releases','개인 활동 및 발매작','個人活動與作品'],
 '回团体成员表 →':['Back to group roster →','그룹 멤버 목록으로 →','返回團體成員名單 →'],
 '团体 MV 排行 →':['Group MV rankings →','그룹 뮤직비디오 순위 →','團體 MV 排行 →'],
 '单团聚焦 →':['Group focus →','그룹 포커스 →','團體焦點 →'],
 '单团聚焦位次线 →':['Group rank trend →','그룹 순위 추이 →','團體排名走勢 →'],
 '在分榜里检索 →':['Find in chart breakdown →','차트별 검색 →','在分榜搜尋 →'],
 'MV 排行榜 →':['MV rankings →','뮤직비디오 순위 →','MV 排行榜 →'],
 '个人作品今日未进入七榜。':['No solo releases in the seven charts for this snapshot.','이 스냅샷의 7개 차트에는 개인 명의 작품이 없습니다.','本次快照的七份榜單未收錄個人作品。'],
 '点成员进入独立公开档案。只列有可靠来源的成员资料。':['Select a member to open their public profile. Only reliably sourced member data is listed.','멤버를 선택하면 공개 프로필이 열립니다. 신뢰할 만한 출처가 있는 정보만 표시합니다.','點選成員即可開啟公開檔案。僅列出具可靠來源的資料。'],
 '发行日期、公开演出和正式出道分别处理。':['Release dates, public performances and official debuts are recorded separately.','발매일·공개 공연·공식 데뷔는 구분해서 기록합니다.','發行日期、公開演出和正式出道分開記錄。']
};
// AI-assisted translations keyed by the exact published source copy, not by a pivot translation.
const sourceTranslations={
 "NMIXX（엔믹스）是JYP Entertainment于2022年2月22日推出的韩国女子演唱团体，出道时由七名成员组成，现由队长吴海嫄（HAEWON）、队员朴珍（LILY）、薛仑娥（SULLYOON）、裴真率（BAE）、金智友（JIWOO）、张圭珍（KYUJIN）六名成员组成。所属 JYP 娱乐；2022-02-22 出道；女团；音乐风格 MIXX POP（多类型拼接）。": [
  "NMIXX (엔믹스) is a South Korean girl group launched by JYP Entertainment on February 22, 2022. Originally a seven-member group, it now consists of leader HAEWON and members LILY, SULLYOON, BAE, JIWOO and KYUJIN. Their music is described as MIXX POP, a blend of different genres.",
  "NMIXX(엔믹스)는 JYP Entertainment가 2022년 2월 22일 선보인 한국 걸그룹이다. 데뷔 당시 7인조였으며 현재는 리더 HAEWON과 LILY, SULLYOON, BAE, JIWOO, KYUJIN의 6인조다. 음악 스타일은 여러 장르를 결합한 MIXX POP이다.",
  "NMIXX（엔믹스）是 JYP Entertainment 於 2022 年 2 月 22 日推出的韓國女子團體，出道時有七位成員，現由隊長 HAEWON 與 LILY、SULLYOON、BAE、JIWOO、KYUJIN 組成。她們的音樂風格稱為 MIXX POP，融合多種曲風。",
  "NMIXX（엔믹스）是 JYP Entertainment 於 2022 年 2 月 22 日推出的韓國女子組合，出道時有七名成員，現由隊長 HAEWON 聯同 LILY、SULLYOON、BAE、JIWOO、KYUJIN 組成。音樂風格為結合多種曲風的 MIXX POP。",
  "NMIXX（엔믹스）是 JYP Entertainment 於 2022 年 2 月 22 日推出的韓國女子團體，出道時有七名成員，現由隊長 HAEWON 與 LILY、SULLYOON、BAE、JIWOO、KYUJIN 組成，音樂風格為融合多種曲風的 MIXX POP。",
  "NMIXX 是 JYP Entertainment 于 2022 年 2 月 22 日推出的韩国女子团体。出道时有七名成员，现由队长 HAEWON 与 LILY、SULLYOON、BAE、JIWOO、KYUJIN 组成。音乐风格为融合多种曲风的 MIXX POP。"
 ],
 "6 月 13 日出道，主打《No More Dream》走强硬嘻哈路线": [
  "BTS debuted on June 13 with the hard-hitting hip-hop lead track “No More Dream.”",
  "6월 13일 데뷔했다. 타이틀곡 ‘No More Dream’은 강렬한 힙합 스타일을 선보였다.",
  "6 月 13 日出道，主打歌〈No More Dream〉走強烈的嘻哈路線。",
  "6 月 13 日出道，主打歌《No More Dream》展現強勁的嘻哈風格。",
  "6 月 13 日出道，主打歌《No More Dream》採用強烈的嘻哈風格。"
 ],
 "2 月以《O.O》出道，主打「MIXX POP」拼接式曲风": [
  "NMIXX debuted in February with “O.O,” a lead track that blends genres in its “MIXX POP” style.",
  "2월 ‘O.O’로 데뷔했다. 타이틀곡은 장르를 결합한 ‘MIXX POP’ 스타일을 내세웠다.",
  "2 月以〈O.O〉出道，主打歌展現融合多種曲風的「MIXX POP」。",
  "2 月以《O.O》出道，主打歌以「MIXX POP」結合多種曲風。",
  "2 月以《O.O》出道，主打歌呈現融合多種曲風的「MIXX POP」。"
 ],
 "9 月以乐队体制出道，全员参与演奏与创作": [
  "DAY6 debuted as a band in September, with all members involved in performing and creating music.",
  "9월 밴드로 데뷔했다. 모든 멤버가 연주와 음악 창작에 참여했다.",
  "9 月以樂團形式出道，全體成員都參與演奏與創作。",
  "9 月以樂隊形式出道，全體成員均參與演奏及創作。",
  "9 月以樂隊形式出道，全體成員均參與演奏與創作。"
 ],
 "《You Were Beautiful》靠口碑长期回流": [
  "“You Were Beautiful” kept finding new listeners through word of mouth.",
  "‘You Were Beautiful’은 입소문을 타고 꾸준히 다시 주목받았다.",
  "〈You Were Beautiful〉憑口碑持續回流。",
  "《You Were Beautiful》憑口碑持續受到關注。",
  "《You Were Beautiful》憑口碑持續受到關注。"
 ]
};
const order={en:0,ko:1,'zh-TW':2,'zh-HK':3,'zh-MO':4};

const rep={ 
 '单曲':['Single','싱글','單曲','單曲','單曲'],
 '正规专辑':['Studio album','정규 앨범','正規專輯','大碟','正規專輯'],
 '个人歌手':['Solo artist','솔로 가수','個人歌手','獨唱歌手','個人歌手'],
 '个人歌手 · 演员':['Solo artist · Actor','솔로 가수 · 배우','個人歌手・演員','獨唱歌手・演員','個人歌手・演員'],
 '精选辑':['Compilation','컴필레이션','精選輯','精選碟','精選輯'],
 '리믹스':['Remix','리믹스','混音','混音','混音'],
 '早期作品':['Early releases','초기 발매작','早期作品','早期作品','早期作品'],
 '关联入口':['Related links','관련 링크','相關連結','相關連結','相關連結']
};
const numberHanzi={'一':1,'二':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9,'十':10};
const evidenceCopy={
 'zh-CN':['来源已标注 · 已评级','来源已标注 · 待评级','已评级 · 待补来源','待补来源与评级','可信度','查看来源','字段完整度',['高','较高','中','低']],
 'zh-TW':['來源已標註・已評級','來源已標註・待評級','已評級・待補來源','待補來源與評級','可信度','查看來源','欄位完整度',['高','較高','中','低']],
 'zh-HK':['已標明來源及評級','已標明來源，待評級','已評級，待補來源','尚待補充來源及評級','可信程度','查閱來源','欄位齊備程度',['高','較高','中','低']],
 'zh-MO':['已標註來源及評級','已標註來源，待評級','已評級，待補來源','待補來源及評級','可信程度','查閱來源','欄位完整度',['高','較高','中','低']],
 en:['Source and rating recorded','Source listed · not yet rated','Rated · source link missing','Source and rating pending','Confidence','View source','Field completeness',['high','fairly high','medium','low']],
 ko:['출처·평가 기록 완료','출처 확인 · 평가 대기','평가 완료 · 출처 링크 필요','출처 및 평가 대기','신뢰도','출처 보기','항목 완성도',['높음','비교적 높음','보통','낮음']]
};
function updateEvidence(body,code){
 const copy=evidenceCopy[code];if(!copy)return;
 const states=['source-and-rating','source-only','rating-only','pending'], grades=['高','较高','中','低'];
 const text=(e,v)=>{if(e&&e.textContent!==v)e.textContent=v;};
 for(const e of body.querySelectorAll('[data-kp-evidence-state]')){
  e.setAttribute('data-kp-copy-owned','yes');
  text(e.querySelector('[data-kp-evidence-label]'),copy[states.indexOf(e.dataset.kpEvidenceState)]);
  const grade=grades.indexOf(e.dataset.kpConfidence);
  if(grade>=0)text(e.querySelector('[data-kp-confidence-label]'),copy[4]+': '+copy[7][grade]);
  text(e.querySelector('[data-kp-evidence-link]'),copy[5]);
  text(e.querySelector('[data-kp-completeness-label]'),copy[6]);
  const missing=e.querySelector('[data-kp-missing-fields]');
  if(missing){
   if(!missing.dataset.kpNames) missing.dataset.kpNames=missing.textContent.replace(/^待补：/,'');
   const keys=['公司','出道','风格','年表','荣誉','作品','简介','阵容'];
   const localized={
    'zh-CN':['待补','公司','出道','风格','年表','荣誉','作品','简介','阵容'],
    'zh-TW':['待補','公司','出道','曲風','年表','獎項','作品','簡介','陣容'],
    'zh-HK':['待補','公司','出道','曲風','年表','獎項','作品','簡介','陣容'],
    'zh-MO':['待補','公司','出道','曲風','年表','獎項','作品','簡介','陣容'],
    en:['Missing','company','debut','genre','timeline','awards','releases','biography','lineup'],
    ko:['미기재','소속사','데뷔','장르','연혁','수상','작품','소개','멤버 구성']
   }[code];
   text(missing,localized[0]+': '+missing.dataset.kpNames.split('·').map(k=>localized[keys.indexOf(k)+1]).filter(Boolean).join(' · '));
  }

 }
}

function tx(s,code){
 if(code==='zh-CN')return sourceTranslations[s]?.[5]||s;
 const i=order[code];
 const tr=a=>a[i]??a[2];
 const exact=sourceTranslations[s]||known[s];if(exact)return tr(exact);
 if(rep[s])return tr(rep[s]);
 let format=s.match(/^(正规|迷你)([一二三四五六七八九十\d]+)辑$/);
 if(format){
  const n=numberHanzi[format[2]]??format[2], full=format[1]==='正规';
  return tr([full?`Studio album No. ${n}`:`Mini album No. ${n}`,`${full?'정규':'미니'} ${n}집`,`第 ${n} 張${full?'正規專輯':'迷你專輯'}`,`第 ${n} 張${full?'大碟':'迷你專輯'}`,`第 ${n} 張${full?'正規專輯':'迷你專輯'}`]);
 }
 let count=s.match(/^(\d+) 条 · 已核实$/);
 if(count){const n=count[1];return tr([`${n} verified`,`${n}건 확인`,`${n} 筆已核實`,`${n} 項已核實`,`${n} 條已核實`]);}
 let stamp=s.match(/^个人歌手(?: · ([^·]+))? · 早期发行 (\d{4}-\d{2}-\d{2})（发行）$/);
 if(stamp){
  const label=stamp[1]?' · '+stamp[1].trim():'';
  return tr([`Solo artist${label} · Early release ${stamp[2]}`,`솔로 가수${label} · 초기 발매 ${stamp[2]}`,`個人歌手${label}・早期發行 ${stamp[2]}`,`獨唱歌手${label}・早期發行 ${stamp[2]}`,`個人歌手${label}・早期發行 ${stamp[2]}`]);}

 const rows=[
  [/^截至 (\d{4}-\d{2}-\d{2}) 当日快照，(?:以该企划署名|该团体)?共 (\d+) 首曲目进入七榜、覆盖 (\d+) 个平台(?:，最好位列第 (\d+) 位)?(?:；MV 累计播放 ([\d,.]+) 次)?。$/, (d,n,p,r,v)=>[
   `In the ${d} snapshot, ${n} tracks charted across ${p} platforms${r?', peaking at No. '+r:''}${v?'; cumulative music video views: '+v:''}.`,
   `${d} 스냅샷에서 ${n}곡이 ${p}개 플랫폼 차트에 올랐습니다${r?', 최고 '+r+'위':''}${v?'; 뮤직비디오 누적 조회수 '+v+'회':''}.`,
   `${d} 的快照中，${n} 首曲目登上 ${p} 個平台${r?'，最高第 '+r+' 名':''}${v?'；MV 累計播放 '+v+' 次':''}。`,
   `${d} 當日快照錄得 ${n} 首歌曲登上 ${p} 個平台${r?'，最高排第 '+r+' 位':''}${v?'；MV 累計播放 '+v+' 次':''}。`,
   `${d} 當日快照有 ${n} 首歌曲登上 ${p} 個平台${r?'，最高排名第 '+r+' 位':''}${v?'；MV 累計播放 '+v+' 次':''}。`]],
  [/^时序口径：按曲目档案库中该艺人在同一平台的在榜曲目按日取最好名次；未在榜的日期留空不插值。共 (\d+) 个快照日。$/, n=>[`For each day and platform, the trend uses the artist’s best chart position. Missing days stay blank. This series uses ${n} snapshot dates.`,`날짜·플랫폼별로 이 아티스트의 최고 순위를 표시합니다. 차트 기록이 없는 날은 비워 둡니다. 스냅샷은 ${n}일입니다.`,`每個平台按日取該藝人的最佳名次；未上榜日期留白，不做插值。共 ${n} 個快照日。`,`各平台按日採用該藝人的最高排名；未上榜日留空，不作插值。共 ${n} 個快照日。`,`各平台按日採用該藝人的最佳名次；未上榜日留空，不作插值。共 ${n} 個快照日。`]],
  [/^另有 (\d+) 条相关新闻，可在新闻区检索。$/,n=>[`${n} more related news items are available in the News section.`,`관련 뉴스 ${n}건을 뉴스에서 더 찾아볼 수 있습니다.`,`另有 ${n} 則相關新聞，可在新聞區搜尋。`,`另有 ${n} 則相關新聞，可於新聞欄搜尋。`,`另有 ${n} 則相關消息，可在新聞欄搜尋。`]],
  [/^仅列出前 16 首，其余 (\d+) 首可在分榜明细中检索。$/,n=>[`The first 16 tracks are listed here. Find the other ${n} in the chart breakdown.`,`처음 16곡만 표시합니다. 나머지 ${n}곡은 차트별 목록에서 검색할 수 있습니다.`,`此處只列前 16 首，其餘 ${n} 首可在分榜明細搜尋。`]],
  [/^年龄按 (\d{4}-\d{2}-\d{2}) 当日周岁计算，仅采用有公开出生日期的成员；未公开生日者不计入平均与区间。$/,d=>[`Ages are in completed years as of ${d}. The average and range include only members with publicly listed birth dates.`,`나이는 ${d} 기준 만 나이입니다. 평균과 범위에는 생년월일이 공개된 멤버만 포함합니다.`,`年齡按 ${d} 當日的足歲計算。平均與區間只納入出生日期已公開的成員。`]],
  [/^此处保留平台列出的 (\d+) 个原始署名。点击名称打开对应档案；共同署名不代表同一团体。$/,n=>[`The ${n} original platform credits are preserved. Select a name for its profile; a joint credit does not make the artists one group.`,`플랫폼의 원래 표기 ${n}개를 그대로 표시합니다. 이름을 누르면 해당 프로필이 열립니다. 공동 표기가 같은 그룹을 뜻하지는 않습니다.`,`保留平台上的 ${n} 筆原始署名。點選名稱開啟檔案；共同署名不代表同一團體。`]]
 ];
 if(s.startsWith('点击艺名进入成员页；')&&s.endsWith('不计入现役人数。'))return tr(known['点击艺名进入成员页；生日与担当以公开资料为准，未核实项以「—」标注。'])+' '+tr(known['上表仅列现役阵容，已退团成员单列于下方并以「退团」标注，不计入现役人数。']);
 for(const [rule,render] of rows){const hit=s.match(rule);if(hit)return tr(render(...hit.slice(1)));}
 const shared=window.KPTW?.ui?.(s,code);
 if(typeof shared==='string'&&shared!==s)return shared;
 let m=s.match(/^(.+?) 是 (.+?) 的成员。本页汇集个人档案、团体当日打榜表现与同团跳转；团体成绩按团体口径统计，个人作品单独标注。$/);
 if(m)return [m[1]+' is a member of '+m[2]+'. Group chart performance and solo releases are listed separately.',m[1]+'은(는) '+m[2]+'의 멤버입니다. 그룹 순위와 개인 발매작은 구분해서 표시합니다.',m[1]+' 是 '+m[2]+' 的成員。團體榜單成績與個人作品分開列出。'][Math.min(i,2)];
 m=s.match(/^队内担当标明具体出处；旧档案记载与正式来源分开显示。团体成绩为 (\d{4}-\d{2}-\d{2}) 当日七榜快照。$/);
 if(m)return ['Roles include sources where available. Legacy records are shown separately from official sources. Group performance uses the '+m[1]+' seven-chart snapshot.','역할에는 출처를 표시하며 예전 자료와 공식 출처는 구분합니다. 그룹 순위는 '+m[1]+'의 7개 차트 스냅샷입니다.','團內定位附列來源，舊有檔案與正式來源分開列出。團體成績取自 '+m[1]+' 的七榜快照。'][Math.min(i,2)];
 m=s.match(/^(所属团体) (.+) →$/);
 if(m)return ['Group: ','소속 그룹: ','所屬團體：'][Math.min(i,2)]+m[2]+' →';
 m=s.match(/^(.+?) · (旧公司字段相同（待核）|旗下团体) →$/);
 if(m)return m[1]+' · '+(m[2].startsWith('旧')?['Same legacy company field (unverified)','동일한 이전 소속사 기록(미확인)','舊公司欄位相同（待查核）']:['Associated group','관련 그룹','關聯團體'])[Math.min(i,2)]+' →';
 return s;
}
const sourceZone='.wlead,.wbio,.ambw,.wnote,.fmnote,#w-career .tl li>span,.fmwrap .dr s,#w-gctx .wbio';
const uiZone='.wtoc,.wsec h3,.winfobox .ih,.ir>b,.wrel button,.wrel a,.wmeta,.fmh,.dty,.wpill,.wbio p>b';
const ignore='[data-kp-copy-owned],[data-kp-chinese-name],.wtitle,.genbadge,[data-kp-insight-copy],.kp-chronology,script,style';
const han=/\p{Script=Han}/u;
function originalLanguage(str){return /[\p{Script=Hiragana}\p{Script=Katakana}]/u.test(str)?'ja':/[\uac00-\ud7af]/u.test(str)&&!han.test(str)?'ko':'zh';}
const rawSel='[data-kp-drawer-copy]';
const sourceOf=n=>window.KPTW?.originalText?.(n)??n.data;
const factualFields=new Set(['类型','状态','队内担当','国籍','关于出道','年龄','在团状态']);
const reverse=new Map(Object.entries(known).flatMap(([k,vals])=>vals.map(v=>[v,k])));
const style=document.createElement('style');
style.textContent='#dpBody [data-kp-chinese-name][hidden]{display:none!important}'+ '#dpBody [data-kp-drawer-copy] [hidden]{display:none!important}#dpBody .kp-original-toggle{font:inherit;font-size:.8em;color:var(--accent,#aacfff);background:none;border:1px solid currentColor;border-radius:.4rem;padding:.2rem .45rem;cursor:pointer}'+'#dpBody [data-kp-drawer-original]>small{display:block;color:var(--tx2);font-size:.72em;margin-bottom:.25rem}#dpBody [data-kp-drawer-original]{display:inline-block;border-inline-start:2px solid var(--ln, #7b7191);padding-inline-start:.5rem;margin:.2rem 0}#dpBody [data-kp-drawer-original][data-inline]>small{display:inline;margin-inline-end:.3rem}#dpBody [data-kp-drawer-original][data-inline]{display:inline;border:0;padding:0}#dpBody [data-kp-drawer-original]:not([data-marked])>small{display:none}#dpBody [data-kp-drawer-original]:not([data-marked]){border:0;padding:0;margin:0;display:inline}';
document.head.append(style);
// State belongs to the generated DOM, so a new artist render cannot inherit previous text.
const originals=new WeakMap();
function wrap(n,mode){
 const el=document.createElement('span');el.dataset.kpCopyOwned='yes';el.dataset.kpDrawerCopy=mode;
 const tag=document.createElement('small');tag.hidden=true;
 const val=document.createElement('span');
 const toggle=document.createElement('button');toggle.type='button';toggle.className='kp-original-toggle';toggle.hidden=true;toggle.setAttribute('aria-expanded','false');
 toggle.addEventListener('click',()=>{val.hidden=!val.hidden;toggle.setAttribute('aria-expanded',String(!val.hidden));});
 const input=sourceOf(n);originals.set(el,input.replace(input.trim(),v=>reverse.get(v)||v));el.append(tag,val,toggle);n.replaceWith(el);return el;
}
function update(el,code){
 const orig=originals.get(el), stripped=orig.trim(), translated=tx(stripped,code);
 const source=el.dataset.kpDrawerCopy==='source', lang=originalLanguage(stripped);
 // Some phrases legitimately match other Chinese display locales. Otherwise label the retained copy honestly.
 const needsMark=translated===stripped&&!known[stripped]&&!rep[stripped]&&!sourceTranslations[stripped]&&(lang==='zh'?code!=='zh-CN'&&han.test(stripped):lang!==code);
 if(needsMark&&source){
  el.setAttribute('data-kp-drawer-original','');el.removeAttribute('data-inline');el.setAttribute('data-marked','');
 }else if(needsMark){
  el.setAttribute('data-kp-drawer-original','');el.setAttribute('data-inline','');el.setAttribute('data-marked','');
 }else{
  el.removeAttribute('data-kp-drawer-original');el.removeAttribute('data-inline');el.removeAttribute('data-marked');
 }
 const [tag,val,toggle]=el.children, folded=source&&needsMark;
 if(el.dataset.kpRenderedLocale!==code||toggle.hidden===folded){
   val.hidden=folded;toggle.setAttribute('aria-expanded','false');
 }
 el.dataset.kpRenderedLocale=code;toggle.hidden=!folded;
 const button=folded?(caption[code]||caption.en)[0]:'';if(toggle.textContent!==button)toggle.textContent=button;
 tag.hidden=!needsMark||folded;
 if(needsMark){const c=(caption[code]||caption.en)[1];if(tag.textContent!==c)tag.textContent=c;val.setAttribute('lang',lang);}
 else val.removeAttribute('lang');
 const content=orig.replace(stripped,()=>translated);
 if(val.textContent!==content)val.textContent=content;
}
const officialBio=[
 'LE SSERAFIM debuted on May 2, 2022. SOURCE MUSIC, a HYBE label, lists SAKURA, KIM CHAEWON, HUH YUNJIN, KAZUHA and HONG EUNCHAE in the group.',
 'LE SSERAFIM은 2022년 5월 2일 데뷔했습니다. HYBE 산하 레이블 SOURCE MUSIC의 공식 프로필에는 SAKURA, KIM CHAEWON, HUH YUNJIN, KAZUHA, HONG EUNCHAE가 멤버로 소개됩니다.',
 'LE SSERAFIM 於 2022 年 5 月 2 日出道。HYBE 旗下廠牌 SOURCE MUSIC 的官方檔案列出五位成員：SAKURA、KIM CHAEWON、HUH YUNJIN、KAZUHA、HONG EUNCHAE。',
 'LE SSERAFIM 於 2022 年 5 月 2 日出道。HYBE 旗下廠牌 SOURCE MUSIC 的官方檔案列有五名成員：SAKURA、KIM CHAEWON、HUH YUNJIN、KAZUHA、HONG EUNCHAE。',
 'LE SSERAFIM 於 2022 年 5 月 2 日出道。HYBE 旗下廠牌 SOURCE MUSIC 在官方檔案中列出五名成員：SAKURA、KIM CHAEWON、HUH YUNJIN、KAZUHA、HONG EUNCHAE。',
 'LE SSERAFIM 于 2022 年 5 月 2 日出道。HYBE 旗下厂牌 SOURCE MUSIC 的官方档案列出五位成员：SAKURA、KIM CHAEWON、HUH YUNJIN、KAZUHA、HONG EUNCHAE。'
];
const profileSource=['SOURCE MUSIC official profile','SOURCE MUSIC 공식 프로필','SOURCE MUSIC 官方檔案','SOURCE MUSIC 官方檔案','SOURCE MUSIC 官方檔案','SOURCE MUSIC 官方档案'];
function addOfficialBio(body,code){
 const title=body.querySelector('.wtitle'),name=title?.firstChild?.textContent?.trim();
 let p=body.querySelector('[data-kp-drawer-official-bio]');
 if(name!=='LE SSERAFIM'||title.hasAttribute('data-member-id')){p?.remove();return;}
 if(!p){p=document.createElement('p');p.className='wnote';p.dataset.kpCopyOwned='yes';p.dataset.kpDrawerOfficialBio='yes';
  const text=document.createElement('span'),link=document.createElement('a');link.href='https://sourcemusic.com/en/lesserafim/profile/';link.target='_blank';link.rel='noopener noreferrer';
  p.append(text,' ',link);title.after(p);
 }
 const i=order[code]??5;const [txt,link]=p.children;
 if(txt.textContent!==officialBio[i])txt.textContent=officialBio[i];
 if(link.textContent!==profileSource[i])link.textContent=profileSource[i];
}
const reviewedDiscography={"chuu":{"release":"apple_music:1865375801","title":"XO, My Cyberlove","source":"https://atrp.co.kr/XOmycyberlove","copy":{"zh-CN":"CHUU 的首张正规专辑《XO, My Cyberlove》于 2026 年 1 月 7 日发行，收录九首歌曲。专辑从数字信号连接起来的关系出发，探索爱情的新可能。","zh-TW":"CHUU 於 2026 年 1 月 7 日推出首張正規專輯《XO, My Cyberlove》，共收錄九首歌曲。專輯從數位連結下的人際關係出發，探索愛情的另一種可能。","zh-HK":"CHUU 首張正規專輯《XO, My Cyberlove》於 2026 年 1 月 7 日推出，收錄九首歌曲。作品以數碼訊號連繫起來的關係為背景，探討愛情可以有甚麼新可能。","zh-MO":"CHUU 的首張正規專輯《XO, My Cyberlove》於 2026 年 1 月 7 日發行，合共收錄九首歌曲。專輯著眼於數碼訊號連接起來的關係，探索愛情的新可能。","en":"CHUU released her first full-length album, XO, My Cyberlove, on January 7, 2026. Across nine songs, it explores how love might take shape in relationships formed through digital connections.","ko":"츄는 2026년 1월 7일 첫 정규 앨범 《XO, My Cyberlove》를 발매했다. 아홉 곡을 통해 디지털 신호로 이어진 관계에서 사랑이 어떤 새로운 모습으로 나타날 수 있는지 탐색한다."}},"yves":{"release":"apple_music:1748507366","title":"LOOP","source":"https://www.paixpermil.com/en/releases","copy":{"zh-CN":"Yves 于 2024 年 5 月 29 日通过 PAIX PER MIL 发行个人首张 EP《LOOP》，共收录四首歌，和 2017 年以 LOONA 名义发行的同名单曲《Yves》是不同作品。","zh-TW":"Yves 的首張個人迷你專輯《LOOP》於 2024 年 5 月 29 日由 PAIX PER MIL 推出，共收錄四首歌曲。這張迷你專輯與 2017 年以 LOONA 名義發行的單曲《Yves》是不同作品。","zh-HK":"Yves 首張個人迷你專輯《LOOP》在 2024 年 5 月 29 日由 PAIX PER MIL 推出，收錄四首歌，有別於 2017 年以 LOONA 名義推出的單曲《Yves》。","zh-MO":"Yves 於 2024 年 5 月 29 日透過 PAIX PER MIL 發行首張個人迷你專輯《LOOP》，合共收錄四首歌曲。這張專輯並非 2017 年以 LOONA 名義發行的單曲《Yves》。","en":"Yves released her first solo EP, the four-track LOOP, through PAIX PER MIL on May 29, 2024. It is a separate release from Yves, the 2017 single credited to LOONA.","ko":"이브는 2024년 5월 29일 파익스퍼밀을 통해 네 곡을 담은 첫 솔로 EP 《LOOP》를 발매했다. 2017년 이달의 소녀 명의로 나온 싱글 《Yves》와는 별개의 음반이다."}},"hyolyn":{"release":"apple_music:766141955","title":"Love & Hate","source":"https://www.melon.com/album/detail.htm?albumId=2217251","copy":{"zh-CN":"HYOLYN 的首张个人正规专辑《Love & Hate》于 2013 年 11 月 26 日发行，共收录十首歌曲，双主打为《Lonely》和《One Way Love》。这里记的是专辑发行，不是她第一次以个人名义唱歌。","zh-TW":"HYOLYN 於 2013 年 11 月 26 日推出首張個人正規專輯《Love & Hate》，收錄十首歌曲，雙主打為〈Lonely〉及〈One Way Love〉。這裡記的是首張專輯的發行日期，不是個人作品首次問世的時間。","zh-HK":"HYOLYN 首張個人正規專輯《Love & Hate》於 2013 年 11 月 26 日推出，收錄十首歌，以〈Lonely〉和〈One Way Love〉作雙主打。這個日子指專輯推出，並非她首次以個人身分發表作品。","zh-MO":"HYOLYN 於 2013 年 11 月 26 日發行首張個人正規專輯《Love & Hate》，合共收錄十首歌曲，雙主打為〈Lonely〉和〈One Way Love〉。此日期只指專輯發行，並非個人作品首次推出的日期。","en":"HYOLYN released her first full-length solo album, Love & Hate, on November 26, 2013. It features ten tracks and two lead singles, “Lonely” and “One Way Love.” This date refers to the album, not her first solo recording.","ko":"효린은 2013년 11월 26일 첫 솔로 정규 앨범 《Love & Hate》를 발매했다. 열 곡이 수록됐으며 ‘Lonely’와 ‘너 밖에 몰라 (One Way Love)’가 더블 타이틀곡이다. 이 날짜는 정규 앨범 발매일로, 첫 솔로 음원 공개일과는 구분한다."}}};
const reviewedHeadings={
 'zh-CN':['发行资料','查看来源'],'zh-TW':['發行資訊','查看來源'],'zh-HK':['發行資料','查閱來源'],'zh-MO':['發行資料','查看來源'],en:['Release notes','View source'],ko:['발매 정보','출처 보기']
};
function addReviewedDiscography(body,code){
 const title=body.querySelector('h1.wtitle[data-kp-artist-key]');
 const rec=title&&Object.hasOwn(reviewedDiscography,title.dataset.kpArtistKey)?reviewedDiscography[title.dataset.kpArtistKey]:null;
 let p=body.querySelector('[data-kp-reviewed-release]');
 const copy=rec?.copy[code], heading=reviewedHeadings[code];
 if(!copy||!heading){p?.remove();return;}
 if(!p){
  p=document.createElement('section');p.className='wnote kp-reviewed-release';p.dataset.kpCopyOwned='yes';p.dataset.kpReviewedRelease='';
  const label=document.createElement('strong'),text=document.createElement('p'),link=document.createElement('a');
  link.target='_blank';link.rel='noopener noreferrer';
  p.append(label,text,link);title.after(p);
 }
 const [label,text,link]=p.children;
 const set=(e,v)=>{if(e.textContent!==v)e.textContent=v;};
 if(p.lang!==code)p.lang=code;
 if(p.dataset.kpReleaseId!==rec.release)p.dataset.kpReleaseId=rec.release;
 set(label,heading[0]+' · '+rec.title);set(text,copy);set(link,heading[1]);
 if(link.getAttribute('href')!==rec.source)link.setAttribute('href',rec.source);
}
const ageText={
  'zh-CN':['成员年龄分布','成员','已有生日资料','平均年龄','年龄区间','岁'],
  'zh-TW':['成員年齡分布','成員','已有生日資料','平均年齡','年齡區間','歲'],
  'zh-HK':['成員年齡分布','成員','已公佈出生日期','平均年齡','年齡範圍','歲'],
  'zh-MO':['成員年齡分布','成員','已有出生日期資料','平均年齡','年齡範圍','歲'],
  en:['Member ages','Members','Known birth dates','Average age','Age range','years'],
  ko:['멤버 나이 분포','멤버','생년월일 공개','평균 나이','나이 범위','세']
};
function localizeAges(body,code){
 const age=body.querySelector('#w-age');
 if(!age)return;
 const copy=ageText[code]||ageText['zh-CN'],labels={members:1,birthdays:2,mean:3,range:4};
 const set=(el,value)=>{if(!el||!value)return;el.dataset.kpCopyOwned='yes';if(el.textContent!==value)el.textContent=value;};
 // Retain the section number inside the heading.
 const h=age.querySelector('h3');
 if(h){
  let title=h.querySelector('[data-kp-age-heading]');
  if(!title){const old=Array.from(h.childNodes).filter(n=>n.nodeType===3);old.forEach(n=>n.remove());title=document.createElement('span');title.dataset.kpAgeHeading='';h.append(title);}
  set(title,copy[0]);
 }
 set(body.querySelector('.wtoc a[data-toc="w-age"]'),copy[0]);
 age.querySelectorAll('[data-kp-age-label]').forEach(el=>set(el,copy[labels[el.dataset.kpAgeLabel]]));
 age.querySelectorAll('[data-kp-age-value]').forEach(el=>{
  const {kpAgeValue:v,kpAgeMax:max}=el.dataset;
  set(el,v+(max?'–'+max:'')+' '+copy[5]);
 });
 age.querySelectorAll('[data-kp-age-name]').forEach(el=>set(el,code==='ko'?el.dataset.kpAgeHangul:el.dataset.kpAgeName));
}
const legacyNameText=new WeakMap();
function localizeChineseNameColumns(body,code){
 const foreign=code==='en'||code==='ko',regional=['zh-TW','zh-HK','zh-MO'].includes(code),isHan=/\p{Script=Han}/u;
 for(const e of body.querySelectorAll('[data-kp-chinese-name]')){
  const optional=e.hasAttribute('data-kp-name-optional');
  const v=e.matches('.ir')?e.querySelector('span'):e;
  const key=e.dataset.kpMemberLocale;
  const known=key?window.KPDisplayNames?.aliases(key)?.[code]:null;
  const local=(known?.source&&isHan.test(known.name))?known.name:'';
  if(!legacyNameText.has(v))legacyNameText.set(v,v.textContent);
  const raw=legacyNameText.get(v);
  const val=e.matches('th')?(regional?'中文名':raw):regional?(local||'—'):raw;
  e.hidden=foreign||(regional&&optional&&!local);
  if(v.textContent!==val)v.textContent=val;
 }
 for(const e of body.querySelectorAll('[data-kp-roster-stage]')){
  const id=e.dataset.kpRosterStage;if(!id)continue;
  const p=window.KPMemberFacts?.get(id);if(!p)continue;
  const ref=window.KPDisplayNames?.get(id,code);
  const value=foreign?(code==='ko'?p.native||p.stage:p.stage):(ref?.name||p.stage);
  if(value&&e.textContent!==value)e.textContent=value;
 }
}
function run(body){
 const code=document.documentElement.lang||'zh-CN';
 addOfficialBio(body,code);
 addReviewedDiscography(body,code);
 updateEvidence(body,code);
 localizeAges(body,code);
 localizeChineseNameColumns(body,code);
 const walker=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);
 const items=[];
 for(let n=walker.nextNode();n;n=walker.nextNode()){
  const e=n.parentElement,s=sourceOf(n).trim();
  if(!e||e.closest(ignore)||(!han.test(s)&&!/[\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(s)&&!reverse.has(s)))continue;
  // No blanket translation: links/names, structured facts, source publishers and data values stay intact.
  const zone=e.closest(uiZone), inSource=e.closest(sourceZone);
  const value=e.closest('.ir>span');
  const label=value?.previousElementSibling?.textContent.trim();
  const field=factualFields.has(reverse.get(label)||label);
  if(e.closest('a')&&!zone?.matches('.wrel a,.wtoc'))continue;
  if(!zone&&!inSource&&!field)continue;
  if(zone?.matches('.wrel a')&&!/(所属团体|旗下团体|旧公司字段相同)/u.test(s))continue;
  if(zone?.matches('.wmeta')&&s.length<4&&!known[s])continue;
  // Translate known generated sentences, but label the original otherwise.
  items.push([n,zone||field?'ui':'source']);
 }
 items.forEach(([n,m])=>wrap(n,m));
 body.querySelectorAll(rawSel).forEach(el=>update(el,code));
}
function start(){
 const body=document.getElementById('dpBody');if(!body)return;
 let pending=false;
 const scan=()=>{if(pending)return;pending=true;queueMicrotask(()=>{pending=false;run(body);});};
 const obs=new MutationObserver(records=>{
  if(records.some(r=>!(r.target.nodeType===1?r.target:r.target.parentElement)?.closest(rawSel)))scan();
 });
 obs.observe(body,{subtree:true,childList:true,characterData:true});
 obs.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 document.addEventListener('kp:locale',scan);scan();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
