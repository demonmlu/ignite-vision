// Project a family of moving ellipses onto two layers so the path passes between portraits.
(() => {
  const art = document.querySelector('.orbit');
  if (!art) return;
  const hero = art.closest('section');
  const portraits = [...art.querySelectorAll('.portrait')];
  const home = portraits.length > 0;
  const globe = hero.matches('.contact-hero');
  const back = art.querySelector('canvas');
  const front = home ? back.cloneNode() : null;
  if (front) portraits[0].after(front);
  const layers = [back, front].filter(Boolean).map(el => el.getContext('2d'));
  if (layers.some(ctx => !ctx)) return;

  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const {sin,cos,PI} = Math;
  let frame, last = 0, phase = 0, visible = false;
  let x = 0, y = 0, tx = 0, ty = 0, progress = 0;

  function point(a, s) {
    const tilt = .49 + .09 * sin(phase) + .19 * y + progress * .35;
    const sweep = phase * 1.25 + x * .6;
    const u = (248 + s * 36) * cos(a);
    const v = (126 + 53 * s) * sin(a) + 39 * sin(2*a + sweep) * s + 27 * cos(a*3 + sweep) + 10 * sin(phase);
    return [305 + u*cos(tilt) + v*sin(tilt), 255 + v*cos(tilt) - u*sin(tilt)];
  }

  function drawOrbit(ctx, foreground) {
    const from = foreground ? .45 : PI + .2;
    const to = foreground ? PI + .2 : 2*PI + .45;
    for (let i = -23; i <= 23; i++) {
      const s = i / 23;
      ctx.beginPath();
      for (let j = 0; j <= 92; j++) {
        const [u,v] = point(from + (to-from)*j/92, s);
        ctx.lineTo(u,v);
      }
      ctx.strokeStyle = i%3 === 0 ? '#ff3333' : '#ef1019';
      ctx.lineWidth = 1.45;
      ctx.stroke();
    }
  }

  function bead(ctx, u, v, r) {
    const fill = ctx.createRadialGradient(u-r*.32,v-r*.45,0,u,v,r);
    fill.addColorStop(0,'#ff9791');
    fill.addColorStop(.32,'#ff3f38');
    fill.addColorStop(.74,'#f00e17');
    fill.addColorStop(1,'#af0208');
    ctx.beginPath();
    ctx.arc(u,v,r,0,2*PI);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function network(ctx) {
    // The platform gathers channels at a hub. Contact uses a globe of meridians.
    ctx.translate(300,259);
    ctx.rotate(-.37 + x*.3 + progress*.45);
    ctx.strokeStyle = '#ef151e';
    const lines = globe ? 32 : 64;
    for (let i = 0; i < lines; i++) {
      const a = PI*i/lines;
      ctx.beginPath();
      if (globe) ctx.ellipse(0,0,216*Math.abs(cos(a+phase*.16)),216,0,0,2*PI);
      else ctx.ellipse(0,0,226,104+60*sin(3*a+phase+y),a,0,2*PI);
      ctx.lineWidth = 1.15;
      ctx.stroke();
    }
    if (globe) {
      ctx.strokeStyle = '#ed151c80';
      for(let i=-8;i<=8;i++) {
        ctx.beginPath();
        ctx.ellipse(0,i*24,Math.sqrt(216**2-(i*24)**2),23*cos(i*.15),0,0,2*PI);
        ctx.stroke();
      }
    }
    for(let i=0;i<6;i++) {
      const a = i * PI / 3 + phase*.23;
      bead(ctx, 222*cos(a), 222*sin(a), 6 + 5*(1+sin(a)));
    }
    if(!globe) bead(ctx,0,0,31+4*sin(phase));
  }

  function draw() {
    for (const ctx of layers) {
      ctx.setTransform(ctx.canvas.width / 720, 0, 0, ctx.canvas.height / 620.4, ctx.canvas.width / 12, ctx.canvas.height / 12);
      ctx.clearRect(-60,-52,720,621);
    }
    if (!home) return network(layers[0]);
    drawOrbit(layers[0], false);
    drawOrbit(layers[1], true);
    bead(layers[0],125+x*15,109+9*sin(phase),13);
    bead(layers[0],529+x*18,301+13*cos(phase),8);
    bead(layers[1],300+x*11,461+8*sin(phase),17);
    portraits.forEach((el,i) => {
      const depth = [1,-.7,1.2,.65][i];
      const dx = (x*6 + sin(phase+i)*1.6)*depth;
      const dy = (y*6 + cos(phase+i*2)*2.8 + progress*(i%2 ? -22 : 28))*depth;
      el.style.translate = dx+'% '+dy+'%';
      el.style.rotate = (x*depth*3 + progress*(i-1)*6)+'deg';
    });
  }

  function tick(time) {
    if (time - last >= 30) {
      phase += Math.min(55,time-last)*.00062;
      last = time;
      x += (tx-x)*.12;
      y += (ty-y)*.12;
      progress = Math.max(0,-hero.getBoundingClientRect().top/hero.offsetHeight);
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (reduced.matches) {
      x = y = progress = phase = 0;
      draw();
    } else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function resize() {
    const scale = Math.min(2, devicePixelRatio);
    for (const {canvas} of layers) {
      canvas.width = Math.round(canvas.clientWidth * scale);
      canvas.height = Math.round(canvas.clientHeight * scale);
    }
    draw();
  }
  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || reduced.matches) return;
    const rect = art.getBoundingClientRect();
    tx = Math.max(-1,Math.min(1,(e.clientX-rect.left)/rect.width*2-1));
    ty = Math.max(-1,Math.min(1,(e.clientY-rect.top)/rect.height*2-1));
  });
  hero.addEventListener('pointerleave', () => { tx = ty = 0 });
  resize();
  new ResizeObserver(resize).observe(art);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() }).observe(art);
  reduced.addEventListener('change',sync);
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pagehide', () => cancelAnimationFrame(frame));
  window.addEventListener('pageshow',sync);
})();
