// Days cases on a phone: long paragraphs fold to four lines with (Read more).
// Only below 768 px; on a computer nothing changes.
(() => {
  const mq = matchMedia('(max-width:767px)');
  const paras = [...document.querySelectorAll('main section .v > p, main section .v > .newsgrid > p, main section .pbar > p:not(.ptry)')]
    .filter(p => !/composition-title/.test(p.className) && p.textContent.trim().length > 180);
  const btns = paras.map(p => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'more-btn'; b.textContent = '(Read more)';
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', () => {
      const open = p.classList.toggle('shut') === false;
      b.textContent = open ? '(Read less)' : '(Read more)';
      b.setAttribute('aria-expanded', String(open));
    });
    p.classList.add('fold'); p.after(b);
    return [p, b];
  });
  const apply = () => btns.forEach(([p, b]) => {
    if (mq.matches) {
      p.classList.add('shut'); b.hidden = false;
      // short enough to fit in four lines: no button
      if (p.scrollHeight <= p.clientHeight + 2) { p.classList.remove('shut'); b.hidden = true; }
      else { b.textContent = '(Read more)'; b.setAttribute('aria-expanded', 'false'); }
    } else { p.classList.remove('shut'); b.hidden = true; }
  });
  apply(); mq.addEventListener('change', apply);
  // the transit app rows: say they swipe
  document.querySelectorAll('.board.finals, .board.compare').forEach(b => {
    const h = document.createElement('div'); h.className = 'swipe-hint'; h.textContent = '(Swipe to see all three)'; h.setAttribute('aria-hidden', 'true');
    b.after(h);
  });
  // enlarged screenshots: mark wide ones so they turn sideways on a phone
  const big = document.querySelector('#shotview img');
  if (big) big.addEventListener('load', () => big.classList.toggle('landscape', big.naturalWidth > big.naturalHeight));
})();
