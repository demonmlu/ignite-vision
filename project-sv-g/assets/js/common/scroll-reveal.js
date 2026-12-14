// Bulletproof part-by-part progressive scroll reveal:
// Reveals both intersecting elements AND any element scrolled past (anchor jumps / fast flicks).
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !('IntersectionObserver' in window)) return;

  const selectors = [
    '[data-reveal]',
    'main > .trust-bar .trust-bar-inner',
    'main > .section .section-title',
    'main > .section .card-grid-4 > *',
    'main > .section .card-grid-3 > *',
    'main > .section .card-grid-2 > *',
    'main > .stats-band .stat',
    'main > .contact .cta-block',
    '.contact-start > *',
    '.contact-section-heading',
    '.contact-office',
    '.solution-copy .benefits li'
  ].join(', ');

  const targets = [...document.querySelectorAll(selectors)].filter(
    el => !el.matches('.challenge-card, .value .card-border') && !el.closest('header, footer, .hero, .about-hero, .platform-hero, .solutions-hero, .contact-hero, [data-reveal-exclude]')
  );

  const pending = new Set(targets);

  function reveal(el) {
    if (!pending.has(el)) return;
    el.classList.add('reveal-visible');
    observer.unobserve(el);
    pending.delete(el);
  }

  const observer = new IntersectionObserver(
    entries => {
      const vh = window.innerHeight || 900;
      entries.forEach(entry => {
        if (entry.isIntersecting || entry.boundingClientRect.top < vh * 0.96) {
          reveal(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -4% 0px', threshold: 0.01 }
  );

  targets.forEach(el => {
    const parent = el.parentElement;
    let delay = 0;
    if (parent) {
      if (el.matches('.benefits li')) {
        const idx = [...parent.children].indexOf(el);
        delay = Math.min(Math.max(0, idx), 5) * 55;
      } else {
        const siblings = [...parent.children].filter(s => Math.abs(s.offsetTop - el.offsetTop) < 12);
        delay = Math.min(Math.max(0, siblings.indexOf(el)), 4) * 65;
      }
    }
    el.style.setProperty('--reveal-delay', delay + 'ms');
    el.classList.add('scroll-reveal');
    observer.observe(el);
  });

  // Catch fast wheel jumps / hash anchor jumps so no skipped element ever remains hidden
  let sweepScheduled = false;
  function sweepPassed() {
    sweepScheduled = false;
    if (pending.size === 0) return;
    const cutoff = (window.innerHeight || 900) * 0.96;
    pending.forEach(el => {
      if (el.getBoundingClientRect().top <= cutoff) reveal(el);
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!sweepScheduled && pending.size > 0) {
        sweepScheduled = true;
        requestAnimationFrame(sweepPassed);
      }
    },
    { passive: true }
  );
  requestAnimationFrame(sweepPassed);

  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      observer.disconnect();
      targets.forEach(el => el.classList.add('reveal-visible'));
      pending.clear();
    }
  });
})();
