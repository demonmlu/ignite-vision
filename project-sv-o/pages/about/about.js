// Source: hero-background-demo.html — about-constellation-dark-v3, version 3.
(()=>{
 const host=document.querySelector('.about-motion');
 let background;
 const hero=document.querySelector('.about-hero');
 hero.addEventListener('pointermove',event=>{
  if(event.target===host)return;
  const bounds=host.getBoundingClientRect();
  if(event.clientY<=bounds.bottom)host.dispatchEvent(new PointerEvent('pointermove',{clientX:event.clientX,clientY:event.clientY,pointerType:event.pointerType}));
  else host.dispatchEvent(new PointerEvent('pointerleave'));
 });
 hero.addEventListener('pointerleave',()=>host.dispatchEvent(new PointerEvent('pointerleave')));
 function mount(){if(!background&&window.IgniteBackgrounds)background=IgniteBackgrounds.mount(host,{preset:'about-constellation-dark-v3'})}
 mount();
 addEventListener('pagehide',()=>{background?.destroy();background=null});
 addEventListener('pageshow',()=>mount());
})();
