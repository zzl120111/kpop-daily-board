/* Responsive categorical rank chart, shared by the formal artist and track drawers. */
(() => {
  const day = /^\d{4}-\d{2}-\d{2}$/;
  const safe = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fmt = date => date.slice(5).replace('-','/');
  const nights = (a,b) => (Date.parse(b)-Date.parse(a))/86400000;
  function rankModel(raw, snapshots){
    const map=new Map();
    for(const row of raw||[]){
      const [d,r]=row;
      if(day.test(d)&&Number.isInteger(r)&&r>0)map.set(d,Math.min(r,map.get(d)??Infinity));
    }
    const dates=[...new Set([...snapshots,...map.keys()].filter(d=>day.test(d)))].sort();
    return dates.map(d=>({d,r:map.get(d)??null}));
  }
  function pathSegments(points){
    const out=[];let segment=[];
    for(const p of points){
      const prev=segment.at(-1);
      if(p.r===null||(prev&&nights(prev.d,p.d)!==1)){
        if(segment.length)out.push(segment); segment=[];
      }
      if(p.r!==null)segment.push(p);
    }
    if(segment.length)out.push(segment);
    return out;
  }
  class KPRankChart extends HTMLElement {
    connectedCallback(){
      if(this.observer)return;
      this.lastWidth=0;this.points=rankModel(this.read('points'),this.read('dates'));
      this.sel=this.points.findLastIndex(p=>p.r!==null);
      this.observer=new ResizeObserver(()=>this.render()); this.observer.observe(this);
      this.render();
    }
    disconnectedCallback(){this.observer?.disconnect();this.observer=null;}
    read(k){try{const n=JSON.parse(this.dataset[k]||'[]'); return Array.isArray(n)?n:[];}catch(e){return [];}}
    render(){
      const width=Math.round(this.clientWidth); if(!width||width===this.lastWidth)return;this.lastWidth=width;
      const values=this.points.filter(p=>p.r!==null).map(p=>p.r);
      if(!values.length){this.innerHTML='<p class="kp-rank-empty">这个平台没有可用的排名记录。</p>';return;}
      const l=width<400?39:47,r=20,t=18,h=width<460?174:224,b=h-33;
      const lo=Math.min(...values),hi=Math.max(...values);
      const scales=[1,2,5,10,15,20,25,50,100,200,500,1000];
      const step=scales.find(n=>n>=Math.max(1,(hi-lo)/3))||Math.ceil((hi-lo)/3);
      const top=Math.max(1,Math.floor((lo-step*.25)/step)*step);
      const bot=Math.max(top+step*2,Math.ceil((hi+step*.25)/step)*step);
      const x=i=>this.points.length===1?(l+width-r)/2:l+(width-l-r)*i/(this.points.length-1);
      const y=v=>t+(b-t)*(v-top)/(bot-top);
      const ticks=[top];
      for(let u=Math.ceil(top/step)*step;u<=bot;u+=step)if(u>top&&y(u)-y(top)>12)ticks.push(u);
      const axis=ticks.map(u=>'<g class="kr-grid"><line x1="'+l+'" x2="'+(width-r)+'" y1="'+y(u)+'" y2="'+y(u)+'"/><text x="'+(l-8)+'" y="'+(y(u)+4)+'" text-anchor="end">#'+u+'</text></g>').join('');
      const each=Math.ceil(this.points.length/Math.max(2,Math.floor((width-l-r)/47)));
      const pts=this.points.map((p,i)=>({...p,i,x:x(i),y:p.r===null?null:y(p.r)}));
      const labels=pts.map((p,i)=>{
        if(i!==0&&i!==pts.length-1&&(i%each!==0||i+each*.6>=pts.length-1))return '';
        return '<text class="kr-date'+(p.r===null?' kr-miss':'')+'" x="'+p.x+'" y="'+(b+22)+'" text-anchor="middle">'+fmt(p.d)+'</text>';
      }).join('');
      const gap=pts.map((p,i)=>i&&nights(pts[i-1].d,p.d)>1?
        '<path class="kr-break" d="M'+(p.x+pts[i-1].x)/2+','+t+' V'+b+'"><title>两次归档之间没有连续快照</title></path>':'').join('');
      const line=pathSegments(pts).filter(seg=>seg.length>1).map(seg=>'<path class="kr-path" d="M'+seg.map(p=>p.x.toFixed(2)+','+p.y.toFixed(2)).join(' L')+'"/>').join('');
      const rail=pts.map(p=>p.r===null?'':('<circle class="kr-dot" data-i="'+p.i+'" cx="'+p.x+'" cy="'+p.y+'" r="3.9"/>')).join('');
      this.innerHTML='<div class="kr-caption"><b>'+safe(this.dataset.platform)+'</b><span>每日最佳位次 · 数字越小，排名越好</span></div>'
        +'<div class="kr-control" role="group" aria-label="用左右方向键查看快照名次" tabindex="0">'
        +'<svg viewBox="0 0 '+width+' '+h+'" aria-hidden="true">'+axis+gap+line+rail+labels
        +'<line class="kr-cursor" y1="'+t+'" y2="'+b+'"/><circle class="kr-selected" r="6"/>'
        +'</svg></div><div class="kr-readout" aria-live="polite"></div>';
      const box=this.querySelector('.kr-control');
      const show=i=>{
        const p=pts[i]; if(!p)return;
        this.sel=i;
        const cursor=this.querySelector('.kr-cursor'),marker=this.querySelector('.kr-selected');
        cursor.setAttribute('x1',p.x);cursor.setAttribute('x2',p.x);
        marker.style.display=p.r===null?'none':'';
        if(p.r!==null){marker.setAttribute('cx',p.x);marker.setAttribute('cy',p.y);}
        this.querySelector('.kr-readout').innerHTML='<time datetime="'+p.d+'">'+p.d+'</time><strong>'+ (p.r===null?'暂无名次':'#'+p.r)+'</strong>';
      };
      const pick=e=>{
        const rect=box.getBoundingClientRect(), xx=(e.clientX-rect.left)*width/rect.width;
        const i=this.points.length===1?0:Math.round((xx-l)*(this.points.length-1)/(width-l-r));
        show(Math.min(pts.length-1,Math.max(0,i)));
      };
      box.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')pick(e);});
      box.addEventListener('click',pick);
      box.addEventListener('keydown',e=>{
        const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
        if(!dir)return;
        e.preventDefault();
        show(Math.max(0,Math.min(pts.length-1,this.sel+dir)));
      });
      show(this.sel);
    }
  }
  if(!customElements.get('kp-rank-chart'))customElements.define('kp-rank-chart',KPRankChart);
})();
