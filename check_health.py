#!/usr/bin/env python3
"""Check the rebuilt intake without misreporting the unrecovered release stages."""
import argparse
from collections import Counter
from datetime import date, datetime, time
import csv
from hashlib import sha256
import json
from pathlib import Path

from kpipe import CONFIG, ROOT, TZ

def validate_stage1(snapshot, config):
    checks = []
    def note(level, label, detail):
        checks.append({"level":level,"check":label,"detail":detail})
    try:
        status=json.loads((snapshot/"status.json").read_text("utf-8"))
        day=status["date"]
        if date.fromisoformat(day).isoformat()!=day or snapshot.name!=day:
            raise ValueError("status date does not match directory")
        if date.fromisoformat(day)>datetime.now(TZ).date() or status["status"]!="ready":
            raise ValueError("future or incomplete snapshot")
        note("ok","日期/快照","日期與快照目錄一致；資料快照不等於正式發布")
    except (OSError,ValueError,KeyError,TypeError) as e:
        note("fail","快照",str(e))
        return checks
    expected={p["id"] for p in config["platforms"]}
    actual=set(status.get("platforms",{}))
    if actual!=expected:
        note("fail","平台註冊","平台與註冊表不一致")
    else:
        note("ok","平台註冊",str(len(actual)))
    if status.get("capture_kind")=="first_party_only":
        digest=status.get("bundle_sha256","")
        if len(digest)!=64 or any(c not in "0123456789abcdef" for c in digest):
            note("fail","官方快照","官方擷取批次缺少指紋")
        elif any(p.get("status")=="available" and p.get("chain")!="first_party"
                 for p in status["platforms"].values()):
            note("fail","官方快照","偵測到非官方來源混入")
        else:
            note("ok","官方快照","沒有使用歸檔或第三方榜填補")
    counts=Counter()
    raw_ids=set()
    expected_csv={}
    for platform in sorted(expected & actual):
        entry=status["platforms"][platform]
        path=snapshot/(platform+".json")
        if entry.get("status")=="failed":
            if path.exists() or entry.get("rows")!=0 or not entry.get("reason"):
                note("fail",platform,"失敗平台有殘留檔案、非零筆數或未標原因")
            else:
                note("warn",platform,entry["reason"])
            continue
        try:
            body=path.read_bytes()
            if sha256(body).hexdigest()!=entry["sha256"]: raise ValueError("SHA-256 mismatch")
            obj=json.loads(body)
            rows=obj["rows"]
            if obj["date"]!=day or obj["platform"]!=platform or len(rows)!=entry["rows"] or not rows:
                raise ValueError("invalid platform/date/count")
            if status.get("capture_kind")=="first_party_only" and (
                obj.get("chain")!="first_party" or obj.get("input")!="first-party:"+status.get("bundle_sha256","") or
                not obj.get("scope") or sorted(r.get("rank") for r in rows)!=list(range(1,len(rows)+1))):
                raise ValueError("official ranks, provenance or chart period changed")
            slots=Counter(row.get("rank") for row in rows)
            reused=sorted(rank for rank,n in slots.items() if type(rank) is int and n>1)
            if reused:
                note("warn",platform+" 位次待核對","來源重用位次："+", ".join(map(str,reused))+"；保留全部各行，不推斷是否並列")
            future_claims=0
            for row in rows:
                identity=row["identity"]
                oid=row["id"]
                if not oid or oid in raw_ids: raise ValueError("duplicate or empty observation id")
                if type(row["rank"]) is not int or row["rank"]<1 or not row["title"].strip():
                    raise ValueError("invalid rank or title")
                if not row["source"] or not row["source_url"].startswith(("https://","http://")):
                    raise ValueError("missing source")
                if identity not in ("resolved","ambiguous","unmapped") or bool(row["artist_id"])!=(identity=="resolved"):
                    raise ValueError("invalid identity state")
                stamp=datetime.fromisoformat(str(row["collected_at"]).replace("Z","+00:00"))
                if stamp.tzinfo is None: raise ValueError("collection timestamp has no timezone")
                if row.get("collected_at_precision")=="declared" and stamp>datetime.now(TZ):
                    future_claims+=1
                counts[identity]+=1
                raw_ids.add(oid)
                expected_csv[oid]=(day,platform,row["rank"])
            if future_claims:
                note("warn",platform+" 採集時間待核對",f"{future_claims} 筆時間晚於巡檢時刻，不得當作已獨立驗證的即時榜單")
            note("ok",platform,f"{len(rows)} 筆原始榜位；{obj['chain']}")
        except (OSError,ValueError,KeyError,TypeError) as e:
            note("fail",platform,str(e))
    if not raw_ids: note("fail","有效榜位","沒有已驗證榜位")
    failed_platforms=sum(x.get("status")=="failed" for x in status["platforms"].values())
    if status.get("fail_count")!=failed_platforms: note("fail","失敗計數","fail_count 不一致")
    expected_names={p+".json" for p in expected if status["platforms"].get(p,{}).get("status")=="available"}
    if {p.name for p in snapshot.glob("*.json") if p.name!="status.json"}!=expected_names:
        note("fail","平台檔案","有未列入清單的 JSON，或缺少已註冊的檔案")
    try:
        hist=snapshot/"history.csv"
        if sha256(hist.read_bytes()).hexdigest()!=status["history_sha256"]:
            raise ValueError("history CSV SHA-256 mismatch")
        with hist.open(encoding="utf-8",newline="") as file:
            rows=list(csv.DictReader(file))
        matched={r["id"]:(r["date"],r["platform"],int(r["rank"])) for r in rows}
        if len(rows)!=len(matched) or matched!=expected_csv: raise ValueError("history rows differ from JSON")
        note("ok","歷史表","CSV 與各榜單 JSON 的日期、識別碼及榜位完全一致")
    except (OSError,ValueError,KeyError,TypeError) as e:
        note("fail","歷史表",str(e))
    if counts["ambiguous"] or counts["unmapped"]:
        note("warn","藝人身份",f"{counts['resolved']} 筆已匹配；{counts['ambiguous']} 筆歧義、{counts['unmapped']} 筆未匹配，保留原始榜位與文字，不自動硬配")
    else:
        note("ok","藝人身份",f"{counts['resolved']} 筆已匹配")
    return checks

def validate_release(root, snapshot):
    pending=["build_page.py","template_glass.html","sync_github.py","health/stage_publish.py",
             "health/counter.txt","health/release-verification.json"]
    missing=[p for p in pending if not (root/p).exists()]
    now=datetime.now(TZ)
    blockers=[]
    if missing: blockers.append("未取得或未完成："+"、".join(missing))
    if snapshot.name==now.date().isoformat() and now.time()<time(23,10):
        blockers.append("尚未到 Asia/Shanghai 當日 23:10 發布閘門")
    blockers.append("本重建只實作第 1 階段；尚未驗證新聞展示日、完整渲染與四環境同版")
    return [{"level":"fail","check":"正式發布","detail":"；".join(blockers)}]

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--snapshot",required=True,type=Path)
    ap.add_argument("--gate",choices=("stage1","release"),default="release")
    args=ap.parse_args()
    issues=validate_stage1(args.snapshot,json.loads(CONFIG.read_text("utf-8")))
    if args.gate=="release":
        issues+=validate_release(ROOT,args.snapshot)
    counts=Counter(r["level"] for r in issues)
    print(json.dumps({"gate":args.gate,**{k:counts[k] for k in ("ok","warn","fail")},"checks":issues},
                     indent=2,ensure_ascii=False))
    return bool(counts["fail"])

if __name__=="__main__":
    raise SystemExit(main())
