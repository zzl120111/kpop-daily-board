
(function(){
  const CLOG = [{"ver": "13.3.15", "date": "2026-12-13 17:52:53", "items": ["12 小时资料校验：NAVER 人物卡 saved 334 / fields 179，mem_gen 重建 ok 163 / bad 0 / nogroup 2，总 203 人。", "四类核查全清：同团同名重复 0、id 重复 0、本名或外文名缺失 0、外文名混中文 0；空值或异常标记 0。", "勘误：组内「所属组合」写法统一——BTS 组内「防弹少年团」统一为 BTS（5 人）、AKMU 组内「乐童音乐家」统一为 AKMU、GOT7 组内小写与逗号写法统一（got7→GOT7、逗号→顿号）、TOMORROW X TOGETHER 组内大小写统一。", "fix 段 131→139 条，仅经 baike/member_fix.json 写入，未直接改 members.json，未覆盖人工勘误。"], "stage": "正式版", "chk": {"ts": "2026-12-13 21:32:26", "ok": 156, "warn": 1, "fail": 0, "status": "PASS", "warns": ["db:remote 远端缺 2026-12-13，需先同步数据仓库"], "fails": []}}, {"ver": "13.3.14", "date": "2026-12-13 10:21:48", "items": ["勘误：Danielle 的「所属组合」由 NewJeans 更正为 NewJeans（2025 年合约终止，已退出），依据 ADOR 2026-12-08 声明及 Korea Times、CNA、Complex、detikcom 四源交叉。", "多源 AI 线索层第 2 轮：线索累计 6 条（已采纳 3 / 已核无需改 1 / 待确认 2）；新增 NMIXX《Winter Special Album》JYP 官方公告、EXO-KASE 小分队（KAI·世勋，2026-12-01 首张迷你专辑）两条待确认线索。", "仅改 baike/member_fix.json 的 fix 段，members.json 由 mem_gen 重建，未动人工勘误。"], "stage": "正式版", "chk": {"ts": "2026-12-13 17:45:16", "ok": 156, "warn": 1, "fail": 0, "status": "PASS", "warns": ["db:remote 远端缺 2026-12-13，需先同步数据仓库"], "fails": []}}, {"ver": "13.3.13", "date": "2026-12-13 09:28:22", "items": ["新增多源 AI 校验层（health/ai_leads.json + health/ai_leads.py），首轮 4 条线索：已采纳 2、已核无需改 1、待确认不落库 1，均附 ≥2 条独立来源。", "勘误①：i-dle 官方 2025-05-01 由 (G)I-DLE 更名，叶舒华、Minnie 的「所属组合」同步为 i-dle。", "勘误②：NewJeans 官方口径回归 NewJeans，姜谐潾、李惠仁的「所属组合」由 njz 更正为 NewJeans。", "仅改 baike/member_fix.json 的 fix 段（131 条），members.json 由 mem_gen 重建，未动人工勘误。"], "stage": "正式版", "chk": {"ts": "2026-12-13 10:21:06", "ok": 155, "warn": 2, "fail": 0, "status": "PASS", "warns": ["db:remote 远端缺 2026-12-13，需先同步数据仓库", "report:源 上报通道不可达 HTTPError"], "fails": []}}, {"ver": "13.3.12", "date": "2026-12-13 05:48:34", "items": ["资料 12 小时校验：NAVER 人物卡 334 条命中、成员库重建 ok 163 / bad 0 / nogroup 2（203 人）。", "勘误 JANNABI 韩文名「자나비」→「잔나비」（kp/db/artists.json 与 baike/data.json 各 1/2 处），与条目自带 keys 一致。", "成员库四类校验均空：同团同名重复 0、本名缺失 0、外文名混中文 0、空值或异常标记 0。"], "stage": "正式版", "chk": {"ts": "2026-12-13 09:24:54", "ok": 156, "warn": 1, "fail": 0, "status": "PASS", "warns": ["db:remote 远端缺 2026-12-13，需先同步数据仓库"], "fails": []}}, {"ver": "13.3.11", "date": "2026-12-12 23:30:00", "items": ["12-12 日报（数据日 2026-12-12）：五榜一位仍为 AI 项目 머무르《꿈꾸던 어른이 되었나요?》，Apple Music KR/Spotify KR 一位 ILLIT《체포하겠어》；《音乐中心》当日由 ILLIT 以 7935 分夺下第 8 个音放一位。", "在榜组合数 40 组（与前日持平），KPI 卡与七榜总表改用 12-12 收盘快照；Circle 49 周次 머무르 7 部门一位、BESTie 全球 K-pop 榜三连冠。", "新增新闻 14 条（A 档 13 / B 档 1），含 Mark Lee《WINDMILL》初动 518,095、Stray Kids 12-17 回归、NewJeans 两人体制新专、年末舞台两场。", "数据版本 26.12.12(13)，12 平台抓取全成功。"], "stage": "正式版", "chk": {"ts": "2026-12-13 05:42:17", "ok": 156, "warn": 2, "fail": 0, "status": "PASS", "warns": ["db:remote 远端缺 2026-12-13，需先同步数据仓库", "report:open 未结 2 条（已归档 1）：其他/提供上报快捷接口(待处理)、数据缺失/大量数据存在可信度待核(待处理)"], "fails": []}}, {"ver": "13.3.10", "date": "2026-12-12 23:07:17", "items": ["按用户口径调整本名字段：本名只保留外文原文、不做中文翻译——韩国成员仅写谚文（如 정원이、한노아），日本成员写日文假名（いとう みなみ），欧美/外籍成员写拉丁字母原名（Chao Yufan、Martin Jonathan Edwards、Bailey Drew Sok）；中国籍成员 Hanjin 本名「韩振」为原生中文名，保留。", "同步修正 James、Martin 简介中的本名表述，移除中文译名；其余字段（出生日期、职务、国籍）不变。"], "stage": "正式版", "chk": {"ts": "2026-12-12 23:19:08", "ok": 140, "warn": 2, "fail": 0, "status": "PASS", "warns": ["live:质量 Melon 榜单日期 2026-12-13 ≠ 快照 2026-12-12", "report:open 未结 2 条（已归档 1）：其他/提供上报快捷接口(待处理)、数据缺失/大量数据存在可信度待核(待处理)"], "fails": []}}, {"ver": "13.3.9", "date": "2026-12-12 22:55:57", "items": ["成员库大更新：AI 联网核查（QQ音乐/酷狗/抖音百科/豆瓣/猫眼/PLAVE 日本官网/韩联社等多源交叉）补齐 29 名成员本名，覆盖 RESCENE 5 人、KIIIKIII 5 人、TWS 6 人、PLAVE 5 人、CORTIS 3 人、BESTie 3 人、ALLDAY PROJECT 2 人；本名统一「原文（汉字）」格式，中文成员仅写汉字。", "同步补高置信字段：出生日期 26 条（Hamin 仅知月日不录）、队长/主唱/主舞等队内职务 17 条；国籍勘误 4 条——James 中国台湾、Martin 加拿大/韩国双籍、Bailey 美国/韩国（美籍韩裔）、Hanjin 中国（河南新乡）。", "PLAVE 旧备注「无公开真实姓名」更正：官方设定的角色本名（한노아、남예준、채봉구、도은호、류하민）本就公开，备注改为「虚拟团体，本名为官方设定角色本名，非扮演者信息」。", "全部经 `member_fix.json` 正规勘误通道写入，未手改生成文件；mem_gen 重建 203 人 ok=163 bad=0，本名校验零缺失。"], "stage": "正式版", "chk": {"ts": "2026-12-12 22:58:19", "ok": 141, "warn": 1, "fail": 0, "status": "PASS", "warns": ["report:open 未结 2 条（已归档 1）：其他/提供上报快捷接口(待处理)、数据缺失/大量数据存在可信度待核(待处理)"], "fails": []}}, {"ver": "13.3.8", "date": "2026-12-12 21:39:50", "items": ["修深色模式导航条横向白缝：`.navshell` 背景渐变在 46% 处有硬色阶（两段不同颜色在同一位置相接），真机 GPU 合成时该硬边显示为一条横向发丝白线；删除中间硬停止，改为上下两色平滑渐变，视觉浓淡不变。", "上报 rmxkeal8fuevh 归档为已解决；其余两条上报（快捷上报接口、数据可信度）仍待确认。"], "stage": "正式版", "chk": {"ts": "2026-12-12 22:22:10", "ok": 140, "warn": 2, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条（另有 0 条已标注未公开）['Woni@rescene', 'Liv@rescene', 'Minami@rescene']", "report:open 未结 2 条（已归档 1）：其他/提供上报快捷接口(待处理)、数据缺失/大量数据存在可信度待核(待处理)"], "fails": []}}, {"ver": "13.3.7", "date": "2026-12-12 21:02:21", "items": ["修 data 版本号口径：括号内 n 只表示「当天成功抓取批次」，由 kpipe 单独维护；dbadm 资料库发布不再覆写 kp/data/\u003cday>/rev.json（此前两个写入方互相覆盖，导致 n 时而是抓取批次、时而是资料库推送数）。", "kpipe 全平台失败的轮次不再计数；资料库清单新鲜度门槛 NEED 改由 db/datarev.json 单独提供，与页面展示的抓取批次分离。n 仍按既定规则跨日重置。", "17:49 被覆写前的今日历史批次无法从现有文件还原，不做推测；今日 n 从现存值 5 起继续准确累计。"], "stage": "正式版", "chk": {"ts": "2026-12-12 21:27:39", "ok": 140, "warn": 2, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条（另有 0 条已标注未公开）['Woni@rescene', 'Liv@rescene', 'Minami@rescene']", "report:open 未结 3 条（已归档 0）：其他/提供上报快捷接口(待处理)、页面显示异常/深色模式导航条有白缝(待处理)、数据缺失/大量数据存在可信度待核(待处理)"], "fails": []}}, {"ver": "13.3.6", "date": "2026-12-12 17:54:42", "items": ["[数据] 12 小时资料校验：NAVER 人物卡 334 人/179 字段，成员库 203 人重建（同团同本名重复 0、同艺名重复 0、外文名混中文 0、退团者未计入在团）。", "修 MeloMance 정동환 幽灵成员：资料库 membk 里残留旧译名「郑同焕@melomance」，与成员库「郑同桓」并存，成员页会回落到团体页。已按 13.3.4 的汉字口径（鄭同桓）删除旧条目、重建正确条目，并同步 ex/bio 文案；资料库重新加密发布，data 记为 26.12.12(1)。", "疑点留待确认：资料库仍存 Wanna One 11 条与 tuide 7 条（韩文 id）旧条目，均不在成员库中，未擅自删改。"], "stage": "正式版", "chk": {"ts": "2026-12-12 20:21:08", "ok": 140, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条（另有 0 条已标注未公开）['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "13.3.5", "date": "2026-12-12 15:27:32", "items": ["巡检渲染层误判修复：资料库走远端加密包，原来的等待窗口只有约 4 秒，CDN 稍慢就判「成员数 0 / 成员页渲染失败」并整轮 FAIL。改为最多 6 轮 ×9 秒（含 1.2 秒间隔）等 `__wiki.memList()` 有数据，慢加载不再误伤。", "本轮无页面/数据改动，仅检查脚本健壮性。"], "stage": "正式版", "chk": {"ts": "2026-12-12 17:42:46", "ok": 140, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条（另有 0 条已标注未公开）['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "13.3.4", "date": "2026-12-12 05:49:10", "items": ["修「阵容变动」从未上页：模板没有接收位，`__MCHG__` 替换的是不存在的占位符，页面 `db.mchg` 一直为空 —— 现改为随 state 注入，ENHYPEN（李羲承 2026-03-10 退团）与 i-dle（徐穗珍 2021 退团）已正确显示变动块，且退团者不再计入在团成员。", "译名勘误：MeloMance 정동환 汉字统一为「郑同桓」（韩文维基 鄭同桓），修正成员页「郑同焕」与百科文案「郑东焕」两种错误写法；已同步 baike/data.json、db/artists.json 与中文缓存。", "12 小时资料校验：NAVER 人物卡补抓 334 人/178 字段，成员库 203 人重建，同团同本名/同艺名重复 0，外文名混中文 0。", "数据版本不变（26.12.11(125)）。"], "stage": "正式版", "chk": {"ts": "2026-12-12 15:26:25", "ok": 140, "warn": 1, "fail": 1, "status": "FAIL", "warns": ["members:本名 缺 29 条（另有 0 条已标注未公开）['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": ["render 成员数异常 0; 成员页渲染失败"]}}, {"ver": "13.3.3", "date": "2026-12-12 05:23:46", "items": ["巡检掉量判定细化：kworb 类源页（spotify_kr / spotify_global / youtube_rank）当日上榜曲目条数本身浮动（名次带空号），小幅减少改判为「波动」仅记 WARN，不再触发 FAIL；其余平台与大幅减少仍按掉量 FAIL。", "本轮实测：spotify_global 源页当日真实 192 行（名次空号 3/27/39/59/60/77/110/128 与源页一致），非解析丢行，数据不补不插值。", "数据版本不变（26.12.11(125)），不改动任何榜单数据。"], "stage": "正式版", "chk": {"ts": "2026-12-12 05:41:28", "ok": 141, "warn": 1, "fail": 0, "status": "PASS", "warns": ["db:remote 远端缺 2026-12-12，需先同步数据仓库"], "fails": []}}, {"ver": "13.3.2", "date": "2026-12-12 03:23:10", "items": ["[修复] 手机端「+ 添加截图」点击无反应：该入口只有样式没有绑定事件，文件选择框从未被唤起；现在点击/回车都会直接唤起系统相册与文件选择，多选与自动压缩沿用原逻辑。", "[修复] 深色主题下导航滑块选中项文字与底色撞色：滑块已改为近乎透明的薄膜，文字却仍按「白底黑字」渲染，导致选中项近乎看不见；改为亮字加微光，浅色主题继续用紫色字。", "[巡检] 本次两处修复均来自上报通道，由 V 13.3.0(211) 环境提交，已复测；data 版本不变（仅界面修正，不改数据）。"], "stage": "正式版", "chk": {"ts": "2026-12-12 05:23:41", "ok": 141, "warn": 1, "fail": 0, "status": "PASS", "warns": ["db:remote 远端缺 2026-12-12，需先同步数据仓库"], "fails": []}}, {"ver": "13.3.1", "date": "2026-12-12 02:06:18", "items": ["[口径] 非 K-pop 曲目只备注不进榜：新增 `kp/data/non_kpop.json` 登记册（94 首，含印度电影曲、旁遮普语歌曲、宗教歌曲、越南流行曲）与 `nonkpop.py` 统一口径；曲目档案、SQLite 榜单、跨日变化统计全部剔除，页面口径说明与巡检日志同步标注「不计入榜内」。", "[数据] 同步重建曲目档案（843 首，剔除 94 首）与 SQLite（charts 6443→6099，youtube_rank 仅留 K-pop 56 行），data 括号内版本号同步 +1。", "[巡检] 变化核对不再把非 K-pop 条目误报为新进；未登记的新条目仍经人工确认后才登记，不自动剔除、不编造。"], "stage": "正式版", "chk": {"ts": "2026-12-12 03:20:37", "ok": 140, "warn": 3, "fail": 0, "status": "PASS", "warns": ["db:remote 远端缺 2026-12-12，需先同步数据仓库", "report:open 未结 2 条（已归档 13）：页面显示异常/手机端存在无法添加截图(待处理)、页面显示异常/导航条，滑块抵达的位置上的选项字体颜色与深色模式的颜色撞色了(待处理)", "report:new 2 条新上报待处理"], "fails": []}}, {"ver": "13.3.0", "date": "2026-12-12 01:06:00", "items": ["[功能] 上报系统支持附截图：上报面板可加最多 2 张图（浏览器内自动压到 1400px / JPEG 0.72），走后台上报通道的独立附件流上传，正文 JSON 带 `att` 链接，一条上报就能看清是哪个榜、哪一行出了错。", "[巡检] 附件下载留存：每次自检把新上报的截图下到 `health/reports/`，日志 REPORT 行附本地路径；通道抖动时进 `reports_pending.json`，后续每小时补下（ntfy 附件 3 小时过期）。", "[修复] 巡检漏记新上报：原逻辑先写入 seen 再比对，导致新上报永远判定为空，已改为先留存上次集合再比对。", "[修复] 附件上传请求头带中文导致 fetch 报错，改为纯 ASCII 消息头，截图随上报一起送达。"], "stage": "正式版", "chk": {"ts": "2026-12-12 01:20:15", "ok": 139, "warn": 1, "fail": 0, "status": "PASS", "warns": ["db:remote 远端缺 2026-12-12，需先同步数据仓库"], "fails": []}}, {"ver": "13.2.0", "date": "2026-12-12 00:44:00", "items": ["[功能] 每小时健康巡检新增实时取数层：每次自检执行 kpipe 刷新当日全平台快照（平台侧宕机只 WARN 并在抓取状态标红，不插值、不沿用昨日），并校验名次唯一性、首位 #1、空曲名；审计记录写入 health/live_audit.json。", "[口径] 23:10 前日报闸门仍只承认前一天快照，小时级取数用于数据保鲜与核对，不提前改动当日日报；YouTube 逐视频曲线维持 23:10 收盘链路全量抓取。", "[新增] 库量盘点与缺口补齐 `livecheck.py`：每次巡检统计库表/快照/资料库/新闻体量并与上次比对掉量，库表落后源文件即重建，当日缺失平台逐链路补抓，年表为空且有缓存者回填；榜单新进/跃升未被当日新闻覆盖的入队 health/live_news_queue.json。", "[新增] 榜单新鲜度校验：Melon 页面自带榜单日期必须等于快照日，代理缓存返回旧榜会直接报警；新闻核实结论记入 health/news_confirm.json。"], "stage": "正式版", "chk": {"ts": "2026-12-12 01:00:49", "ok": 137, "warn": 2, "fail": 0, "status": "PASS", "warns": ["db:remote 远端缺 2026-12-12，需先同步数据仓库", "report:源 上报通道不可达 HTTPError"], "fails": []}}, {"ver": "13.1.1", "date": "2026-12-11 23:16:41", "items": ["[数据] 12-11 收盘：Melon/Bugs/FLO/VIBE/Circle 国内一位均为 Meomureu《꿈꾸던 어른이 되었나요?》，Apple Music KR 与 Spotify KR 一位为 ILLIT《체포하겠어》；Melon TOP100 在榜署名 63 → 66，新进 JENNIE、HUNTR/X 等，退出 KIMA。", "[勘误] Genie 桌面/移动双链路均 503，抓取状态标红，不沿用昨日数值；当日新闻 13 条（A 档 9、B 档 4），含 NMIXX Billboard 年度百佳、ENHYPEN《FEVER》Spotify 5 亿。"], "stage": "正式版", "chk": {"ts": "2026-12-12 00:17:30", "ok": 120, "warn": 0, "fail": 0, "status": "PASS", "warns": [], "fails": []}}, {"ver": "13.1.0", "date": "2026-12-11 22:31:46", "items": ["[数据] data 26.12.11(123) 资料库更新：v1 全量发布（bio 489 · prof 510 · ex 86 · memx 98 · bk 84 · naver 365 · membk 221 · mchg 3 · songs 2）；密文包 gzip 后加密，体积约为明文 1/4", "[修复] 音乐作品年表空白：138 个艺人的专辑行是 dict 结构，页面按数组取值导致日期/类型/曲名全部渲染为空。全量归一为 [日期, 类型, 曲名, 备注]，共修正 1744 行；`__setLib` 增加旧密文包兼容，缓存里的旧包也不会再出现空行。", "[修复] 31 个此前无作品年表的艺人从已采集的 Melon 专辑缓存回填，年表条目总数 2053 → 2426。"], "stage": "正式版", "chk": {"ts": "2026-12-11 23:10:38", "ok": 118, "warn": 0, "fail": 0, "status": "PASS", "warns": [], "fails": []}}, {"ver": "13.0.0", "date": "2026-12-11 22:02:29", "items": ["[修复] 手机端整页「裸样式」：\u003cstyle> 整块丢失时页面退回无样式 HTML（裸链接、巨大胶囊、滑块挤底）。CSS 另存 `styles.css`，页面加载后检测 `--tx` 变量缺失即按需补挂外部样式，丢失也能自愈。", "[修复] 刷新不落到最新界面：构建产出 `ver.json`，页面启动时比对版本，发现本地页面旧于线上即 `?v=` 强制换页，避开代理与浏览器旧缓存。", "[修复] 提前更新日报：默认快照日改为「当天 23:10 前只取前一天」，看板与日报统一停在 12-10；data 版本日期强制与展示日一致，不再出现 data 26.12.11 挂在 12-10 页面上。"], "stage": "正式版", "chk": {"ts": "2026-12-11 22:21:54", "ok": 118, "warn": 0, "fail": 0, "status": "PASS", "warns": [], "fails": []}}, {"ver": "12.4.5", "date": "2026-12-11 21:44:46", "items": ["[优化] 资料库搜索结果按匹配度排序：完全同名/前缀命中排最前，模糊命中排后，不再只按首字母"], "stage": "正式版"}, {"ver": "12.4.4", "date": "2026-12-11 21:43:26", "items": ["[优化] 资料库包做本地缓存（Cache Storage），二次打开不再等 CDN，直接读本地包", "[优化] 加载态区分「加载中…」与「未就绪 · 重试」，超时阈值放宽到 20 秒，避免慢网误判为失败"], "stage": "正式版"}, {"ver": "12.4.3", "date": "2026-12-11 21:38:40", "items": ["[修复] 资料库在线上打开只剩「0 组」：嵌入页里 raw.githubusercontent 被浏览器拦掉（ERR_FAILED），原来只在本地/直连网络能取到；数据源改以 jsDelivr 为主、raw 降为备用", "[修复] 资料库数据源重建用了启动时的旧快照，晚到的资料库包不会进列表；改为每次重建都读当前包", "[修复] 资料库加载失败时静默停在 0 组；现在显示「加载中…」，12 秒超时后给「资料库未就绪 · 重试」", "[修复] 每次推送数据/台账后自动清 jsDelivr 缓存，避免 CDN 还发几小时前的旧包", "[新增] 资料库搜索框补回「搜索」按钮，回车与按钮都可触发筛选"], "stage": "正式版"}];
  const CHKL = [{"t": "2026-12-13 22:24:51", "n": 276, "s": "PASS", "ok": 156, "w": 1, "f": 0, "note": "远端缺 2026-12-13，需先同步数据仓库"}, {"t": "2026-12-13 21:32:23", "n": 275, "s": "PASS", "ok": 156, "w": 1, "f": 0, "note": "远端缺 2026-12-13，需先同步数据仓库"}, {"t": "2026-12-13 20:19:58", "n": 274, "s": "PASS", "ok": 156, "w": 1, "f": 0, "note": "远端缺 2026-12-13，需先同步数据仓库"}, {"t": "2026-12-13 19:20:49", "n": 273, "s": "PASS", "ok": 156, "w": 1, "f": 0, "note": "远端缺 2026-12-13，需先同步数据仓库"}, {"t": "2026-12-13 18:26:36", "n": 272, "s": "PASS", "ok": 154, "w": 3, "f": 0, "note": "1 平台失败（标红不插值）：genie"}, {"t": "2026-12-13 17:45:13", "n": 271, "s": "PASS", "ok": 156, "w": 1, "f": 0, "note": "远端缺 2026-12-13，需先同步数据仓库"}, {"t": "2026-12-13 17:23:24", "n": 270, "s": "PASS", "ok": 156, "w": 1, "f": 0, "note": "远端缺 2026-12-13，需先同步数据仓库"}, {"t": "2026-12-13 16:20:05", "n": 269, "s": "PASS", "ok": 156, "w": 1, "f": 0, "note": "远端缺 2026-12-13，需先同步数据仓库"}, {"t": "2026-12-13 15:27:15", "n": 268, "s": "PASS", "ok": 156, "w": 1, "f": 0, "note": "远端缺 2026-12-13，需先同步数据仓库"}, {"t": "2026-12-13 14:20:10", "n": 267, "s": "PASS", "ok": 156, "w": 1, "f": 0, "note": "远端缺 2026-12-13，需先同步数据仓库"}, {"t": "2026-12-13 13:19:21", "n": 266, "s": "PASS", "ok": 156, "w": 1, "f": 0, "note": "远端缺 2026-12-13，需先同步数据仓库"}, {"t": "2026-12-13 12:24:59", "n": 265, "s": "PASS", "ok": 154, "w": 3, "f": 0, "note": "1 平台失败（标红不插值）：genie"}, {"t": "2026-12-13 11:19:18", "n": 264, "s": "PASS", "ok": 155, "w": 2, "f": 0, "note": "远端缺 2026-12-13，需先同步数据仓库"}, {"t": "2026-12-13 10:23:46", "n": 263, "s": "PASS", "ok": 155, "w": 2, "f": 0, "note": "远端缺 2026-12-13，需先同步数据仓库"}];
  const box = document.getElementById('clog'), body = document.getElementById('clogBody');
  const TODAY = new Date().toLocaleDateString('sv-SE');
  const stageOf=v=>{
    if(v&&v.stage) return v.stage;
    const n=String((v&&v.ver)||'').split('.').map(x=>parseInt(x,10));
    if(n.length<3||n.some(isNaN)) return '正式版';
    if(n[0]<4||(n[0]===4&&n[1]===0)) return '开发版';
    if(n[0]<7||(n[0]===7&&n[1]<4)) return '前置版';
    if(n[0]<11||(n[0]===11&&n[1]===0)) return '测试版';
    return '正式版';
  };
  const STGC={'开发版':'dev','前置版':'pre','测试版':'beta','正式版':'rel'};
  const md=s=>String(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>');
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function chkHtml(c){
    if(!c) return '';
    const ok = c.status==='PASS';
    const head = ok ? `自检 PASS · ${c.ok} 项通过${c.warn?` · ${c.warn} 提示`:''}`
                    : `自检 FAIL · ${c.fail} 项失败`;
    const rows = (c.warns||[]).map(w=>`<div class="chkrow w"><b>提示</b><i>${esc(w)}</i></div>`).join('')
               + (c.fails||[]).map(w=>`<div class="chkrow f"><b>失败</b><i>${esc(w)}</i></div>`).join('');
    return `<details class="chk"><summary><span class="chkdot ${ok?'':'f'}"></span>${head}<span class="chkcv">明细</span></summary>
      <div class="chkinner"><div class="chkrow"><b>时间</b><i>${esc(c.ts||'')}</i></div>
      <div class="chkrow"><b>结果</b><i>${ok?'全部检查通过':'存在未通过项，已回滚版本计数'}</i></div>${rows}</div></details>`;
  }
  /* 更早版本：历史库直连（主通道 raw，备用 jsDelivr），不占主库体积 */
  const ARCH=['https://raw.githubusercontent.com/zzl120111/kpop-daily-log/main/log.json',
              'https://cdn.jsdelivr.net/gh/zzl120111/kpop-daily-log@main/log.json'];
  let ARC=[], arcing=0;
  async function loadArc(btn){
    if(arcing) return; arcing=1;
    if(btn){ btn.disabled=true; btn.textContent='加载中…'; }
    let data=null;
    for(const u of ARCH){
      try{ const r=await fetch(u+'?t='+Date.now(),{cache:'no-store'}); if(r.ok){ data=await r.json(); break; } }catch(e){}
    }
    arcing=0;
    if(!data||!data.versions){
      if(btn){ btn.disabled=false; btn.textContent='加载失败，点此重试'; }
      return;
    }
    const have=new Set(CLOG.map(v=>v.ver));
    ARC=data.versions.filter(v=>!have.has(v.v)).map(v=>({ver:v.v,date:v.date,time:v.time,items:v.items||[]}));
    if(btn){ btn.textContent=ARC.length?('已加载 '+ARC.length+' 版'):'已是最全'; btn.title='共 '+data.versions.length+' 个版本'; btn.disabled=true; }
    render();
  }
  function render(){
    const all=CLOG.concat(ARC);
    body.innerHTML = all.map((v,i)=>`<div class="cv"><div class="cvt"><b>v${v.ver}</b><span class="vstg ${STGC[stageOf(v)]||'rel'}">${stageOf(v)}</span><i>${v.date}</i>${i===0?'<span class="tag">最新</span>':''}</div>
      <ul>${(v.items||[]).map(x=>`<li>${md(x)}</li>`).join('')}</ul>${chkHtml(v.chk)}</div>`).join('');
    const more=body.querySelector('#clogMore');
  }
  let _lf=null;
  function open(silent){
    try{ render(); }catch(e){ body.innerHTML='<p class="wnote">更新日志读取失败，可稍后重试。</p>'; }
    try{ localStorage.setItem('kpulse.seenVer',(CLOG[0]&&CLOG[0].ver)||''); }catch(e){}
    const nd=document.querySelector('.clink .newdot'); if(nd) nd.remove();
    box.classList.add('on'); box.setAttribute('aria-hidden','false');
    document.documentElement.style.overflow='hidden'; body.scrollTop=0;
    if(silent) return;
    _lf=document.activeElement;
    setTimeout(()=>{const f=box.querySelector('.cok'); if(f)f.focus({preventScroll:true});},80); }
  function close(){ box.classList.remove('on'); box.setAttribute('aria-hidden','true');
    document.documentElement.style.overflow='';
    if(_lf&&_lf.focus){try{_lf.focus({preventScroll:true});}catch(e){}_lf=null;} }
  (function(){
    const box=document.getElementById('clogChk');
    if(!box||!CHKL||!CHKL.length) return;
    const last=CHKL[0];
    box.innerHTML='<details><summary>自检记录 · 最近 '+CHKL.length+' 次 · <b>第 '+last.n+' 次</b>'
      +'<span class="st '+(last.s==='PASS'?'ok':'no')+'">'+last.s+'</span></summary><div class="rows">'
      +CHKL.map(r=>{
        const cls=r.s==='PASS'?'ok':'no';
        return `<div class="chrow"${r.note?' title="'+String(r.note).replace(/"/g,'&quot;')+'"':''}>`
          + `<div class="l1"><b>${r.t}</b><span class="st ${cls}">${r.s}</span><span class="nn">第 ${r.n} 次</span></div>`
          + `<div class="l2">${r.ok} 通过${r.w?' · '+r.w+' 提示':''}${r.f?' · '+r.f+' 失败':''}</div></div>`;
      }).join('')+'</div></details>';
    box.classList.add('show');
  })();
  const _more=document.getElementById('clogMore');
  if(_more) _more.addEventListener('click',()=>loadArc(_more));
  window.openChangelog = open;
  const chk = document.getElementById('clogMute');
  let muted = null;
  try{ muted = localStorage.getItem('kpulse.clog'); }catch(e){}
  if(muted === TODAY && chk) chk.checked = true;
  function remember(){
    try{
      if(chk && chk.checked){ try{ localStorage.setItem('kpulse.clog', TODAY); }catch(e){} }
      else localStorage.removeItem('kpulse.clog');
    }catch(e){}
  }
  /* 有新版本才自动弹一次；同版本不再重复打扰，未读时「更新日志」旁留红点 */
  try{
    const _cur=(CLOG[0]&&CLOG[0].ver)||'';
    const _seen=localStorage.getItem('kpulse.seenVer');
    const _unread=_cur&&_seen!==_cur;
    if(_unread){ const l=document.querySelector('.clink'); if(l) l.insertAdjacentHTML('beforeend','<i class="newdot" aria-label="有新版本"></i>'); }
    if(_unread&&muted!==TODAY&&CLOG.length) setTimeout(()=>{ if(!box.classList.contains('on')) open(true); },900);
  }catch(e){}
  const _close = close;
  close = function(){ remember(); _close(); };
  box.addEventListener('click',e=>{ if(e.target.closest('[data-close]')||e.target.classList.contains('cbg')) close(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&box.classList.contains('on')) close(); });
})();
