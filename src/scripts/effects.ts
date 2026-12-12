/**
 * Site-wide interaction effects. All of them are progressive enhancements:
 * the page is complete without this file, and each effect is skipped
 * for reduced motion and (where it depends on a mouse) for touch input.
 */

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const motionOk = () => !reduced.matches;

/* ------------------------------------------------------------------ */
/* Scroll reveal                                                       */
/* ------------------------------------------------------------------ */
function initReveal() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!motionOk() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  items.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------------ */
/* Scramble: mono labels resolve from random glyphs into their text    */
/* ------------------------------------------------------------------ */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#_+<>';

function scramble(el: HTMLElement) {
  const final = el.dataset.text ?? el.textContent ?? '';
  el.dataset.text = final;
  const duration = Math.min(900, 280 + final.length * 22);
  const start = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    let out = '';
    for (let i = 0; i < final.length; i++) {
      const ch = final[i]!;
      const revealAt = (i / final.length) * 0.75;
      out += ch === ' ' || p >= revealAt + 0.25 ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    el.textContent = out;
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = final;
  };
  requestAnimationFrame(step);
}

function initScramble() {
  if (!motionOk()) return;
  const items = document.querySelectorAll<HTMLElement>('[data-scramble]');
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        scramble(e.target as HTMLElement);
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -5% 0px' },
  );
  items.forEach((el) => {
    io.observe(el);
    if (el.dataset.scramble === 'hover') {
      el.closest('a, button')?.addEventListener('pointerenter', () => scramble(el));
    }
  });
}

/* ------------------------------------------------------------------ */
/* Cursor badge: a label that follows the pointer over project media   */
/* ------------------------------------------------------------------ */
function initCursorBadge() {
  const badge = document.querySelector<HTMLElement>('[data-cursor-badge]');
  const label = badge?.querySelector<HTMLElement>('[data-cursor-text]');
  if (!badge || !label) return;

  let x = 0;
  let y = 0;
  let tx = 0;
  let ty = 0;
  let running = false;
  let shown = false;

  const loop = () => {
    const k = motionOk() ? 0.2 : 1;
    x += (tx - x) * k;
    y += (ty - y) * k;
    badge.style.translate = `${x}px ${y}px`;
    if (shown || Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) requestAnimationFrame(loop);
    else running = false;
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || !finePointer.matches) return;
      tx = e.clientX;
      ty = e.clientY;
      const target = (e.target as Element | null)?.closest<HTMLElement>('[data-cursor-label]');
      if (target) {
        if (!shown) {
          x = tx;
          y = ty;
        }
        label.textContent = target.dataset.cursorLabel ?? '';
        shown = true;
      } else {
        shown = false;
      }
      badge.toggleAttribute('data-visible', shown);
      if (!running) {
        running = true;
        requestAnimationFrame(loop);
      }
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', () => {
    shown = false;
    badge.removeAttribute('data-visible');
  });
}

/* ------------------------------------------------------------------ */
/* Magnetic buttons                                                    */
/* ------------------------------------------------------------------ */
function initMagnetic() {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const strength = Number(el.dataset.magnetic || 0.3);
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || !motionOk()) return;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      // Capped pull: neighbouring buttons must never slide into each other.
      const cap = 6;
      const mx = Math.max(-cap, Math.min(cap, dx * strength));
      const my = Math.max(-cap, Math.min(cap, dy * strength * 1.4));
      el.style.translate = `${mx}px ${my}px`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.translate = '';
    });
  });
}

/* ------------------------------------------------------------------ */
/* Scroll progress: --p goes 0 → 1 while [data-progress] crosses the   */
/* viewport. Styles default to the finished state (--p: 1).            */
/* ------------------------------------------------------------------ */
function initProgress() {
  const items = [...document.querySelectorAll<HTMLElement>('[data-progress]')];
  if (!motionOk() || !items.length) return;
  let queued = false;
  const update = () => {
    queued = false;
    const vh = window.innerHeight;
    for (const el of items) {
      const r = el.getBoundingClientRect();
      const p = (vh * 0.88 - r.top) / Math.max(r.height, vh * 0.5);
      el.style.setProperty('--p', Math.max(0, Math.min(1, p)).toFixed(4));
    }
  };
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  update();
}

initReveal();
initProgress();
initScramble();
initCursorBadge();
initMagnetic();
