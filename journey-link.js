// The camera and its sunset keepsake share one document and one audio player.
(() => {
 const $=id=>document.getElementById(id);
 const stage=$('stage');
 const title=document.title;
 for(let n=0;n<11;n++)$('imprints').append(document.createElement('i'));
 function display(){
  const beach=location.hash==='#gift';
  if($('album').open)$('album').close();
  stage.toggleAttribute('data-beach',beach);
  $('studio').hidden=beach;
  $('beach').hidden=$('backCamera').hidden=!beach;
  document.title=beach?window.firstWords.beachTitle+' · '+window.firstWords.title:title;
  if(beach){
   $('beachTitle').focus({preventScroll:true});
   window.blueSound?.('bubbles',{gain:.28});
  }
  window.scrollTo(0,0);
 }
 $('backCamera').onclick=()=>{
  history.replaceState(null,'',location.href.split('#')[0]);
  display();
  if(stage.dataset.scene!=='ready')$('reset').click();
  $('take').focus({preventScroll:true});
 };
 addEventListener('hashchange',display);
 display();
})();
