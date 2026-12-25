(() => {
  const menu=document.querySelector('.tool-menu');
  if(!menu||menu.dataset.categoriesReady)return;
  menu.dataset.categoriesReady='true';
  const translations={
    en:{all:'All',pdf:'PDF',images:'Images',text:'Text',developer:'Developer',everyday:'Everyday',aria:'Tool categories',search:'Search tools…',empty:'No tools found.'},
    de:{all:'Alle',pdf:'PDF',images:'Bilder',text:'Text',developer:'Entwickler',everyday:'Alltag',aria:'Tool-Kategorien',search:'Tools suchen…',empty:'Keine passenden Tools gefunden.'},
    fr:{all:'Tout',pdf:'PDF',images:'Images',text:'Texte',developer:'Développeur',everyday:'Quotidien',aria:'Catégories d’outils',search:'Rechercher un outil…',empty:'Aucun outil trouvé.'},
    es:{all:'Todas',pdf:'PDF',images:'Imágenes',text:'Texto',developer:'Desarrollo',everyday:'Uso diario',aria:'Categorías de herramientas',search:'Buscar herramientas…',empty:'No se encontraron herramientas.'},
    it:{all:'Tutti',pdf:'PDF',images:'Immagini',text:'Testo',developer:'Sviluppo',everyday:'Quotidiano',aria:'Categorie degli strumenti',search:'Cerca strumenti…',empty:'Nessuno strumento trovato.'},
    pt:{all:'Todos',pdf:'PDF',images:'Imagens',text:'Texto',developer:'Programador',everyday:'Dia a dia',aria:'Categorias de ferramentas',search:'Pesquisar ferramentas…',empty:'Nenhuma ferramenta encontrada.'},
    nl:{all:'Alles',pdf:'PDF',images:'Afbeeldingen',text:'Tekst',developer:'Ontwikkelaar',everyday:'Dagelijks',aria:'Toolcategorieën',search:'Tools zoeken…',empty:'Geen tools gevonden.'},
    tr:{all:'Tümü',pdf:'PDF',images:'Görseller',text:'Metin',developer:'Geliştirici',everyday:'Günlük',aria:'Araç kategorileri',search:'Araçlarda ara…',empty:'Araç bulunamadı.'}
  };
  const categories=[
    {id:'pdf',test:b=>/pdf-(merge|split|compress|rotate|sign|to-jpg)|jpg-to-pdf/.test(b.dataset.advanced||b.dataset.extra||'')},
    {id:'images',test:b=>/image-|webp-convert|heic-to-jpg/.test(b.dataset.advanced||b.dataset.extra||'')},
    {id:'text',test:b=>['counter','case'].includes(b.dataset.tool)||/word-count|text-compare|remove-spaces|sort-lines/.test(b.dataset.extra||'')},
    {id:'developer',test:b=>['json','url','base64'].includes(b.dataset.tool)||/html-format|css-minify|js-format|xml-format|yaml-to-json/.test(b.dataset.extra||'')},
    {id:'everyday',test:b=>b.dataset.tool==='uuid'||/qr|password|percent-calc|unit-convert|url-to-mp3/.test(b.dataset.advanced||b.dataset.extra||'')}
  ];
  const layout=menu.closest('.layout'),section=menu.closest('#tools');
  const controls=document.createElement('div');controls.className='tool-library-controls';
  const searchWrap=document.createElement('label');searchWrap.className='tool-search';
  const searchIcon=document.createElement('span');searchIcon.textContent='⌕';searchIcon.setAttribute('aria-hidden','true');
  const search=document.createElement('input');search.type='search';search.className='tool-search-input';search.autocomplete='off';search.setAttribute('aria-label','Search tools');
  searchWrap.append(searchIcon,search);controls.appendChild(searchWrap);
  const tabs=document.createElement('div');tabs.className='tool-category-tabs';tabs.setAttribute('role','group');
  const all=document.createElement('button');all.type='button';all.className='tool-category-tab active';all.setAttribute('aria-pressed','true');tabs.appendChild(all);controls.appendChild(tabs);
  const groups=new Map(),tabButtons=new Map();
  categories.forEach(cat=>{
    const group=document.createElement('section');group.className='tool-category-group';group.dataset.category=cat.id;
    const heading=document.createElement('h3');const grid=document.createElement('div');grid.className='tool-category-items';
    group.append(heading,grid);menu.appendChild(group);groups.set(cat.id,{group,grid,heading});
    const tab=document.createElement('button');tab.type='button';tab.className='tool-category-tab';tab.setAttribute('aria-pressed','false');tabs.appendChild(tab);tabButtons.set(cat.id,tab);
    tab.addEventListener('click',()=>{search.value='';applySearch();select(cat.id,tab);});
  });
  const buttons=[...menu.querySelectorAll(':scope > .tool, #toolora-extra-tools > .tool')];
  buttons.forEach(b=>{const cat=categories.find(c=>c.test(b));if(cat)groups.get(cat.id).grid.appendChild(b);});
  document.getElementById('toolora-extra-tools')?.remove();
  const empty=document.createElement('p');empty.className='tool-search-empty';empty.hidden=true;controls.appendChild(empty);
  function select(id,activeTab){
    tabs.querySelectorAll('button').forEach(t=>{const active=t===activeTab;t.classList.toggle('active',active);t.setAttribute('aria-pressed',String(active));});
    groups.forEach(({group},key)=>group.hidden=id!=='all'&&id!==key);
    menu.dataset.selectedCategory=id;
  }
  all.addEventListener('click',()=>{search.value='';applySearch();select('all',all);});
  function applySearch(){
    const q=search.value.trim().toLocaleLowerCase();
    const current=menu.dataset.selectedCategory||'all';
    let found=0;
    groups.forEach(({group,grid},key)=>{
      let inGroup=0;
      [...grid.querySelectorAll('.tool')].forEach(b=>{
        const match=!q||b.textContent.toLocaleLowerCase().includes(q)||Object.values(b.dataset).join(' ').toLocaleLowerCase().includes(q);
        b.hidden=!match; if(match)inGroup++;
      });
      const show=q?inGroup>0:(current==='all'||current===key);
      group.hidden=!show;found+=inGroup;
    });
    empty.hidden=!q||found>0;
    empty.textContent=(translations[document.documentElement.lang]||translations.en).empty;
    if(q)tabs.querySelectorAll('button').forEach(t=>{t.classList.remove('active');t.setAttribute('aria-pressed','false');});
    else{
      const active=current==='all'?all:tabButtons.get(current);
      tabs.querySelectorAll('button').forEach(t=>{const on=t===active;t.classList.toggle('active',on);t.setAttribute('aria-pressed',String(on));});
    }
  }
  search.addEventListener('input',applySearch);
  function applyLanguage(){
    const t=translations[document.documentElement.lang]||translations.en;
    tabs.setAttribute('aria-label',t.aria);search.placeholder=t.search;search.setAttribute('aria-label',t.search);
    all.textContent=t.all;
    categories.forEach(cat=>{groups.get(cat.id).heading.textContent=t[cat.id];tabButtons.get(cat.id).textContent=t[cat.id];});
    if(search.value)applySearch();
  }
  if(layout&&section)section.insertBefore(controls,layout);
  select('all',all);applyLanguage();applySearch();
  document.getElementById('language')?.addEventListener('change',()=>setTimeout(applyLanguage,0));
  window.addEventListener('toolora-language-change',applyLanguage);
  new MutationObserver(applyLanguage).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();