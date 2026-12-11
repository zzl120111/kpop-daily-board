
/* ===== 新闻折叠展开 ===== */
document.addEventListener('click',e=>{
  const h=e.target.closest && e.target.closest('.news .nhead');
  if(!h) return;
  const card=h.closest('.news');
  const open=!card.classList.contains('open');
  card.classList.toggle('open',open);
  h.setAttribute('aria-expanded',open?'true':'false');
});
