// Source: hero-background-demo.html. solutions-adaptive-dark-v2, version 2, visual confirmation pending.
(()=>{const host=document.querySelector('.solutions-motion');let bg;
function mount(){if(!bg&&window.IgniteBackgrounds)bg=IgniteBackgrounds.mount(host,{preset:'solutions-adaptive-dark-v2'})}
mount();addEventListener('pagehide',()=>{bg?.destroy();bg=null});addEventListener('pageshow',mount);
const hero=document.querySelector('.solutions-hero');
hero.addEventListener('pointermove',e=>host.dispatchEvent(new PointerEvent('pointermove',{clientX:e.clientX,clientY:e.clientY,pointerType:e.pointerType})));
hero.addEventListener('pointerleave',()=>host.dispatchEvent(new PointerEvent('pointerleave')));
})();
