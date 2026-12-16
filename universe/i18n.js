/* K-PULSE UNIVERSE i18n
 * 多语言：zh（简体中文）/ en（English）/ ko（한국어）。
 * 首次访问按浏览器语言推断，之后本地记忆；切换即时生效。
 */
(function () {
  "use strict";
  var LANGS = ["zh", "en", "ko"];
  var LANG_LABEL = { zh: "中文", en: "EN", ko: "한국어" };

  var D = {
    /* ===================== 简体中文 ===================== */
    zh: {
      "nav.portal": "门户", "nav.music": "音乐", "nav.pedia": "百科",
      "nav.arcade": "游戏", "nav.ent": "娱乐", "nav.space": "我的",
      "common.loading": "加载中…", "common.loadingArchive": "加载档案…", "common.loadingKb": "加载知识库…",
      "common.back": "返回", "common.all": "全部", "common.group": "团体", "common.solo": "个人",
      "common.search": "搜索", "common.days": "天", "common.songs": "曲", "common.members": "成员",
      "common.online": "在线", "common.noData": "无数据", "common.none": "无", "common.peak": "最高峰",
      "common.official": "官方页", "common.career": "生涯曲线", "common.clear": "清空本地数据",
      "common.confirmClear": "清空收藏、卡牌、积分与成就？只影响本机。", "common.cleared": "已清空",
      "common.removed": "已移除", "common.agent": "智能体", "common.language": "语言",

      "portal.kicker": "K-PULSE UNIVERSE",
      "portal.title1": "不只是一个日报", "portal.title2": "是整座 KPOP 宇宙",
      "portal.sub": "日报与榜单退居为数据底座。音乐、百科、游戏、娱乐与你的专属空间共享同一套真实数据，无需登录，全部存于本地。",
      "portal.stat.entities": "实体", "portal.stat.bio": "真实简介", "portal.stat.alias": "别名",
      "portal.stat.songs": "有榜史", "portal.stat.gen": "代际标注",
      "portal.pulse": "今日脉搏", "portal.toBoard": "进入原日报看板（历史归档 · 数据健康）→",
      "portal.offline": "日报数据暂不可用", "portal.offlineSub": "知识库不受影响，百科与游戏仍可用",

      "music.tab.chart": "榜单", "music.tab.daily": "日报快照", "music.tab.career": "生涯曲线",
      "music.grouped": "✓ 按艺人聚合", "music.ungrouped": "按单曲排名",
      "music.platformFail": "该平台今日抓取失败或无数据（已在数据健康标记）",
      "music.chartFail": "该平台今日无数据",
      "music.songHistory": "单曲榜史", "music.songsOnChart": "首在榜",
      "music.dataId": "数据身份证", "music.chain": "抓取链", "music.snapshot": "快照", "music.rows": "行数",
      "music.rule": "口径：单日单平台快照，不跨平台混比。", "music.viewRaw": "查看该日原始日报 →",
      "music.daily.snapshot": "快照", "music.daily.platforms": "平台有数据",
      "music.daily.new": "新进榜", "music.daily.up": "强势上升（单日 ≥10 位）", "music.daily.out": "跌出榜",
      "music.daily.rule": "口径：以歌曲名 + 艺人的归一化键比对相邻两日；",
      "music.daily.onlyToday": "缺少前一日快照，仅展示当日", "music.daily.base": "对比基准",
      "music.daily.raw": "原始日报 →",
      "career.search": "搜索艺人查看生涯…", "career.noSongs": "没有可用榜史", "career.archive": "档案",
      "career.totalDays": "累计在榜天", "career.peakOn": "峰值", "career.daysOn": "在榜",
      "career.rule": "曲线为知识库记录的单日最优排名（越高越靠上）。数据窗口",

      "pedia.tab.list": "档案", "pedia.tab.graph": "公司图谱", "pedia.tab.gen": "代际",
      "pedia.search": "搜索团体 / 艺人 / 别名…",
      "pedia.f.songs": "有榜史", "pedia.f.bio": "有简介",
      "pedia.count": "共 {n} 个实体，当前显示 {m}", "pedia.noMatch": "没有匹配的实体",
      "pedia.pending": "档案待补全", "pedia.notFound": "未找到该实体", "pedia.notFoundSub": "可能从未收录或已更名",
      "pedia.loadFail": "知识库加载失败", "pedia.loadFailSub": "检查网络后重试",
      "pedia.bio": "简介", "pedia.timeline": "时间线", "pedia.albums": "作品", "pedia.chart": "榜史",
      "pedia.alias": "别名", "pedia.back": "‹ 返回百科", "pedia.memberHistory": "履历",
      "pedia.source": "档案来源", "pedia.rule": "仅呈现已采集到的公开字段，未公开或无法核实的部分不做推测。",
      "pedia.graphTitle": "公司艺人关系图谱", "pedia.graphTop": "公司规模 Top 10",
      "pedia.graphRule": "按档案里记录的公司字段聚合，只呈现有明确公司记录的实体。",
      "pedia.genTitle": "代际分布（真实档案标注）", "pedia.genRule1": "仅统计档案中已有代际标注的 {n} 个实体；未标注不推测。",
      "pedia.genRule2": "代际边界由 generation_rules.json 配置，可随粉圈共识迭代，不在代码里写死。",

      "arcade.guess": "猜歌挑战", "arcade.rank": "排名竞猜", "arcade.gen": "代际闯关", "arcade.cards": "艺人卡牌",
      "arcade.guessP": "给出艺人，挑出它真正在榜的歌", "arcade.rankP": "猜这首歌的真实峰值区间",
      "arcade.genP": "判断这组艺人属于第几代", "arcade.cardsP": "按真实峰值抽取稀有度卡牌",
      "arcade.score": "积分", "arcade.plays": "游玩", "arcade.cardsN": "卡牌", "arcade.streak": "连击",
      "arcade.artist": "艺人", "arcade.whichSong": "下列哪一首是它的在榜作品？",
      "arcade.bestOn": "它在 {p} 的最好成绩是？", "arcade.next": "下一题", "arcade.again": "再抽一张",
      "arcade.correct": "正确 · +{n}", "arcade.wrong": "错了，正确答案：{t}",
      "arcade.wrongRank": "错了（实际 #{r}）", "arcade.correctRank": "正确 · +{n}（实际 #{r}）",
      "arcade.wrongGen": "不对，是 {g}", "arcade.pool": "题库不足", "arcade.genPool": "代际数据不足",
      "arcade.rar.legend": "传说", "arcade.rar.epic": "史诗", "arcade.rar.rare": "稀有", "arcade.rar.common": "普通",
      "arcade.newCard": "新卡入册", "arcade.dupCard": "重复卡牌", "arcade.rarRule": "稀有度由真实峰值决定",
      "arcade.noCard": "还没有卡牌，去游戏世界抽取", "arcade.loading": "正在从知识库生成题目…",
      "ach.first": "初次登场", "ach.p20": "二十连战", "ach.s200": "两百积分",
      "ach.cards5": "五卡收藏", "ach.gen6": "代际通", "ach.top10": "命中热曲", "ach.title": "成就",

      "ent.title": "娱乐世界", "ent.loading": "正在用真实榜单计算今日动态…",
      "ent.stat.new": "新进榜", "ent.stat.move": "大幅异动", "ent.stat.fresh": "新曲",
      "ent.bigMove": "今日最猛升降", "ent.bigRule": "无 ≥15 位的异动",
      "ent.new": "新进榜", "ent.noNew": "今日无新进榜", "ent.freshTitle": "新曲窗口",
      "ent.noFresh": "本窗口无新曲记录", "ent.rule": "全部由真实榜单计算，未确认的行程与物料不做推测。",
      "ent.raw": "原始日报 →", "ent.fail": "数据暂不可用",

      "space.title": "粉丝空间", "space.score": "积分", "space.fav": "收藏曲", "space.cards": "卡牌", "space.streak": "连击",
      "space.cardLib": "卡牌库", "space.favLib": "我的收藏", "space.ach": "成就",
      "space.favRule": "在音乐榜单里点 ☆ 即可收藏（本地保存，无需登录）", "space.toPortal": "返回门户",

      "search.title": "智能搜索", "search.placeholder": "搜索艺人、歌曲、玩法，或直接问智能体…",
      "search.noResult": "没有匹配“{q}”的实体", "search.kbFail": "知识库暂不可用",
      "search.suggest": "猜你想找", "search.recent": "最近搜索", "search.clearRecent": "清空记录",

      "agent.title": "K-PULSE 智能体", "agent.greet": "你好，我是你的本地智能体。我会根据你的浏览与收藏，预测你接下来想做什么。",
      "agent.placeholder": "告诉我你的想法，例如：给我看五代女团 / 玩猜歌 / 谁在涨",
      "agent.predict": "为你预测", "agent.unknown": "我还没理解，可以试试点下面的推荐，或换个说法。",
      "agent.basedOn": "基于你的 {n} 次行为分析", "agent.send": "发送"
    },

    /* ===================== English ===================== */
    en: {
      "nav.portal": "Home", "nav.music": "Music", "nav.pedia": "Pedia",
      "nav.arcade": "Arcade", "nav.ent": "Entertainment", "nav.space": "Me",
      "common.loading": "Loading…", "common.loadingArchive": "Loading profile…", "common.loadingKb": "Loading knowledge base…",
      "common.back": "Back", "common.all": "All", "common.group": "Groups", "common.solo": "Solo",
      "common.search": "Search", "common.days": "d", "common.songs": "songs", "common.members": "Members",
      "common.online": "Online", "common.noData": "No data", "common.none": "None", "common.peak": "Peak",
      "common.official": "Official", "common.career": "Career", "common.clear": "Clear local data",
      "common.confirmClear": "Erase favorites, cards, score and achievements? This device only.",
      "common.cleared": "Cleared", "common.removed": "Removed", "common.agent": "Agent", "common.language": "Language",

      "portal.kicker": "K-PULSE UNIVERSE",
      "portal.title1": "More than a daily report", "portal.title2": "A whole KPOP universe",
      "portal.sub": "The daily report becomes the data foundation. Music, pedia, games, entertainment and your private space share one real dataset. No login, everything stays on this device.",
      "portal.stat.entities": "Entities", "portal.stat.bio": "Profiles", "portal.stat.alias": "Aliases",
      "portal.stat.songs": "With history", "portal.stat.gen": "Generations",
      "portal.pulse": "Today's pulse", "portal.toBoard": "Open the original daily board (archive · health) →",
      "portal.offline": "Daily data unavailable", "portal.offlineSub": "The knowledge base, pedia and games still work",

      "music.tab.chart": "Charts", "music.tab.daily": "Daily", "music.tab.career": "Career",
      "music.grouped": "✓ Group by artist", "music.ungrouped": "By song",
      "music.platformFail": "This platform failed or has no data today (flagged in health)",
      "music.chartFail": "No data for this platform today",
      "music.songHistory": "Song history", "music.songsOnChart": "on chart",
      "music.dataId": "Data ID", "music.chain": "pipeline", "music.snapshot": "snapshot", "music.rows": "rows",
      "music.rule": "Scope: single-day, single-platform snapshot; never mix platforms.",
      "music.viewRaw": "View the raw daily report →",
      "music.daily.snapshot": "snapshot", "music.daily.platforms": "platforms with data",
      "music.daily.new": "New entries", "music.daily.up": "Biggest rises (≥10 in a day)", "music.daily.out": "Dropped out",
      "music.daily.rule": "Scope: compare adjacent days by normalized song + artist key; ",
      "music.daily.onlyToday": "No previous snapshot, showing today only", "music.daily.base": "baseline",
      "music.daily.raw": "Raw daily →",
      "career.search": "Search an artist's career…", "career.noSongs": "No chart history available", "career.archive": "Profile",
      "career.totalDays": "Total days on chart", "career.peakOn": "Peak", "career.daysOn": "days",
      "career.rule": "Daily best rank from the knowledge base (higher is better). Window: ",

      "pedia.tab.list": "Profiles", "pedia.tab.graph": "Companies", "pedia.tab.gen": "Generations",
      "pedia.search": "Search groups / artists / aliases…",
      "pedia.f.songs": "With history", "pedia.f.bio": "With bio",
      "pedia.count": "{n} entities in total, showing {m}", "pedia.noMatch": "No matching entity",
      "pedia.pending": "Profile to be completed", "pedia.notFound": "Entity not found", "pedia.notFoundSub": "It may never be indexed or was renamed",
      "pedia.loadFail": "Failed to load knowledge base", "pedia.loadFailSub": "Check your connection and retry",
      "pedia.bio": "Bio", "pedia.timeline": "Timeline", "pedia.albums": "Discography", "pedia.chart": "Chart history",
      "pedia.alias": "Aliases", "pedia.back": "‹ Back to pedia", "pedia.memberHistory": "History",
      "pedia.source": "Sources", "pedia.rule": "Only collected public fields are shown; unverified details are never guessed.",
      "pedia.graphTitle": "Company–artist graph", "pedia.graphTop": "Top 10 companies",
      "pedia.graphRule": "Aggregated by the company field; only entities with a known company are shown.",
      "pedia.genTitle": "Generation distribution (real labels)", "pedia.genRule1": "Only the {n} labeled entities; unlabeled are not guessed.",
      "pedia.genRule2": "Generation boundaries live in generation_rules.json and evolve with fan consensus.",

      "arcade.guess": "Song quiz", "arcade.rank": "Rank quiz", "arcade.gen": "Generation quiz", "arcade.cards": "Artist cards",
      "arcade.guessP": "Given an artist, pick the song that charted", "arcade.rankP": "Guess the real peak range",
      "arcade.genP": "Decide which generation this group belongs to", "arcade.cardsP": "Draw rarity cards by real peak",
      "arcade.score": "Score", "arcade.plays": "Plays", "arcade.cardsN": "Cards", "arcade.streak": "Streak",
      "arcade.artist": "Artist", "arcade.whichSong": "Which one is its charting song?",
      "arcade.bestOn": "Its best result on {p}?", "arcade.next": "Next", "arcade.again": "Draw again",
      "arcade.correct": "Correct · +{n}", "arcade.wrong": "Wrong, the answer is: {t}",
      "arcade.wrongRank": "Wrong (actual #{r})", "arcade.correctRank": "Correct · +{n} (actual #{r})",
      "arcade.wrongGen": "No, it's {g}", "arcade.pool": "Not enough questions", "arcade.genPool": "Not enough generation data",
      "arcade.rar.legend": "Legend", "arcade.rar.epic": "Epic", "arcade.rar.rare": "Rare", "arcade.rar.common": "Common",
      "arcade.newCard": "New card", "arcade.dupCard": "Duplicate card", "arcade.rarRule": "Rarity is set by the real peak",
      "arcade.noCard": "No cards yet, draw some in the arcade", "arcade.loading": "Building questions from the knowledge base…",
      "ach.first": "First appearance", "ach.p20": "20 rounds", "ach.s200": "200 points",
      "ach.cards5": "Five cards", "ach.gen6": "Generation pro", "ach.top10": "Hit a hot track", "ach.title": "Achievements",

      "ent.title": "Entertainment", "ent.loading": "Computing today's moves from real charts…",
      "ent.stat.new": "New entries", "ent.stat.move": "Big moves", "ent.stat.fresh": "New songs",
      "ent.bigMove": "Biggest rises / falls", "ent.bigRule": "No move of ≥15 positions",
      "ent.new": "New entries", "ent.noNew": "No new entries today", "ent.freshTitle": "New song window",
      "ent.noFresh": "No new songs in this window", "ent.rule": "All computed from real charts; unconfirmed schedules are not guessed.",
      "ent.raw": "Raw daily →", "ent.fail": "Data unavailable",

      "space.title": "My space", "space.score": "Score", "space.fav": "Favorites", "space.cards": "Cards", "space.streak": "Streak",
      "space.cardLib": "Card library", "space.favLib": "My favorites", "space.ach": "Achievements",
      "space.favRule": "Tap ☆ in the charts to favorite (saved locally, no login)", "space.toPortal": "Back to home",

      "search.title": "Smart search", "search.placeholder": "Search artists, songs, games, or just ask the agent…",
      "search.noResult": "No entity matching “{q}”", "search.kbFail": "Knowledge base unavailable",
      "search.suggest": "Suggested", "search.recent": "Recent searches", "search.clearRecent": "Clear",

      "agent.title": "K-PULSE Agent", "agent.greet": "Hi, I'm your local agent. I predict what you'll want next from your browsing and favorites.",
      "agent.placeholder": "Tell me what you want, e.g. show 5th-gen girl groups / play song quiz / who's rising",
      "agent.predict": "Predicted for you", "agent.unknown": "I don't understand yet. Try a recommendation below or rephrase.",
      "agent.basedOn": "Based on {n} of your actions", "agent.send": "Send"
    },

    /* ===================== 한국어 ===================== */
    ko: {
      "nav.portal": "홈", "nav.music": "음악", "nav.pedia": "백과",
      "nav.arcade": "게임", "nav.ent": "엔터", "nav.space": "마이",
      "common.loading": "불러오는 중…", "common.loadingArchive": "프로필 불러오는 중…", "common.loadingKb": "지식 베이스 불러오는 중…",
      "common.back": "뒤로", "common.all": "전체", "common.group": "그룹", "common.solo": "솔로",
      "common.search": "검색", "common.days": "일", "common.songs": "곡", "common.members": "멤버",
      "common.online": "온라인", "common.noData": "데이터 없음", "common.none": "없음", "common.peak": "최고 기록",
      "common.official": "공식 페이지", "common.career": "커리어", "common.clear": "로컬 데이터 삭제",
      "common.confirmClear": "즐겨찾기, 카드, 점수, 업적을 삭제할까요? 이 기기에만 적용됩니다.",
      "common.cleared": "삭제됨", "common.removed": "제거됨", "common.agent": "에이전트", "common.language": "언어",

      "portal.kicker": "K-PULSE UNIVERSE",
      "portal.title1": "단순한 일간 리포트가 아닙니다", "portal.title2": "하나의 KPOP 유니버스",
      "portal.sub": "일간 리포트는 데이터 기반이 됩니다. 음악, 백과, 게임, 엔터와 나만의 공간이 하나의 실제 데이터를 공유합니다. 로그인 없이 모든 것이 이 기기에 저장됩니다.",
      "portal.stat.entities": "엔티티", "portal.stat.bio": "프로필", "portal.stat.alias": "별칭",
      "portal.stat.songs": "기록 있음", "portal.stat.gen": "세대 표기",
      "portal.pulse": "오늘의 펄스", "portal.toBoard": "원본 일간 보드 열기 (아카이브 · 상태) →",
      "portal.offline": "일간 데이터를 사용할 수 없음", "portal.offlineSub": "지식 베이스, 백과, 게임은 계속 사용 가능",

      "music.tab.chart": "차트", "music.tab.daily": "일간", "music.tab.career": "커리어",
      "music.grouped": "✓ 아티스트별 묶기", "music.ungrouped": "곡별",
      "music.platformFail": "이 플랫폼은 오늘 실패했거나 데이터가 없습니다 (상태에 표시)",
      "music.chartFail": "오늘 이 플랫폼 데이터 없음",
      "music.songHistory": "곡 기록", "music.songsOnChart": "곡 차트 진입",
      "music.dataId": "데이터 ID", "music.chain": "수집 체인", "music.snapshot": "스냅샷", "music.rows": "행 수",
      "music.rule": "범위: 단일 일간, 단일 플랫폼 스냅샷; 플랫폼을 섞지 않습니다.",
      "music.viewRaw": "원본 일간 보기 →",
      "music.daily.snapshot": "스냅샷", "music.daily.platforms": "데이터 있는 플랫폼",
      "music.daily.new": "신규 진입", "music.daily.up": "큰 상승 (하루 ≥10위)", "music.daily.out": "차트 이탈",
      "music.daily.rule": "범위: 정규화된 곡 + 아티스트 키로 인접 일 비교; ",
      "music.daily.onlyToday": "이전 스냅샷 없음, 오늘만 표시", "music.daily.base": "기준",
      "music.daily.raw": "원본 일간 →",
      "career.search": "아티스트 커리어 검색…", "career.noSongs": "차트 기록 없음", "career.archive": "프로필",
      "career.totalDays": "차트 총 일수", "career.peakOn": "최고", "career.daysOn": "일",
      "career.rule": "지식 베이스의 일간 최고 순위 (높을수록 좋음). 기간: ",

      "pedia.tab.list": "프로필", "pedia.tab.graph": "소속사", "pedia.tab.gen": "세대",
      "pedia.search": "그룹 / 아티스트 / 별칭 검색…",
      "pedia.f.songs": "기록 있음", "pedia.f.bio": "소개 있음",
      "pedia.count": "총 {n}개 엔티티, {m}개 표시", "pedia.noMatch": "일치하는 엔티티 없음",
      "pedia.pending": "프로필 보완 예정", "pedia.notFound": "엔티티를 찾을 수 없음", "pedia.notFoundSub": "색인된 적이 없거나 이름이 바뀌었을 수 있습니다",
      "pedia.loadFail": "지식 베이스 로드 실패", "pedia.loadFailSub": "연결을 확인 후 다시 시도",
      "pedia.bio": "소개", "pedia.timeline": "타임라인", "pedia.albums": "음반", "pedia.chart": "차트 기록",
      "pedia.alias": "별칭", "pedia.back": "‹ 백과로", "pedia.memberHistory": "이력",
      "pedia.source": "출처", "pedia.rule": "수집된 공개 필드만 표시하며 확인할 수 없는 내용은 추측하지 않습니다.",
      "pedia.graphTitle": "소속사–아티스트 그래프", "pedia.graphTop": "소속사 규모 Top 10",
      "pedia.graphRule": "소속사 필드로 집계하며 소속사가 있는 엔티티만 표시합니다.",
      "pedia.genTitle": "세대 분포 (실제 표기)", "pedia.genRule1": "표기된 {n}개 엔티티만 집계; 미표기는 추측하지 않습니다.",
      "pedia.genRule2": "세대 경계는 generation_rules.json에 있으며 팬덤 합의에 따라 진화합니다.",

      "arcade.guess": "노래 퀴즈", "arcade.rank": "순위 퀴즈", "arcade.gen": "세대 퀴즈", "arcade.cards": "아티스트 카드",
      "arcade.guessP": "아티스트를 보고 차트에 오른 곡 찾기", "arcade.rankP": "실제 최고 순위 구간 맞히기",
      "arcade.genP": "이 그룹이 몇 세대인지 판단", "arcade.cardsP": "실제 최고 순위로 희귀 카드 뽑기",
      "arcade.score": "점수", "arcade.plays": "플레이", "arcade.cardsN": "카드", "arcade.streak": "연속",
      "arcade.artist": "아티스트", "arcade.whichSong": "차트에 오른 곡은?",
      "arcade.bestOn": "{p}에서의 최고 기록은?", "arcade.next": "다음", "arcade.again": "다시 뽑기",
      "arcade.correct": "정답 · +{n}", "arcade.wrong": "오답, 정답: {t}",
      "arcade.wrongRank": "오답 (실제 #{r})", "arcade.correctRank": "정답 · +{n} (실제 #{r})",
      "arcade.wrongGen": "아니요, {g}", "arcade.pool": "문제가 부족합니다", "arcade.genPool": "세대 데이터 부족",
      "arcade.rar.legend": "전설", "arcade.rar.epic": "서사", "arcade.rar.rare": "희귀", "arcade.rar.common": "일반",
      "arcade.newCard": "새 카드", "arcade.dupCard": "중복 카드", "arcade.rarRule": "희귀도는 실제 최고 순위로 정해집니다",
      "arcade.noCard": "카드가 없습니다, 게임에서 뽑아보세요", "arcade.loading": "지식 베이스로 문제 생성 중…",
      "ach.first": "첫 등장", "ach.p20": "20라운드", "ach.s200": "200점",
      "ach.cards5": "카드 5장", "ach.gen6": "세대 마스터", "ach.top10": "인기 곡 적중", "ach.title": "업적",

      "ent.title": "엔터테인먼트", "ent.loading": "실제 차트로 오늘의 변화 계산 중…",
      "ent.stat.new": "신규 진입", "ent.stat.move": "큰 변화", "ent.stat.fresh": "신곡",
      "ent.bigMove": "가장 큰 상승 / 하락", "ent.bigRule": "15위 이상 변화 없음",
      "ent.new": "신규 진입", "ent.noNew": "오늘 신규 진입 없음", "ent.freshTitle": "신곡 창",
      "ent.noFresh": "이 기간 신곡 없음", "ent.rule": "모두 실제 차트에서 계산되며 확인되지 않은 일정은 추측하지 않습니다.",
      "ent.raw": "원본 일간 →", "ent.fail": "데이터 사용 불가",

      "space.title": "마이 스페이스", "space.score": "점수", "space.fav": "즐겨찾기", "space.cards": "카드", "space.streak": "연속",
      "space.cardLib": "카드 보관함", "space.favLib": "내 즐겨찾기", "space.ach": "업적",
      "space.favRule": "차트에서 ☆를 눌러 즐겨찾기 (로컬 저장, 로그인 없음)", "space.toPortal": "홈으로",

      "search.title": "스마트 검색", "search.placeholder": "아티스트, 곡, 게임을 검색하거나 에이전트에게 물어보세요…",
      "search.noResult": "“{q}”와 일치하는 엔티티 없음", "search.kbFail": "지식 베이스 사용 불가",
      "search.suggest": "추천 검색", "search.recent": "최근 검색", "search.clearRecent": "삭제",

      "agent.title": "K-PULSE 에이전트", "agent.greet": "안녕하세요, 당신의 로컬 에이전트입니다. 브라우징과 즐겨찾기로 다음에 원할 것을 예측합니다.",
      "agent.placeholder": "원하는 것을 말해주세요, 예: 5세대 걸그룹 보여줘 / 노래 퀴즈 / 누가 오르고 있지",
      "agent.predict": "예측", "agent.unknown": "아직 이해하지 못했습니다. 아래 추천을 누르거나 다르게 말해보세요.",
      "agent.basedOn": "당신의 {n}번 행동 기반", "agent.send": "전송"
    }
  };

  var store = {
    get: function (k, d) {
      try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; }
      catch (e) { return d; }
    },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  function detectLang() {
    var saved = store.get("kp_lang", null);
    if (saved && D[saved]) return saved;
    var nav = (navigator.language || "zh").toLowerCase();
    if (nav.indexOf("ko") >= 0) return "ko";
    if (nav.indexOf("en") >= 0) return "en";
    return "zh";
  }

  var current = detectLang();

  function t(key, vars) {
    var s = (D[current] && D[current][key]) || D.zh[key] || key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.replace(new RegExp("\\{" + k + "\\}", "g"), vars[k]);
      });
    }
    return s;
  }

  window.KPU_I18N = {
    t: t,
    lang: function () { return current; },
    langs: LANGS,
    label: function (l) { return LANG_LABEL[l]; },
    set: function (l) {
      if (!D[l]) return;
      current = l;
      store.set("kp_lang", l);
      document.documentElement.setAttribute("lang", l);
    }
  };
})();
