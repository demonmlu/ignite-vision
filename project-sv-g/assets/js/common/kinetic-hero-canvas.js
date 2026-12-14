/* ==========================================================================
   ARCHITECTURAL CINEMA — Pure Black (#050506) / Pure White (#FFFFFF) / Signal Red (#E11D18)
   Interactive 3D Geodesic Creator Sphere, Orbital Core, & Value Morph Visualizer
   ========================================================================== */
(() => {
  'use strict';

  const RED = '#E11D18';
  const INK = '#050506';

  function mount(host, mode = 'geodesic-sphere') {
    if (!host) return null;
    host.querySelectorAll('.monolith-canvas').forEach(c => c.remove());

    const canvas = document.createElement('canvas');
    canvas.className = 'monolith-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    host.prepend(canvas);

    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = 0;
    let visible = true;
    let pointer = { x: 0.65, y: 0.45, active: false };
    let smooth = { x: 0.65, y: 0.45 };

    function resize() {
      const rect = host.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(320, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const onMove = e => {
      const r = host.getBoundingClientRect();
      pointer.x = (e.clientX - r.left) / Math.max(1, r.width);
      pointer.y = (e.clientY - r.top) / Math.max(1, r.height);
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    host.addEventListener('pointermove', onMove, { passive: true });
    host.addEventListener('pointerleave', onLeave, { passive: true });

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    const io = new IntersectionObserver(
      entries => {
        visible = entries[0].isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(host);

    // Fibonacci 3D sphere points for Home Hero Creator Network Sculpture
    const N = 110;
    const spherePts = Array.from({ length: N }, (_, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / N);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.cos(phi),
        z: Math.sin(theta) * Math.sin(phi),
        isRed: i % 4 === 0
      };
    });

    function drawSwissGrid() {
      const cols = width < 768 ? 4 : 12;
      const colW = width / cols;
      ctx.strokeStyle = 'rgba(5, 5, 6, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 1; i < cols; i++) {
        const x = Math.round(i * colW) + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      ctx.stroke();

      // Technical "+" crosshairs
      ctx.strokeStyle = 'rgba(5, 5, 6, 0.16)';
      ctx.beginPath();
      for (let i = 2; i < cols; i += 3) {
        for (const ry of [0.22, 0.62]) {
          const x = Math.round(i * colW) + 0.5;
          const y = Math.round(height * ry) + 0.5;
          ctx.moveTo(x - 5, y);
          ctx.lineTo(x + 5, y);
          ctx.moveTo(x, y - 5);
          ctx.lineTo(x, y + 5);
        }
      }
      ctx.stroke();
    }

    function drawGeodesicSphere(t) {
      drawSwissGrid();

      const cx = width < 900 ? width * 0.5 : width * 0.73;
      const cy = width < 900 ? height * 0.36 : height * 0.42;
      const radius = Math.min(width, height) * (width < 900 ? 0.28 : 0.32);

      const rotY = t * 0.24 + (smooth.x - 0.65) * 1.15;
      const rotX = 0.28 + (smooth.y - 0.45) * 0.75;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Outer architectural ring & meridian
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.16, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(5, 5, 6, 0.08)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.28, -0.4 + t * 0.18, 0.8 + t * 0.18);
      ctx.strokeStyle = 'rgba(225, 29, 24, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const projected = spherePts.map(p => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;
        const perspective = 2.6 / (2.6 - z2 * 0.75);
        return {
          sx: cx + x1 * radius * perspective,
          sy: cy + y2 * radius * perspective,
          z: z2,
          isRed: p.isRed
        };
      });

      // Connect nearby 3D surface nodes
      const maxD = radius * 0.44;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.z < -0.45) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          if (b.z < -0.45) continue;
          const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (d < maxD) {
            const depthAlpha = ((a.z + b.z) * 0.5 + 1) * 0.5;
            const alpha = (1 - d / maxD) * depthAlpha * 0.28;
            ctx.strokeStyle =
              a.isRed && b.isRed
                ? `rgba(225, 29, 24, ${alpha * 1.8})`
                : `rgba(5, 5, 6, ${alpha})`;
            ctx.lineWidth = a.isRed && b.isRed ? 1.2 : 0.75;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Sort front-to-back and render nodes
      projected
        .slice()
        .sort((a, b) => a.z - b.z)
        .forEach((p, idx) => {
          const depth = (p.z + 1) * 0.5;
          const r = (p.isRed ? 3.4 : 2.0) * (0.55 + depth * 0.75);
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
          ctx.fillStyle = p.isRed
            ? `rgba(225, 29, 24, ${0.28 + depth * 0.72})`
            : `rgba(5, 5, 6, ${0.14 + depth * 0.56})`;
          ctx.fill();

          if (p.isRed && p.z > 0.55 && idx % 7 === 0) {
            const pulse = (t * 0.7 + idx * 0.23) % 1;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, 4 + pulse * 18, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(225, 29, 24, ${(1 - pulse) * 0.45})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
    }

    function drawOrbitalCore(t) {
      drawSwissGrid();
      const cx = width < 900 ? width * 0.5 : width * 0.76;
      const cy = height * 0.5;
      const maxR = Math.min(width, height) * 0.38;

      for (let i = 1; i <= 6; i++) {
        const r = maxR * (i / 6);
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = i === 4 ? 'rgba(225, 29, 24, 0.38)' : 'rgba(5, 5, 6, 0.09)';
        ctx.lineWidth = i === 4 ? 1.5 : 1;
        ctx.stroke();

        const count = i + 1;
        for (let k = 0; k < count; k++) {
          const a = t * (0.32 / i) * (i % 2 ? 1 : -1) + (k * Math.PI * 2) / count + (smooth.x - 0.5) * 0.8;
          const x = cx + Math.cos(a) * r;
          const y = cy + Math.sin(a) * r;
          ctx.beginPath();
          ctx.arc(x, y, k === 0 ? 4 : 2.2, 0, Math.PI * 2);
          ctx.fillStyle = k === 0 ? RED : INK;
          ctx.fill();
        }
      }

      // Crosshair axes
      ctx.strokeStyle = 'rgba(5, 5, 6, 0.1)';
      ctx.beginPath();
      ctx.moveTo(cx - maxR * 1.15, cy);
      ctx.lineTo(cx + maxR * 1.15, cy);
      ctx.moveTo(cx, cy - maxR * 1.15);
      ctx.lineTo(cx, cy + maxR * 1.15);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fillStyle = RED;
      ctx.fill();
    }

    function render(now) {
      const t = now * 0.001;
      const tx = pointer.active ? pointer.x : 0.65;
      const ty = pointer.active ? pointer.y : 0.45;
      smooth.x += (tx - smooth.x) * 0.06;
      smooth.y += (ty - smooth.y) * 0.06;

      ctx.clearRect(0, 0, width, height);
      if (mode === 'orbital-core') drawOrbitalCore(t);
      else drawGeodesicSphere(t);
    }

    function tick(now) {
      if (visible && !document.hidden) render(now);
      if (!reduced.matches) raf = requestAnimationFrame(tick);
    }

    if (reduced.matches) render(2400);
    else raf = requestAnimationFrame(tick);

    return {
      destroy() {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        host.removeEventListener('pointermove', onMove);
        host.removeEventListener('pointerleave', onLeave);
        canvas.remove();
      }
    };
  }

  /* ------------------------------------------------------------------------
     Dynamic 4-State Architectural Vector Visualizer for Home #value
     Morphs smoothly as user scrolls through Values 0 -> 1 -> 2 -> 3!
     ------------------------------------------------------------------------ */
  function mountValueVisualizer(container) {
    if (!container) return null;
    const canvas = document.createElement('canvas');
    canvas.className = 'ac-value-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    container.append(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    let state = 0;
    let blend = 0;
    let raf = 0;
    const size = 260;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    function draw(now) {
      const t = now * 0.001;
      blend += (state - blend) * 0.1;
      ctx.clearRect(0, 0, size, size);
      const c = size / 2;

      // Outer technical frame
      ctx.strokeStyle = 'rgba(5, 5, 6, 0.12)';
      ctx.lineWidth = 1;
      ctx.strokeRect(12.5, 12.5, size - 25, size - 25);

      if (state === 0) {
        // State 0: Rapid Channel Discovery — Sweeping radar beam & nodes
        for (const r of [36, 68, 100]) {
          ctx.beginPath();
          ctx.arc(c, c, r, 0, Math.PI * 2);
          ctx.strokeStyle = r === 68 ? RED : 'rgba(5,5,6,0.16)';
          ctx.lineWidth = r === 68 ? 1.5 : 1;
          ctx.stroke();
        }
        const a = t * 1.4;
        ctx.beginPath();
        ctx.moveTo(c, c);
        ctx.lineTo(c + Math.cos(a) * 100, c + Math.sin(a) * 100);
        ctx.strokeStyle = RED;
        ctx.lineWidth = 2;
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
          const ang = i * 1.04 + 0.3;
          const rad = i % 2 ? 68 : 100;
          ctx.beginPath();
          ctx.arc(c + Math.cos(ang) * rad, c + Math.sin(ang) * rad, 4, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 ? RED : INK;
          ctx.fill();
        }
      } else if (state === 1) {
        // State 1: Intelligent Matching — Dual harmonic alignment waves locking in phase
        for (let w = 0; w < 2; w++) {
          ctx.beginPath();
          for (let x = 28; x <= size - 28; x += 4) {
            const nx = (x - 28) / (size - 56);
            const y =
              c +
              Math.sin(nx * Math.PI * 3 + t * 2 + w * 0.35) *
                (38 * Math.sin(nx * Math.PI));
            if (x === 28) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = w === 0 ? RED : INK;
          ctx.lineWidth = w === 0 ? 2.2 : 1.4;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(c, c, 6, 0, Math.PI * 2);
        ctx.fillStyle = RED;
        ctx.fill();
      } else if (state === 2) {
        // State 2: Global Scale — 3D rotating latitude/longitude wireframe globe
        ctx.beginPath();
        ctx.arc(c, c, 94, 0, Math.PI * 2);
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        for (let i = 0; i < 4; i++) {
          const phase = ((t * 0.4 + i * 0.25) % 1) * Math.PI;
          const rx = Math.abs(Math.cos(phase)) * 94;
          ctx.beginPath();
          ctx.ellipse(c, c, Math.max(2, rx), 94, 0, 0, Math.PI * 2);
          ctx.strokeStyle = i === 1 ? RED : 'rgba(5,5,6,0.22)';
          ctx.lineWidth = i === 1 ? 1.8 : 1;
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(c - 94, c);
        ctx.lineTo(c + 94, c);
        ctx.strokeStyle = RED;
        ctx.stroke();
      } else {
        // State 3: Speed to Market — High-velocity launch trajectory vector
        ctx.strokeStyle = 'rgba(5,5,6,0.14)';
        for (let i = 1; i <= 4; i++) {
          const y = size - 34 - i * 44;
          ctx.beginPath();
          ctx.moveTo(32, y);
          ctx.lineTo(size - 32, y);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(38, size - 42);
        ctx.quadraticCurveTo(c, size - 52, size - 42, 44);
        ctx.strokeStyle = RED;
        ctx.lineWidth = 3;
        ctx.stroke();

        const pulse = (t * 1.2) % 1;
        ctx.beginPath();
        ctx.arc(size - 42, 44, 5 + pulse * 14, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(225, 29, 24, ${1 - pulse})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(size - 42, 44, 6, 0, Math.PI * 2);
        ctx.fillStyle = RED;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    }

    raf = requestAnimationFrame(draw);
    return {
      setState(next) {
        state = next;
      },
      destroy() {
        cancelAnimationFrame(raf);
      }
    };
  }

  window.MonolithCanvas = { mount, mountValueVisualizer };
})();
