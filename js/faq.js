/* Puffin FAQ page — category filter + deep links (faq.html#q5)
   The accordion itself is handled by main.js. */
(() => {
  const items = [...document.querySelectorAll('.faq-list--page .faq-item')];
  const cats = [...document.querySelectorAll('.faq-cat')];
  const count = document.querySelector('[data-faq-count]');
  if (!items.length || !cats.length) return;

  const collapse = (item) => {
    item.classList.remove('is-open');
    item.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
  };

  const apply = (cat) => {
    let shown = 0;
    items.forEach((item) => {
      const show = cat === 'all' || item.dataset.cat === cat;
      item.hidden = !show;
      if (show) shown += 1; else collapse(item);
    });
    cats.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === cat)));
    if (count) count.textContent = `Menampilkan ${shown} dari ${items.length} pertanyaan`;
  };

  cats.forEach((b) => b.addEventListener('click', () => apply(b.dataset.cat)));

  // open the question named in the URL hash, if any
  const openFromHash = () => {
    const target = items.find((i) => i.id === location.hash.slice(1));
    if (!target) return;
    apply('all');
    if (!target.classList.contains('is-open')) target.querySelector('.faq-q').click();
    target.scrollIntoView({ block: 'start' });
  };
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();
