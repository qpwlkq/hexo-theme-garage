// hexo-theme-garage — 全站脚本（菜单栏 / 滚动浮现 / 明暗主题 / 归档筛选）
(() => {
  // 1) 自适应菜单栏：透明 → 深毛玻璃 → 与白幕区(.gg-inv)重叠时白毛玻璃
  const bar = document.getElementById('gg-topbar');
  if (bar) {
    const invSections = document.querySelectorAll('.gg-inv');
    const update = () => {
      bar.classList.toggle('scrolled', window.scrollY > 40);
      let onInv = false;
      for (const el of invSections) {
        const r = el.getBoundingClientRect();
        if (r.top <= 52 && r.bottom >= 0) { onInv = true; break; }
      }
      bar.classList.toggle('on-inv', onInv);
    };
    addEventListener('scroll', update, { passive: true });
    update();
  }

  // 2) 滚动浮现（CSS 在 html.js 下才隐藏，无 JS 时内容直接可见）
  const io = new IntersectionObserver((entries) => {
    for (const e of entries)
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { threshold: 0.2 });
  document.querySelectorAll('.gg-reveal').forEach((el) => io.observe(el));

  // 3) 明暗主题（首帧恢复在 layout.ejs 的内联脚本里）
  const toggle = document.getElementById('gg-theme-toggle');
  if (toggle) toggle.addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = next;
    localStorage.setItem('garage-theme', next);
  });

  // 4) 归档页标签筛选（渐进增强：无 JS 时是完整列表）
  const filterBox = document.getElementById('gg-filters');
  if (filterBox) {
    const rows = document.querySelectorAll('#gg-archive-list [data-tags]');
    const groups = document.querySelectorAll('#gg-archive-list [data-year-group]');
    let active = null;
    filterBox.addEventListener('click', (ev) => {
      const btn = ev.target.closest('button[data-tag]');
      if (!btn) return;
      const tag = btn.dataset.tag; // '' 表示「全部」
      active = (tag === '' || active === tag) ? null : tag;
      filterBox.querySelectorAll('button[data-tag]').forEach((b) => {
        b.setAttribute('aria-pressed', String((active === null && b.dataset.tag === '') || b.dataset.tag === active));
        b.classList.toggle('on', (active === null && b.dataset.tag === '') || b.dataset.tag === active);
      });
      rows.forEach((row) => {
        const tags = row.dataset.tags ? row.dataset.tags.split(',') : [];
        row.hidden = active !== null && !tags.includes(active);
      });
      groups.forEach((g) => {
        g.hidden = ![...g.querySelectorAll('[data-tags]')].some((r) => !r.hidden);
      });
    });
  }
})();
