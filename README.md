# K-POP DAILY · Website

## Current architecture
- `index.html` is the existing production entry and is preserved during migration.
- `v2/` is the independent Next rebuild entry. It is not published over production until validation and migration are complete.
- `v2/assets/app.js` reads the data manifest and generation policy, supports local browser decryption of the artist database, and never persists the passphrase.
- Unavailable song/chart/social/news data is explicitly marked as not connected; no fabricated metrics are displayed.

## Preview
Open `v2/index.html` on GitHub Pages after the branch is deployed, or serve the repository root locally and visit `/v2/`.

## Data contracts
The data source and generation policy are owned by `kpop-daily-data`. The website must not maintain its own generation date boundaries or silently merge entities. All views should expose source, observation date, collection time, confidence and missing-data status.

## Migration policy
Keep the old production page and encrypted formats available until the new UI, data migration, mobile layout, and rollback have passed checks. Promote the exact validated commit; do not independently copy code between Stage and production.

## Time-series charts
The Next chart view reads `kpop-daily-data/observations/index.json` and loads normalized observation partitions. Rank, stream and view metrics are charted separately by platform and entity. No data points are shown until actual observations are ingested.

### 正式首页更新日志

每次发布用户可见的改动（含同一天的补丁），在正式首页 `index.html` 同步更新
`#clog` 的 `data-release`（不重复的发布标识）及 `#clogReleaseNotes` 的简体中文标题、日期和改动列表。
不要复用旧标识或更改历史日报的数据版本。新发布首次打开自动提示，之后可从页脚重新打开。
本地验证：`python scripts/home_changelog_smoke.py`（需要 Playwright Chromium）。

### 正式 Pages 版本与数据

`VERSION` 是站点版本的单一来源。发布用户可见改动时按改动规模升位，更新
`release-inputs.json` 的简体日志、来源和保留的日报快照，并运行 `python check_health.py`。
检查失败不会增加 `health/counter.txt`；全部通过后才生成 `ver.json`、首页和当前日报页的正式站戳记、
更新日志和自检记录。历史原刊版本保持不变。发布后核对正式站与独立日志库的版本一致。
数据仓独立发布公开艺人资料库清单；更新资料库时同步清单、锁定的源提交和页面显示，
不要借资料库更新把日报日期或原有数据归档号改成当天。
