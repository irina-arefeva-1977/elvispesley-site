(()=>{
 const head=document.querySelector('.premiere .header'),nav=document.getElementById('mainNav'),toggle=document.getElementById('burgerBtn');
 if(!head||!nav||!toggle)return;
 const small=matchMedia('(max-width:1060px)');
 const back=document.createElement('div');back.className='nav-curtain';back.setAttribute('aria-hidden','true');document.body.append(back);
 function close(){if(nav.classList.contains('is-open'))toggle.click()}
 small.addEventListener('change',()=>{close();head.classList.remove('fold')});
 let last=scrollY,settled;
 addEventListener('scroll',()=>{
  let next=scrollY;
  if(next<80||next<last-6||nav.classList.contains('is-open')||head.contains(document.activeElement))head.classList.remove('fold');
  else if(next>195&&next>last+12&&!head.matches(':hover'))head.classList.add('fold');
  if(Math.abs(next-last)>12)last=next;
  clearTimeout(settled);
  settled=setTimeout(()=>head.classList.remove('fold'),690);
 },{passive:true});
 head.addEventListener('focusin',()=>head.classList.remove('fold'));
 head.addEventListener('pointerenter',()=>head.classList.remove('fold'));
 toggle.addEventListener('click',()=>head.classList.remove('fold'));
 head.querySelector('[data-open-booking]')?.addEventListener('click',close);
 nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open')){close();toggle.focus()}},true);
 const panel=document.querySelector('#elvisPanel');
 if(panel){
  new MutationObserver(()=>{if(!panel.hidden){panel.scrollTop=0;head.classList.remove('fold')}}).observe(panel,{attributes:true,attributeFilter:['hidden']});
 }
})();
