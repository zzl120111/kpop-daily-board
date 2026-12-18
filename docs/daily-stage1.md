# 正式日報第 1 階段：公開榜單取數與歸一

這是從現存公開資料重建的取數器，不是遺失原始檔案的復原，也不是已發布的新日報。
舊版頁面參照：`7acb29b409584f8f117d0d944eb90f0ab9e76509`，本階段不改動該頁、
現有首頁、`universe/` 或既有榜單資料。

## 重現雲端驗收

```sh
git clone https://github.com/zzl120111/kpop-daily-data.git ../kpop-daily-data
python3 kpipe.py --date 2026-12-18 --data-root ../kpop-daily-data --out /tmp/kpulse-preview
python3 check_health.py --gate stage1 --snapshot /tmp/kpulse-preview/2026-12-18
python3 -m unittest discover -s tests -p test_daily_intake.py
node --test scripts/v2_identity_regression.cjs
```

不提供 `--data-root` 時，取數器只讀同一份公開 GitHub 資料及其 CDN 備援；CDN 不算獨立信源。
遇到登入、限速或拒絕存取，不改用其他手段繞過。十二個榜單入口定義均在
`data/config/daily-sources.json`。先讀當天已發布原始快照，缺榜再挑該平台月度檔內
當日最新的一個已核實排名批次，禁止跨日填補、跨批次拼榜或捏造排名。

原始曲名、藝人信用、位次、原始追溯連結及原始識別碼皆保留。標題缺失時只用同一穩定
曲目 ID 連到公開目錄的唯一明確記錄。藝人只有唯一可證匹配才連結；
混合信用、同名歧義或無身份證據者保留原樣。作品的現場版／伴奏版基本鍵歸一不改寫榜單所見文字。

輸出到日期子目錄：每平台 JSON、同日 `history.csv` 和 `status.json`；
已有快照不覆寫，無有效榜位就不建空日。這個歷史表是一日明細，不是跨日滾動報告。
目前只接入現存公開採集結果，不宣稱十二個平台都具備直連採集器或每日都會齊全。

## 發布門禁

`VERSION` 是候選版本的唯一來源；未動自檢計數，未更改線上的 `ver.json`。
`check_health.py --gate stage1` 只檢查快照、身份狀態、榜單雜湊與歷史對帳。
預設 `--gate release` 仍會阻斷發布，直到後續階段完成新聞展示日期、構建、渲染及四環境核驗；
當天 23:10（Asia/Shanghai）之前原始快照只作預驗，不得當作正式日報上線。

## 對照原檔，不把資料門禁當作準確性保證

使用獲授權的原始歸檔工作副本執行：

```sh
python tools/audit_archive_coverage.py --raw-root ../archive-checkout \
  --observations ../kpop-daily-data/observations --dates 2026-12-17 2026-12-18
```

命令逐批比較原始名、藝人及位次（含多重列）；缺列、多列或缺原檔均非通過。
比對一致只表示未在轉換過程中遺失資料，不代表平台已核驗或原檔的異常位次合理。
同名或同曲名的不同排名位置不合併成一列；Circle 週榜跨兩日相同是週期重疊，
其他相同快照只標記為重用、待核驗更新日期。不要將日期補齊或從週榜轉成日榜。
