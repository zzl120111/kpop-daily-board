
/* ===== 点击 K-PULSE 返回日期选择 ===== */
(function(){
  const btn=document.getElementById('logoBtn'); if(!btn) return;
  btn.addEventListener('click',()=>{
    const list=(S.arch||[]).slice().sort((a,b)=>b.d.localeCompare(a.d));
    if(!list.length){window.scrollTo({top:0,behavior:'smooth'});return;}
    const grid=list.map((x,i)=>{
      const today=i===0&&x.cur;
      const inner=`<b>${x.d.slice(5).replace('-','/')}</b><em>${today?'今天 · 正在看':(x.cur?'本期':'历史归档')}</em>`;
      return x.cur
        ? `<a class="ditem on" href="javascript:void(0)" data-close>${inner}</a>`
        : `<a class="ditem" href="${x.url}" target="_blank" rel="noopener">${inner}</a>`;
    }).join('');
    window.__openDlg('选择日期',
      `共 ${list.length} 期 · 每日 23:10 自动更新 · 仓库保留最近 10 天`,
      `<div class="dgrid">${grid}</div>
       <div class="dmore">想看全部存档？<a href="https://zzl120111.github.io/kpop-daily-board/" target="_blank" rel="noopener">打开归档总览 ↗</a></div>`);
  });
})();
