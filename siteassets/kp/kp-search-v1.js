/* Local search. Fuzzy hits are suggestions, never artist identity evidence. */
(() => {
  const words=s=>String(s??'').normalize('NFKC').toLowerCase().normalize('NFD')
    .replace(/([a-z])\p{M}+/gu,'$1').normalize('NFC').match(/[\p{L}\p{N}]+/gu)||[];
  const compact=s=>words(s).join('');
  const query=s=>{const ts=words(String(s??'').slice(0,120));return {ts,key:ts.join('')};};
  const close=(a,b)=>{
    if(!/^[a-z0-9]{4,40}$/.test(a)||!/^[a-z0-9]{3,41}$/.test(b)||Math.abs(a.length-b.length)>1)return false;
    const i=[...a].findIndex((c,j)=>c!==b[j]);
    if(i<0)return Math.abs(a.length-b.length)===1;
    if(a.length===b.length)return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
    return a.length>b.length?a.slice(i+1)===b.slice(i):a.slice(i)===b.slice(i+1);
  };
  function score(s,primary,context=[],typos=true){
    const q=typeof s==='object'?s:query(s);if(!q.key)return 0;
    const names=[primary].flat().filter(Boolean).map(x=>[words(x),compact(x)]);
    let best=0;
    for(const [w,k] of names){
      if(k===q.key)return 100;
      if(w.includes(q.key))best=Math.max(best,85);
      if(k.startsWith(q.key))best=Math.max(best,70);
      else if(k.includes(q.key))best=Math.max(best,60);
      else if(typos&&(close(q.key,k)||w.some(x=>close(q.key,x))))best=Math.max(best,24);
    }
    const extra=[context].flat().filter(Boolean).map(compact);
    if(extra.some(k=>k.includes(q.key)))best=Math.max(best,45);
    if(q.ts.length>1&&q.ts.every(t=>[...names.map(n=>n[1]),...extra].some(k=>k.includes(t))))best=Math.max(best,55);
    return best;
  }
  function filterCards(input,rows,eligible,fields,report){
    const locate=rows[0]?.parentElement;
    function refresh(){
      const q=query(input.value);
      const sorted=rows.map((row,i)=>({row,i,s:q.key?score(q,...fields(row)):1}))
        .sort((a,b)=>b.s-a.s||a.i-b.i);
      let count=0;
      for(const {row,s} of sorted){
        row.hidden=!eligible(row)||!s;
        if(!row.hidden)count++;
        if(locate)locate.append(row);
      }
      report(count);
    }
    input.addEventListener('input',e=>{if(!e.isComposing)refresh();});
    input.addEventListener('compositionend',refresh);
    return refresh;
  }
  window.KPSearch=Object.freeze({query,score,filterCards});
})();
