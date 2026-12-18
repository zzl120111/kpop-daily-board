# K-POP DAILY · Homepage Artist & Social Intelligence

This dataset is rendered directly inside the Production homepage at `/#homeSocial`. The `social/` directory is the data layer; it is not a separate product or a replacement for the site's encrypted core artist library. The independent Universe and main application modules are outside this change.

## Data model and chunking

- `data/manifest.json`: the index of all chunks, counts, latest collection snapshot and connector readiness.
- `data/entities/`: artist/group identity chunks. Temporary `social:<slug>` IDs are isolated from canonical artist IDs until reconciled.
- `data/accounts/{platform}.json`: one account map per platform. Only mapped records are eligible for API collection; `candidate_handle` remains an unverified suggestion.
- `data/metrics/{platform}/YYYY-MM.json`: append-only monthly metric partitions by platform.
- `data/comments/{platform}.json`: public comments where the platform API permits access; commenter identity is not stored.
- `data/connectors/{platform}.json`: API access requirements and restrictions.
- `collected/YYYY-MM-DD.json`: raw daily collection record; `collected/news-YYYY-MM-DD.json` contains RSS discovery results.
- `data/collection-status.json`: last collection time, per-source readiness, counts and errors.
- `config/fallback-sources.json`: permitted alternative source routes and their limitations.

## Automatic update logic

The Production workflow `.github/workflows/social-collection.yml` runs daily (scheduled UTC time; GitHub may delay scheduled runs) and can also be started manually. It:

1. Loads the manifest, entities, account mappings and collection targets.
2. Calls only APIs for which the corresponding GitHub Actions secret exists.
3. Collects public news leads through Google News RSS as a no-key discovery fallback.
4. Saves the raw daily result, appends metric rows to the correct platform/month chunk and deduplicates observations.
5. Updates manifest counts and collection status, validates references/privacy, then commits only the changed data.
6. Retains old observations when a source fails; failure is recorded, never converted to zero.

The separate `social-validation.yml` workflow only validates data; it does not collect anything.

## Alternative routes when native APIs are unavailable

- **News and activity discovery:** Google News RSS searches all current artist entities. It supplies leads, not verified facts; the linked publisher or official agency source must be checked.
- **YouTube:** YouTube Data API v3 can return public comments for configured videos. API quota applies; comments may be disabled.
- **X:** X API v2 can return configured public account metrics and recent post metrics when `X_BEARER_TOKEN` is configured. API access/usage limits apply.
- **Instagram:** Meta Graph API covers authorized professional accounts and permitted media/comments, not arbitrary celebrity profiles. Eligible researchers may apply for Meta Content Library; otherwise a licensed provider must explicitly document data rights and API terms.
- **TikTok:** Research API access is restricted to eligible approved research projects; Display API is consent-based. A licensed provider may be evaluated only after its coverage, terms and rights are checked.

There is no universal free, compliant endpoint for arbitrary Instagram/TikTok follower histories. A paid candidate is PandorLabs' public social data API, whose docs list Instagram and TikTok profile/post endpoints and a USD 10 minimum top-up; ordinary requests are listed at about 3 credits. However, its terms say redistribution requires an appropriate license. Because this dashboard is public, this provider is documented but deliberately NOT enabled until its data provenance, platform compatibility and public-display/redistribution rights are confirmed in writing. The project will not use private web endpoints, login scraping, CAPTCHA bypass, or undocumented APIs. If a metric has no permitted source, it stays unavailable.

## Visualization rules

- Followers/subscribers: independent platform series, never summed across platforms.
- Video views/likes/comments/shares: separate content-level or account-level measures; do not mix unlike content types.
- Rankings: rank curves, with the direction clearly labeled.
- News: chronological feed with publisher and original URL.
- Account verification, generation coverage and connector readiness: status bars/tables.
- A trend line requires at least two dated observations for the same entity, platform and metric. No interpolation or cross-platform joins.

## Required GitHub Actions secrets

- `YOUTUBE_API_KEY`: public video comment collection.
- `X_BEARER_TOKEN`: X public profile/post metrics.
- `META_ACCESS_TOKEN`, `META_IG_USER_ID`, `META_IG_ENTITY_ID`: one authorized Instagram professional account.
- `TIKTOK_RESEARCH_TOKEN`: only after Research API approval.

Missing secrets cause the corresponding source to be marked unavailable; they do not block the other sources.


## Third-party provider review

- PandorLabs docs: https://www.pandorlabs.com/docs/social
- Terms (last updated 2026-11-16): https://www.pandorlabs.com/terms-and-conditions
- The provider documents public Instagram profile lookups at `/v1/instagram/profile` and TikTok profile lookups at `/v1/tiktok/profile`; ordinary calls are listed at about 3 credits and minimum top-up at USD 10.
- Do not add `PANDORLABS_KEY` or turn on collection until written public redistribution permission is obtained. This is a possible route, not a currently active feed.
