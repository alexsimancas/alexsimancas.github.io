// Phones: swipe right to leave, the way an iPhone does it. The page follows the finger; let go past a third
// of the screen, or with a quick flick, and it leaves; let go earlier and it comes back.
// The outer edge always belongs to the phone's own back gesture, and a row that scrolls sideways keeps the finger until it is back at its first image.
(() => {
  const EDGE = 24, calm = matchMedia('(prefers-reduced-motion:reduce)');
  const row = el => { for (; el instanceof Element && el !== document.body; el = el.parentElement) { const o = getComputedStyle(el).overflowX; if ((o === 'auto' || o === 'scroll') && el.scrollWidth > el.clientWidth + 1) return el; } return null; };
  // area: where the finger is heard · parts(): what moves · leave(): what happens at the end
  window.swipeAway = ({ area, parts, leave, blocked, tip }) => {
    let s = null, busy = false;
    const paint = (x, ms) => parts().forEach(p => { p.style.transition = ms ? `transform ${ms}ms cubic-bezier(.2,.7,.2,1)` : 'none'; p.style.transform = x ? `translateX(${x}px)` : ''; });
    const clear = () => { parts().forEach(p => { p.style.transition = p.style.transform = ''; }); tip && tip(0); area.classList && area.classList.remove('leaving'); busy = false; };
    const back = () => { const ms = calm.matches ? 0 : 250; paint(0, ms); tip && tip(0); setTimeout(clear, ms); };
    area.addEventListener('touchstart', e => {
      s = null; if (busy || e.touches.length > 1 || (blocked && blocked(e))) return;
      const t = e.touches[0]; if (t.clientX < EDGE || t.clientX > innerWidth - EDGE) return;
      if (e.target.closest && e.target.closest('input,textarea,select,[role="slider"],.switch,.turn-stage,.food')) return;
      const r = row(e.target); if (r && r.scrollLeft > 1) return;
      s = { x: t.clientX, y: t.clientY, on: false, dx: 0, v: 0, lx: t.clientX, lt: e.timeStamp };
    }, { passive: true });
    area.addEventListener('touchmove', e => {
      if (!s) return; if (e.touches.length > 1) { if (s.on) back(); s = null; return; }
      const t = e.touches[0], dx = t.clientX - s.x, dy = t.clientY - s.y;
      if (!s.on) {
        if (Math.hypot(dx, dy) < 6) { if (dx > Math.abs(dy) && e.cancelable) e.preventDefault(); return; }   // going right: claim it from the first pixel, or Safari keeps it as a scroll
        if (dx <= 0 || dx < Math.abs(dy) * 1.2) { s = null; return; }   // going down, or to the next image
        s.on = true; area.classList && area.classList.add('leaving');
      }
      if (e.cancelable) e.preventDefault();
      const ms = e.timeStamp - s.lt; if (ms > 0) { s.v = s.v * .4 + (t.clientX - s.lx) / ms * .6; s.lx = t.clientX; s.lt = e.timeStamp; }
      s.dx = Math.max(0, dx); paint(s.dx, 0); tip && tip(s.dx / (innerWidth / 3));
    }, { passive: false });
    const end = e => {
      const f = s; s = null; if (!f || !f.on) return;
      if (e.timeStamp - f.lt > 100) f.v = 0;
      if (e.type === 'touchend' && (f.dx > innerWidth / 3 || (f.dx > 32 && f.v > .4))) {
        busy = true; const ms = calm.matches ? 0 : 200; paint(innerWidth, ms); setTimeout(() => leave(clear), ms);
      } else back();
    };
    area.addEventListener('touchend', end); area.addEventListener('touchcancel', end);
    addEventListener('pageshow', clear);
  };
  // a whole page (the projects, About, Contact): leaving goes back to where you came from, or to its own back link
  const tag = document.currentScript, to = tag && tag.dataset.back;
  if (!to) return;
  swipeAway({ area: document, parts: () => [...document.querySelectorAll('body > main,body > header,body > footer')],
    blocked: () => !!document.querySelector('dialog[open]'),
    leave: clear => {
      const ref = document.referrer, home = ref && new URL(ref).origin === location.origin && /(days-evenings(\.html)?|index(\.html)?|\/)$/.test(new URL(ref).pathname);
      if (home && history.length > 1) { history.back(); setTimeout(clear, 1200); } else location.href = to;
    } });
})();
