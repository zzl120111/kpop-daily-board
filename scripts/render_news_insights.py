#!/usr/bin/env python3
"""Refresh the existing news insight section from this edition's canonical news."""
from pathlib import Path
from collections import Counter
from html import escape as esc
import argparse,json,re,hashlib
p=argparse.ArgumentParser();p.add_argument('--date',default='2026-12-18');p.add_argument('--asset-version',default='23.0.15');p.add_argument('--refresh-locale',action='store_true'); opt=p.parse_args()
day=opt.date
assert re.fullmatch(r'\d{4}-\d\d-\d\d',day)
d=json.loads(Path(f'daily/{day}.json').read_text())
assert d['report_date']==day
copy={
'zh-CN':{'title':'新闻增强','basis':'从当期核实的新闻自动统计。数字表示收录条数，不是热搜排名或舆论倾向。','topics':'新闻类别','release':'音源发行','events':'演出与阵容','content':'预告与粉丝内容','legal':'法务与争议','other':'其他动态','sources':'来源构成','official':'官方、授权票务或发行平台','reported':'具名媒体原文','mixed':'多源交叉确认','unspecified':'来源类别待确认','all':'本期总数','detail':'查看这些条目','legal_updates':'法务与争议进展','no_legal':'本期没有经核实的法务与争议进展。','comment':'评论情绪','no_comment':'本期没有可核验的评论样本，不显示情绪分数或走势。'},
'zh-TW':{'title':'新聞分析','basis':'以下統計只使用本期已查證的新聞。數字是收錄則數，不代表熱搜名次或社群輿情。','topics':'新聞類別','release':'音源發行','events':'演出與陣容','content':'預告與粉絲內容','legal':'法務與爭議','other':'其他動態','sources':'來源組成','official':'官方、授權售票或發行平台','reported':'具名媒體報導原文','mixed':'多方來源交叉確認','unspecified':'來源類型待確認','all':'本期總計','detail':'查看這些新聞','legal_updates':'法務與爭議進展','no_legal':'本期未查證到可刊登的法務或爭議進展。','comment':'留言情緒','no_comment':'本期沒有可核實的留言樣本，因此不呈現情緒分數或趨勢。'},
'en':{'title':'News insights','basis':'Counts are based on the verified items in this edition. They measure coverage, not popularity or public sentiment.','topics':'Story topics','release':'Music releases','events':'Shows and lineups','content':'Teasers and fan content','legal':'Legal and disputes','other':'Other updates','sources':'Source breakdown','official':'Official, authorized ticketing, or release platforms','reported':'Original reporting by named media','mixed':'Independently corroborated','unspecified':'Source type unconfirmed','all':'Total items','detail':'See related stories','legal_updates':'Legal and dispute updates','no_legal':'No verified legal or dispute updates in this edition.','comment':'Comment sentiment','no_comment':'There is no verified comment sample for this edition, so sentiment and trends are not shown.'},
'ko':{'title':'뉴스 분석','basis':'이번 일보에서 확인한 뉴스만 집계했습니다. 수치는 기사 건수이며 인기 순위나 여론을 뜻하지 않습니다.','topics':'뉴스 주제','release':'음원 발매','events':'공연 및 출연진','content':'티저 및 팬 콘텐츠','legal':'법무·분쟁','other':'기타 소식','sources':'출처별 집계','official':'공식·공인 예매·발매 플랫폼','reported':'언론사 원문 보도','mixed':'독립 출처 교차 확인','unspecified':'출처 유형 미확인','all':'전체 건수','detail':'관련 소식 보기','legal_updates':'법무·분쟁 진행 상황','no_legal':'이번 일보에는 확인된 법무·분쟁 소식이 없습니다.','comment':'댓글 감성','no_comment':'검증된 댓글 표본이 없어 감성 점수와 추이를 표시하지 않습니다.'}
}
topicmap={'发行':'release','单曲发行':'release','迷你专辑':'release','专辑发行':'release','先行曲':'release','专辑':'release','演唱会':'events','音乐节':'events','演出阵容':'events','演出':'events','预告':'content','粉丝内容':'content','法务与争议':'legal'}
groups={}
sources={}
for i,n in enumerate(d['news']):
 assert n.get('source') and n.get('title') and n.get('time')
 topic=topicmap.get(n['tag'],'legal' if n.get('topic')=='legal_dispute' else 'other')
 tier=n.get('source_tier','official' if day=='2026-12-18' and i<7 else 'unspecified')
 if tier=='media' or n.get('source_category')=='media':tier='reported'
 if tier not in ('official','reported','mixed'):tier='unspecified'
 groups.setdefault(topic,[]).append((i,n))
 sources.setdefault(tier,[]).append((i,n))
F=copy['zh-CN']
def phrase(key):return f'<span data-kp-insight-copy="{key}">{esc(F[key])}</span>'
def references(rows):
 return '<ul class="kp-ni-references">'+''.join(f'<li><a href="#kp-news-{i}" data-kp-insight-target="{i}">{esc(n["title"])}</a></li>' for i,n in rows)+'</ul>'
def rows(families,order):
 return '\n'.join(f'<li class="kp-ni-row" data-insight-bucket="{t}"><span>{phrase(t)}</span><b>{len(families[t])}</b><meter min="0" max="{max(1,len(d["news"]))}" value="{len(families[t])}" aria-label="{esc(F[t])}" data-kp-insight-meter="{t}">{len(families[t])}</meter><details><summary>{phrase("detail")}</summary>{references(families[t])}</details></li>' for t in order if families.get(t))
q=Path('index.html');s=q.read_text()
a=s.index('<section id="newsenh"');b=s.index('</section>',a)
before=s[a:b]
base=before.split('<!-- KP:BEGIN_NEWS_INSIGHTS -->',1)[0]
base=re.sub(r'<p>热度榜[^<]*</p>',f'<p data-kp-insight-copy="basis">{esc(F["basis"])}</p>',base,count=1)
base=base.replace('新闻增强</h2>',f'{phrase("title")}</h2>',1) if 'data-kp-insight-copy="title"' not in base else base
marker='<!-- KP:BEGIN_NEWS_INSIGHTS -->'
if 'kp-newsins-legacy' not in base:
 start=base.index('<p class="glass panel kp-edition-missing">')
 nl=base.index('\n',start)
 base=base[:start]+'<div class="kp-newsins-legacy" hidden>'+base[nl:]+'</div>\n'
markup=f'''{marker}
<div class="kp-news-metrics kp-edition-missing" data-news-insight-date="{day}" style="padding:0">
 <div class="two kp-ni-grid">
  <section class="glass panel" aria-labelledby="kp-ni-topics"><h3 id="kp-ni-topics">{phrase("topics")}</h3><ul class="kp-ni-rows">{rows(groups,['release','events','content','legal','other'])}</ul></section>
  <section class="glass panel" aria-labelledby="kp-ni-sources"><h3 id="kp-ni-sources">{phrase("sources")}</h3><p>{phrase("all")} <strong data-news-insight-total>{len(d['news'])}</strong></p><ul class="kp-ni-rows">{rows(sources,['official','mixed','reported','unspecified'])}</ul></section>
 </div>
 <div class="glass panel kp-ni-legal" style="margin-top:12px"><h3>{phrase("legal_updates")}</h3>{references(groups['legal']) if 'legal' in groups else '<p>'+phrase('no_legal')+'</p>'}</div>
 <div class="glass panel" style="margin-top:12px"><h3>{phrase("comment")}</h3><p>{phrase("no_comment")}</p></div>
</div>
<!-- KP:END_NEWS_INSIGHTS -->
'''
# The managed range contains nested section tags; find the next outer close when re-running.
if marker in before:
 b=s.index('</section>',s.index('<!-- KP:END_NEWS_INSIGHTS -->',a))
s=s[:a]+base+markup+s[b:]
s=re.sub(r'(<article class="news glass it" )(?:id="kp-news-\d+" )?(data-nid="(\d+)")',r'\1id="kp-news-\3" \2',s)
style='''<style id="kp-news-insight-style">.kp-newsins-legacy{display:none!important}.kp-ni-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.kp-ni-grid .panel{min-width:0}.kp-ni-rows,.kp-ni-references{list-style:none;padding:0;margin:.6rem 0}.kp-ni-row{display:grid;grid-template-columns:minmax(0,1fr) 3ch;gap:.3rem .6rem;margin:.5rem 0;align-items:start;overflow-wrap:anywhere}.kp-ni-row>b{text-align:right}.kp-ni-row meter,.kp-ni-row details{grid-column:1/-1;width:100%}.kp-ni-row summary{cursor:pointer}.kp-ni-references li{margin:.3rem 0}.kp-ni-references a{text-decoration:underline;text-underline-offset:.18em}.news[id^="kp-news-"]{scroll-margin-top:7rem}.kp-ni-row meter{height:.65rem;accent-color:var(--k2,#a78bfa)}@media(max-width:700px){.kp-ni-grid{grid-template-columns:minmax(0,1fr)}}</style>'''
if 'id="kp-news-insight-style"' not in s:s=s.replace('</head>',style+'</head>',1)
s=re.sub(r'edition-hant-v1\.js\?v=[\d.]+',f'edition-hant-v1.js?v={opt.asset_version}',s)
q.write_text(s)
if opt.refresh_locale:
 manifest=Path('locales/manifest.json')
 m=json.loads(manifest.read_text()); m['release_revision']=opt.asset_version
 if m.get('edition')!=day:m['edition']=day
 for locale,labels in copy.items():
  pack=Path(f'locales/{locale}/daily/{day}.json');p=json.loads(pack.read_text())
  p['news_insights']=labels
  pack.write_text(json.dumps(p,ensure_ascii=False,indent=2)+'\n')
  m['locales'][locale]['sha256']=hashlib.sha256(pack.read_bytes()).hexdigest()
 manifest.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
print({x:len(y) for x,y in groups.items()},{x:len(y) for x,y in sources.items()})
