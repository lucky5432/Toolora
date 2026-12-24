(() => {
  const menu = document.querySelector('.tool-menu');
  if (!menu || menu.dataset.categoriesReady) return;
  menu.dataset.categoriesReady = 'true';

  const translations = {
    en:{all:'All',pdf:'PDF',images:'Images',text:'Text',developer:'Developer',everyday:'Everyday',aria:'Tool categories'},
    de:{all:'Alle',pdf:'PDF',images:'Bilder',text:'Text',developer:'Entwickler',everyday:'Alltag',aria:'Tool-Kategorien'},
    fr:{all:'Tout',pdf:'PDF',images:'Images',text:'Texte',developer:'Développeur',everyday:'Quotidien',aria:'Catégories d’outils'},
    es:{all:'Todas',pdf:'PDF',images:'Imágenes',text:'Texto',developer:'Desarrollo',everyday:'Uso diario',aria:'Categorías de herramientas'},
    it:{all:'Tutti',pdf:'PDF',images:'Immagini',text:'Testo',developer:'Sviluppo',everyday:'Quotidiano',aria:'Categorie degli strumenti'},
    pt:{all:'Todos',pdf:'PDF',images:'Imagens',text:'Texto',developer:'Programador',everyday:'Dia a dia',aria:'Categorias de ferramentas'},
    nl:{all:'Alles',pdf:'PDF',images:'Afbeeldingen',text:'Tekst',developer:'Ontwikkelaar',everyday:'Dagelijks',aria:'Toolcategorieën'},
    tr:{all:'Tümü',pdf:'PDF',images:'Görseller',text:'Metin',developer:'Geliştirici',everyday:'Günlük',aria:'Araç kategorileri'}
  };

  const categories = [
    {id:'pdf',test:b=>/pdf-(merge|split|compress|rotate|sign|to-jpg)|jpg-to-pdf/.test(b.dataset.advanced||b.dataset.extra||'')},
    {id:'images',test:b=>/image-|webp-convert/.test(b.dataset.advanced||b.dataset.extra||'')},
    {id:'text',test:b=>['counter','case'].includes(b.dataset.tool)||/word-count|text-compare|remove-spaces|sort-lines/.test(b.dataset.extra||'')},
    {id:'developer',test:b=>['json','url','base64'].includes(b.dataset.tool)||/html-format|css-minify|js-format|xml-format/.test(b.dataset.extra||'')},
    {id:'everyday',test:b=>b.dataset.tool==='uuid'||/qr|password|percent-calc|unit-convert/.test(b.dataset.advanced||b.dataset.extra||'')}
  ];

  const layout=menu.closest('.layout'), section=menu.closest('#tools');
  const tabs=document.createElement('div');
  tabs.className='tool-category-tabs';
  tabs.setAttribute('role','group');

  const all=document.createElement('button');
  all.type='button';all.className='tool-category-tab active';all.setAttribute('aria-pressed','true');
  tabs.appendChild(all);

  const groups=new Map(), tabButtons=new Map();
  categories.forEach(cat=>{
    const group=document.createElement('section');group.className='tool-category-group';group.dataset.category=cat.id;
    const heading=document.createElement('h3');
    const grid=document.createElement('div');grid.className='tool-category-items';
    group.append(heading,grid);menu.appendChild(group);
    groups.set(cat.id,{group,grid,heading});
    const tab=document.createElement('button');tab.type='button';tab.className='tool-category-tab';tab.setAttribute('aria-pressed','false');
    tabs.appendChild(tab);tabButtons.set(cat.id,tab);
    tab.addEventListener('click',()=>select(cat.id,tab));
  });

  const originalButtons=[...menu.querySelectorAll(':scope > .tool, #toolora-extra-tools > .tool')];
  originalButtons.forEach(b=>{
    const cat=categories.find(c=>c.test(b));
    if(cat)groups.get(cat.id).grid.appendChild(b);
  });
  document.getElementById('toolora-extra-tools')?.remove();

  function select(id,activeTab){
    tabs.querySelectorAll('button').forEach(t=>{
      const active=t===activeTab;t.classList.toggle('active',active);t.setAttribute('aria-pressed',String(active));
    });
    groups.forEach(({group},key)=>group.hidden=id!=='all'&&id!==key);
  }
  all.addEventListener('click',()=>select('all',all));

  function applyLanguage(){
    const lang=document.documentElement.lang||'en';
    const t=translations[lang]||translations.en;
    tabs.setAttribute('aria-label',t.aria);
    all.textContent=t.all;
    categories.forEach(cat=>{
      groups.get(cat.id).heading.textContent=t[cat.id];
      tabButtons.get(cat.id).textContent=t[cat.id];
    });
  }

  if(layout&&section)section.insertBefore(tabs,layout);
  select('all',all);
  applyLanguage();
  document.getElementById('language')?.addEventListener('change',()=>setTimeout(applyLanguage,0));
  window.addEventListener('toolora-language-change',applyLanguage);
  const observer=new MutationObserver(applyLanguage);
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();