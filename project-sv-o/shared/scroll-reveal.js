// Native scroll remains in charge. Only animate on entry, never wait for JS to show content.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const nav = document.querySelector('.nav');
  const all = selector => [...document.querySelectorAll(selector)];
  const scene = document.querySelector('.scene');
  const groups = ['.challenge-card', '.card-border', '.timeline li', '.steps li']
    .map(selector => all(selector)).filter(items => items.length);
  const photos = all('.about-photo, .solutions-photo, .solution-visual');
  const sticky = all('.value .section-title,.journey .section-title,#how-it-works .section-title,.affiliate-intro,.starry-intro,.solution-visual');
  let pending = false;

  function update() {
    pending = false;
    const distance = document.documentElement.scrollHeight - innerHeight;
    nav.style.setProperty('--read', distance > 0 ? Math.min(1, Math.max(0, scrollY/distance)) : 0);
    for (const items of groups) {
      // Measure the resting layout, independent of the entry animation's translateY.
      const parent = items[0].offsetParent;
      if (!parent) continue;
      const readingLine = items[0].closest('.steps') ? .4 : .54;
      const focus = innerHeight * readingLine - parent.getBoundingClientRect().top;
      const current = items.find(item => item.offsetTop + item.offsetHeight > focus) || items[items.length - 1];
      if (current.classList.contains('current')) continue;
      items.forEach(item => item.classList.toggle('current',item === current));
      if (items[0].matches('.challenge-card')) {
        const index = items.indexOf(current);
        [...scene.children].forEach((img,i) => img.classList.toggle('current',index === i));
        scene.style.setProperty('--progress',(index+1)/items.length);
      }
    }
    photos.forEach(photo => {
      const rect = photo.getBoundingClientRect();
      if (rect.top > innerHeight || rect.bottom < 0) return;
      const passed = (innerHeight-rect.top)/(innerHeight+rect.height);
      photo.style.setProperty('--pan', reduced.matches ? '0%' : (passed-.5)*12+'%');
    });
  }
  function schedule() {
    if (!pending) requestAnimationFrame(update);
    pending = true;
  }
  const resize = new ResizeObserver(() => {
    sticky.forEach(el => el.classList.toggle('too-tall', el.offsetHeight > innerHeight*.74));
    schedule();
  });
  resize.observe(document.body);
  sticky.forEach(el => resize.observe(el));
  addEventListener('resize',schedule);
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('pageshow',schedule);
  reduced.addEventListener('change',schedule);
  update();

  const reveal = new IntersectionObserver(entries => {
    for (const {target,isIntersecting} of entries) {
      if (!isIntersecting) continue;
      reveal.unobserve(target);
      if (reduced.matches || target.getBoundingClientRect().top < 0) continue;
      target.classList.add('arrive');
      target.addEventListener('animationend', () => target.classList.remove('arrive'), {once:true});
    }
  }, {rootMargin:'0px 0px -3% 0px'});
  all('.hero-grid > div:first-child > *, .hero-stat, .stat, .contact-office, .mission-card, .capabilities article').forEach(el => {
    const index = [...el.parentElement.children].indexOf(el);
    el.style.setProperty('--delay',(index%4)*.055+'s');
  });
  all(`
    .hero-grid > div:first-child > *, .hero-stat, .trust-bar p, .challenge-heading, .challenge-card,
    .card-border, .stat, .cta-block, .about-intro, .solutions-intro, .mission-card, .story-copy p, .timeline li,
    .hero-copy, .intelligence, .pi-heading, .capabilities article, .steps li, .solution-copy > *,
    .contact-hero .contact-width, .contact-start, .contact-section-heading, .contact-office
  `).forEach(el => reveal.observe(el));
})();
