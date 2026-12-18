# K-POP 每日音源与新闻看板 · 归档

打开 Pages 首页即为**今日 + 历史总览**：上方点日期，下方直接切换到那一天的完整看板。

- 首页：`index.html`（今日 + 最近 21 天，点选切换）
- 单日快照：`daily/YYYY-MM-DD.html`（单文件自包含，可单独下载）
- 原始数据：独立仓库 [`kpop-daily-data`](https://github.com/zzl120111/kpop-daily-data) 的 `data/YYYY-MM-DD/`（八榜原始 JSON + 人工核验后的 news.json）
- 数据调用：`https://raw.githubusercontent.com/zzl120111/kpop-daily-data/main/data/YYYY-MM-DD/melon.json` 或 jsDelivr 同路径
- 日报保留：每日 23:10 自动构建，HTML 快照滚动保留最近 21 天
- 数据保留：数据不随日报删除，可被多天日报反复调用；仅当总量超过 512 MB 时按「最久未被调用」淘汰，且至少保留最近 30 天

当前归档 11 天：2026-10-10 ~ 2026-12-17

## 浏览器工具

- [JSON 数据体检工具](./tools/data-audit.html)：在浏览器本地检查 JSON 格式、空数据、重复 ID/URL 和常见字段覆盖；文件不会上传。

## 每日巡检

- GitHub Actions 工作流：`.github/workflows/nightly-kpulse-audit.yml`
- 计划触发：每天新加坡时间 23:30（UTC 15:30；晚于文档约定的 23:10 日报构建时间，GitHub Actions 实际启动可能延迟）
- 检查内容：当日日报快照、加密数据仓库清单、最新 .enc 对象的 KPD1 文件头与字节数、加密元数据、Pages 首页可访问性、未关闭的用户上报 Issue。
- 巡检报告：每次运行生成 Markdown 摘要并保存为 30 天的 Actions Artifact。
- 用户反馈：巡检直接读取 `kpop-daily-data/reports/index.json` 的六状态上报索引（pending / accepted / resolved / closed / rejected / exempt）；不会依赖 GitHub Issues，也不会自动修改或关闭上报。

**限制：** 当前网站仓库尚未包含可运行的音源平台采集器与 HTML 日报生成器。本工作流负责巡检与反馈汇总，不会伪造或复制旧数据生成新日报。要自动更新榜单内容，必须先补齐可运行的数据采集和日报构建程序。
