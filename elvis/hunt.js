// The interactive target lives in viewport coordinates, independent of the animated actor.
window.makeElvisHunt=function(target,{stop,replay,onWin}){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const hud=document.createElement('div'),ring=document.createElement('div');
 const shield=document.createElement('div');
 shield.className='hunt-screen';shield.hidden=true;
 shield.setAttribute('aria-hidden','true');
 const hudTitle='Поймай колтун';
 hud.className='hunt-bar';hud.hidden=true;
 hud.innerHTML='<span class="hunt-title"></span><span class="hunt-seconds"></span><button type="button" class="hunt-replay">Ещё раз</button><button type="button" class="hunt-close" aria-label="Закрыть игру">×</button><i></i>';
 ring.className='hunt-halo';ring.hidden=true;
 target.classList.add('hunt-fluff');
 target.setAttribute('aria-label','Поймать колтун и получить стикерпак. Нажмите Enter');
 document.body.append(shield,target,hud,ring);
 const title=hud.querySelector('span'),seconds=hud.querySelector('.hunt-seconds'),again=hud.querySelector('.hunt-replay'),bar=hud.querySelector('i');
 let live=false,x=0,y=0,lastX=0,lastY=0,fromX,fromY,toX,toY,time=0,turn=0,travel=0,delay=0,pass=0,avoidAt=-99,dir=1;
 const clamp=(a,b,c)=>Math.max(a,Math.min(c,b));
 let w,h,top,bottom;
 const points=[[.49,.28],[.09,.55],[.35,.86],[.79,.65],[.9,.13],[.52,.46],[.18,.05],[.3,.77],[.76,.39],[.57,.82]];
 function bounds(){
   w=innerWidth;h=innerHeight;top=Math.min(h*.4,w<681?142:160);bottom=Math.max(top+24,h-(w<681?122:86));
 }
 function setPoint(a,b,pace=1){
   fromX=x;fromY=y;
   toX=clamp(44,a,w-44);toY=clamp(top,b,bottom);
   travel=clamp(.65,Math.hypot(toX-x,toY-y)/clamp(165,w*.39,520),1.85)*pace;
   turn=time;delay=reduced?.88:time>10?.52:.19;
 }
 function choose(){
   let [a,b]=points[pass++%points.length];
   if(dir<0)a=1-a;
   setPoint(46+(w-92)*a,top+(bottom-top)*b,(time>10?1.27:1));
 }
 function place(){
   target.style.transform='translate3d('+Math.round(x-39)+'px,'+Math.round(y-40)+'px,0)';
   target.querySelector('svg').style.transform='rotate('+(reduced?0:Math.sin(time*5)*17)+'deg)';
 }
 function close(){
   live=false;shield.hidden=true;target.hidden=true;hud.hidden=true;document.body.classList.remove('hunting');
 }
 function exit(){close();stop()}
 function start(){
   bounds();time=0;pass=0;live=true;avoidAt=-99;
   dir=Math.random()<.5?1:-1;
   x=clamp(44,w-135,w-44);y=bottom-7;
   if(w<510)dir=1;
   choose();place();shield.hidden=false;target.hidden=false;hud.hidden=false;again.hidden=true;seconds.hidden=false;
   title.textContent=hudTitle;seconds.textContent='15 с';bar.style.transform='scaleX(1)';
   document.body.classList.add('hunting');
   target.focus({preventScroll:true}); 
 }
 function tick(t){
   if(!live)return;
   time=t;
   if(w!==innerWidth||h!==innerHeight){bounds();x=clamp(44,x,w-44);y=clamp(top,y,bottom);choose()}
   if(time-turn>travel+delay)choose();
   let u=clamp(0,(time-turn)/travel,1);
   // Limited-motion mode uses discrete resting points, no long animated sweep.
   let k=reduced?(u>.45?1:0):u*u*(3-2*u);
   x=fromX+(toX-fromX)*k;
   y=clamp(top,fromY+(toY-fromY)*k+(reduced?0:Math.sin(Math.PI*u)*Math.sin(pass*2.7)*Math.min(83,h*.1)),bottom);
   place();
   const label=Math.max(0,Math.ceil(15-time))+' с';
   if(seconds.textContent!==label)seconds.textContent=label;
   bar.style.transform='scaleX('+clamp(0,1-time/15,1)+')';
 }
 function missed(){
   if(!live)return;
   close();hud.hidden=false;seconds.hidden=true;title.textContent='Улизнул!';again.hidden=false;again.focus({preventScroll:true});
 }
 document.addEventListener('keydown',e=>{
   if(!live||e.key!=='Tab')return;
   e.preventDefault();(document.activeElement===target?hud.querySelector('.hunt-close'):target).focus({preventScroll:true});
 });
 target.addEventListener('click',()=>{
   if(!live)return;
   ring.style.left=x+'px';ring.style.top=y+'px';ring.hidden=false;
   setTimeout(()=>ring.hidden=true,650);close();onWin?.();
 },true);
 // Give the guest a fair catch window. Never dodge a tap, a click or a keyboard press.
 document.addEventListener('pointermove',e=>{
   if(!live||reduced||e.pointerType!=='mouse'||e.buttons||time>10||time<.6||time-avoidAt<2.35)return;
   const dx=x-e.clientX,dy=y-e.clientY,d=Math.hypot(dx,dy);
   if(d<48||d>112)return;
   if(Math.hypot(e.clientX-lastX,e.clientY-lastY)<3)return;
   lastX=e.clientX;lastY=e.clientY;
   const dxSign=x<w*.25?1:x>w*.75?-1:Math.sign(dx)||1;
   setPoint(x+dxSign*Math.min(w*.27,219),y+(y>(bottom+top)/2?-1:1)*95,.81);avoidAt=time;
 },{passive:true});
 again.onclick=()=>{close();replay()};
 hud.querySelector('.hunt-close').onclick=exit;
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!hud.hidden){exit();e.preventDefault()}});
 return {start,tick,close,missed,get active(){return live},get visible(){return !hud.hidden},get center(){return [x,y]}};
};
