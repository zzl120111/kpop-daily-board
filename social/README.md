# K-PULSE Social Intelligence (Stage only)

This is a staging-only social-data layer. It does not alter the encrypted core artist database or the production site.

## Seed import

- `accounts.json` contains 58 K-pop group/solo account candidates with a TikTok handle listed by Handledex.
- Handledex states that listed accounts are checked against an official artist, agency, label, team or organization page; its directory page reports a last-check date of 2026-12-13.
- This is a source-confirmed account handle, not a live follower-count snapshot and not proof of ownership by K-PULSE.
- Records intentionally use temporary `social:<slug>` IDs. Before merging into the canonical artist/member DB, resolve each to the canonical K-PULSE entity ID to avoid duplicate-entity bugs.
- Instagram/X/YouTube handles remain blank until independently verified from official artist or agency links. No social metrics are invented.

## Data model

- `accounts.json`: entity-to-account identity mapping and provenance.
- `metrics.json`: time-series follower, view, like, comment, share and post counts. Each row must include platform, metric, value, observed_at, source_url and collection_method.
- `comments.json`: permitted public comment samples. Remove usernames, profile URLs and personal identifiers. Preserve comment permalink, post/video ID, language, timestamp and engagement counters. Never store private messages.
- `connectors.json`: current connector readiness and limitations.

## API realities (do not bypass platform controls)

### Instagram
Meta's Instagram Graph API is designed around Instagram Professional accounts (Business/Creator) that the app user manages. It can provide media, insights and comment-management capabilities with the required permissions. Advanced Access/App Review and business verification may be required. It is not a general API to enumerate arbitrary celebrity accounts' follower histories or comments. Use official profile links and manual dated observations for accounts not managed by an authorized app user.

### TikTok
TikTok Research API can return public video/account/comment data, but access is limited to approved eligible research projects and is not granted merely by creating a developer account. The Display API is for a user who authorizes access to their own account. Until an eligible Research API project is approved, keep TikTok account identity data and manual snapshots separate from API-collected metrics.

### YouTube
YouTube Data API v3 `commentThreads.list` can retrieve published public comments for configured public videos/channels. Comments can be disabled or unavailable; quota and pagination must be respected. Store only fields needed for aggregate analysis and short, privacy-safe excerpts.

### X
Use official API credentials only; do not scrape logged-in pages or evade rate limits.

## Metric rules

1. Every numeric metric must have `observed_at`, timezone (UTC), `source_url`, platform, entity ID and method.
2. Never sum followers across platforms. Keep each platform separate.
3. A follower count is a point-in-time observation, not a daily gain unless two comparable snapshots exist.
4. Likes/comments/views on different content types are not directly comparable.
5. Do not infer sentiment from a tiny or biased sample. Display sample size, language coverage and confidence.
6. No interpolation for missing dates. Missing API access is shown as unavailable, not zero.
7. Keep comment text private to Stage by default; public dashboards should show aggregate sentiment and short redacted excerpts only.

## Browser imports

The dashboard can import CSV snapshots/comments and export JSON. Browser imports remain in that browser's localStorage until exported; they are not automatically committed to GitHub.

**Metric CSV:** `entity_id,platform,metric,value,observed_at,timezone,source_url,method`

**Comment CSV:** `entity_id,platform,content_id,comment_id,text,language,created_at,likes,replies,source_url`

Do not include account passwords, access tokens, usernames, email addresses or private content.
