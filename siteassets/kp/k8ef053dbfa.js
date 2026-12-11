
(function(){
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const C={"cur": "2026-12-08", "prev": null, "new": [], "out": [], "up": []};
  const row=(t,a,tag,color)=>`<div class="brow2" style="grid-template-columns:1fr 34px">
    <span class="lb" style="color:var(--fg)">${esc(t)} <span style="color:var(--dim)">· ${esc(a)}</span></span>
    <span class="nm" style="color:${color}">${esc(tag)}</span></div>`;
  if(!C||!C.cur){ return; }
  document.getElementById('cmpPrev').textContent = C.prev ? ('VS '+C.prev.slice(5)) : 'NO PREV';
  document.getElementById('cmpNew').innerHTML=(C.new||[]).map(x=>row(x.title,x.artist,'#'+x.rank,'var(--cyan)')).join('')||'<div class="nm">—</div>';
  document.getElementById('cmpUp').innerHTML=(C.up||[]).map(x=>row(x.title,x.artist,'▲'+x.delta,'var(--green)')).join('')||'<div class="nm">—</div>';
  document.getElementById('cmpOut').innerHTML=(C.out||[]).map(x=>row(x.title,x.artist,'#'+x.rank,'var(--red)')).join('')||'<div class="nm">—</div>';
})();
