#!/usr/bin/env python3
"""Compare public daily rank rows with a trusted, read-only checkout of original archives."""
import argparse
from collections import Counter, defaultdict
from datetime import date
import hashlib
import json
from pathlib import Path

FILES = {
    "melon":"melon", "genie":"genie", "bugs":"bugs", "flo":"flo", "vibe":"vibe",
    "apple_kr":"apple_music_kr", "spotify_kr":"spotify_kr", "spotify_global":"spotify_global",
    "circle_kr":"circle_chart", "circle_global":"circle_global", "youtube_rank":"youtube_asia",
}
WEEKLY = {"circle_chart","circle_global"}

def raw_key(row):
    rank=row.get("rank")
    title=str(row.get("title") or "").strip()
    artist=str(row.get("artist") or "").strip()
    return (rank,title,artist) if type(rank) is int and rank>0 and title else None

def obs_key(row):
    label=str(row.get("entity_name") or "")
    title,artist=label.rsplit(" — ",1) if " — " in label else (label,"")
    return raw_key({"rank":row.get("value"),"title":title,"artist":artist})

def counter_delta(left,right):
    return sum((left-right).values())

def compare(raw_root, obs_root, days):
    result=[]
    previous={}
    for day in days:
        p=obs_root/"archive"/f"{day}.jsonl"
        snapshot=[json.loads(line) for line in p.read_text("utf-8").splitlines() if line.strip()]
        by_platform=defaultdict(list)
        for o in snapshot:
            if o.get("metric")=="rank" and o.get("event_date")==day:
                by_platform[o["platform_id"]].append(obs_key(o))
        for stem,platform in FILES.items():
            f=raw_root/"data"/day/(stem+".json")
            if not f.is_file():
                result.append({"date":day,"platform":platform,"status":"raw_unavailable"})
                continue
            payload=f.read_bytes()
            digest=hashlib.sha256(payload).hexdigest()
            original=json.loads(payload)
            raw=[raw_key(r) for r in original.get("rows",[])]
            p_rows=by_platform.get(platform,[])
            # Verify exact ranked rows, not just title/artist groups or sorted ranks.
            expected=Counter(r for r in raw if r is not None)
            actual=Counter(r for r in p_rows if r is not None)
            ranks=Counter(r[0] for r in raw if r is not None)
            missing=counter_delta(expected,actual)
            extra=counter_delta(actual,expected)
            same_as=previous.get(platform)
            status="mismatch" if missing or extra or None in raw or None in p_rows else "matches_archive"
            result.append({"date":day,"platform":platform,"period":"weekly" if platform in WEEKLY else "not_confirmed",
                "status":status,"raw_rows":len(raw),"published_rows":len(p_rows),
                "missing":missing,"extra":extra,"raw_invalid":raw.count(None),"published_invalid":p_rows.count(None),
                "missing_rank_slots":sorted({row[0] for row in expected-actual}),
                "repeated_rank_slots":sorted(rank for rank,count in ranks.items() if count>1),
                "unlisted_rank_slots":sorted(set(range(1,len(raw)+1))-set(ranks)),
                "same_raw_file_as":same_as[0] if same_as and same_as[1]==digest else None})
            previous[platform]=(day,digest)
    return result

if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--raw-root",type=Path,required=True)
    p.add_argument("--observations",type=Path,required=True)
    p.add_argument("--dates",nargs="+",type=date.fromisoformat,required=True)
    args=p.parse_args()
    report=compare(args.raw_root,args.observations,sorted({d.isoformat() for d in args.dates}))
    print(json.dumps(report,ensure_ascii=False,indent=2))
    raise SystemExit(1 if any(r["status"]!="matches_archive" for r in report) else 0)
