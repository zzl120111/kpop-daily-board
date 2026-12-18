"""Validate identity evidence and regenerate the public, synchronous data asset."""
import json, re, argparse
from datetime import date
from pathlib import Path
from urllib.parse import urlsplit
r=Path(__file__).resolve().parents[1]
d=json.loads((r/'artists/identity-evidence.json').read_text())
assert d['schema']=='kpulse-sourced-member-identities.v1'
ids={v['id'] for v in d['people']}
assert len(ids)==len(d['people'])
norm=lambda s:re.sub(r'[^a-z0-9]+','',s.casefold())
for key,src in d['sources'].items():
    url=urlsplit(src['url'])
    assert url.scheme=='https' and url.hostname and url.username is None and src['publisher'],key
for person in d['people']:
    assert re.fullmatch('[a-z0-9]+(?:-[a-z0-9]+)*',person['id']) and person['stage']
    aliases=[s.casefold() for s in person['aliases']]
    assert len(set(aliases))==len(aliases)
    assert person['memberships'] or person['solo_evidence'] in d['sources']
    rows=person['memberships'];assert len({norm(x['group']) for x in rows})==len(rows)
    for x in rows:
        assert x['status'] in ('listed','former','historical') and x['evidence']
        assert all(k in d['sources'] for k in x['evidence'])
        assert 'departure' not in x
        if x.get('evidence_date'): assert date.fromisoformat(x['evidence_date'])<=date.fromisoformat(d['checked_at'])
for o in d['recordings']:
    assert o['person_id'] in ids and o['album'] and len(o['evidence'])>=2
    assert all(x in d['sources'] for x in o['evidence'])
    assert o['exact_titles'] and o['exact_credits']
for combo in (('ive-anyujin','and2ble-han-yujin'),('itzy-yuna','aoa-yuna'),('got7-youngjae','tws-youngjae'),('got7-jinyoung','jy-park','b1a4-jinyoung'),('nmixx-jiwoo','hearts2hearts-jiwoo'),('twice-chaeyoung','blackpink-rose','fromis9-chaeyoung')):
    assert set(combo)<=ids
for g in d.get('group_aliases',[]):
    assert g['name'] and g['aliases'] and all(x['kind'] in ('fan','regional','official') and x['name'] and x.get('source') in d['sources'] for x in g['aliases'])
arg=argparse.ArgumentParser();arg.add_argument('--build',action='store_true');a=arg.parse_args()
text='/* Generated from identity-evidence.json; names are lookup aliases, never joining keys. */\nwindow.KPIdentityEvidence=Object.freeze('+json.dumps(d,ensure_ascii=False,separators=(',',':'))+');\n'
f=r/'artists/identity-evidence-v1.js'
if a.build:f.write_text(text)
else:assert f.read_text()==text
print(f"PASS: {len(ids)} distinct sourced people and {sum(len(x['memberships'])>1 for x in d['people'])} sourced multi-group profiles")
