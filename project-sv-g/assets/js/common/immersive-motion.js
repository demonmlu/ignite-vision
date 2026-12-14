/* ==========================================================================
   ARCHITECTURAL CINEMA — Scroll Choreography & Adaptive Stage Engine
   - Adaptive Dark/Light Header detection across full-bleed chapters
   - Home #solutions Pinned Full-Viewport Cinema Stage (Part 1 -> 2 -> 3 -> 4)
   - Home #value Dynamic Vector State Morphing
   - Viewport-triggered Odometer Reels (Stats Band)
   - Platform 4-Step Laser Rail & About Living Crimson Timeline Spine
   Zero scroll-jacking, 60fps rAF-throttled, zero text mutation.
   ========================================================================== */
(() => {
  'use strict';

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

  /* ------------------------------------------------------------------------
     1. Mount Bespoke Hero Canvases (Home & Platform Pure White Stages)
     ------------------------------------------------------------------------ */
  let heroCanvas = null;
  function mountHero() {
    if (!window.MonolithCanvas || heroCanvas) return;
    const homeHero = document.querySelector('.home-current .hero');
    const platformHero = document.querySelector('.platform-hero');
    if (homeHero) heroCanvas = window.MonolithCanvas.mount(homeHero, 'geodesic-sphere');
    else if (platformHero) heroCanvas = window.MonolithCanvas.mount(platformHero, 'orbital-core');
  }
  mountHero();
  window.addEventListener('pagehide', () => {
    heroCanvas?.destroy();
    heroCanvas = null;
  });
  window.addEventListener('pageshow', mountHero);

  /* ------------------------------------------------------------------------
     2. Home #solutions — Pinned Full-Viewport Split Cinema Stage Setup
     ------------------------------------------------------------------------ */
  const challengeSection = document.querySelector('.home-current .challenge');
  const stageCards = challengeSection ? [...challengeSection.querySelectorAll('.challenge-card')] : [];
  let stageDots = [];

  if (challengeSection && stageCards.length > 1) {
    const heading = challengeSection.querySelector('.challenge-heading');
    if (heading && !heading.querySelector('.ac-stage-scrubber')) {
      const bar = document.createElement('div');
      bar.className = 'ac-stage-scrubber';
      bar.setAttribute('aria-hidden', 'true');
      stageDots = stageCards.map((_, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ac-stage-seg' + (i === 0 ? ' is-active' : '');
        btn.tabIndex = -1;
        btn.addEventListener('click', () => {
          const rect = challengeSection.getBoundingClientRect();
          const top = (window.scrollY || window.pageYOffset) + rect.top;
          const scrollable = Math.max(0, challengeSection.offsetHeight - window.innerHeight);
          const targetY = top + (scrollable * (i + 0.15)) / stageCards.length;
          window.scrollTo({ top: targetY, behavior: reduced.matches ? 'auto' : 'smooth' });
        });
        bar.append(btn);
        return btn;
      });
      heading.append(bar);
    }
    stageCards[0]?.classList.add('is-stage-active');
  }

  /* ------------------------------------------------------------------------
     3. Home #value — Dynamic Vector State Visualizer + Slab Focus
     ------------------------------------------------------------------------ */
  const valueSection = document.querySelector('.home-current .value');
  const valueTitle = valueSection ? valueSection.querySelector('.section-title') : null;
  const valueRows = valueSection ? [...valueSection.querySelectorAll('.card-border')] : [];
  let valueViz = null;

  if (valueTitle && valueRows.length > 0 && window.MonolithCanvas?.mountValueVisualizer) {
    valueViz = window.MonolithCanvas.mountValueVisualizer(valueTitle);
    valueRows[0].classList.add('is-row-active');
    valueRows.forEach((row, i) => {
      row.addEventListener('pointerenter', () => {
        valueViz?.setState(i);
        valueRows.forEach((r, idx) => r.classList.toggle('is-row-active', idx === i));
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Solutions Page — Right-Edge Minimalist Progress Ticks (Pure Visual)
     ------------------------------------------------------------------------ */
  const solutionSections = [...document.querySelectorAll('main#solutions .solution-section')];
  let solutionDots = [];
  if (solutionSections.length > 1) {
    const nav = document.createElement('div');
    nav.className = 'ac-chapter-rail';
    nav.setAttribute('aria-hidden', 'true');
    solutionDots = solutionSections.map((sec, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'ac-chapter-tick' + (i === 0 ? ' is-active' : '');
      dot.tabIndex = -1;
      dot.addEventListener('click', () => {
        sec.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
      });
      nav.append(dot);
      return dot;
    });
    document.body.append(nav);
  }

  /* ------------------------------------------------------------------------
     5. About Story Reading Spotlight & Milestones Laser Spine
     ------------------------------------------------------------------------ */
  const storyCopy = document.querySelector('#our-story .story-copy');
  const storyParagraphs = storyCopy ? [...storyCopy.querySelectorAll('p')] : [];
  if (storyCopy && storyParagraphs.length > 1 && !reduced.matches) {
    storyCopy.classList.add('has-reading-focus');
    storyParagraphs[0].classList.add('is-reading');
  }

  const timeline = document.querySelector('#journey .timeline-connected');
  const timelineItems = timeline ? [...timeline.querySelectorAll('li')] : [];
  if (timeline && timelineItems.length > 0 && !reduced.matches) {
    timeline.classList.add('has-spine-focus');
  }

  const stepsList = document.querySelector('#how-it-works .steps');
  const stepItems = stepsList ? [...stepsList.querySelectorAll('li')] : [];

  /* ------------------------------------------------------------------------
     6. Home Statistics Band — Viewport-Triggered Odometer Number Reels
     ------------------------------------------------------------------------ */
  const statsBand = document.querySelector('.home-current .stats-band');
  if (statsBand && !reduced.matches && 'IntersectionObserver' in window && Element.prototype.animate) {
    const statsObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          statsObserver.unobserve(entry.target);
          entry.target.querySelectorAll('.stat .num').forEach((number, index) => {
            if (number.dataset.reeled) return;
            number.dataset.reeled = '1';
            const original = document.createElement('span');
            original.className = 'stat-reel-original';
            while (number.firstChild) original.append(number.firstChild);
            number.append(original);

            const overlay = document.createElement('span');
            overlay.className = 'stat-reel-overlay';
            overlay.setAttribute('aria-hidden', 'true');
            const tracks = [];

            const cloneNode = (node, parent) => {
              if (node.nodeType === 3) {
                for (const char of node.textContent) {
                  if (!/\d/.test(char)) {
                    parent.append(document.createTextNode(char));
                    continue;
                  }
                  const digit = document.createElement('span');
                  const track = document.createElement('span');
                  digit.className = 'stat-reel-digit';
                  track.className = 'stat-reel-track';
                  const steps = 10 + Number(char);
                  for (let i = 0; i <= steps; i++) {
                    const row = document.createElement('span');
                    row.textContent = String(i % 10);
                    track.append(row);
                  }
                  digit.append(track);
                  parent.append(digit);
                  tracks.push({ track, steps });
                }
              } else if (node.nodeType === 1) {
                const clone = node.cloneNode(false);
                parent.append(clone);
                node.childNodes.forEach(n => cloneNode(n, clone));
              }
            };

            original.childNodes.forEach(n => cloneNode(n, overlay));
            number.append(overlay);

            const animations = tracks.map(({ track, steps }, col) =>
              track.animate(
                [{ transform: 'translateY(0)' }, { transform: `translateY(-${steps}em)` }],
                {
                  duration: 880 + col * 80,
                  delay: index * 95,
                  easing: 'cubic-bezier(0.16, 0.78, 0.22, 1)',
                  fill: 'both'
                }
              )
            );
            const cleanup = () => {
              animations.forEach(a => a.cancel());
              overlay.remove();
              original.replaceWith(...original.childNodes);
            };
            Promise.all(animations.map(a => a.finished)).then(cleanup).catch(cleanup);
          });
        });
      },
      { threshold: 0.25 }
    );
    statsObserver.observe(statsBand);
  }

  /* ------------------------------------------------------------------------
     7. Dark Sections List for Seamless Adaptive Header Theme Switching
     ------------------------------------------------------------------------ */
  const darkStages = [
    ...document.querySelectorAll(
      '.home-current .challenge, .home-current .stats-band, .home-current .contact, .footer, ' +
        '.platform-engine, #platform-conservative .starry-block, ' +
        '.solutions-hero, #solution-2, #solution-4, ' +
        '.about-hero, .journey, .contact-hero, .legal-hero'
    )
  ];

  const heroEl = document.querySelector('.hero, .platform-hero, .solutions-hero, .about-hero, .contact-hero');
  let ticking = false;

  function updateOnScroll() {
    ticking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    const vh = window.innerHeight || 860;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - vh);

    document.documentElement.style.setProperty('--scroll-progress', clamp(scrollY / docHeight).toFixed(4));
    document.body.classList.toggle('is-scrolled', scrollY > 24);

    // Adaptive Header Theme: dark glass when header sits over a dark/red stage
    const probeY = 32;
    const onDark = darkStages.some(sec => {
      const r = sec.getBoundingClientRect();
      return r.top <= probeY && r.bottom >= probeY;
    });
    document.body.classList.toggle('nav-on-dark', onDark);

    if (reduced.matches) return;

    // Hero subtle scroll depth
    if (heroEl) {
      const r = heroEl.getBoundingClientRect();
      heroEl.style.setProperty('--hero-progress', clamp(-r.top / Math.max(r.height, 1)).toFixed(4));
    }

    // Home #solutions Pinned Full-Viewport Cinema Stage (Part 1 -> 2 -> 3 -> 4)
    if (challengeSection && stageCards.length > 1 && window.innerWidth >= 960) {
      const r = challengeSection.getBoundingClientRect();
      const scrollable = Math.max(1, r.height - vh);
      const rawP = clamp(-r.top / scrollable);
      const activeIdx = Math.min(stageCards.length - 1, Math.floor(rawP * stageCards.length));

      stageCards.forEach((card, i) => {
        card.classList.toggle('is-stage-active', i === activeIdx);
        card.classList.toggle('is-stage-past', i < activeIdx);
        card.classList.toggle('is-stage-future', i > activeIdx);
      });
      stageDots.forEach((d, i) => d.classList.toggle('is-active', i === activeIdx));
    }

    // Home #value scroll state + vector morph
    if (valueRows.length > 0) {
      const focalY = vh * 0.48;
      let activeIdx = 0;
      let bestDist = Infinity;
      valueRows.forEach((row, i) => {
        const r = row.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height * 0.5 - focalY);
        if (dist < bestDist) {
          bestDist = dist;
          activeIdx = i;
        }
      });
      valueRows.forEach((row, i) => row.classList.toggle('is-row-active', i === activeIdx));
      valueViz?.setState(activeIdx);
    }

    // Platform 4-Step laser beam
    if (stepsList && stepItems.length > 0) {
      const r = stepsList.getBoundingClientRect();
      const p = clamp((vh * 0.76 - r.top) / Math.max(r.height * 0.85, 220));
      stepsList.style.setProperty('--steps-progress', p.toFixed(4));
      const lit = Math.ceil(p * stepItems.length);
      stepItems.forEach((li, i) => li.classList.toggle('is-step-active', i < lit));
    }

    // Solutions chapter rail
    if (solutionSections.length > 0) {
      const focalY = vh * 0.45;
      let activeIdx = 0;
      let bestDist = Infinity;
      solutionSections.forEach((sec, i) => {
        const r = sec.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height * 0.45 - focalY);
        if (dist < bestDist) {
          bestDist = dist;
          activeIdx = i;
        }
      });
      solutionDots.forEach((d, i) => d.classList.toggle('is-active', i === activeIdx));
    }

    // About Story reading spotlight
    if (storyParagraphs.length > 1) {
      const focalY = vh * 0.48;
      let bestIdx = 0;
      let bestDist = Infinity;
      storyParagraphs.forEach((pEl, i) => {
        const r = pEl.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height * 0.45 - focalY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });
      storyParagraphs.forEach((pEl, i) => pEl.classList.toggle('is-reading', i === bestIdx));
    }

    // About Milestones laser spine
    if (timeline && timelineItems.length > 0) {
      const r = timeline.getBoundingClientRect();
      const triggerY = vh * 0.62;
      const spineP = clamp((triggerY - r.top) / Math.max(r.height, 1));
      timeline.style.setProperty('--spine-progress', spineP.toFixed(4));

      let currentIdx = -1;
      timelineItems.forEach((li, i) => {
        const lr = li.getBoundingClientRect();
        const passed = lr.top + 36 <= triggerY;
        li.classList.toggle('is-passed', passed);
        if (passed) currentIdx = i;
      });
      timelineItems.forEach((li, i) => li.classList.toggle('is-current', i === currentIdx));
    }
  }

  function requestTick() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick, { passive: true });
  updateOnScroll();
})();
