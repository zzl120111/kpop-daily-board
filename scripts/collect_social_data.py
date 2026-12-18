#!/usr/bin/env python3
"""Collect social snapshots only through official APIs and explicitly configured access."""
from __future__ import annotations
import json, os, sys, time, urllib.parse, urllib.request, urllib.error, xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
SOCIAL=ROOT/"social"
NOW=datetime.now(timezone.utc)
TODAY=NOW.date().isoformat()
OUT=SOCIAL/"collected"/(TODAY+".json")
def req_json(url,token=None,body=None,method=None):
    headers={"User-Agent":"K-POP-DAILY-SocialCollector/2.0","Accept":"application/json"}
    data=None
    if body is not None:
        data=json.dumps(body).encode()
        headers["Content-Type"]="application/json"
    if token: headers["Authorization"]="Bearer "+token
    request=urllib.request.Request(url,data=data,headers=headers,method=method or ("POST" if data else "GET"))
    with urllib.request.urlopen(request,timeout=25) as response:
        raw=response.read(4_000_000)
        return json.loads(raw.decode("utf-8"))
def safe_text(s,limit=500):
    return " ".join(str(s or "").replace("\x00","").split())[:limit]
def metric(entity,platform,name,value,source,method,precision="exact"):
    if value is None: return None
    try: value=float(value)
    except (TypeError,ValueError): return None
    if value<0: return None
    return {"entity_id":entity,"platform":platform,"metric":name,"value":int(value) if value.is_integer() else value,
            "observed_at":NOW.isoformat(timespec="seconds"),"timezone":"UTC","precision":precision,
            "source_url":source,"method":method}
def comment(entity,platform,content_id,cid,text,created,likes,replies,source):
    return {"entity_id":entity,"platform":platform,"content_id":str(content_id),"comment_id":str(cid),
            "text":safe_text(text),"language":"und","created_at":created or "",
            "likes":int(likes or 0),"replies":int(replies or 0),"source_url":source}
def get_tiktok(token,accounts,days,limit,comment_limit,metrics,comments,errors):
    fields="display_name,bio_description,avatar_url,is_verified,follower_count,following_count,likes_count,video_count"
    for a in accounts:
        acct=a.get("platforms",{}).get("tiktok")
        if not acct or acct.get("verification")!="directory_verified": continue
        username=acct["handle"]
        try:
            info=req_json("https://open.tiktokapis.com/v2/research/user/info/?fields="+fields,token,{"username":username})
            d=info.get("data",{})
            if d.get("follower_count") is not None:
                row=metric(a["entity_id"],"tiktok","followers",d["follower_count"],acct["url"],"TikTok Research API user/info")
                if row: metrics.append(row)
            end=NOW.date(); start=end-timedelta(days=days)
            vf="id,video_description,create_time,username,like_count,comment_count,share_count,view_count,region_code,hashtag_names"
            query={"query":{"and":[{"operation":"EQ","field_name":"username","field_values":[username]},{"operation":"GTE","field_name":"create_date","field_values":[start.strftime("%Y%m%d")]}]},"max_count":min(max(limit,1),100),"cursor":0,"start_date":start.strftime("%Y%m%d"),"end_date":end.strftime("%Y%m%d"),"is_random":False}
            videos=req_json("https://open.tiktokapis.com/v2/research/video/query/?fields="+vf,token,query)
            for v in videos.get("data",{}).get("videos",[]):
                vid=v.get("id")
                if not vid: continue
                for field in ("view_count","like_count","comment_count","share_count"):
                    if v.get(field) is not None:
                        row=metric(a["entity_id"],"tiktok","video_"+field,v[field],"https://www.tiktok.com/@"+username+"/video/"+str(vid),"TikTok Research API video/query")
                        if row: metrics.append(row)
                cf="id,video_id,text,like_count,reply_count,create_time"
                page=req_json("https://open.tiktokapis.com/v2/research/video/comment/list/?fields="+cf,token,{"video_id":int(vid),"max_count":min(max(comment_limit,1),100),"cursor":0})
                for cm in page.get("data",{}).get("comments",[]):
                    comments.append(comment(a["entity_id"],"tiktok",vid,cm.get("id"),cm.get("text"),cm.get("create_time"),cm.get("like_count"),cm.get("reply_count"),"https://www.tiktok.com/@"+username+"/video/"+str(vid)))
        except Exception as exc: errors.append({"platform":"tiktok","entity_id":a["entity_id"],"error":str(exc)[:240]})
def get_instagram(token,user_id,entity,media_limit,metrics,comments,errors):
    version=os.getenv("META_GRAPH_API_VERSION","v27.0")
    base="https://graph.facebook.com/"+version
    try:
        profile=req_json(base+"/"+urllib.parse.quote(user_id)+"?"+urllib.parse.urlencode({"fields":"username,followers_count,media_count","access_token":token}))
        uname=profile.get("username","authorized_account")
        src="https://www.instagram.com/"+uname+"/"
        row=metric(entity,"instagram","followers",profile.get("followers_count"),src,"Meta Instagram Graph API")
        if row: metrics.append(row)
        media=req_json(base+"/"+urllib.parse.quote(user_id)+"/media?"+urllib.parse.urlencode({"fields":"id,caption,permalink,timestamp,like_count,comments_count,media_type","limit":min(max(media_limit,1),50),"access_token":token}))
        for post in media.get("data",[]):
            for field in ("like_count","comments_count"):
                row=metric(entity,"instagram","media_"+field,post.get(field),post.get("permalink",src),"Meta Instagram Graph API media")
                if row: metrics.append(row)
            mid=post.get("id")
            if not mid: continue
            try:
                cs=req_json(base+"/"+urllib.parse.quote(mid)+"/comments?"+urllib.parse.urlencode({"fields":"id,text,timestamp,like_count","limit":50,"access_token":token}))
                for cm in cs.get("data",[]):
                    comments.append(comment(entity,"instagram",mid,cm.get("id"),cm.get("text"),cm.get("timestamp"),cm.get("like_count"),0,post.get("permalink",src)))
            except Exception as exc: errors.append({"platform":"instagram_comments","content_id":mid,"error":str(exc)[:200]})
    except Exception as exc: errors.append({"platform":"instagram","error":str(exc)[:240]})
def get_youtube(api_key,video_ids,video_map,metrics,comments,errors):
    for vid in video_ids:
        try:
            url="https://www.googleapis.com/youtube/v3/commentThreads?"+urllib.parse.urlencode({"part":"snippet,replies","videoId":vid,"maxResults":100,"order":"relevance","textFormat":"plainText","key":api_key})
            data=req_json(url)
            source="https://www.youtube.com/watch?v="+vid
            for item in data.get("items",[]):
                sn=item.get("snippet",{}); top=sn.get("topLevelComment",{}); cs=top.get("snippet",{})
                entity=video_map.get(vid)
                if entity:
                    comments.append(comment(entity,"youtube",vid,top.get("id"),cs.get("textDisplay"),cs.get("publishedAt"),cs.get("likeCount"),sn.get("totalReplyCount"),source))
        except Exception as exc: errors.append({"platform":"youtube_comments","video_id":vid,"error":str(exc)[:240]})

def get_x(token,accounts,metrics,errors):
    for a in accounts:
        acct=a.get("platforms",{}).get("x")
        if not acct or acct.get("verification")!="directory_verified": continue
        username=acct["handle"].lstrip("@")
        try:
            u=req_json("https://api.x.com/2/users/by/username/"+urllib.parse.quote(username)+"?user.fields=public_metrics,verified",token)
            user=u.get("data",{}); pm=user.get("public_metrics",{})
            src=acct["url"]
            for name,key in (("followers","followers_count"),("following","following_count"),("post_count","tweet_count")):
                row=metric(a["entity_id"],"x",name,pm.get(key),src,"X API v2 users/by/username")
                if row: metrics.append(row)
            if user.get("id"):
                q=urllib.parse.urlencode({"max_results":10,"exclude":"replies,retweets","tweet.fields":"created_at,public_metrics"})
                posts=req_json("https://api.x.com/2/users/"+str(user["id"])+"/tweets?"+q,token)
                for post in posts.get("data",[]):
                    m=post.get("public_metrics",{}); pid=post.get("id")
                    for name,key in (("post_likes","like_count"),("post_replies","reply_count"),("post_reposts","retweet_count"),("post_quotes","quote_count")):
                        row=metric(a["entity_id"],"x",name,m.get(key),"https://x.com/"+username+"/status/"+str(pid),"X API v2 user posts")
                        if row: metrics.append(row)
        except Exception as exc: errors.append({"platform":"x","entity_id":a["entity_id"],"error":str(exc)[:240]})

def get_news_rss(entities,errors):
    rows=[]
    ns={"g":"http://www.w3.org/2005/Atom"}
    for entity in entities:
        name=entity.get("display_name","").strip()
        if not name: continue
        try:
            q=urllib.parse.urlencode({"q":'"'+name+'" K-pop',"hl":"en","gl":"US","ceid":"US:en"})
            req=urllib.request.Request("https://news.google.com/rss/search?"+q,headers={"User-Agent":"K-POP-DAILY-NewsCollector/1.0"})
            raw=None
            for attempt in range(3):
                try:
                    with urllib.request.urlopen(req,timeout=15) as response: raw=response.read(1_500_000)
                    break
                except urllib.error.HTTPError as exc:
                    if exc.code==429 and attempt<2:
                        retry=exc.headers.get("Retry-After","")
                        try: delay=max(1,min(10,int(retry)))
                        except (TypeError,ValueError): delay=2*(attempt+1)
                        time.sleep(delay)
                        continue
                    raise
            if raw is None: raise RuntimeError("RSS request exhausted retries")
            root=ET.fromstring(raw)
            for item in root.findall(".//item")[:5]:
                title=item.findtext("title") or ""
                link=item.findtext("link") or ""
                pub=item.findtext("pubDate") or ""
                source=item.find("source")
                if title and link:
                    rows.append({"entity_id":entity["entity_id"],"entity_name":name,"title":safe_text(title,300),
                        "url":link,"published_at":pub,"source":safe_text(source.text if source is not None else "Google News",100),
                        "collected_at":NOW.isoformat(timespec="seconds"),"method":"Google News RSS search; discovery only, verify primary source before factual use"})
            time.sleep(0.35)
        except Exception as exc:
            errors.append({"platform":"news_rss","entity_id":entity["entity_id"],"error":str(exc)[:180]})
    seen=set(); unique=[]
    for row in rows:
        if row["url"] not in seen: seen.add(row["url"]); unique.append(row)
    return unique

def persist_chunks(metrics,comments,manifest):
    by_month={}
    for row in metrics:
        month=row["observed_at"][:7]
        by_month.setdefault((row["platform"],month),[]).append(row)
    for (platform,month),new_rows in by_month.items():
        meta=manifest["platforms"][platform]
        chunk=next((x for x in meta["metrics"] if x["month"]==month),None)
        if chunk:
            path=ROOT/chunk["path"]; data=json.loads(path.read_text(encoding="utf-8"))
        else:
            path=SOCIAL/"data"/"metrics"/platform/(month+".json")
            path.parent.mkdir(parents=True,exist_ok=True)
            data={"schema_version":2,"platform":platform,"month":month,"count":0,"records":[]}
            chunk={"month":month,"path":str(path.relative_to(ROOT)),"count":0}; meta["metrics"].append(chunk)
        known={(x.get("entity_id"),x.get("metric"),x.get("observed_at"),x.get("source_url")) for x in data["records"]}
        for row in new_rows:
            key=(row.get("entity_id"),row.get("metric"),row.get("observed_at"),row.get("source_url"))
            if key not in known: data["records"].append(row); known.add(key)
        data["count"]=len(data["records"]); chunk["count"]=data["count"]
        path.write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
        meta["metricCount"]=sum(x["count"] for x in meta["metrics"])
    by_platform={}
    for row in comments: by_platform.setdefault(row["platform"],[]).append(row)
    for platform,new_rows in by_platform.items():
        meta=manifest["platforms"][platform]; path=ROOT/meta["commentsPath"]
        data=json.loads(path.read_text(encoding="utf-8"))
        known={x.get("comment_id") for x in data["records"]}
        for row in new_rows:
            if row.get("comment_id") not in known: data["records"].append(row); known.add(row.get("comment_id"))
        data["count"]=len(data["records"]); meta["commentCount"]=data["count"]
        path.write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")

def main():
    manifest=json.loads((SOCIAL/"data/manifest.json").read_text(encoding="utf-8"))
    entities=[]
    for chunk in manifest["entities"]:
        entities.extend(json.loads((ROOT/chunk["path"]).read_text(encoding="utf-8"))["records"])
    by_id={x["entity_id"]:x for x in entities}
    for platform,meta in manifest["platforms"].items():
        block=json.loads((ROOT/meta["accountPath"]).read_text(encoding="utf-8"))
        for acct in block["records"]:
            entity=by_id.get(acct["entity_id"])
            if entity:
                entity.setdefault("platforms",{})[platform]={k:v for k,v in acct.items() if k not in {"entity_id","platform","provenance"}}
    accounts=entities
    targets=json.loads((ROOT/manifest["collection_targets"]).read_text(encoding="utf-8"))
    metrics=[]; comments=[]; errors=[]; readiness=[]
    tt=os.getenv("TIKTOK_RESEARCH_TOKEN")
    if tt:
        get_tiktok(tt,accounts,int(targets["tiktok_days"]),int(targets["tiktok_max_videos_per_account"]),int(targets["comment_limit_per_video"]),metrics,comments,errors); readiness.append("TikTok Research API attempted")
    else: readiness.append("TikTok skipped: approved Research API token not configured")
    mt=os.getenv("META_ACCESS_TOKEN"); mi=os.getenv("META_IG_USER_ID")
    me=os.getenv("META_IG_ENTITY_ID")
    if mt and mi and me and any(x["entity_id"]==me for x in accounts): get_instagram(mt,mi,me,int(targets["instagram_media_limit"]),metrics,comments,errors); readiness.append("Instagram Graph API attempted for the authorized professional account only")
    else: readiness.append("Instagram skipped: META_ACCESS_TOKEN / META_IG_USER_ID / META_IG_ENTITY_ID (canonical Production entity) not configured")
    yt=os.getenv("YOUTUBE_API_KEY")
    if yt: get_youtube(yt,targets.get("youtube_video_ids",[]),targets.get("youtube_video_map",{}),metrics,comments,errors); readiness.append("YouTube public comments API attempted")
    else: readiness.append("YouTube comments skipped: YOUTUBE_API_KEY not configured")
    xt=os.getenv("X_BEARER_TOKEN")
    if xt: get_x(xt,accounts,metrics,errors); readiness.append("X API v2 public account and post metrics attempted")
    else: readiness.append("X skipped: X_BEARER_TOKEN not configured")
    news=get_news_rss(entities,errors)
    readiness.append("Google News RSS discovery attempted for "+str(len(entities))+" entities; discovery only, primary-source verification required")
    manifest["news"]={"latest_path":"social/collected/news-"+TODAY+".json","count":len(news),"generated_at":NOW.isoformat(timespec="seconds"),"method":"Google News RSS discovery; not primary-source verification"}
    persist_chunks(metrics,comments,manifest)
    payload={"schema_version":1,"generated_at":NOW.isoformat(timespec="seconds"),"timezone":"UTC","metrics":metrics,"comments":comments,"news":news,"errors":errors,"readiness":readiness,
             "privacy":"Commenter usernames/profile URLs are never stored; only public comment text excerpts and source links are retained."}
    OUT.parent.mkdir(parents=True,exist_ok=True); OUT.write_text(json.dumps(payload,ensure_ascii=False,indent=2),encoding="utf-8")
    news_path=ROOT/manifest["news"]["latest_path"]
    news_path.write_text(json.dumps({"generated_at":NOW.isoformat(timespec="seconds"),"count":len(news),"records":news},ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    (SOCIAL/"data/manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    status={"generated_at":NOW.isoformat(timespec="seconds"),"timezone":"UTC","metrics_added":len(metrics),"comments_added":len(comments),"news_items":len(news),"errors":errors,"readiness":readiness,
      "platforms":{"instagram":"attempted" if mt and mi and me else "authorization_required","tiktok":"attempted" if tt else "approval_required","youtube":"attempted" if yt else "key_required","x":"attempted" if xt else "token_required","news_rss":"attempted"}}
    (SOCIAL/"data/collection-status.json").write_text(json.dumps(status,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(json.dumps({"output":str(OUT.relative_to(ROOT)),"metrics":len(metrics),"comments":len(comments),"news":len(news),"errors":len(errors),"readiness":readiness},ensure_ascii=False))
    return 0 if not errors else 2
if __name__=="__main__": sys.exit(main())
