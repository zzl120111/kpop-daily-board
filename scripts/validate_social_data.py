#!/usr/bin/env python3
"""Validate Stage social registry and prevent fabricated metric rows."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]/"social"
def load(name):
    return json.loads((ROOT/name).read_text(encoding="utf-8"))
def main():
    accounts=load("accounts.json")
    metrics=load("metrics.json")
    comments=load("comments.json")
    connectors=load("connectors.json")
    assert accounts["count"]==len(accounts["records"])
    ids=[x["entity_id"] for x in accounts["records"]]
    assert len(ids)==len(set(ids)), "duplicate social entity IDs"
    handles=set()
    for row in accounts["records"]:
        assert row["entity_type"] in {"group","solo","member"}
        for platform,account in row.get("platforms",{}).items():
            if account:
                assert platform in {"instagram","tiktok","youtube","x"}
                assert account["url"].startswith("https://")
                key=(platform,account["handle"].lower())
                assert key not in handles, f"duplicate handle: {key}"
                handles.add(key)
    for row in metrics["records"]:
        assert row.get("entity_id") in ids
        assert row.get("platform") in {"instagram","tiktok","youtube","x"}
        assert isinstance(row.get("value"),(int,float)) and row["value"]>=0
        for field in ("metric","observed_at","source_url","method"):
            assert row.get(field), f"metric row missing {field}"
        assert row["source_url"].startswith("https://")
    for row in comments["records"]:
        assert row.get("entity_id") in ids
        assert row.get("platform") in {"instagram","tiktok","youtube","x"}
        assert row.get("source_url","").startswith("https://")
        assert not row.get("author_username") and not row.get("author_profile_url"), "do not store commenter identities"
    print(f"PASS accounts={len(ids)} handles={len(handles)} metric_snapshots={len(metrics['records'])} comments={len(comments['records'])} connectors={len(connectors['connectors'])}")
if __name__=="__main__":
    main()
