#!/usr/bin/env python3
"""Render all dated Board editions using one layout, from verified public inputs."""
from argparse import ArgumentParser
from datetime import date
from html import escape as h
import json
from pathlib import Path
import re
from urllib.parse import urlsplit
ROOT=Path(__file__).resolve().parents[1]
LANG=('zh-CN','zh-TW','en','ko')

def url(s):
    o=urlsplit(s)
    if o.scheme!='https' or not o.hostname or o.username: raise ValueError(s)
    return h(s,quote=True)

def render(d,previous):
    day=date.fromisoformat(d['report_date']).isoformat()
    date.fromisoformat(previous)
    locale=d['localizations']
    assert all(x in locale for x in LANG) and d['release_status']=='published_daily'
    texts=locale['zh-CN']
    charts=d['platforms']
    assert len({x['key'] for x in charts})==len(charts)
    assert sum(len(x['rows']) for x in charts)==d['row_count']
    fields={}
    fields['DESCRIPTION']='K-PULSE '+day+' 每日音源与新闻'
    fields['DOCUMENT_TITLE']='K-POP 每日音源 &amp; 新闻看板 · '+h(day)
    fields['PREVIOUS']=previous+'.html'
    fields['DATA_FILE']=day+'.json'
    fields['DATE']=h(day)
    fields['HEADLINE']=h(texts['title'])
    fields['DATE_LINE']=h(texts['date'])
    fields['SUMMARY']=h(texts['summary'])
    fields['STATS']=''.join('<div class="hstat"><div class="n">'+str(n)+'</div></div>' for n in (len(charts),d['row_count'],len(d['news'])))
    fields['PERIOD_NOTE']='<strong>'+h(texts['note'][0])+'</strong> '+h(texts['note'][1])
    fields['TOPS']=''.join(f'<li><span>{h(x["name"])}</span><b>{h(x["rows"][0]["title"])}</b><small>{h(x["rows"][0]["artist"])}</small></li>' for x in charts[:4] if x['rows'])
    fields['NEWS']=''.join(f'<article class="glass panel"><small>{h(x["tag"])} · {h(x["time"])}</small><h3>{h(x["title"])}</h3><p>{h(x["summary"])}</p><a href="{url(x["source"])}">{h(x["source_text"])} ↗</a></article>' for x in d['news'])
    fields['FOUND_INITIAL']='本页 '+str(d['row_count'])+' 条榜单记录'
    all_html=[]
    for x in charts:
        rows=x['rows'];assert re.fullmatch(r'[a-z][a-z0-9_]*',x['key'])
        assert [r['rank'] for r in rows]==list(range(1,len(rows)+1))
        line=''.join(f'<tr><td>{r["rank"]}</td><th scope="row">{h(r["title"])}</th><td>{h(r["artist"])}</td></tr>' for r in rows)
        all_html.append(f'<details id="{x["key"]}" class="glass panel"><summary><strong>{h(x["name"])}</strong> <small>{len(rows)} 条</small></summary><p>{h(x["period"])}。<a href="{url(x["url"])}">原榜 ↗</a> · <a href="{url(x["evidence"])}">留存证据 ↗</a></p><table><thead><tr><th scope="col">排名</th><th scope="col">歌曲</th><th scope="col">原始艺人署名</th></tr></thead><tbody>{line}</tbody></table></details>')
    fields['BOARDS']=''.join(all_html)
    fields['GAPS']='<strong>'+h(texts['note'][2])+'</strong> '+h(texts['note'][3])
    fields['FOOTER']=h(texts['foot'])
    fields['LOCALIZED']=json.dumps(locale,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
    template=(ROOT/'templates/daily-edition.html').read_text()
    found=set(re.findall(r'@@([A-Z_]+)@@',template));assert found==set(fields),(found,set(fields))
    return re.sub(r'@@([A-Z_]+)@@',lambda m:fields[m[1]],template)

def main():
    p=ArgumentParser()
    p.add_argument("data",type=Path);p.add_argument("--previous",required=True)
    p.add_argument("--out",required=True,type=Path);p.add_argument("--check",action="store_true")
    a=p.parse_args();d=json.loads(a.data.read_text());body=render(d,a.previous)
    if a.check:assert a.out.read_text()==body
    else:a.out.write_text(body)
    print("PASS: one daily template, unchanged source ranks, localized presentational strings")
if __name__=="__main__": main()
