#!/usr/bin/env python3
"""Validate the manifest-driven Production social data chunks."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOCIAL = ROOT / "social"
PLATFORMS = {"instagram", "tiktok", "youtube", "x"}
LEGACY = ["accounts.json", "metrics.json", "comments.json", "connectors.json", "targets.json"]

def read(path):
    full = ROOT / path
    if not full.is_file():
        raise AssertionError(f"missing chunk: {path}")
    return json.loads(full.read_text(encoding="utf-8"))

def main():
    manifest = read("social/data/manifest.json")
    assert manifest["schema_version"] == 2
    assert manifest["data_version"] == "2.0"
    entities = []
    for chunk in manifest["entities"]:
        data = read(chunk["path"])
        assert data["entity_type"] == chunk["entity_type"]
        assert data["count"] == len(data["records"]) == chunk["count"]
        entities.extend(data["records"])
    ids = [x["entity_id"] for x in entities]
    assert len(ids) == len(set(ids)), "duplicate entity IDs"
    id_set = set(ids)
    account_count = metric_count = comment_count = 0
    handles = set()
    for platform, meta in manifest["platforms"].items():
        assert platform in PLATFORMS
        accounts = read(meta["accountPath"])
        assert accounts["platform"] == platform
        assert accounts["count"] == len(accounts["records"]) == meta["accountCount"]
        account_count += len(accounts["records"])
        for row in accounts["records"]:
            assert row["entity_id"] in id_set
            assert row["platform"] == platform
            assert row["handle"] and row["url"].startswith("https://")
            key = (platform, row["handle"].lower())
            assert key not in handles, f"duplicate platform handle: {key}"
            handles.add(key)
        observed_paths = set()
        for chunk in meta["metrics"]:
            assert chunk["path"] not in observed_paths, "duplicate metric chunk path"
            observed_paths.add(chunk["path"])
            data = read(chunk["path"])
            assert data["platform"] == platform and data["month"] == chunk["month"]
            assert data["count"] == len(data["records"]) == chunk["count"]
            metric_count += len(data["records"])
            for row in data["records"]:
                assert row["entity_id"] in id_set
                assert row["platform"] == platform
                assert isinstance(row["value"], (int, float)) and row["value"] >= 0
                for field in ("metric", "observed_at", "timezone", "source_url", "method"):
                    assert row.get(field), f"metric row missing {field}"
                assert row["source_url"].startswith("https://")
                assert row["observed_at"][:7] == chunk["month"]
        comments = read(meta["commentsPath"])
        assert comments["platform"] == platform
        assert comments["count"] == len(comments["records"]) == meta["commentCount"]
        comment_count += len(comments["records"])
        for row in comments["records"]:
            assert row["entity_id"] in id_set and row["platform"] == platform
            assert row.get("source_url", "").startswith("https://")
            assert not row.get("author_username") and not row.get("author_profile_url")
            assert not row.get("author_id") and not row.get("profile_url")
        connector = read(meta["connectorPath"])
        assert connector["platform"] in (platform, "youtube_comments" if platform == "youtube" else platform)
        assert connector["status"] == meta["connectorStatus"]
    targets = read(manifest["collection_targets"])
    for entity_id in targets.get("youtube_video_map", {}).values():
        assert entity_id in id_set, f"unknown YouTube target entity: {entity_id}"
    for name in LEGACY:
        assert not (SOCIAL / name).exists(), f"legacy monolithic file remains: social/{name}"
    print(f"PASS entities={len(entities)} accounts={account_count} metric_snapshots={metric_count} comments={comment_count} platforms={len(manifest['platforms'])}")
    print("PASS manifest paths, monthly partitions, provenance, privacy and legacy retirement")

if __name__ == "__main__":
    main()
