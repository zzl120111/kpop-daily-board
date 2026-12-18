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
