(() => {
  const input = document.getElementById('static-search');
  const select = document.getElementById('static-cat');
  const countEl = document.getElementById('static-count');
  const cards = [...document.querySelectorAll('[data-page-card]')];
  if (!input || !select) return;
  const apply = () => {
    const q = input.value.trim().toLowerCase();
    const cat = select.value;
    let visible = 0;
    for (const card of cards) {
      const okCat = !cat || card.dataset.category === cat;
      const okQ = !q || (card.dataset.search || '').includes(q);
      const show = okCat && okQ;
      card.hidden = !show;
      if (show) visible += 1;
    }
    if (countEl) countEl.textContent = String(visible);
  };
  input.addEventListener('input', apply);
  select.addEventListener('change', apply);
})();
