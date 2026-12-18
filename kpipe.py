#!/usr/bin/env python3
"""Reconstructed Stage 1: public chart intake. Does not modify or publish the website."""
from argparse import ArgumentParser
from collections import defaultdict
import csv
from datetime import date, datetime, timezone
from hashlib import sha256
import io
import json
from pathlib import Path, PurePosixPath
import re
from tempfile import TemporaryDirectory
import time
import unicodedata
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent
CONFIG = ROOT / "data/config/daily-sources.json"
TZ = ZoneInfo("Asia/Shanghai")
MAX_BYTES = 12_000_000

class SourceUnavailable(Exception):
    """A public input was absent, malformed, or restricted."""

def key(value):
    return "".join(ch for ch in unicodedata.normalize("NFKC", str(value or "")).casefold() if ch.isalnum())

def raw_names(handle, row):
    return [handle, row.get("name"), row.get("zh"), row.get("en"), row.get("aka"),
            *(row.get("keys") if isinstance(row.get("keys"),list) else [])]

def aliases(files):
    """Return explicit alias owners. Multiple owners remain ambiguous rather than guessed."""
    profiles, encyclopedia, explicit, ambiguous = files
    owners = defaultdict(set)
    known = {}
    def add(handle, row, entity_id):
        normalized = {key(n) for n in raw_names(handle,row) if key(n)}
        for n in normalized:
            owners[n].add(entity_id)
        known[entity_id] = row
    for handle, row in profiles.items():
        add(handle,row,"prof:"+handle)
    profile_owners = {name:set(ids) for name,ids in owners.items()}
    for handle, row in encyclopedia.items():
        names = {key(n) for n in raw_names(handle,row) if key(n)}
        claims = set().union(*(profile_owners.get(name,set()) for name in names))
        existing = next(iter(claims)) if len(claims) == 1 else None
        old = known.get(existing,{})
        lhs, rhs = str(old.get("deb") or ""), str(row.get("deb") or "")
        exact_date = bool(re.fullmatch(r"\d{4}-\d{2}-\d{2}", lhs) and lhs == rhs)
        def company(info):
            return re.sub(r"(entertainment|娱乐|娛樂|엔터테인먼트)$","",key(info.get("co")))
        exact_company = bool(company(old) and company(old) == company(row))
        years_compatible = not re.match(r"\d{4}",lhs) or not re.match(r"\d{4}",rhs) or lhs[:4] == rhs[:4]
        add(handle,row,existing if existing and (exact_date or exact_company and years_compatible) else "bk:"+handle)
    explicit_owners = {name:set(ids) for name,ids in owners.items()}
    for name, canonical in explicit.items():
        owners[key(name)].update(explicit_owners.get(key(canonical),set()))
    return dict(owners), {key(x) for x in ambiguous}

def resolve(credit, owners, blocked):
    alias = key(credit)
    if not alias:
        return None, "unmapped"
    ids = owners.get(alias, set())
    if alias in blocked or len(ids) > 1:
        return None, "ambiguous"
    if ids:
        return next(iter(ids)), "resolved"
    return None, "unmapped"

def track_key(title):
    # Only documented terminal markers qualify; keep e.g. remixes and different artists distinct.
    stem = re.sub(r"\s*[\(\[]\s*(?:inst\.?|instrumental|live|现场版|現場版|伴奏版)\s*[\)\]]\s*$",
                  "", unicodedata.normalize("NFKC",title), flags=re.I)
    return key(stem) or key(title)

def make_reader(local_root, config):
    mirrors = config["data_mirrors"]
    def read(relative):
        parts = PurePosixPath(relative)
        if parts.is_absolute() or ".." in parts.parts:
            raise ValueError("Invalid snapshot path")
        if local_root:
            file = local_root / parts
            if not file.resolve().is_relative_to(local_root.resolve()):
                raise ValueError("Snapshot path outside the public checkout")
            try:
                if file.stat().st_size > MAX_BYTES:
                    raise SourceUnavailable("input too large")
                return file.read_text("utf-8")
            except (OSError,UnicodeError) as e:
                raise SourceUnavailable(type(e).__name__) from e
        failures = []
        for i, base in enumerate([*mirrors, mirrors[-1]]):  # initial attempt, at most two retries
            if i: time.sleep(i)
            try:
                req = Request(base + relative,headers={"User-Agent":"K-PULSE-Daily-Public/1"})
                with urlopen(req,timeout=12) as response:
                    data = response.read(MAX_BYTES+1)
                if len(data) > MAX_BYTES:
                    raise SourceUnavailable("input too large")
                return data.decode("utf-8")
            except HTTPError as e:
                failures.append("HTTP "+str(e.code))
                if e.code in (401,403,429):
                    break  # do not circumvent an access block or rate limit
                if i > 0 and e.code == 404:
                    break
            except (URLError, TimeoutError, UnicodeError) as e:
                failures.append(type(e).__name__)
        raise SourceUnavailable("; ".join(failures))
    return read

def rows_from(read, path):
    try:
        rows = [json.loads(line) for line in read(path).splitlines() if line.strip()]
    except json.JSONDecodeError as e:
        raise SourceUnavailable("malformed JSONL") from e
    if any(not isinstance(r, dict) for r in rows):
        raise SourceUnavailable("malformed observation")
    return rows

def credit_label(row,catalog):
    label = str(row.get("entity_name") or "")
    if " — " in label:
        title,artist = label.rsplit(" — ",1)
        return title,artist if artist.strip() else None,"observation"
    if label.strip():
        return label,None,"observation"
    known=catalog.get(row.get("entity_id"))
    if known:
        return known[0],known[1],"public_catalog_exact_id"
    return "",None,"unavailable"

def catalog_names(read):
    try:
        catalog=json.loads(read("catalog/tracks.json"))
    except (SourceUnavailable,json.JSONDecodeError):
        return {}
    by_id=defaultdict(set)
    for entry in catalog.get("tracks",[]):
        if not isinstance(entry,dict):continue
        track,title,artist=(entry.get(field) for field in ("entity_id","title","artist"))
        if isinstance(track,str) and isinstance(title,str) and title.strip() and isinstance(artist,str):
            by_id[track].add((title,artist or None))
    return {track:next(iter(names)) for track,names in by_id.items() if len(names)==1}

def eligible(rows, day, platform=None, catalog=None):
    for row in rows:
        if row.get("event_date") != day or row.get("metric") != "rank" or row.get("status") != "verified":
            continue
        if platform is not None and row.get("platform_id") != platform: continue
        if type(row.get("value")) is not int or row["value"] < 1: continue
        title,_,_=credit_label(row,catalog or {})
        url=str(row.get("source_url") or "")
        if not title.strip(): continue
        parsed = urlsplit(url)
        if parsed.scheme not in ("https","http") or not parsed.hostname or parsed.username or parsed.password:
            continue
        if all(row.get(x) for x in ("observation_id","source","entity_id","collected_at")):
            yield row

def latest_batch(rows):
    batches = defaultdict(list)
    for row in rows:
        try:
            timestamp = datetime.fromisoformat(str(row["collected_at"]).replace("Z","+00:00"))
            if timestamp.tzinfo is None: continue
        except (KeyError,ValueError,TypeError):
            continue
        batches[(timestamp.astimezone(timezone.utc), row["source"])].append(row)
    return batches[max(batches)] if batches else []

def sort_verified(rows):
    ids = set()
    for row in rows:
        if row["observation_id"] in ids:
            raise SourceUnavailable("duplicate observation_id in selected snapshot")
        ids.add(row["observation_id"])
    return sorted(rows,key=lambda r:(r["value"],r["observation_id"]))

def get_identity(read):
    manifest = json.loads(read("public/artist-library.json"))
    shards = manifest.get("shards",{})
    files=[]
    for name in ("prof","bk","alias","ambig"):
        expected = f"public/artist-library/{name}.json"
        if shards.get(name)!=expected:
            raise SourceUnavailable(f"public identity shard missing: {name}")
        files.append(json.loads(read(expected)))
    return aliases(files)

def gather(day, config, read):
    owners,blocked = get_identity(read)
    catalog=catalog_names(read)
    archive = config["archive"].format(date=day)
    try:
        raw = list(eligible(rows_from(read,archive),day,catalog=catalog))
        archive_issue = None
    except SourceUnavailable as e:
        raw,archive_issue = [],str(e)
    by_platform = defaultdict(list)
    for row in raw:
        by_platform[row["platform_id"]].append(row)
    charts,status = {},{}
    for p in config["platforms"]:
        pid = p["id"]
        path = archive
        try:
            selected = sort_verified(by_platform[pid])
        except SourceUnavailable as e:
            selected = []
            primary_issue = str(e)
        else:
            primary_issue = archive_issue or "no verified ranks in daily archive"
        chain = "published_daily_archive"
        if not selected:
            path = config["monthly"].format(year=day[:4], month=day[5:7], platform=pid)
            chain = "verified_monthly_partition"
            try:
                selected = sort_verified(latest_batch(list(eligible(rows_from(read,path),day,pid,catalog))))
            except SourceUnavailable as e:
                selected = []
                status[pid] = {"status":"failed","rows":0,"reason":f"{primary_issue}; {e}",
                               "previous_snapshot":"unchanged"}
        if not selected:
            status.setdefault(pid,{"status":"failed","rows":0,"reason":primary_issue+"; no verified rank batch",
                                   "previous_snapshot":"unchanged"})
            continue
        normalized=[]
        for obj in selected:
            title,artist,name_source=credit_label(obj,catalog)
            artist_id, identity = resolve(artist,owners,blocked)
            normalized.append({"id":obj["observation_id"],"rank":obj["value"],"title":title,"artist":artist,
                              "artist_id":artist_id,"identity":identity,"track_key":track_key(title),
                              "name_source":name_source,"source":obj["source"],"source_url":obj["source_url"],
                              "source_entity_id":obj["entity_id"],"collected_at":obj["collected_at"],
                              "collected_at_precision":obj.get("collected_at_precision","declared"),
                              "chart_entry_id":obj.get("chart_entry_id")})
        charts[pid]={"date":day,"platform":pid,"input":path,"chain":chain,
                      "chart_period":p.get("period","not_confirmed"),"rows":normalized}
        status[pid]={"status":"available","rows":len(normalized),"chain":chain,"input":path}
    ids=[r["id"] for p in charts.values() for r in p["rows"]]
    if len(ids)!=len(set(ids)):
        raise SourceUnavailable("duplicate observation_id across platform snapshots")
    return charts,{"date":day,"status":"ready" if charts else "no_verified_ranks",
                   "platforms":status,"fail_count":sum(x["status"]=="failed" for x in status.values())}

OFFICIAL_CONTRACTS = {
    "melon":("www.melon.com","intraday",100),
    "genie":("www.genie.co.kr","intraday",200),
    "flo":("www.music-flo.com","rolling_24h",100),
    "vibe":("apis.naver.com","daily",100),
    "apple_music_kr":("rss.applemarketingtools.com","top_songs_feed",100),
    "apple_music":("rss.applemarketingtools.com","top_songs_feed",100),
    "circle_chart":("circlechart.kr","weekly",200),
    "circle_global":("circlechart.kr","weekly",200),
}

def gather_official(day, config, read, raw_bundle):
    """Review-only import. An unavailable official chart is never filled from archive."""
    expected = {p["id"] for p in config["platforms"]}
    bundle = json.loads(raw_bundle)
    if bundle.get("schema")!="k-pulse-first-party-preview.v1" or bundle.get("release_status")!="preview_only":
        raise SourceUnavailable("unknown or unmarked official snapshot schema")
    captured = datetime.fromisoformat(bundle["captured_at"])
    if (captured.tzinfo is None or captured>datetime.now(TZ) or
        bundle.get("capture_date")!=day or captured.astimezone(TZ).date().isoformat()!=day):
        raise SourceUnavailable("official snapshot capture date/time mismatch")
    inputs = bundle["platforms"]
    if not isinstance(inputs,dict) or set(inputs)!=expected:
        raise SourceUnavailable("official snapshot does not account for every platform")
    owners,blocked=get_identity(read)
    digest=sha256(raw_bundle).hexdigest()
    charts,status={},{}
    for pid,p in inputs.items():
        if p.get("status")=="unavailable" and p.get("rows")==[]:
            status[pid]={"status":"failed","rows":0,"reason":str(p.get("reason") or "not verified")[:240],
                         "previous_snapshot":"unchanged"}
            continue
        contract=OFFICIAL_CONTRACTS.get(pid)
        url=p.get("source") or ""
        parsed=urlsplit(url)
        if (p.get("status")!="official" or not contract or parsed.scheme!="https" or
            parsed.hostname!=contract[0] or parsed.username or parsed.password or
            p.get("period_kind")!=contract[1] or p.get("expected")!=contract[2]):
            raise SourceUnavailable("official source contract mismatch: "+pid)
        scope=p.get("scope")
        if not isinstance(scope,dict):
            raise SourceUnavailable("missing chart period: "+pid)
        period=p["period_kind"]
        if period in ("intraday","daily","top_songs_feed"):
            updated=datetime.fromisoformat(str(scope.get("as_of") or ""))
            if updated.tzinfo is None or updated>captured:
                raise SourceUnavailable("invalid official update time: "+pid)
        if period in ("weekly","daily"):
            start=date.fromisoformat(scope["period_start"])
            end=date.fromisoformat(scope["period_end"])
            difference=(end-start).days
            if difference!=(6 if period=="weekly" else 0) or end>=captured.astimezone(ZoneInfo("Asia/Seoul")).date():
                raise SourceUnavailable("invalid closed chart period: "+pid)
        if period=="top_songs_feed" and scope.get("storefront")!=("kr" if pid.endswith("_kr") else "us"):
            raise SourceUnavailable("unexpected Apple Music storefront: "+pid)
        rows=p.get("rows",[])
        if (len(rows)!=contract[2] or any(type(r.get("rank")) is not int or not str(r.get("title") or "").strip() for r in rows)
            or sorted(r["rank"] for r in rows)!=list(range(1,contract[2]+1))):
            raise SourceUnavailable("official ranks are incomplete or duplicated: "+pid)
        normalized=[]
        for r in sorted(rows,key=lambda r:r["rank"]):
            name=r.get("artist")
            entity,identity=resolve(name,owners,blocked)
            normalized.append({"id":f"first-party:{digest[:16]}:{pid}:{r['rank']}","rank":r["rank"],
                "title":r["title"],"artist":name,"artist_id":entity,"identity":identity,
                "track_key":track_key(r["title"]),"name_source":"official_platform","source":pid,
                "source_url":url,"source_entity_id":r.get("source_track_id"),
                "chart_entry_id":r.get("source_track_id"),"chart_score":r.get("chart_score"),
                "collected_at":bundle["captured_at"],"collected_at_precision":"actual_fetch_time"})
        charts[pid]={"date":day,"platform":pid,"input":"first-party:"+digest,"chain":"first_party",
                     "chart_period":period,"scope":scope,"rows":normalized}
        status[pid]={"status":"available","rows":len(rows),"chain":"first_party","scope":scope,"source":url}
    return charts,{"date":day,"capture_kind":"first_party_only","bundle_sha256":digest,
                   "status":"ready" if charts else "no_verified_ranks","platforms":status,
                   "fail_count":sum(x["status"]=="failed" for x in status.values())}

def encode(obj):
    return (json.dumps(obj,ensure_ascii=False,indent=2,sort_keys=True)+"\n").encode()

def publish_preview(output, day, charts, status):
    # A run never replaces a previously generated day, and never creates a placeholder day.
    if not charts:
        return status
    output.mkdir(parents=True,exist_ok=True)
    destination=output/day
    if destination.exists():
        return {**json.loads((destination/"status.json").read_text("utf-8")),"status":"already_staged"}
    with TemporaryDirectory(prefix="daily-intake-",dir=output) as tmp:
        staging=Path(tmp)/day
        staging.mkdir()
        for platform,payload in charts.items():
            body=encode(payload)
            (staging/(platform+".json")).write_bytes(body)
            status["platforms"][platform]["sha256"]=sha256(body).hexdigest()
        history=io.StringIO(newline="")
        writer=csv.writer(history)
        writer.writerow(["date","platform","id","rank","title","artist","artist_id","source_url"])
        for platform,payload in charts.items():
            for r in payload["rows"]:
                # CSV text is for spreadsheet use; keep literal names unchanged in the JSON.
                def cell(s): return "'"+s if s and s[0] in "=+-@\t\r\n" else s
                writer.writerow([day,platform,cell(r["id"]),r["rank"],cell(r["title"]),
                                 cell(r["artist"]),cell(r["artist_id"]),r["source_url"]])
        report=history.getvalue().encode("utf-8")
        status["history_sha256"]=sha256(report).hexdigest()
        (staging/"history.csv").write_bytes(report)
        (staging/"status.json").write_bytes(encode(status))
        staging.rename(destination)
    return status

def main():
    parser=ArgumentParser(description=__doc__)
    parser.add_argument("--date",required=True,type=date.fromisoformat)
    parser.add_argument("--data-root",type=Path,help="Checkout of the public kpop-daily-data repository")
    parser.add_argument("--out",type=Path,default=ROOT/"kp/data")
    parser.add_argument("--official-snapshot",type=Path,
                        help="Review a first-party capture without archive fallback; use a separate output root")
    args=parser.parse_args()
    if args.date > datetime.now(TZ).date():
        parser.error("future dates are not eligible")
    cfg=json.loads(CONFIG.read_text("utf-8"))
    day=args.date.isoformat()
    reader=make_reader(args.data_root,cfg)
    if args.official_snapshot:
        if args.out.resolve()==(ROOT/"kp/data").resolve():parser.error("use a separate --out for official previews")
        charts,status=gather_official(day,cfg,reader,args.official_snapshot.read_bytes())
    else:
        charts,status=gather(day,cfg,reader)
    result=publish_preview(args.out,day,charts,status)
    print(json.dumps(result,ensure_ascii=False,indent=2))
    return 0 if charts else 1
if __name__=="__main__":
    raise SystemExit(main())
