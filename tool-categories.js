(() => {
  const menu = document.querySelector('.tool-menu');
  if (!menu || menu.dataset.categoriesReady) return;
  menu.dataset.categoriesReady = 'true';

  const categoryDefs = [
    { id: 'all', label: 'Alle', match: () => true },
    { id: 'pdf', label: 'PDF', match: b => /pdf-(merge|split|compress|rotate|sign|to-jpg)|jpg-to-pdf/.test(b.dataset.advanced || b.dataset.extra || '') },
    { id: 'images', label: 'Bilder', match: b => /image-|webp-convert/.test(b.dataset.advanced || b.dataset.extra || '') },
    { id: 'text', label: 'Text', match: b => ['counter','case'].includes(b.dataset.tool) || /word-count|text-compare|remove-spaces|sort-lines/.test(b.dataset.extra || '') },
    { id: 'developer', label: 'Entwickler', match: b => ['json','url','base64'].includes(b.dataset.tool) || /html-format|css-minify|js-format|xml-format/.test(b.dataset.extra || '') },
    { id: 'everyday', label: 'Alltag', match: b => b.dataset.tool === 'uuid' || /qr|password|percent-calc|unit-convert/.test(b.dataset.advanced || b.dataset.extra || '') }
  ];

  const buttons = [...menu.querySelectorAll('.tool')];
  const tabs = document.createElement('div');
  tabs.className = 'tool-category-tabs';
  tabs.setAttribute('role', 'group');
  tabs.setAttribute('aria-label', 'Tool-Kategorien');

  const groups = new Map();
  categoryDefs.slice(1).forEach(cat => {
    const section = document.createElement('section');
    section.className = 'tool-category-group';
    section.dataset.category = cat.id;
    const heading = document.createElement('h3');
    heading.textContent = cat.label;
    const grid = document.createElement('div');
    grid.className = 'tool-category-items';
    section.append(heading, grid);
    menu.appendChild(section);
    groups.set(cat.id, { section, grid });
  });

  buttons.forEach(button => {
    const cat = categoryDefs.slice(1).find(c => c.match(button));
    if (cat) groups.get(cat.id).grid.appendChild(button);
  });

  categoryDefs.forEach(cat => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tool-category-tab' + (cat.id === 'all' ? ' active' : '');
    button.textContent = cat.label;
    button.setAttribute('aria-pressed', cat.id === 'all' ? 'true' : 'false');
    button.addEventListener('click', () => {
      tabs.querySelectorAll('button').forEach(tab => {
        const active = tab === button;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      groups.forEach(({section}, id) => {
        section.hidden = cat.id !== 'all' && cat.id !== id;
      });
    });
    tabs.appendChild(button);
  });

  menu.parentElement.insertBefore(tabs, menu);
  const allTab = tabs.querySelector('[aria-pressed="true"]');
  if (allTab) allTab.click();
})();