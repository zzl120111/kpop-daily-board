#!/usr/bin/env python3
"""Formal Pages release check. Only this command advances health/counter.txt."""
import argparse
import hashlib
import json
import re
import subprocess
import sys
from datetime import datetime
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent
COUNTER = ROOT / "health/counter.txt"
AUDIT = ROOT / "health/release-check.json"
MANIFEST = ROOT / "ver.json"
FILES = ["index.html", "daily/2026-12-17.html", "artists/index.html", "artists/calendar.html"]


def get(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def save(path, obj):
    Path(path).write_text(json.dumps(obj, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")


def read_config():
    return (ROOT/"VERSION").read_text().strip(),get(ROOT/"release-inputs.json"),get(ROOT/"artists/release.json")


def sections(html, key, n, value):
    pat=r'(<' + r'(?:span|a)[^>]*\b' + re.escape(key) + r'(?=[\s>])[^>]*>)[^<]*(</(?:span|a)>)'
    out,length=re.subn(pat,lambda m:m[1]+value+m[2],html)
    if length!=n: raise ValueError((key,length,n))
    return out


def script_value(html, id, data=None):
    pat=r'(<script type="application/json" id="'+id+r'">)(.*?)(</script>)'
    m=re.search(pat,html)
    if not m: raise ValueError(id)
    if data is None:return json.loads(m[2])
    return html[:m.start(2)]+json.dumps(data,ensure_ascii=False).replace("<","\\u003c")+html[m.end(2):]


def render(version, cfg, artists, count, stamp, provisional):
    day=stamp[:10]
    prior=get(MANIFEST) if MANIFEST.is_file() else {}
    full=f"v{version}({count})"
    library="v"+artists["version"]
    daily=cfg["daily_snapshot"]
    line=f"正式站 {full} · 日报快照 {daily['date']}（data {daily['version']}） · 艺人资料库 {library}"
    for i,name in enumerate(FILES):
        path=ROOT/name
        if i==1 and not path.is_file(): continue  # dated artifacts can age out
        html=path.read_text(encoding="utf-8")
        if i<2:
            shown=line if i==0 else f"正式站 {full} · 旧刊快照 2026-12-17（data 26.12.17(32)） · 艺人资料库 {library}"
            html=sections(html,"data-kp-version-line",2 if i==0 else 1,shown)
        else:
            html=sections(html,"data-kp-library-version",1,"公开艺人资料库 "+library)
        if i==0:
            html=sections(html,"data-kp-stamp",1,full+" · 正式版")
            html=sections(html,"data-kp-clog-version",1,full+" · 资料库 "+library)
            old=script_value(html,"clogReleaseNotes")
            history=script_value(html,"clogReleaseHistory")
            if old.get("ver")!=version and not prior.get("provisional"):
                history=[old,*history]
            html=script_value(html,"clogReleaseHistory",history)
            html=script_value(html,"clogReleaseNotes",{"title":cfg["title"],"date":day,"ver":version,"counter":count,"items":cfg["notes"],"localizations":cfg.get("localized_notes",{})})
            html=re.sub(r'data-release="[^"]+"',f'data-release="{version}-{count}"',html,count=1)
        path.write_text(html,encoding="utf-8")
        if i==0:
            latest=get(ROOT/"latest-daily.json")
            assert latest["path"]=="daily/"+latest["date"]+".html"
            archive=ROOT/latest["path"]
            archive.write_text(html.replace("<head>","<head>\n<base href=\"../\">",1),encoding="utf-8")
    save(ROOT/"release-note.json",{"schema":"kpulse-release-note.v1","id":f"{version}-{count}","title":cfg["title"],"items":cfg["notes"],"localizations":cfg.get("localized_notes",{})})
    entry="## "+version+" — "+stamp+"\n\n"+"\n".join("- "+item for item in cfg["notes"])+"\n\n"
    change=ROOT/"CHANGELOG.md"
    old=change.read_text(encoding="utf-8")
    prior_is_draft=prior.get("provisional") and old.startswith("## "+str(prior.get("v"))+" — ")
    if old.startswith("## "+version+" — ") or prior_is_draft:
        old=re.split(r'(?m)^(?=## )',old,maxsplit=2)[-1]
    change.write_text(entry+old,encoding="utf-8")
    save(MANIFEST,{"v":version,"chk":str(count),"day":day,"ts":stamp,"scope":cfg["published_scope"],
         "daily_snapshot":daily,"artist_library":artists,"provisional":provisional})


def verify(preview=False):
    version,cfg,artists=read_config()
    v=get(MANIFEST)
    data=(ROOT/"artists/member-profiles.json").read_bytes()
    records=json.loads(data)["records"]
    assert re.fullmatch(r"\d+\.\d+\.\d+",version)
    assert v["v"]==version and v["artist_library"]==artists and v["daily_snapshot"]==cfg["daily_snapshot"]
    assert v["provisional"] is preview
    front=get(ROOT/"latest-daily.json")
    assert front["schema"]=="kpulse-latest-daily.v1" and re.fullmatch(r"\d{4}-\d{2}-\d{2}",front["date"])
    assert front["path"]=="daily/"+front["date"]+".html" and front["status"] in {"formal","supplement"}
    assert (ROOT/front["path"]).is_file()
    homepage=(ROOT/"index.html").read_text(encoding="utf-8")
    edition=(ROOT/front["path"]).read_text(encoding="utf-8")
    assert f'data-report-date="{front["date"]}"' in homepage
    assert edition==homepage.replace("<head>","<head>\n<base href=\"../\">",1)
    assert cfg["daily_snapshot"]["date"]==front["date"]
    editions=get(ROOT/"daily/editions.json")
    assert editions["schema"]=="kpulse-daily-editions.v1"
    listed=editions["editions"]
    assert [d["date"] for d in listed]==sorted({d["date"] for d in listed},reverse=True)
    assert listed[0]=={"date":front["date"],"status":front["status"]}
    assert all(re.fullmatch(r"\d{4}-\d{2}-\d{2}",d["date"]) and d["status"] in {"formal","supplement"}
                 and (ROOT/"daily"/(d["date"]+".html")).is_file() for d in listed)
    release=get(ROOT/"release-note.json")
    assert release["id"]==f"{version}-{v['chk']}" and release["items"]==cfg["notes"]
    assert hashlib.sha256(data).hexdigest()==artists["members"]["sha256"]
    assert len(records)==artists["members"]["count"] and len({r["group_id"] for r in records})==artists["members"]["groups"]
    assert len({r["id"] for r in records})==len(records)
    index=(ROOT/"index.html").read_text(encoding="utf-8")
    current=script_value(index,"clogReleaseNotes")
    assert current["ver"]==version and current["items"]==cfg["notes"] and str(current["counter"])==v["chk"]
    assert index.count(f"v{version}({v['chk']})")==4 and (ROOT/"CHANGELOG.md").read_text().startswith("## "+version+" — "+v["ts"])
    loaders=re.findall(r'src="\./(siteassets/kp/artist-public-v\d+\.js)"',index)
    assert len(loaders)==1
    loader=(ROOT/loaders[0]).read_text()
    assert "artists/release.json" in loader and "public/artist-library.json" in loader
    if not preview:
        a=get(AUDIT)
        assert int(v["chk"])==int(COUNTER.read_text())==a["counter"]
        assert a["version"]==version and a["status"]=="PASS" and all(r["status"]=="PASS" for r in a["checks"])
    print("PASS: release and changelog agree; archived data and public member revision stay separate")


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--preview",action="store_true")
    p.add_argument("--verify",action="store_true")
    p.add_argument("--recheck-unpublished",action="store_true")
    p.add_argument("--chromium")
    p.add_argument("--fixtures",type=Path)
    a=p.parse_args()
    if a.verify:
        verify()
        return
    version,cfg,artists=read_config()
    audit=get(AUDIT) if AUDIT.exists() else {}
    has_pass=audit.get("version")==version and audit.get("status")=="PASS"
    if has_pass and not a.recheck_unpublished:
        verify()
        return
    if a.recheck_unpublished:
        assert has_pass and not a.preview
        subprocess.run(["git","fetch","--quiet","origin","main"], cwd=ROOT, check=True)
        remote=json.loads(subprocess.check_output(["git","show","origin/main:ver.json"],cwd=ROOT,text=True))
        assert remote.get("v")!=version, "Do not restamp a published release"

    previous=get(MANIFEST)
    count=int(COUNTER.read_text()) if COUNTER.exists() else int(previous["chk"])
    if not COUNTER.exists() and not previous.get("provisional"):
        save(ROOT/"health/counter-baseline.json",{"count":count,"version":previous["v"],"source":"previous formal Board ver.json","source_commit":"cf3c43db519fd3dea9d3423a2d33b4590143254e"})
    now=datetime.now(ZoneInfo("Asia/Singapore")).strftime("%Y-%m-%d %H:%M:%S")
    render(version,cfg,artists,count,now,True)
    verify(preview=True)
    if a.preview:return
    flags=["--chromium",a.chromium] if a.chromium else []
    fixtures=["--fixtures",str(a.fixtures)] if a.fixtures else []
    tests=[
        ("正式网页静态检查",["scripts/responsive_audit.py"]),
        ("18 日 MV 播放统计窗口与排行",["scripts/verify_dec18_mv.py"]),
        ("午夜口径与跨日参考图隔离",["scripts/mv_window_scope_smoke.py",*flags]),
        ("四语译稿事实一致性",["scripts/check_locale_facts.py"]),
        ("首页与 18 日同一日刊、旧刊版式、来源及交互",["scripts/daily_same_shell_smoke.py",*flags]),
        ("已核对的同名与跨团身份资料",["scripts/artist_identity_evidence.py"]),
        ("同名选择、跨团履历与别名交互",["scripts/artist_identity_smoke.py",*flags]),
        ("日期目录榜首摘要及后续刊期",["scripts/hub_leaders_smoke.py",*flags]),
        ("多语言别名与站内搜索",["scripts/multilingual_search_smoke.py",*flags]),
        ("艺人详情原文边界与六种语言",["scripts/artist_drawer_locale_smoke.py",*flags]),
        ("日期目录六种语言与新窗口",["scripts/archive_locales_smoke.py",*flags]),
        ("触屏设置收起与首页短标签",["scripts/home_details_smoke.py",*flags]),
        ("面板与背景动效、省电模式和减少动态效果",["scripts/react_bits_motion_smoke.py",*flags]),
        ("更新日志及版本提醒",["scripts/home_changelog_smoke.py",*flags]),
    ]
    checks=[{"name":"版本号、快照与资料库哈希","status":"PASS"}]
    def run_check(test):
        label,cmd=test
        subprocess.run([sys.executable,*cmd],cwd=ROOT,check=True)
        return {"name":label,"status":"PASS"}
    with ThreadPoolExecutor(max_workers=3) as executor:
        checks.extend(executor.map(run_check,tests))
    # The increment happens only after every scoped check above exits successfully.
    new_stamp=datetime.now(ZoneInfo("Asia/Singapore")).strftime("%Y-%m-%d %H:%M:%S")
    released_count=count if a.recheck_unpublished else count+1
    render(version,cfg,artists,released_count,new_stamp,False)
    COUNTER.write_text(str(released_count)+"\n")
    save(AUDIT,{"version":version,"counter":released_count,"status":"PASS","checked_at":new_stamp,"scope":"formal-pages / public artist data, not daily ingestion","checks":checks})
    verify()


if __name__=="__main__":
    main()
