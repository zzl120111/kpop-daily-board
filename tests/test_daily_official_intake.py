import json
import unittest
from datetime import datetime
from kpipe import SourceUnavailable,TZ,gather_official

class OfficialIntakeTest(unittest.TestCase):
    def setUp(self):
        self.cfg={"platforms":[{"id":"apple_music_kr"},{"id":"bugs"}]}
        self.now=datetime.now(TZ)
        self.day=self.now.date().isoformat()
        self.data={"schema":"k-pulse-first-party-preview.v1","release_status":"preview_only",
                   "captured_at":self.now.isoformat(),"capture_date":self.day,"platforms":{
            "bugs":{"status":"unavailable","reason":"not verified","rows":[]},
            "apple_music_kr":{"status":"official","source":"https://rss.applemarketingtools.com/api/v2/kr/music/most-played/100/songs.json",
              "period_kind":"top_songs_feed","scope":{"as_of":self.now.isoformat(),"storefront":"kr"},"expected":100,
              "rows":[{"rank":i,"title":f"Track {i}","artist":"Artist","source_track_id":str(i)} for i in range(1,101)]}}}
    def read(self,path):
        if path=="public/artist-library.json":
            return json.dumps({"shards":{s:f"public/artist-library/{s}.json" for s in ("prof","bk","alias","ambig")}})
        if path.startswith("public/artist-library/"):
            return "{}"
        raise AssertionError("official mode must not read archived ranks")
    def gather(self):
        return gather_official(self.day,self.cfg,self.read,json.dumps(self.data).encode())
    def test_official_only_does_not_fill_unavailable_platform(self):
        charts,state=self.gather()
        self.assertEqual(len(charts["apple_music_kr"]["rows"]),100)
        self.assertEqual(state["platforms"]["bugs"]["status"],"failed")
        self.assertEqual(state["capture_kind"],"first_party_only")
        self.assertNotIn("bugs",charts)
    def test_duplicate_rank_is_rejected(self):
        self.data["platforms"]["apple_music_kr"]["rows"][2]["rank"]=2
        with self.assertRaises(SourceUnavailable):
            self.gather()
    def test_third_party_is_not_accepted_as_official(self):
        self.data["platforms"]["apple_music_kr"]["source"]="https://example.test/apple"
        with self.assertRaises(SourceUnavailable):
            self.gather()
    def test_capture_date_cannot_be_relabelled(self):
        self.data["capture_date"]="2026-12-17"
        with self.assertRaises(SourceUnavailable):
            self.gather()
