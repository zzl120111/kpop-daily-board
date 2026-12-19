# AI-assisted editorial and search workflow

The public board remains a static site. Translating source passages, drafting language-specific wording, identifying candidate aliases, and drafting bounded query-intent patterns happen in the editorial workflow. Search evaluates the published, checked results locally; there is no inference endpoint and no query logging.

## Publishing
- Give the model the original source passage and canonical IDs in a limited bundle. Ask for each locale independently; do not derive Korean, English, Taiwan, Hong Kong, or Macao copy by translating the Simplified Chinese page.
- Preserve dates, counts, IDs, agency and member claims, and credited titles across all locales. Keep links to the underlying evidence. Publish a paraphrased summary when full copying is not appropriate.
- Keep official names, verified aliases, regional credits and fan nicknames separate. Accept proposed aliases only after checking source and identity. Near matches are retrieval suggestions, never grounds for merging records.
- Tests should check exact cross-language aliases, names shared by different people, title variants and original platform credits, Korean input composition, and mobile interaction. A nonmatching suggestion must never open an artist on the first Return key.

## Example queries
- `成員：张员瑛`, `member: 장원영` and `member: JANGWONYOUNG` target the same verified member ID.
- `who is BTS`, `방탄소년단 프로필` and `防彈少年團的團體資料` target artist results.
- `song: A2O LITE NEON` searches verified title and artist fields; `company: BIGNIT` opens the local company directory with that query.
- `ㅂㅌㅅ` may suggest BTS. `小符` is a fan alias for ENHYPEN, not an official display name.

### Long-form artist prose

Translate the exact original source separately for each locale. Preserve confirmed stage names, release titles, dates, and source links. Prefer an artist or rights holder’s published localized spelling; show any AI-only rendering as a reference translation, not an official credit or fan alias. Untranslated prose stays collapsed behind a localized original-text control when the reader selects another language. No machine fallback may silently replace or mix the paragraph.
