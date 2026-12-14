// Candidate background: contact-coverage-dark-v2, v2; pending visual approval.
(()=>{
 const hero=document.querySelector('.contact-background');
 let background;
 function mount(){
  if(hero && window.IgniteBackgrounds && !background){
   background=IgniteBackgrounds.mount(hero,{preset:'contact-coverage-dark-v2'});
  }
 }
 function destroy(){background?.destroy();background=null;}
 window.addEventListener('pagehide',destroy);
 window.addEventListener('pageshow',mount);
 mount();
})();
