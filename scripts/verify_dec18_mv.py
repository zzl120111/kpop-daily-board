"""Guard dated MV count, reporting boundaries, and historical isolation."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
a=json.loads((ROOT/"daily/2026-12-18-mv-window.json").read_text())
assert len(a["rows"])==50 and a["official_youtube_chart"] is False
assert a["period_start"]=="2026-12-17T06:00:00+09:00" and a["period_end"]=="2026-12-18T06:00:00+09:00"
assert len({x["video"] for x in a["rows"]})==50
for f in (ROOT/"daily/2026-12-18.html", ROOT/"index.html"):
    page=f.read_text()
    if 'data-report-date="2026-12-18"' not in page and f.name=="index.html":
        assert 'data-mv-window-end="2026-12-18"' not in page
        continue
    assert 'data-mv-window-end="2026-12-18"' in page
    assert 'data-mv-date="2026-12-18"' in page
    assert '2026-12-18 00:00 → 2026-12-19 00:00 KST' in page
    assert 'KPOP MV 播放 TOP 15' not in page
    for row in a["rows"]:
        assert f'watch?v={row["video"]}"' in page and format(row["views"],",") in page
assert 'data-mv-window-end="2026-12-18"' not in (ROOT/"daily/2026-12-17.html").read_text()
