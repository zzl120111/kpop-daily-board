
window.__fz=(function(){
  function norm(v){return String(v==null?'':v).normalize('NFKC').toLowerCase()
    .replace(/[\u0300-\u036f]/g,'').replace(/[\s\u00b7\-_,.'"“”‘’()\[\]{}（）【】·・\/]+/g,'');}
  return function(hay,q){
    var h=norm(hay), k=norm(q);
    if(!k) return 1;
    if(h.indexOf(k)>=0) return 3;
    var tk=String(q).trim().split(/\s+/).map(norm).filter(Boolean);
    if(tk.length>1&&tk.every(function(t){return h.indexOf(t)>=0})) return 2;
    if(k.length>=2){var i=0;for(var j=0;j<h.length;j++){if(h[j]===k[i]){i++;if(i===k.length)return 2;}}}
    return 0;
  };
})();
(function(){try{
  var t=localStorage.getItem('kpulse.theme')||'auto';
  var dark=t==='dark'||(t==='auto'&&!matchMedia('(prefers-color-scheme: light)').matches);
  document.documentElement.setAttribute('data-theme',dark?'dark':'light');
}catch(e){document.documentElement.setAttribute('data-theme','dark')}})();
