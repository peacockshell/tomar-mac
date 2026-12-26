(() => {
  const dialog = document.querySelector('#tour');
  const slides = Array.from(dialog.querySelectorAll('figure'));
  const dots = Array.from(dialog.querySelectorAll('.progress button'));
  const next = dialog.querySelector('.next');
  const prev = dialog.querySelector('.previous');
  let current = 0;

  function show(index) {
    if (index < 0 || index >= slides.length) return;
    current = index;
    slides.forEach((slide, i) => {
      slide.hidden = i !== index;
      if (i === index || i === index + 1) {
        const image = slide.querySelector('img');
        if (!image.hasAttribute('src')) image.src = image.dataset.src;
      }
      if (i === index) dots[i].setAttribute('aria-current', 'step');
      else dots[i].removeAttribute('aria-current');
    });
    if (index === 0 && document.activeElement === prev) next.focus();
    prev.disabled = index === 0;
    const last = index === slides.length - 1;
    next.classList.toggle('last', last);
    next.querySelector('span').textContent = last ? dialog.dataset.finish : dialog.dataset.next;
    dialog.scrollTop = 0;
  }

  if (typeof dialog.showModal === 'function') {
    document.querySelectorAll('[data-start]').forEach(link => {
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
        e.preventDefault();
        show(Number(link.dataset.start));
        dialog.showModal();
        next.focus({preventScroll:true});
      });
    });
  }
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  next.addEventListener('click', () => {
    if (current === slides.length - 1) dialog.close();
    else show(current + 1);
  });
  prev.addEventListener('click', () => show(current - 1));
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      show(current + (e.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  function revealAnswer() {
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.tagName === 'DETAILS') target.open = true;
  }
  window.addEventListener('hashchange', revealAnswer);
  document.querySelector('a[href="#privacy"]').addEventListener('click', () => {
    document.getElementById('privacy').open = true;
  });
  revealAnswer();
})();
