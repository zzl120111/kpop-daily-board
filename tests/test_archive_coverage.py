import json
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from tools.audit_archive_coverage import compare

DAY="2026-12-18"
class ArchiveCoverageTest(unittest.TestCase):
    def test_same_track_names_at_distinct_ranks_do_not_hide_lost_rows(self):
        with TemporaryDirectory() as tmp:
            root=Path(tmp)
            raw=root/"original/data"/DAY
            pub=root/"public/archive"
            raw.mkdir(parents=True)
            pub.mkdir(parents=True)
            (raw/"circle_global.json").write_text(json.dumps({"rows":[
                {"title":"Same title","artist":"Same artist","rank":5},
                {"title":"Same title","artist":"Same artist","rank":10},
                {"title":"Different title","artist":"Other artist","rank":10}]}))
            rows=[{"event_date":DAY,"metric":"rank","platform_id":"circle_global",
                   "entity_name":"Same title — Same artist","value":10},
                  {"event_date":DAY,"metric":"rank","platform_id":"circle_global",
                   "entity_name":"Different title — Other artist","value":10}]
            public=pub/(DAY+".jsonl")
            def result():
                public.write_text("".join(json.dumps(r)+"\n" for r in rows))
                return next(r for r in compare(root/"original",root/"public",[DAY]) if r["platform"]=="circle_global")
            bad=result()
            self.assertEqual(bad["missing_rank_slots"],[5])
            self.assertEqual(bad["repeated_rank_slots"],[10])
            self.assertEqual(bad["status"],"mismatch")
            rows.append(dict(rows[0],value=5))
            self.assertEqual(result()["status"],"matches_archive")
