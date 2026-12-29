(() => {
 'use strict';
 const $=id=>document.getElementById(id);
 const w=window.firstWords,stage=$('stage'),photo=$('photo'),shot=$('print');
 const low=matchMedia('(prefers-reduced-motion: reduce)');
 const sound=(key,options={})=>window.blueSound?.(key,options);
 const all=(selector)=>[...document.querySelectorAll(selector)];
 const show=(...ids)=>ids.forEach(id=>$(id).hidden=false);
 const hide=(...ids)=>ids.forEach(id=>$(id).hidden=true);
 const ease='cubic-bezier(.18,.78,.2,1)';
 const animate=(node,frames,duration,extra={})=>{
  if(low.matches||!node.animate)return Promise.resolve();
  return node.animate(frames,{duration,easing:ease,...extra}).finished.catch(()=>{});
 };
 const wait=ms=>low.matches?Promise.resolve():new Promise(resolve=>setTimeout(resolve,ms));
 let busy=false,exported='',lastFocus=null;
 document.title=w.title+' · '+w.studio;
 stage.style.setProperty('--title-fit',Math.max(5,81/Math.max(1,Array.from(w.title).length))+'vw');
 all('[data-text]').forEach(node=>node.textContent=w[node.dataset.text]);
 $('reset').setAttribute('aria-label',w.again);
 $('reset').title=w.again;
 $('camera').title=w.take;
 $('photo').src=window.firstPrint;
 $('dolphin').src=window.littleDolphin;
 for(let i=0;i<11;i++)$('pearls').append(document.createElement('i'));
 const tall=matchMedia('(max-aspect-ratio:4/5)');
 function lighting(){
  const water=$('water');
  water.replaceChildren();
  for(let i=0;i<42;i++){
   const star=document.createElement('i');
   const r=Math.random;
   star.style.setProperty('--x',(tall.matches?19+r()*78:34+r()*44)+'%');
   star.style.setProperty('--y',(tall.matches?52+r()*16:56+r()*14)+'%');
   star.style.setProperty('--size',1+r()*3+'px');
   star.style.setProperty('--period',2+r()*3+'s');
   star.style.setProperty('--delay',-r()*5+'s');water.append(star);
  }
 }
 lighting();tall.addEventListener?.('change',lighting);
 function center(node){
  const box=node.getBoundingClientRect(),origin=stage.getBoundingClientRect();
  return {x:box.left-origin.left+box.width/2,y:box.top-origin.top+box.height/2};
 }
 function burst(node,bubbles=false){
  if(low.matches)return;
  const {x,y}=center(node),n=bubbles?12:19;
  for(let i=0;i<n;i++){
   const flake=document.createElement('i'),r=Math.random,s=4+r()*(bubbles?12:18);
   flake.className=bubbles&&i%4?'bubble':'star';
   flake.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(x-s/2)+'px;top:'+(y-s/2)+'px';
   $('effects').append(flake);
   const t=(i+r()*.8)*2*Math.PI/n,d=(.4+r()*.6)*Math.min(innerWidth*.31,155);
   const dx=Math.cos(t)*d,dy=bubbles?-50-d:Math.sin(t)*d;
   animate(flake,[
    {transform:'scale(0)',opacity:0},
    {opacity:1,offset:.22},
    {opacity:.9,offset:.55},
    {transform:'translate('+dx+'px,'+dy+'px) scale(.65) rotate(65deg)',opacity:0}
   ],740+r()*720,{delay:r()*160,easing:'cubic-bezier(.08,.67,.35,1)'}).then(()=>flake.remove());
  }
 }
 function caption(title,line){
  $('title').textContent=title;
  $('line').textContent=line;
  animate($('intro'),[{opacity:0,translate:'0 12px'},{opacity:1,translate:'0 0'}],650);
 }
 const appear=id=>animate($(id),[{opacity:0,transform:'translateY(12px) scale(.96)'},{opacity:1,transform:'none'}],440);
 function focusIfKeys(id){if(document.body.matches(':focus-within')&&document.activeElement.matches(':focus-visible')||keyboard)$(id).focus({preventScroll:true})}
 let keyboard=false;
 addEventListener('pointerdown',()=>keyboard=false,true);
 addEventListener('keydown',()=>keyboard=true,true);
 async function develop(){
  if(busy||stage.dataset.scene!=='ready')return;
  busy=true;stage.dataset.scene='shooting';
  $('camera').disabled=true;hide('take');show('waiting');
  sound('snap',{gain:.42});
  animate(document.querySelector('.shine'),[{opacity:0},{opacity:1},{opacity:0}],440);
  animate($('flash'),[{opacity:0},{opacity:.97,offset:.2},{opacity:0}],640);
  animate($('camera'),[{transform:'scale(.96)'},{transform:'scale(1.018)',offset:.55},{transform:'none'}],340);
  await wait(160);
  // Align the leading edge of the paper to the physical slot before it leaves the camera.
  const booth=$('booth'),cam=booth.getBoundingClientRect(),height=stage.clientHeight;
  const rise=height*.208-(cam.top-stage.getBoundingClientRect().top+cam.height*.865);
  const retract='translateY('+rise+'px) scale(.68)';
  booth.style.transformOrigin='46.6% 86.5%';
  const shift='translate(-46.6%,-98%) ';
  animate(booth,[{transform:shift+'scale(1)'},{transform:shift+retract}],510,{fill:'forwards'});
  document.querySelector('.shadow').style.opacity='0';
  await wait(490);
  show('memory');shot.disabled=true;
  const box=$('memory').getBoundingClientRect(),top=box.top-stage.getBoundingClientRect().top;
  const scale=Math.min(cam.width*.39/box.width,.76);
  const offset=height*.208-top;
  const film=$('photo'),chem=shot.querySelector('.emulsion');
  chem.style.opacity='1';
  sound('paper',{gain:.45,rate:.8});
  const part=(p)=>({
   clipPath:'inset('+((1-p)*100)+'% -5% -8% -5%)',
   transform:'translateY('+(offset-(1-p)*scale*box.height)+'px) scale('+scale+')'
  });
  const moving=animate(shot,[part(0),{...part(1),offset:.51},
   {clipPath:'inset(-18%)',transform:'translateY(5px) scale(1.02) rotate(-5deg)',offset:.88},
   {clipPath:'inset(-18%)',transform:'rotate(-3deg)'}],1390,{easing:'linear'});
  await wait(650);
  animate(booth,[{transform:shift+retract},{transform:shift+retract+' translateY(-110%)'}],500,{fill:'forwards'});
  animate(film,[{filter:'grayscale(1) contrast(.38) blur(3px)'},{filter:'none'}],1020);
  await Promise.all([moving,animate(chem,[{opacity:1},{opacity:.55,offset:.47},{opacity:0}],1040,{easing:'ease-in-out'})]);
  chem.style.opacity='';
  hide('booth','waiting');show('paw','reset');
  stage.dataset.scene='print';
  shot.disabled=false;shot.setAttribute('aria-label',w.touch);
  caption(w.printTitle,w.printLine);appear('paw');sound('glint',{gain:.22});
  busy=false;focusIfKeys('paw');
 }
 async function discover(){
  if(busy||stage.dataset.scene!=='print')return;
  busy=true;
  const spot=shot.querySelector('.hotspot'),from=center(spot);
  burst(spot);sound('pearl',{gain:.42});
  hide('paw','reset');show('kept');
  stage.dataset.scene='ticket';
  caption(w.endTitle,w.endLine);
  $('ticket').disabled=true;
  const to=center($('pearls').firstElementChild),bead=$('flyingPearl');
  show('flyingPearl');
  const loc=(x,y,s)=>'translate('+(x-16)+'px,'+(y-16)+'px) scale('+s+')';
  const flight=animate(bead,[
   {transform:loc(from.x,from.y,.15),opacity:0},
   {transform:loc(from.x,from.y,1.15),offset:.21,opacity:1},
   {transform:loc((from.x+to.x)*.5+40,Math.min(from.y,to.y)-Math.min(170,stage.clientHeight*.23),1.38),offset:.57},
   {transform:loc(to.x,to.y,.7),opacity:1}
  ],1320,{easing:'cubic-bezier(.45,.06,.33,.99)'});
  sound('swim',{gain:.26,delay:.28});
  const enter=animate($('ticket'),[
   {opacity:0,transform:'translate3d(12%,65%,-260px) rotate(-9deg)'},
   {opacity:1,transform:'translate3d(0,-3%,0) rotate(1deg)',offset:.84},
   {opacity:1,transform:'none'}
  ],870,{delay:220,fill:'backwards'});
  animate($('friend'),[
   {opacity:0,translate:'130% 38%',rotate:'23deg',scale:'.45'},
   {opacity:1,translate:'40% -20%',rotate:'-6deg',offset:.6},
   {opacity:1,translate:'0 0',scale:'1',rotate:'0deg'}
  ],1010,{delay:180,fill:'backwards'});
  await Promise.all([flight,enter]);
  hide('flyingPearl');$('ticket').classList.add('lit');
  sound('glint',{gain:.29});burst($('pearls').firstElementChild);
  show('save','reset');appear('save');
  show('travel');appear('travel');
  $('ticket').disabled=false;
  shot.setAttribute('aria-label','放大第一张拍立得');
  busy=false;focusIfKeys('ticket');
 }
 function reset(){
  if(busy)return;
  busy=true;hide('kept','memory','paw','reset','save','travel','waiting');
  stage.dataset.scene='ready';
  const booth=$('booth');
  booth.getAnimations().forEach(a=>a.cancel());
  booth.querySelector('.shadow').style.opacity='';
  $('ticket').classList.remove('lit');
  flip(false,false);
  show('booth','take');$('camera').disabled=false;
  sound('paper',{gain:.32});
  caption(w.title,w.intro);appear('take');
  animate($('camera'),[{opacity:0,transform:'scale(.8) translateY(25%)'},{opacity:1,transform:'none'}],680);
  $('effects').replaceChildren();busy=false;focusIfKeys('take');
 }
 function flip(back,play=true){
  const t=$('ticket');
  t.setAttribute('aria-pressed',String(back));
  t.querySelector('.front').setAttribute('aria-hidden',String(back));
  t.querySelector('.back').setAttribute('aria-hidden',String(!back));
  if(play)sound('paper',{gain:.33,rate:back?1.15:.9});
 }
 function view(url,poster,alt='第一张拍立得'){
  lastFocus=document.activeElement;
  $('album').classList.toggle('photoOnly',!poster);
  $('art').src=url;$('art').alt=poster?'初见纪念卡':alt;
  if(poster)$('download').href=url;
  $('album').showModal();
 }
 async function save(){
  if(busy)return;
  $('beachSave').disabled=$('save').disabled=true;
  try{
   if(!exported){
    await Promise.all([photo.decode(),$('dolphin').decode(),document.fonts.ready]);
    const canvas=await window.firstPostcard({photo,dolphin:$('dolphin'),title:w.title,date:w.date,line:w.posterLine,footer:w.promise});
    exported=canvas.toDataURL('image/png');
   }
   sound('paper',{gain:.35});view(exported,true);
  }catch{window.alert('纪念卡暂时没有生成，请刷新后重新尝试。')}
  finally{$('beachSave').disabled=$('save').disabled=false}
 }
 $('album').onclick=e=>{if(e.target===$('album'))$('album').close()};
 $('album').onclose=()=>lastFocus?.focus({preventScroll:true});
 $('camera').onclick=$('take').onclick=develop;
 $('paw').onclick=discover;
 shot.onclick=()=>{
  if(busy)return;
  if(stage.dataset.scene==='print')discover();
  else if(stage.dataset.scene==='ticket')view(photo.src,false);
 };
 $('beachSave').onclick=$('save').onclick=save;
 $('beachPhoto').querySelector('img').src=photo.src;
 $('beachPhoto').onclick=()=>view(photo.src,false);
 $('beachFriend').onclick=()=>{sound('chirp',{gain:.27});view($('beachFriend').querySelector('img').src,false,'小海豚')};
 $('ticket').onclick=()=>flip($('ticket').getAttribute('aria-pressed')!=='true');
 $('pet').onclick=()=>{
  if(busy)return;
  burst($('pet'),true);sound('chirp',{gain:.27});
  animate($('pet'),[{translate:'0 0'},{translate:'0 -23%',rotate:'-14deg',offset:.5},{translate:'0 0',rotate:'0deg'}],630);
 };
 $('reset').onclick=reset;
 addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.repeat||e.metaKey||e.ctrlKey||e.altKey||$('album').open||busy)return;
  if(!$('beach').hidden){
   if(e.key==='Escape')$('backCamera').click();
   return;
  }
  if(e.key==='Escape'&&stage.dataset.scene!=='ready')reset();
  if((e.key==='Enter'||e.code==='Space')&&!e.target.closest('button,a')){
   e.preventDefault();
   if(stage.dataset.scene==='ready')develop();
   else if(stage.dataset.scene==='print')discover();
   else $('ticket').click();
  }
 });
 stage.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||low.matches||busy)return;
  stage.style.setProperty('--xo',(e.clientX/innerWidth-.5)*-9+'px');
  stage.style.setProperty('--yo',(e.clientY/innerHeight-.5)*-4+'px');
 });
})();
