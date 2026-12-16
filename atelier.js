(()=>{
 const modal=document.querySelector('#directory');
 document.querySelectorAll('[data-all]').forEach(button=>button.onclick=()=>{
   if(document.querySelector('#mainNav.is-open'))document.getElementById('burgerBtn').click();
   modal.showModal();
 });
 modal.querySelector('[data-close]').onclick=()=>modal.close();
 modal.onclick=e=>{if(e.target===modal)modal.close()};
 document.querySelectorAll('[data-slides]').forEach(node=>{
  const items=Array.from(node.querySelectorAll('figure'));let i=0;
  function show(step){
   i=(i+step+items.length)%items.length;
   items.forEach((f,j)=>f.hidden=j!==i);node.querySelector('[data-index]').textContent=String(i+1).padStart(2,'0');
  }
  node.querySelectorAll('[data-step]').forEach(button=>button.onclick=()=>show(+button.dataset.step));
  let x=0,y=0;
  node.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  node.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>53&&Math.abs(dx)>Math.abs(dy))show(dx>0?-1:1)},{passive:true});
 });
 function tabs(el,btnSelector,panelSelector){
  const buttons=el.querySelectorAll(btnSelector);
  buttons.forEach((b,i)=>b.onclick=()=>{
   buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
   el.querySelectorAll(panelSelector).forEach((item,j)=>item.hidden=j!==i);
  });
 }
 const guidePage=document.body.classList.contains('guide');
 const master=document.querySelector(guidePage?'.mast nav a[href$="#masters"]':'#mainNav a[href="#masters"]');
 if(master){
  const pop=document.createElement('details');pop.className='visit-nav';
  const base=guidePage?'../index.html':'';
  pop.innerHTML='<summary>О салоне</summary><div>'+[['specials','SPA и сертификаты'],['videos','Живая атмосфера'],['masters','Мастера'],['reviews','Отзывы владельцев'],['faq','Частые вопросы']].map(([id,title])=>'<a href="'+base+'#'+id+'">'+title+'</a>').join('')+'</div>';
  master.after(pop);
  addEventListener('click',e=>{if(!pop.contains(e.target)||e.target.closest('a'))pop.open=false});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&pop.open){pop.open=false;pop.querySelector('summary').focus()}});
 }
 let prices=document.querySelector('#cost');
 if(prices){tabs(prices,'[data-group]','.rates');prices.querySelectorAll('.rates').forEach(g=>tabs(g,'[data-size]','.tariff'))}
 if(!document.getElementById('elvisHelper'))return;
 const award=document.querySelector('#masters .award-banner');
 if(award){
  const note=document.createElement('details');note.className='why';
  note.innerHTML='<summary>О подходе мастеров и косметике</summary>';
  document.querySelector('.masters-grid').after(note);note.append(award);
 }
 const limit=(selector,n,title)=>{
  const area=document.querySelector(selector);
  if(!area||area.children.length<=n)return;
  const more=document.createElement('button');more.className='more-in-section';
  const rest=Array.from(area.children).slice(n);
  const show=expanded=>{
   rest.forEach(el=>{el.hidden=!expanded;if(!expanded)el.querySelector('video')?.pause()});
   more.setAttribute('aria-expanded',String(expanded));
   more.textContent=expanded?'Свернуть ↑':title+' ('+rest.length+') ↓';
  };
  area.after(more);show(false);
  more.onclick=()=>{
   const state=more.getAttribute('aria-expanded')==='true';
   show(!state);if(state)area.scrollIntoView({block:'end'});
  };
 };
 limit('.video-reels-grid',innerWidth<700?2:4,'Ещё видео');
 limit('.faq-list',4,'Другие вопросы');
 limit('.reviews-grid',innerWidth<700?2:4,'Больше отзывов');
 const compare=document.getElementById('compare');
 document.querySelector('[data-compare]').onclick=()=>compare.showModal();
 compare.querySelector('[data-close]').onclick=()=>compare.close();
 const sizes=document.querySelectorAll('[data-wt]'),filter=document.getElementById('weightFilter');
 const header=document.createElement('div');
 header.className='quick-inputs';
 header.innerHTML='<label>Уход или питомец<select id="pick-care"></select></label><label>Вес собаки<select id="pick-size"></select></label>';
 const care=header.querySelector('#pick-care'),weight=header.querySelector('#pick-size');
 const buttons=[...document.querySelectorAll('#services [data-tab]')];
 buttons.forEach(b=>care.add(new Option(b.textContent,b.dataset.tab)));
 sizes.forEach(b=>weight.add(new Option(b.dataset.wt==='-1'?'Все размеры':b.firstChild.textContent+' · '+b.lastChild.textContent,b.dataset.wt)));
 care.onchange=()=>{buttons[care.selectedIndex].click();syncCategory()};
 weight.onchange=()=>sizes[weight.selectedIndex].click();
 header.append(document.querySelector('[data-ask]'));
 filter.before(header);
 document.getElementById('services').classList.add('refined');
 const cat=()=>document.querySelector('#services [data-tab].is-active')?.dataset.tab.slice(4)||'cut';
 function syncCategory(){
  filter.hidden=['cats','puppy','extra'].includes(cat());
  weight.parentNode.hidden=filter.hidden;care.value='tab-'+cat();
  header.querySelector('button').textContent=cat()==='extra'?'Подсказки Элвиса ↗':'Уточнить у Элвиса ↗';
  document.querySelector('#services .section-head p').textContent=filter.hidden?'Выберите нужный уход. Внизу раздела можно перейти к записи.':'Выберите тип ухода и вес собаки, чтобы сравнить стоимость и время для каждого комплекса.';
 }
 const panels=document.querySelector('#services .tabs');
 new MutationObserver(syncCategory).observe(panels,{attributes:true,subtree:true,attributeFilter:['class']});
 syncCategory();
 for(let b of sizes)b.onclick=()=>{
   const i=+b.dataset.wt;weight.value=String(i);
   sizes.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
   document.querySelectorAll('.price-item--expandable').forEach(item=>{
     const tag=item.querySelector('.price-item__val'),label=item.querySelector('.price-item__name'),desc=item.querySelector('.price-item__desc');
     tag.dataset.base??=tag.textContent;label.dataset.base??=label.textContent;desc.dataset.base??=desc.textContent;
     const rows=item.querySelectorAll('.price-size-row'),row=rows[i];
     rows.forEach((el,k)=>el.classList.toggle('picked',i===k));
     tag.textContent=i<0?tag.dataset.base:row.querySelector('.price-size-val').textContent;
     label.textContent=i<0?label.dataset.base:label.dataset.base.split(' (XS')[0];
     desc.textContent=i<0?desc.dataset.base:[row.querySelector('.price-size-time').textContent,desc.dataset.base.split('•').slice(1).join('•').trim()].filter(Boolean).join(' · ');
   });
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('.tab-panel.is-active .price-item__val').forEach(v=>v.animate([{opacity:.32,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:280}));
 };
 document.querySelector('[data-ask]').onclick=()=>{
  const mini=document.querySelector('#elvisMiniBtn');
  if(!mini.hidden)mini.click();
  if(document.querySelector('#elvisPanel').hidden)document.querySelector('#elvisTrigger').click();
  document.querySelector('[data-elvis-tab="calc"]').click();
  if(cat()==='extra')document.querySelector('[data-elvis-tab="guide"]').click();
  else{
   document.querySelector('#elvisCalcCats [data-cat="'+cat()+'"]')?.click();
   const i=+filter.querySelector('[aria-pressed=true]').dataset.wt;
   if(i>=0)document.querySelectorAll('#elvisCalcWeights [data-w]')[i].click();
  }
 };
 document.querySelector('[data-ask]').addEventListener('click',e=>e.stopPropagation());
 document.addEventListener('DOMContentLoaded',()=>{const chip=document.getElementById('salonLiveStatus');if(chip?.firstChild?.nodeType===3)chip.firstChild.textContent='';});
 const mark=()=>document.body.classList.toggle('reading',scrollY>innerHeight*.63);
 mark();addEventListener('scroll',mark,{passive:true});
 // Keep one source of truth for the calculation. The native controls forward to the existing actions.
 const quote=document.querySelector('#elvisCalcView');
 const options=(host,attr)=>[...document.querySelectorAll(host+' ['+attr+']')];
 const services=options('#elvisCalcCats','data-cat'),weights=options('#elvisCalcWeights','data-w');
 const form=document.createElement('div');
 form.className='quote-options';
 function makeSelect(name,label,items,onChange){
  const field=document.createElement('label'),select=document.createElement('select');
  field.textContent=label;select.id='quote-'+name;
  for(const [key,text] of items)select.add(new Option(text,key));
  select.onchange=()=>onChange(select.selectedIndex);
  field.append(select);form.append(field);
  return select;
 }
 const names={cut:'Стрижка',long:'Линька · длинная шерсть',short:'Линька · короткая шерсть',trim:'Тримминг',cats:'Кошки',puppy:'Щенки и котята'};
 makeSelect('service','Уход или питомец',services.map(b=>[b.dataset.cat,names[b.dataset.cat]||b.textContent]),i=>services[i].click());
 makeSelect('size','Вес собаки',weights.map(b=>[b.dataset.w,b.textContent]),i=>weights[i].click());
 const fur=makeSelect('coat','Кошка',[[0,'Короткая шерсть'],[1,'Длинная шерсть'],[2,'Мейн-кун']],()=>services.find(b=>b.dataset.cat==='cats').click());
 fur.parentElement.hidden=true;
 quote.prepend(form);quote.classList.add('with-selects');
 const shortcut=document.querySelector('#elvisStickerUnlocked');
 const menu=document.querySelector('#elvisMenuView');
 if(shortcut&&menu)menu.insertBefore(shortcut,menu.querySelector('.stage-options'));
 const play=document.querySelector('.catch-link');menu.insertBefore(play,shortcut);
 const asked=location.hash.match(/^#estimate-(cut|long|short|trim|cats|puppy)-([0-5])$/);
 if(asked)window.addEventListener('DOMContentLoaded',()=>{
   care.value='tab-'+asked[1];care.onchange();
   if(!filter.hidden)sizes[Number(asked[2])+1].click();
   document.querySelector('#services').scrollIntoView({behavior:'instant'});
   document.querySelector('[data-ask]').click();
   document.querySelector('#elvisPanel').scrollTop=0;
   if(asked[1]==='cats'){
     fur.selectedIndex=Math.min(2,Number(asked[2]));fur.onchange();
   }
 });
 if(location.hash==='#game'){
   window.addEventListener('DOMContentLoaded',()=>{
    if(!document.querySelector('#elvisMiniBtn').hidden)document.getElementById('elvisMiniBtn').click();
    if(document.getElementById('elvisPanel').hidden)document.getElementById('elvisTrigger').click();
    play.click();
   });
 }
})();
