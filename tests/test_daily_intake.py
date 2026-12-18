import copy
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
import json

import check_health
import kpipe

DAY="2026-12-18"
ARCHIVE=f"observations/archive/{DAY}.jsonl"
MONTH="observations/2026/12/apple_music.jsonl"
CONFIG={"archive":"observations/archive/{date}.jsonl",
        "monthly":"observations/{year}/{month}/{platform}.jsonl",
        "platforms":[{"id":"melon"},{"id":"apple_music"}]}
MANIFEST={"shards":{k:f"public/artist-library/{k}.json" for k in ("prof","bk","alias","ambig")}}
PROFILE={"ive":{"name":"IVE","deb":"2021-12-01","keys":["아이브"],"co":"Starship"},
         "one":{"name":"Jiwoo","deb":"2017-08-13","co":"A"},
         "two":{"name":"Jiwoo","deb":"2022-02-22","co":"B"}}

def observed(oid, platform, rank, label, stamp="10:00:00", **extra):
    obj={"observation_id":oid,"platform_id":platform,"entity_id":oid,"value":rank,"metric":"rank",
         "status":"verified","event_date":DAY,"collected_at":DAY+"T"+stamp+"+00:00","entity_name":label,
         "source":"published chart","source_url":"https://example.test/chart"}
    obj.update(extra)
    return obj

def reader(extension):
    available={"public/artist-library.json":json.dumps(MANIFEST),
               "public/artist-library/prof.json":json.dumps(PROFILE),
               "public/artist-library/bk.json":"{}","public/artist-library/alias.json":"{}",
               "public/artist-library/ambig.json":"{}"}
    available.update(extension)
    def read(path):
        if path not in available:raise kpipe.SourceUnavailable("not found")
        return available[path]
    return read

def lines(*rows):
    return "\n".join(json.dumps(r,ensure_ascii=False) for r in rows)

class IntakeTests(unittest.TestCase):
    def test_prefers_archive_and_keeps_source_spelling(self):
        row=observed("a","melon",4,"Track (Live) — 아이브")
        charts,state=kpipe.gather(DAY,CONFIG,reader({ARCHIVE:lines(row)}))
        result=charts["melon"]["rows"][0]
        self.assertEqual((result["rank"],result["title"],result["artist"],result["artist_id"]),(4,"Track (Live)","아이브","prof:ive"))
        self.assertEqual(result["track_key"],"track")
        self.assertEqual(state["fail_count"],1)

    def test_monthly_uses_single_batch_and_catalog_id_not_url_slug(self):
        raw=[observed("previous","apple_music",1,"X — Other"),
             observed("new","apple_music",12,None,"12:00:00",entity_id="track")]
        index={"tracks":[{"entity_id":"track","title":"Verified title","artist":"IVE"}]}
        charts,_=kpipe.gather(DAY,CONFIG,reader({MONTH:lines(*raw),"catalog/tracks.json":json.dumps(index)}))
        row,=charts["apple_music"]["rows"]
        self.assertEqual((row["id"],row["rank"],row["title"],row["name_source"]),("new",12,"Verified title","public_catalog_exact_id"))

    def test_title_only_chart_keeps_rank_and_leaves_identity_empty(self):
        charts,_=kpipe.gather(DAY,CONFIG,reader({ARCHIVE:lines(observed("y","melon",17,"Title Only"))}))
        row,=charts["melon"]["rows"]
        self.assertEqual(row["rank"],17)
        self.assertIsNone(row["artist"])
        self.assertIsNone(row["artist_id"])

    def test_same_name_unresolved(self):
        charts,_=kpipe.gather(DAY,CONFIG,reader({ARCHIVE:lines(observed("j","melon",3,"Title — Jiwoo"))}))
        row,=charts["melon"]["rows"]
        self.assertEqual(row["identity"],"ambiguous")
        self.assertIsNone(row["artist_id"])

    def test_invalid_and_cross_date_ranks_do_not_create_snapshot(self):
        rows=[observed("ab","melon",True,"Title — IVE"),
              observed("cd","melon",10,"Title — IVE",event_date="2026-12-17"),
              observed("ef","melon",1,"Title — IVE",status="estimated")]
        charts,state=kpipe.gather(DAY,CONFIG,reader({ARCHIVE:lines(*rows)}))
        with TemporaryDirectory() as tmp:
            root=Path(tmp)
            self.assertEqual(kpipe.publish_preview(root,DAY,charts,state)["status"],"no_verified_ranks")
            self.assertFalse((root/DAY).exists())

    def test_duplicate_primary_batch_uses_verified_backup(self):
        row=observed("dup","apple_music",6,"Title — IVE")
        backup=observed("good","apple_music",14,"Title — IVE")
        charts,_=kpipe.gather(DAY,CONFIG,reader({ARCHIVE:lines(row,row),MONTH:lines(backup)}))
        self.assertEqual(charts["apple_music"]["rows"][0]["rank"],14)
        self.assertEqual(charts["apple_music"]["chain"],"verified_monthly_partition")

    def test_health_detects_changed_hash_and_reruns_preserve_published_day(self):
        charts,state=kpipe.gather(DAY,CONFIG,reader({ARCHIVE:lines(observed("x","melon",6,"Title — IVE"))}))
        with TemporaryDirectory() as tmp:
            root=Path(tmp)
            kpipe.publish_preview(root,DAY,charts,state)
            self.assertFalse(any(r["level"]=="fail" for r in check_health.validate_stage1(root/DAY,CONFIG)))
            changed=copy.deepcopy(charts);changed["melon"]["rows"][0]["rank"]=42
            self.assertEqual(kpipe.publish_preview(root,DAY,changed,state)["status"],"already_staged")
            p=root/DAY/"melon.json";p.write_bytes(p.read_bytes()+b" ")
            self.assertTrue(any(r["level"]=="fail" for r in check_health.validate_stage1(root/DAY,CONFIG)))

    def test_release_requires_unimplemented_gates(self):
        with TemporaryDirectory() as tmp:
            self.assertTrue(any(r["level"]=="fail" for r in check_health.validate_release(Path(tmp),Path(DAY))))
