// All cues are generated locally by score.cjs. Reuse one media element so two acts cannot overlap.
window.makeElvisBand=function(root){
 const song=new Audio();
 song.preload='none';song.volume=.54;
 const times={lounge:32*60/108,twang:16,funk:32*60/125,dash:15,hello:3.75,gift:4.9,brush:2.8,sparkle:1.63};
 times.show=times.lounge+times.twang+times.funk;
 const cue={Singer:'lounge',Dance:'funk',Solo:'twang',Show:'show',Fluff:'dash',Tie:'hello',Bow:'sparkle',Salute:'hello',Shades:'hello',Star:'sparkle',Dryer:'brush',Shake:'brush',Breeze:'brush',Love:'gift',Gift:'gift',Flake:'gift',Comb:'sparkle',Moon:'funk',Trick:'sparkle',Polish:'sparkle'};
 const parts=[['Singer','Вечер на Васильевском',0,times.lounge,108],['Solo','Золотой гребень',times.lounge,times.twang,120],['Dance','В четыре лапы',times.lounge+times.twang,times.funk,125]];
 let current='',enabled=false,paused=false,hidden=false,generation=0,fade=0;
 function stop(){
  generation++;current='';paused=false;hidden=false;cancelAnimationFrame(fade);song.pause();
 }
 function resume(){
  if(!enabled||paused||!current||document.hidden||song.ended)return;
  const stamp=generation;
  song.play().catch(e=>{if(generation===stamp&&e.name!=='AbortError'){
    document.body.dataset.musicError=e.name;
    document.dispatchEvent(new CustomEvent('elvis-music-error'));stop();
  }});
 }
 function play(key,offset=0,limit=0){
  stop();
  if(!enabled||!key||!(key in times)||offset>=times[key])return;
  delete document.body.dataset.musicError;
  current=key;song.src=root+key+'.mp3';song.volume=.54;
  if(offset>0)song.currentTime=offset;
  resume();
  if(limit&&limit<times[key]-.1){
   const stamp=generation;
   function tail(){
    if(stamp!==generation)return;
    const left=limit-song.currentTime;
    if(left<=.03){stop();return}
    if(left<.68)song.volume=Math.max(0,.54*left/.68);
    fade=requestAnimationFrame(tail);
   }
   fade=requestAnimationFrame(tail);
  }
 }
 song.addEventListener('ended',()=>{current=''});
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden){hidden=Boolean(current&&!paused);song.pause()}
   else if(hidden){hidden=false;resume()}
 });
 addEventListener('pagehide',stop);
 function segment(t,act){
  const [action,title,begin,duration,bpm]=act==='Show'?parts.find((v,i)=>t<v[2]+v[3]||i===2):parts.find(v=>v[0]===act)||[];
  return {action,title,bpm,duration,age:t-(act==='Show'?begin:0)};
 }
 return {times,segment,play,stop,cue,
  set(value){enabled=Boolean(value);if(!enabled)stop()},
  hold(value){paused=value;if(value)song.pause();else resume()},
  get enabled(){return enabled},get active(){return current},get time(){return song.currentTime},
  get playing(){return !song.paused&&song.readyState>=2}
 };
};
