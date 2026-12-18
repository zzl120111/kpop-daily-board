(() => {
  const dialog=document.getElementById('kpSections'), trigger=document.getElementById('kpSectionsButton');
  if(!dialog||!trigger)return;
  const grid=dialog.querySelector('.kp-sections-list');
  const links=document.querySelectorAll('nav .navin > a');
  for(const src of links){
    const href=src.getAttribute('href');
    const title=src.textContent.trim();
    if(!href||!title) continue;
    if(href==='javascript:void(0)'){
      const action=title==='提醒中心'?()=>window.openNotice?.():title==='资料库'?()=>window.openLib?.():null;
      if(!action)continue;
      const b=document.createElement('button');b.type='button';b.textContent=title;
      b.addEventListener('click',()=>{dialog.close();action();});grid.append(b);continue;
    }
    const u=new URL(href,location.href);
    if(u.origin!==location.origin)continue;
    const link=document.createElement('a');link.href=href;link.textContent=title;
    link.addEventListener('click',e=>{
      dialog.close();
      if(href.startsWith('#')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey){
        const id=href.slice(1), target=document.getElementById(id);
        if(!target)return;
        e.preventDefault();
        history.pushState(null,'',href);
        target.classList.add('in');
        target.scrollIntoView({block:'start'});
      }
    });
    grid.append(link);
  }
  trigger.addEventListener('click',()=>{dialog.showModal();trigger.setAttribute('aria-expanded','true');});
  dialog.addEventListener('close',()=>trigger.setAttribute('aria-expanded','false'));
  dialog.querySelector('button[data-kp-menu-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
})();
