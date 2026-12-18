(() => {
 const host=document.getElementById('kpCatalogAudit');
 if(!host)return;
 const source='https://github.com/zzl120111/kpop-daily-data/blob/main/public/artist-library/catalog-review-status.json';
 const mk=(tag,text)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;return e;};
 const tile=document.querySelector('#pTile [data-go="#quality"]');
 if(tile){
  tile.querySelector('.pt-v').textContent='复核';
  tile.querySelector('.pt-n').textContent='按资料类型与缺项查看';
  const bar=tile.querySelector('.pt-b'); if(bar)bar.hidden=true;
 }
 Promise.all(['./siteassets/kp/catalog-quality-data.json','./artists/release.json'].map(path=>fetch(path).then(r=>{if(!r.ok)throw Error(path);return r.json();}))).then(([q,lib])=>{
  if(q.source_version!==lib.version||q.source_commit!==lib.data_commit) throw Error('验收统计与资料包版本未对齐');
  const body=mk('div');body.className='kp-radar-data';
  body.append(mk('strong','公开艺人资料库 v'+lib.version+' · '+q.artist_profiles+' 条艺人档案'));
  body.append(mk('p','K-pop 团体档案 '+q.groups+' 条；出道、公司、成员三项都有填 '+q.core_fields+'/'+q.groups+'。这只是字段覆盖，不代表三项都重新查过。'));
  const value=mk('p'); value.className='kp-radar-reading';value.setAttribute('aria-live','polite');
  const pick=(row,button)=>{
    body.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    value.textContent=row.label+'：'+row.present+'/'+row.total+'。'+(row.total-row.present)+' 份'+(row.gap||'尚未填写')+'。'+(row.meaning||'');
  };
  body.append(value);
  const fields=[...q.fields.map(x=>({...x,total:q.groups})),
    {label:'本轮有来源的团体复核',present:q.curated_groups,total:q.groups,gap:'尚未纳入本轮来源复核',meaning:'不代表旧档案完全没有来源。'},
    {label:'已发布成员档案带来源',present:q.sourced_member_cards,total:q.member_cards}];
  let first;
  for(const row of fields){
    const b=mk('button');b.type='button';b.className='kp-radar-metric';b.setAttribute('aria-pressed','false');
    b.append(mk('span',row.label),mk('b',row.present+'/'+row.total),mk('small',(100*row.present/row.total).toFixed(1)+'%'));
    b.addEventListener('click',()=>pick(row,b));body.append(b);if(!first)first=b;
  }
  pick(fields[0],first);
  const note=mk('p','有公司字段不代表经纪关系已核实；有成员链接不代表名单完整；曲风缺项不从团体代际推断。已发布成员的来源比例只覆盖已发布子集。');
  const link=mk('a','查看全库缺项与复核队列');link.href=source;link.target='_blank';link.rel='noopener noreferrer';
  body.append(note,link);host.replaceChildren(body);
  if(tile){tile.querySelector('.pt-v').textContent=q.core_fields+'/'+q.groups;tile.querySelector('.pt-n').textContent='团体三项字段有值 · 不是复核率';}
 }).catch(()=>{host.textContent='本次资料库统计尚未加载或与版本不一致，旧快照仅供回看。';});
})();
