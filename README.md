# K-POP 每日音源与新闻看板 · 归档

打开 Pages 首页即为**今日 + 历史总览**：上方点日期，下方直接切换到那一天的完整看板。

- 首页：`index.html`（今日 + 最近 21 天，点选切换）
- 单日快照：`daily/YYYY-MM-DD.html`（单文件自包含，可单独下载）
- 原始数据：独立仓库 [`kpop-daily-data`](https://github.com/zzl120111/kpop-daily-data) 的 `data/YYYY-MM-DD/`（八榜原始 JSON + 人工核验后的 news.json）
- 数据调用：`https://raw.githubusercontent.com/zzl120111/kpop-daily-data/main/data/YYYY-MM-DD/melon.json` 或 jsDelivr 同路径
- 日报保留：每日 23:10 自动构建，HTML 快照滚动保留最近 21 天
- 数据保留：数据不随日报删除，可被多天日报反复调用；仅当总量超过 512 MB 时按「最久未被调用」淘汰，且至少保留最近 30 天

当前归档 9 天：2026-10-10 ~ 2026-12-15

## V21 视觉层

从 21.0.0 起，站点在原有单文件产物之上叠加一层独立的视觉与交互增强，不改动主样式与数据逻辑。

- 样式：`siteassets/visual/v21.css`；脚本：`siteassets/visual/v21.js`
- 作用域：全部规则锁定在 `html.v21` 下，与主样式无选择器冲突，关掉这个 class 即整体失效
- 注入：`index.html` 与 `daily/*.html` 内的 `<!-- v21-visual -->` 标记块，由注入器维护
- 重新注入（构建后执行，幂等）：`python3 tools/inject-visual-layer.py`
- 卸载：`python3 tools/inject-visual-layer.py --remove`
- 能力：三级材质分级（重玻璃 / 浅玻璃 / 纯色数据面）、首屏今日头条卡、吸顶分区索引条、阅读进度条、数字滚动与行入场、艺人专属强调色条

