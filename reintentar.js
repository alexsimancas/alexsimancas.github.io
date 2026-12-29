// A picture that fails to load (a dropped connection) is asked for again, up to three times: after 1, 3 and 8 seconds.
// Without this the browser never retries, and the page shows the broken picture until it is reloaded.
document.addEventListener('error', e => {
  const im = e.target;
  if (!(im instanceof HTMLImageElement) || !/^https?:/.test(im.src)) return;
  const n = +im.dataset.retry || 0, src = im.src;
  if (n > 2) return;
  im.dataset.retry = n + 1;
  setTimeout(() => {
    if (im.src !== src) return;   // the picture has changed meanwhile
    const u = new URL(src); u.searchParams.set('r', n + 1); im.src = u;
  }, [1000, 3000, 8000][n]);
}, true);
