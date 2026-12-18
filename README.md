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
