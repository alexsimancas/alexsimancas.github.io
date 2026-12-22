// Case pages: a two-finger swipe to the right on the trackpad goes back to Days at once,
// instead of the browser's slow back gesture with its arrow
(() => {
  if (matchMedia('(pointer:fine)').matches) document.documentElement.style.overscrollBehaviorX = 'none';   // no browser arrow; phones keep their own swipe back
  const sideways = el => { for (; el instanceof Element && el !== document.body; el = el.parentElement) { const o = getComputedStyle(el).overflowX; if ((o === 'auto' || o === 'scroll') && el.scrollWidth > el.clientWidth + 1) return true; } return false; };
  let x = 0, y = 0, last = 0, gone = false;
  addEventListener('wheel', e => {
    if (gone || e.ctrlKey) return;
    if (e.timeStamp - last > 250) x = y = 0;   // a new gesture
    last = e.timeStamp; x += e.deltaX; y += e.deltaY;
    if (x < -40 && Math.abs(x) > Math.abs(y) * 2 && !sideways(e.target)) {
      gone = true;
      // going back through history is instant (the browser keeps Days ready); loading Days again is slow.
      // Opened as files the browser hides where you came from, so an empty referrer also counts as Days
      const ref = document.referrer, home = !ref || /(days-evenings(\.html)?|index(\.html)?|\/)$/.test(new URL(ref, location.href).pathname);
      if (home && history.length > 1) history.back(); else location.href = 'days-evenings.html#work';
    }
  }, { passive: true });
  addEventListener('pageshow', () => { gone = false; x = y = 0; });
})();
