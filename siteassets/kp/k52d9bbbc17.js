
(function(){
  const CLOG = [{"ver": "11.5.0", "date": "2026-12-11 15:42:10", "items": ["[数据] data 26.12.11(2) 资料库更新：v1 全量发布（bio 93 · prof 77 · ex 86 · memx 98 · bk 84 · naver 365 · membk 203 · mchg 3）；密文包 gzip 后加密，体积约为明文 1/4", "[数据] 介绍页内容量扩充：132 位成员介绍补入本名、生日、出生地、国籍、公司、队内职务、代表作等事实项", "[数据] 团体简介加厚：以百科导语为主干，补所属公司、出道日、世代与音乐风格，最短简介由 22 字提升到 120 字以上", "[优化] 数据版本改为跟随最近一次数据更新日显示，页面不再出现「数据已更新但日期还停在旧日」的错位", "[数据] data 26.12.11(2) 资料库密文包重新发布，密文体积仍约为明文四分之一", "[校验] 巡检覆盖新文案长度与占位残留，页面体积与溢出保持不变"]}, {"ver": "11.4.0", "date": "2026-12-11 15:33:20", "items": ["[数据] data 26.12.11(1) 资料库更新：v1 全量发布（bio 93 · prof 77 · ex 86 · memx 98 · bk 84 · naver 365 · membk 203 · mchg 3）；密文包 gzip 后加密，体积约为明文 1/4", "[修复] 版本号口径修正：主版本号改为顺序命名，页面抬头与日志统一显示为 V 11.4.0(95)", "[修复] 日期命名只留给数据版本：data yy.mm.dd(n) 单独成项，不再与主版本混排", "[优化] 页脚与日志口径说明同步改写，主版本、数据版本、自检次数三者关系写清楚", "[校验] 自检脚本的版本号校验改为顺序号规则，避免旧日期格式误判"], "chk": {"ts": "2026-12-11 15:34:30", "ok": 91, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "11.3.1", "date": "2026-12-11 15:28:12", "items": ["[修复] 日志时间统一到年月日时分秒：版本块标题与「自检记录」都带完整时间，不再只有日期或分钟", "[优化] 页面抬头与日志头同步显示完整时间，版本块时间与自检记录口径一致", "[校验] 历史版本块时间回填到秒，时间口径与构建记录一致"], "chk": {"ts": "2026-12-11 15:28:54", "ok": 91, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "11.3.0", "date": "2026-12-11 15:22:00", "items": ["[新增] 更新日志弹层新增「自检记录」：逐次列出时间、第几次、结果与通过/提示/失败数，每小时自检都有记录可查", "[优化] 每次自检自动落盘一条记录，保留最近 240 次，页面展示最近 14 次", "[数据] 补录今日已有自检记录，第 88 次与前序记录全部可追溯"], "chk": {"ts": "2026-12-11 15:24:55", "ok": 91, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "11.2.0", "date": "2026-12-11 15:16:00", "items": ["[新增] 更新日志新增「加载更早版本」：按需直接调用历史库并追加更早记录，主库不再内联全部历史", "[优化] 历史库提供结构化清单，页面与其他入口都可直接读取，不必翻长文", "[校验] 对外日志全量审查：去掉文件名、程序名、参数名与内部凭据，只保留用户看得见的变化"], "chk": {"ts": "2026-12-11 15:21:13", "ok": 91, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "11.1.1", "date": "2026-12-11 15:14:00", "items": ["[数据] 更新日志历史改存独立历史库：页面只保留最近 20 余个版本，更早记录一字不删迁入历史库", "[优化] 更新日志弹层底部新增「历史库」入口，可直接查看并调用更早版本", "[校验] 主库日志体积由 34 KB 降到约 12 KB，页面内联负担同步下降"]}, {"ver": "11.1.0", "date": "2026-12-11 15:12:00", "items": ["[新增] 正式版发布：版本状态由测试版升为正式版，功能与数据结构冻结，此后只做修复与数据更新", "[优化] 数据加载加超时与自动重试，主通道不可用时自动切换备用镜像，弱网下不再长时间空转", "[优化] 已解密的数据在同一次访问内复用，来回翻看榜单与艺人页不再重复请求", "[修复] 资料库加载失败自动重试三次，仍不可用会明确提示并可点击重试，不再显示「0 组」", "[修复] 播放走势图在数据缺失或异常值时不再整块报错，缺失段直接留白", "[校验] 390px 与 1440px 双宽度复核，导航条、上报面板与回信状态栏均无溢出"]}, {"ver": "11.0.0", "date": "2026-12-11 15:06:08", "items": ["[新增] 问题上报新增回信功能：维护台可对每条上报回信，状态分已解决、无充分数据、未解决、待处理四类", "[新增] 上报面板新增「回信状态」状态栏，按状态统计条数，每条记录显示状态徽章与回信正文", "[数据] 四条历史上报已回信归档：A2O LITE 成员页、验证通道、空包测试、数据库增删查改自测", "[优化] 自检按回信状态归档：已解决与无充分数据不再每轮重复告警，只追未解决与待处理", "[修复] 回信状态因缓存延迟不同步，改为每次读取取最新版本", "[校验] 历史四条上报全部回信归档，390px 与 1440px 双宽度无横向溢出"], "chk": {"ts": "2026-12-11 15:06:19", "ok": 91, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "10.0.0", "date": "2026-12-11 15:00:18", "items": ["[新增] 每小时自检新增上报层：汇总新上报的类别、对象与说明，通道不可达只记提醒、不拦版本", "[优化] 巡检口径同步：能当场修的（成员页、译名、曲名归一、榜单跳转）当轮修复并升版，需外部数据或人工确认的只说明缺口", "[数据] 处理首条上报：A2O LITE 成员详细页缺失，成员索引并入百科成员名单，成员数 204 → 232"], "chk": {"ts": "2026-12-11 15:00:27", "ok": 89, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "9.0.0", "date": "2026-12-11 14:50:23", "items": ["[优化] 加密包再加一层压缩，资料库 339 KB → 92 KB，单日数据包同步缩小约三分之一，旧包仍可读", "[优化] 日报归档拆成「数据页 + 共享样式」，单日快照 567 KB → 55 KB，21 天归档约 2.3 MB，无引用的旧资源自动清理", "[优化] 日报保留期 10 → 21 天，历史数据保留 14 → 30 天，容量上限 300 → 512 MB", "[数据] 资料库每次更新自动写一条数据版本记录，页面更新日志同步可见", "[优化] 解密与解压合并为一处实现，页面与脚本共用同一套口径"], "chk": {"ts": "2026-12-11 14:53:30", "ok": 88, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "8.0.0", "date": "2026-12-11 13:27:37", "items": ["[数据] data 26.12.10(1) 资料库首次全量发布：艺人档案、成员档案、NAVER 资料、阵容变动等八类数据入库", "[优化] 介绍页数据改为按需解密加载，首屏体积由 901 KB 降至 576 KB，资料库支持增删查改", "[修复] 资料库加载后弹层与搜索仍为空，改为解密完成即重建索引并同步刷新", "[校验] 巡检占位符规则同步：改为核对资料库注入锚点，旧的三类注入键随数据外迁下线", "[修复] 更新日志注入加固：长文本截断并转义特殊字符，避免旧巡检明细撑破页面导致整页失效", "[优化] 每日数据整体加密存放，仓库内不再保留明文，页面侧完成解密与校验", "[数据] 原始数据迁到独立仓库，日报仓库只留页面快照，两边容量互不占用，缺当日数据时自动补拉", "[数据] 数据不再随日报删除：日报滚动保留 21 天，数据长期保存并可被多天重复调用，超限时按最久未调用淘汰，淘汰前先压成冷备", "[数据] 新增「阵容变动」块：成员进出按公开报道登记并标注在团期间与原因，本轮补入 ENHYPEN Heeseung 等三人，筛掉两条网传退团说法", "[修复] 修复打开只剩背景：入场动画不再把内容设为透明，异常时自动展开兜底", "[优化] 更新日志只在新版本首次访问时弹一次，未读留红点，弹窗收敛到视口内，点背景或 ESC 可关闭", "[修复] 同曲跨写法归一：韩文与英文写法、带 feat/remix 等署名的同一首歌不再拆成两行，显示名按完整度择优", "[新增] 生涯年表、音乐作品年表可折叠，荣誉独立成块并按机构与奖项两列排布", "[优化] 年表、荣誉与退团说明字色加深，浅色模式下不再发灰", "[新增] 页面新增版本与数据双版本号：页面版本带自检次数，数据版本带当日抓取次数", "[数据] 成员名单补录已退团成员，标注退团年份与原因，不计入现役人数", "[优化] 艺人页目录条改为居中玻璃胶囊，与主导航同一套玻璃语言", "[优化] 分块独立入场动画，尊重系统「减少动态效果」设置", "[修复] Genie 榜单名改为「实时榜」，不再标注不存在的 TOP200 实时表"], "chk": {"ts": "2026-12-11 14:49:57", "ok": 87, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "7.4.0", "date": "2026-12-11 21:16:17", "items": ["[新增] 导航条改为液态玻璃：下方内容按比例放大、边沿向内折射，取代只染色不放大", "[优化] 导航不再出现单独的白条或黑条，滑块只留薄膜与高光，靠折射而非填色", "[优化] 不透明度滑杆重新分级：0% 纯折射、50% 雾化玻璃、100% 近乎实心", "[优化] 分块交互加强：卡片随指针轻微倾斜、榜单行高光跟随、标题下划线入场生长", "[修复] 分榜明细按各榜真实收录显示，只有 50 位的榜单不再出现 TOP100 / TOP200", "[修复] 一位速览跳转改为榜单硬映射，不再落到不存在的档位"], "chk": {"ts": "2026-12-11 13:16:45", "ok": 77, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "7.3.0", "date": "2026-12-11 20:41:12", "items": ["[修复] LOGO 去掉 K 与 PULSE 之间的圆点记号，深浅模式都不再出现", "[优化] 导航条去掉背景模糊，内容可直接从导航下方穿过，滑杆只控染色深浅", "[修复] 图表全量体检：按容器宽度渲染，端值标签与提示框夹在绘图区内，超出统一裁切", "[修复] 图表文字色随主题切换，浅色下图轴与峰值不再浅粉不可读", "[优化] 每日总播放量面积基线改为数据下沿，不再糊成一整块", "[新增] 今日时间轴新增类型筛选（全部、回归、纪录、发歌、榜单、发行、预告）", "[新增] 数据洞察条形可点击联动，平台条跳榜单、艺人条开艺人页"], "chk": {"ts": "2026-12-11 12:43:56", "ok": 77, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "7.2.1", "date": "2026-12-11 13:24:30", "items": ["[修复] 窄屏图表不再溢出：线图画布按屏宽重算，右侧数值内收，弹窗禁止横向滚动条", "[修复] 悬浮提示框限宽换行，6 支曲线时不再横向铺满、挡住整张图", "[优化] 背景四模式深浅两套都可辨：极简纯白无光斑、颗粒暖纸带纹理、柔光多色雾、照片实景", "[优化] 同一艺人的双语曲名合并：체포하겠어 = You're Under Arrest、연애의 조건 = Love Options，显示为「韩文 (英文)」", "[修复] 团体成员名单解析修复：分隔符同时支持「、·，/」， 由 4 人恢复为 9 人", "[修复] 分隔点改为竖向渐变细条，深浅色都不再有孤立黑点", "[优化] 导航收起先散焦再淡出，模糊层随之下沉，内容可从原位置穿过"], "chk": {"ts": "2026-12-11 12:24:42", "ok": 77, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "7.2.0", "date": "2026-12-11 13:02:20", "items": ["[优化] 背景四模式在深浅两套主题下都给出明确差异：极简纯白无光斑、颗粒暖纸带纹理、柔光多色雾、照片实景", "[优化] 同一艺人的双语曲名合并：체포하겠어 = You're Under Arrest、연애의 조건 = Love Options等按别名归并", "[修复] 合并后的曲目统一显示「韩文 (英文)」，跨平台位次收敛到同一行，不再出现同一首歌两行", "[修复] 中间的分隔点改为竖向渐变小条，浅色深色都不再出现孤立黑点", "[优化] 导航收起改为先散焦再淡出，模糊层随之下沉，页面内容可从原位置穿过"], "chk": {"ts": "2026-12-11 12:19:41", "ok": 77, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "7.1.2", "date": "2026-12-11 12:36:40", "items": ["[修复] 图表弹窗不再横向溢出： 随容器等比缩放，底部滚动条与右侧压字消失", "[修复] 团体播放占比：来源注从图例列挤出，改为独占整行，不再压住「 8.4%」", "[修复] 七榜位次总表曲目名、表头、占位符全部改深墨，浅色下不再发白", "[数据] 详情页目录条改自动换行，右侧被截断的入口（相关新闻 / 外部平台核验）可直接点击", "[优化] 导航不透明度滑杆重做：0% 通透玻璃、100% 实白并加深投影，深浅两套主题都有可见变化", "[修复] 的 K· 圆点浅色改亮玫红 + 白环，不再像脏点"], "chk": {"ts": "2026-12-11 12:09:24", "ok": 77, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "7.1.1", "date": "2026-12-11 12:04:10", "items": ["[优化] 浅色背景四模式真正可辨：柔光冷紫纱、极简纯白、颗粒暖纸、照片实景，各自独立底色与铺垫层", "[修复] 修复浅色下照片背景被白纱整层盖住、上传后「没反应」的问题，照片层改压在纱罩之上", "[数据] 资料库详情页写死浅字全部改深：基本资料标题、 曲名、外部平台入口、章节序号", "[优化] 的 K· 圆点在浅色下改亮玫红并加柔光圈，去掉看起来像脏点的深红"], "chk": {"ts": "2026-12-11 11:55:17", "ok": 77, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "7.1.0", "date": "2026-12-11 11:46:18", "items": ["[修复] 浅色导航胶囊改实白底：去掉深色投影与半透叠层，激活项改紫字，不再出现黑块压字", "[修复] 修复浅色更新日志历次版本号不可见： 被宽泛的 规则刷成白字，已收窄作用域", "[校验] 上报通道接入可用服务：提交即写入公开只读消息队列，维护端可直接拉取核对（附消息编号）", "[优化] 上报支持断点重提：未联网 / 提交失败的记录保留在本机，逐条「重新提交」或一键「重新提交全部」", "[优化] 提交前必询问是否联网；选取消只存本机，绝不谎称已入库"], "chk": {"ts": "2026-12-11 11:46:33", "ok": 77, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "7.0.0", "date": "2026-12-11 12:16:00", "items": ["[优化] 浅色模式整体重制：纸感冷白底、实白卡片、发丝描边与两层柔影，与深色完全两套视觉", "[优化] 浅色专用墨色阶与品牌深色版，正文与图表标签全部重算对比度", "[优化] 表格、胶囊、矩阵、浮层、对话框在浅色下全部改为白底深字", "[优化] 重做：描边方章 + K 字笔画 + 脉冲点，导航与浏览器标签页图标统一", "[优化] 背景四模式：柔光 / 极简 / 颗粒 / 照片，可在右下角面板即时切换", "[优化] 照片背景支持关注艺人或团体的官方图，自动虚化压暗、仅存本机", "[优化] 移除旧的问题清单与 ⚑ 随手登记", "[新增] 新增问题上报：离线可先记在本机，提交前一定询问是否允许联网", "[校验] 维护台改为待审制：改动先进临时区，自检通过才并入正式数据", "[新增] 新增操作记录：新增、修改、删除、上架、撤销、解锁全部留痕", "[修复] 悬浮调节面板加宽，标签不再折行压住滑杆", "[修复] 更新日志时间全部改回真实构建记录"], "chk": {"ts": "2026-12-11 11:37:28", "ok": 77, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "6.8.1", "date": "2026-12-11 11:06:52", "items": ["[修复] 字体跟随系统更准：韩文改由系统韩文字体承接，不再和中文互相顶字形；等宽小标签补了 Windows 回退字体，10.5px 的小字统一提到 11px，数字改成等宽对齐。", "[修复] 跨榜矩阵表格内缩一圈，彩色格子不再紧贴卡片边缘，圆角处不再露出直角。", "[数据] 资料库维护入口改成凭码进入，比对的是编码摘要而不是明文；解密后的成员库由维护者本地保管。", "[修复] 顶部导航重排：左侧只留栏目链接，右侧日期与版本单独成一块，窄屏时自动收起日期，不再出现链接被切一半、右侧时间戳被截断的情况。", "[优化] 修好吸顶导航：页面往下滚时导航始终贴在顶部，之前一滚动就跟着划走。", "[优化] 字体加粗与字号微调：导航、图表刻度、卡片标题统一加粗一档，浅色下小字也看得清。", "[修复] 综合走势图右端标签不再互相压字：自动估算文字宽度、重叠时按最小间距错开，必要时缩短曲名，六条线同时出现也读得清。", "[修复] 顶部不再露出白色圆角块：导航下方加一层渐变过渡，卡片边缘不会从半透明导航后面透出来。", "[数据] 「今日一位速览」可直接点进榜单：点任意平台卡片会切到对应分榜并滚动到位，点 Circle 卡直达 Circle 周榜；键盘回车同样可用，悬停时右侧出现「查看榜单 →」提示。", "[修复] 浅色模式下卡片右下角的大号名次水印改为淡紫，不再是看不见的白色。"], "chk": {"ts": "2026-12-11 11:06:52", "ok": 77, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "6.8.0", "date": "2026-12-11 10:52:36", "items": ["[校验] 版本号统一标注 Beta：页面顶部、更新日志、页脚都显示为「v6.8.0 Beta（自检次数）」，一眼能看出当前是测试版。", "[新增] 新增氛围背景：四层柔光在页面后方缓慢漂移，叠上一层极细颗粒；深色偏夜色霓虹，浅色偏晨雾，滚动时不会跟着跳动。", "[优化] 右下角调节面板换图标：原来的横杠换成滑杆图标，独立成一个圆形小按钮，点开才展开三行设置。", "[修复] 面板里的数值不再被边缘裁掉，「玻璃动感 100」「不透明度 55%」完整显示。", "[数据] 资料库按钮加了书册图标，与搜索按钮的放大镜、回到顶部的箭头形成一套线条样式。", "[优化] 浅色模式对比度再修一轮：正文辅助文字、彩色标签、核验徽标统一加深，浅色下已没有文字低于可读标准；深色主题的次级文字也同步提亮。"], "chk": {"ts": "2026-12-11 10:52:36", "ok": 76, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "6.7.1", "date": "2026-12-11 10:27:32", "items": ["[数据] 例行人物资料刷新：补齐一批成员的艺名、国籍、出生地、出道日期与代表作品，成员页里的档案字段比上一版更完整。", "[校验] 核对全部成员条目，未发现同一位艺人被拆成两条记录，也未发现外文名里混进中文的情况。"], "chk": {"ts": "2026-12-11 10:27:32", "ok": 76, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "6.7.0", "date": "2026-12-11 05:40:16", "items": ["[修复] 全站 35 个图表补充读屏替代文本：读屏会念出「×× 图表」， 榜与单曲走势直接读作品名，不再是一串无声图形。", "[修复] 装饰性分隔线与图标继续对读屏隐藏，避免念出无意义内容。", "[数据] 键盘与读屏用户现在可以完整走完「看榜单 → 看走势 → 打开详情」的路径。"], "chk": {"ts": "2026-12-11 05:40:16", "ok": 76, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "6.6.2", "date": "2026-12-11 05:09:56", "items": ["[修复] 页面文案去掉实现细节：数据洞察的说明改为「按日汇总后一次成页，切换筛选与日期只在本页完成」，不再出现数据库与脚本名称。", "[数据] 洞察卡片表头「 / 」改为中文「行 / 日」，底部注脚改为「本日快照 · N 行榜单 / …」。", "[数据] 数据异常时提示改为「数据来源暂不可用，已展示当日静态快照」，读者能看懂发生了什么。", "[优化] 手机端「我的关注」空状态提示按设备区分：手机显示「点右下角搜索找人」，桌面才显示快捷键。", "[修复] 「回到顶部」随滚动下沉隐藏，不再压住左侧图表文字。"], "chk": {"ts": "2026-12-11 05:09:56", "ok": 76, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}, {"ver": "6.6.1", "date": "2026-12-11 05:07:55", "items": ["[修复] 成员页「本名」不再留空：有公开来源的照常显示，虚拟偶像标注「虚拟偶像 · 无公开本名」，其余标注「暂无可靠公开来源」。", "[修复] 不编造姓名，也避免读者把空白当成漏填；补到来源后再替换为正式本名。"], "chk": {"ts": "2026-12-11 05:07:55", "ok": 76, "warn": 1, "fail": 0, "status": "PASS", "warns": ["members:本名 缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"], "fails": []}}];
  const CHKL = [{"t": "2026-12-11 15:42:32", "n": 97, "s": "PASS", "ok": 103, "w": 2, "f": 0, "note": "缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"}, {"t": "2026-12-11 15:34:29", "n": 96, "s": "PASS", "ok": 91, "w": 1, "f": 0, "note": "缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"}, {"t": "2026-12-11 15:33:30", "n": 95, "s": "PASS", "ok": 91, "w": 1, "f": 0, "note": "缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"}, {"t": "2026-12-11 15:28:53", "n": 94, "s": "PASS", "ok": 91, "w": 1, "f": 0, "note": "缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"}, {"t": "2026-12-11 15:28:12", "n": 93, "s": "PASS", "ok": 91, "w": 1, "f": 0, "note": "缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"}, {"t": "2026-12-11 15:24:00", "n": 92, "s": "PASS", "ok": 91, "w": 1, "f": 0, "note": "缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"}, {"t": "2026-12-11 15:23:00", "n": 91, "s": "PASS", "ok": 91, "w": 1, "f": 0, "note": "缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"}, {"t": "2026-12-11 15:23:00", "n": 90, "s": "PASS", "ok": 89, "w": 1, "f": 0, "note": "缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"}, {"t": "2026-12-11 15:22:00", "n": 89, "s": "PASS", "ok": 91, "w": 1, "f": 0, "note": "缺 29 条 ['Woni@rescene', 'Liv@rescene', 'Minami@rescene']"}, {"t": "2026-12-11 15:00:00", "n": 88, "s": "PASS", "ok": 91, "w": 1, "f": 0, "note": ""}, {"t": "2026-12-11 14:00:00", "n": 87, "s": "PASS", "ok": 88, "w": 1, "f": 0, "note": ""}, {"t": "2026-12-11 13:00:00", "n": 86, "s": "PASS", "ok": 78, "w": 1, "f": 0, "note": ""}, {"t": "2026-12-11 12:00:00", "n": 85, "s": "PASS", "ok": 77, "w": 1, "f": 0, "note": ""}, {"t": "2026-12-11 11:00:00", "n": 84, "s": "PASS", "ok": 77, "w": 1, "f": 0, "note": ""}];
  const box = document.getElementById('clog'), body = document.getElementById('clogBody');
  const TODAY = new Date().toLocaleDateString('sv-SE');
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
    body.innerHTML = all.map((v,i)=>`<div class="cv"><div class="cvt"><b>v${v.ver}</b><i>${v.date}</i>${i===0?'<span class="tag">最新</span>':(v.ver.startsWith('0.0.')?'<span class="tag pre">前置</span>':'')}</div>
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
