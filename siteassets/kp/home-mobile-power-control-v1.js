/* Animation settings are unchanged by default. This is an explicit phone-only opt-in. */
(()=>{
 "use strict";
 const key='kpulse.display.mobile-saver.v1',phone=matchMedia('(max-width: 760px) and (pointer: coarse)');
 const root=document.documentElement;
 let saved=false;try{saved=localStorage.getItem(key)==='on';}catch(_){}
 const strings={
  'zh-CN':['省电模式','关闭','开启','切换省电模式'],
  'zh-TW':['省電模式','關閉','開啟','切換省電模式'],
  'zh-HK':['慳電模式','關閉','開啟','切換慳電模式'],
  'zh-MO':['省電模式','關閉','開啟','切換省電模式'],
  en:['Battery saver','Off','On','Toggle battery saver'],
  ko:['절전 모드','꺼짐','켜짐','절전 모드 전환']
 };
 let button,label;
 function sync(){
  root.classList.toggle('kp-mobile-saver',phone.matches&&saved);
  if(!button)return;
  const copy=strings[root.lang]||strings['zh-CN'];
  label.textContent=copy[0];button.textContent=copy[saved?2:1];
  button.setAttribute('aria-pressed',String(saved));button.setAttribute('aria-label',copy[3]);
 }
 sync();
 function setup(){
  button=document.getElementById('kpPowerSaver');label=document.getElementById('kpPowerLabel');
  if(!button||!label)return;
  button.addEventListener('click',()=>{
   if(!phone.matches)return;
   saved=!saved;let stored=false;try{localStorage.setItem(key,saved?'on':'off');stored=localStorage.getItem(key)===(saved?'on':'off');}catch(_){}
   sync();
   // Reinitialize effects skipped during saver boot. First-time enable needs no reload.
   if(!saved&&stored)location.reload();
  });
  document.addEventListener('kp:locale',sync);
  phone.addEventListener('change',sync);sync();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
