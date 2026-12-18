#!/usr/bin/env python3
"""Validate that translation packs contain copy keyed by canonical news IDs, not separate records."""
import argparse, hashlib, json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser();parser.add_argument('--date');a=parser.parse_args()
def read(p):return json.loads((ROOT/p).read_text())
manifest=read('locales/manifest.json')
day=a.date or manifest['edition']
master=read(f'daily/{day}.json')
assert master['report_date']==day
locales={'zh-CN','zh-TW','en','ko'}
assert set(manifest['locales'])==locales
base_fields={'tag','summary','source_label','source_tier','time','headline'}
expect={str(i) for i in range(len(master['news']))}
for loc in locales:
  path=ROOT/f'locales/{loc}/daily/{day}.json';raw=path.read_bytes();v=json.loads(raw)
  assert v['locale']==loc and v['edition']==day and v['schema']=='kpulse-edition-copy.v1',loc
  assert set(v['news'])==expect,(loc,"item IDs")
  assert set(v)<= {'schema','locale','edition','method','chart_evidence','news','news_insights'},(loc,"data unexpectedly copied into translation pack")
  if day==manifest['edition']:assert hashlib.sha256(raw).hexdigest()==manifest['locales'][loc]['sha256'],loc
  for key,copy in v['news'].items():
    assert set(copy)==base_fields,(loc,key,"missing or duplicated fact fields")
    assert all(isinstance(x,str) and x.strip() and x.strip()!='—' for x in copy.values()),(loc,key,"empty translation")
    # Dates/times appear as translatable display copy, but the underlying KST time cannot change.
    master_item=master['news'][int(key)]; when=master_item.get('time','')
    from re import findall
    assert findall(r'\b\d{1,2}:\d{2}\b',when)==findall(r'\b\d{1,2}:\d{2}\b',copy['time']),(loc,key,when,copy['time'])
  assert all(x.get('source','').startswith('https://') for x in master['news']),"missing canonical source"
print(f'PASS: four locale packs share the {len(expect)} canonical story IDs, verified clocks, and one source per story')

# This generated lookup is the same canonical member record, not an authored copy.
from re import search
roster=read('artists/member-profiles.json')
compiled=(ROOT/'artists/shared-member-facts-v1.js').read_text()
shared=json.loads(search(r'const rows=(.+?);const groups=',compiled).group(1))
assert set(shared)=={r['id'] for r in roster['records']}
for r in roster['records']:
 for key,value in shared[r['id']].items():assert value==r.get(key),(r['id'],key)
print(f'PASS: all {len(shared)} in-drawer member facts match the one published catalog')
ui_rows={}
for loc in locales:
 cfg=manifest['locales'][loc]
 if 'ui_path' not in cfg:continue
 raw=(ROOT/'locales'/cfg['ui_path']).read_bytes();copy=json.loads(raw)
 assert copy['schema']=='kpulse-ui-interface.v1' and copy['locale']==loc
 assert hashlib.sha256(raw).hexdigest()==cfg['ui_sha256']
 assert all(isinstance(t,str) and t.strip() for t in copy['strings'].values())
 ui_rows[loc]=copy['strings']
if ui_rows:
 assert set(ui_rows)==locales
 assert all(set(u)==set(ui_rows['zh-CN']) for u in ui_rows.values())
 for key in ['mine.title','quality.title','controls.archive','meta.title']:
  assert ui_rows['zh-CN'][key]!=ui_rows['zh-TW'][key],key
 print(f'PASS: {len(ui_rows["en"])} stable interface keys across four separately authored locale packs')

for loc,cfg in manifest.get('regional_interfaces',{}).items():
 assert loc in ('zh-HK','zh-MO') and cfg['common_locale']=='zh-TW'
 rb=(ROOT/'locales'/cfg['ui_path']).read_bytes();r=json.loads(rb)
 assert r['locale']==loc and hashlib.sha256(rb).hexdigest()==cfg['sha256']
 assert set(r['regional_overrides'])<=set(ui_rows['zh-TW']) and r.get('regional_note')
print('PASS: regional Traditional Chinese overrides have explicit evidence boundary notes')
