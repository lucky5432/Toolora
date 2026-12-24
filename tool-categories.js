(() => {
  const menu = document.querySelector('.tool-menu');
  if (!menu || menu.dataset.categoriesReady) return;
  menu.dataset.categoriesReady = 'true';

  const categories = [
    {id:'pdf',label:'PDF',test:b=>/pdf-(merge|split|compress|rotate|sign|to-jpg)|jpg-to-pdf/.test(b.dataset.advanced||b.dataset.extra||'')},
    {id:'images',label:'Bilder',test:b=>/image-|webp-convert/.test(b.dataset.advanced||b.dataset.extra||'')},
    {id:'text',label:'Text',test:b=>['counter','case'].includes(b.dataset.tool)||/word-count|text-compare|remove-spaces|sort-lines/.test(b.dataset.extra||'')},
    {id:'developer',label:'Entwickler',test:b=>['json','url','base64'].includes(b.dataset.tool)||/html-format|css-minify|js-format|xml-format/.test(b.dataset.extra||'')},
    {id:'everyday',label:'Alltag',test:b=>b.dataset.tool==='uuid'||/qr|password|percent-calc|unit-convert/.test(b.dataset.advanced||b.dataset.extra||'')}
  ];

  const layout = menu.closest('.layout');
  const section = menu.closest('#tools');
  const tabs = document.createElement('div');
  tabs.className = 'tool-category-tabs';
  tabs.setAttribute('role','group');
  tabs.setAttribute('aria-label','Tool-Kategorien');
  const all = document.createElement('button');
  all.type='button'; all.className='tool-category-tab active';
  all.textContent='Alle'; all.setAttribute('aria-pressed','true');
  tabs.appendChild(all);

  const groups = new Map();
  categories.forEach(cat=>{
    const group=document.createElement('section');
    group.className='tool-category-group';
    group.dataset.category=cat.id;
    const heading=document.createElement('h3'); heading.textContent=cat.label;
    const grid=document.createElement('div'); grid.className='tool-category-items';
    group.append(heading,grid); menu.appendChild(group);
    groups.set(cat.id,{group,grid});
    const tab=document.createElement('button');
    tab.type='button'; tab.className='tool-category-tab'; tab.textContent=cat.label;
    tab.setAttribute('aria-pressed','false'); tabs.appendChild(tab);
    tab.addEventListener('click',()=>select(cat.id,tab));
  });

  const originalButtons=[...menu.querySelectorAll(':scope > .tool, #toolora-extra-tools > .tool')];
  originalButtons.forEach(b=>{
    const cat=categories.find(c=>c.test(b));
    if(cat) groups.get(cat.id).grid.appendChild(b);
  });
  const extras=document.getElementById('toolora-extra-tools');
  if(extras) extras.remove();

  function select(id,activeTab){
    tabs.querySelectorAll('button').forEach(t=>{
      const active=t===activeTab;t.classList.toggle('active',active);t.setAttribute('aria-pressed',String(active));
    });
    groups.forEach(({group},key)=>group.hidden=id!=='all'&&id!==key);
  }
  all.addEventListener('click',()=>select('all',all));

  // Place the category selector above the two-column tool/workspace layout.
  if(layout && section) section.insertBefore(tabs,layout);
  select('all',all);
})();