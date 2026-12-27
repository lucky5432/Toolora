(() => {
  const pngFiles = {
    "counter": "15-textzaehler",
    "case": "16-gross-kleinschreibung",
    "json": "07-json-formatierer",
    "url": "08-url-kodierer",
    "base64": "09-base64-konverter",
    "uuid": "01-uuid-generator",
    "qr": "02-qr-code-generator",
    "password": "03-passwort-generator",
    "percent-calc": "04-prozentrechner",
    "unit-convert": "05-einheitenumrechner",
    "url-to-mp3": "06-url-zu-mp3",
    "html-format": "10-html-formatierer",
    "css-minify": "11-css-minimierer",
    "js-format": "12-javascript-formatierer",
    "xml-format": "13-xml-formatierer",
    "yaml-to-json": "14-yaml-zu-json",
    "word-count": "17-wortzaehler",
    "text-compare": "18-textvergleich",
    "remove-spaces": "19-leerzeichen-entfernen",
    "sort-lines": "20-zeilen-sortieren",
    "image-compress": "21-bild-komprimieren",
    "image-resize": "22-bildgroesse-aendern",
    "webp-convert": "23-webp-konverter",
    "image-crop": "24-bild-zuschneiden",
    "image-gray": "25-schwarz-weiss-bild",
    "heic-to-jpg": "26-heic-zu-jpg",
    "pdf-merge": "27-pdf-zusammenfuegen",
    "pdf-split": "28-pdf-teilen",
    "pdf-compress": "29-pdf-optimierer",
    "pdf-rotate": "30-pdf-drehen",
    "pdf-sign": "31-pdf-unterschreiben",
    "pdf-to-jpg": "32-pdf-zu-jpg",
    "jpg-to-pdf": "33-jpg-zu-pdf"
};
  const icons = {
    counter:'<path d="M4 6h16M4 12h16M4 18h10"/><path d="M17 16v4m-2-2h4"/>',
    case:'<path d="M4 19 9 5l5 14M6 15h8"/><path d="M16 11h4m-2-2v8"/>',
    json:'<path d="M8 4H6a2 2 0 0 0-2 2v3a3 3 0 0 1-2 3 3 3 0 0 1 2 3v3a2 2 0 0 0 2 2h2M16 4h2a2 2 0 0 1 2 2v3a3 3 0 0 0 2 3 3 3 0 0 0-2 3v3a2 2 0 0 1-2 2h-2M10 9l-2 3 2 3m4-6 2 3-2 3"/>',
    url:'<path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1 0l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1"/>',
    base64:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M7 10h3m-3 4h3m4-4h3m-3 4h3"/>',
    uuid:'<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
    'pdf-merge':'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v5h5M10 13h6m-3-3v6"/>',
    'pdf-split':'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v5h5M9 13h3m3 0h2M9 16h3m3 0h2"/>',
    'pdf-compress':'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v5h5M9 13h6m-3-3v6"/>',
    'pdf-rotate':'<path d="M4 11a8 8 0 1 1 2 6"/><path d="M4 4v7h7"/>',
    'pdf-sign':'<path d="M4 19c4-1 5-5 7-5s1 4 4 3 3-3 5-2"/><path d="M5 4h10l4 4v4M15 4v5h5"/>',
    'pdf-to-jpg':'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/>',
    'jpg-to-pdf':'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v5h5M9 15l2-3 2 3 1-2 2 3"/>',
    'image-compress':'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m8 9 3 3-3 3m8-6-3 3 3 3"/>',
    'image-resize':'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><path d="M8 8h8v8H8z"/>',
    'webp-convert':'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 12h10m-4-4 4 4-4 4"/>',
    'image-crop':'<path d="M6 3v12a3 3 0 0 0 3 3h12M3 6h12a3 3 0 0 1 3 3v12"/>',
    'image-gray':'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z"/>',
    qr:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM19 14h2v2h-2zM19 19h2v2h-2zM14 19h2v2h-2z"/>',
    password:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9m-3 3 3 3m-6 0 3 3"/>',
    'word-count':'<path d="M4 5h16M4 10h16M4 15h10M4 20h7"/>',
    'text-compare':'<path d="M4 6h7m-7 4h7m-7 4h7m2-8h7m-7 4h7m-7 4h7M4 18h5m6 0h5"/>',
    'remove-spaces':'<path d="M4 12h6m4 0h6M10 8l-4 4 4 4m4-8 4 4-4 4"/>',
    'sort-lines':'<path d="M4 6h12M4 12h9M4 18h6M19 5v14m-3-3 3 3 3-3"/>',
    'html-format':'<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-9-2 10"/>',
    'css-minify':'<path d="M4 6h16M7 12h10M10 18h4"/>',
    'js-format':'<path d="M8 5H5v14h3m8-14h3v14h-3M10 9l2 3-2 3m4-6v6"/>',
    'xml-format':'<path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-9-2 10"/>',
    'percent-calc':'<path d="m6 18 12-12"/><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
    'unit-convert':'<path d="M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4"/>',
    'url-to-mp3':'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    'yaml-to-json':'<rect x="3" y="4" width="7" height="6" rx="1.5"/><rect x="14" y="14" width="7" height="6" rx="1.5"/><path d="M13 7h3l-2 2m-3 8H8l2-2"/>',
    'heic-to-jpg':'<path d="M5 3h9l5 5v4"/><path d="M14 3v5h5"/><rect x="3" y="9" width="18" height="12" rx="2"/><circle cx="8" cy="13" r="1.3"/><path d="m5 19 4-4 3 3 3-4 4 5"/>'
  };
  const aliases = {'image-convert':'heic-to-jpg','json-format':'json','text-counter':'counter','yaml':'yaml-to-json'};
  const colors = {
    counter:['#22d3ee','#2563eb'],case:['#a78bfa','#4f46e5'],json:['#34d399','#047857'],url:['#60a5fa','#1d4ed8'],base64:['#fbbf24','#d97706'],uuid:['#a3e635','#15803d'],
    'pdf-merge':['#fb7185','#be123c'],'pdf-split':['#f97316','#c2410c'],'pdf-compress':['#f43f5e','#9f1239'],'pdf-rotate':['#38bdf8','#1d4ed8'],'pdf-sign':['#c084fc','#7e22ce'],'pdf-to-jpg':['#f87171','#be123c'],'jpg-to-pdf':['#34d399','#047857'],
    'image-compress':['#22d3ee','#0369a1'],'image-resize':['#60a5fa','#1d4ed8'],'webp-convert':['#a78bfa','#6d28d9'],'image-crop':['#2dd4bf','#0f766e'],'image-gray':['#cbd5e1','#475569'],'heic-to-jpg':['#fbbf24','#b45309'],
    qr:['#4ade80','#15803d'],password:['#fbbf24','#b45309'],'word-count':['#22d3ee','#1d4ed8'],'text-compare':['#c084fc','#6d28d9'],'remove-spaces':['#60a5fa','#1e40af'],'sort-lines':['#34d399','#047857'],
    'html-format':['#fb923c','#c2410c'],'css-minify':['#38bdf8','#0369a1'],'js-format':['#facc15','#a16207'],'xml-format':['#a78bfa','#6d28d9'],'percent-calc':['#4ade80','#15803d'],'unit-convert':['#22d3ee','#0e7490'],'url-to-mp3':['#f472b6','#9d174d'],'yaml-to-json':['#a78bfa','#5b21b6']
  };
  function iconSvg(id) {
    const key = aliases[id] || id;
    const path = icons[key] || icons.json;
    const pair = colors[key] || ['#38bdf8','#1d4ed8'];
    const gid = 'tg-'+key.replace(/[^a-z0-9]/gi,'');
    return '<svg class="toolora-icon-svg" viewBox="0 0 48 48" width="40" height="40" fill="none" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="'+gid+'" x1="5" y1="3" x2="43" y2="45" gradientUnits="userSpaceOnUse"><stop stop-color="'+pair[0]+'"/><stop offset="1" stop-color="'+pair[1]+'"/></linearGradient></defs><rect x="1" y="1" width="46" height="46" rx="13" fill="#0b1a38" stroke="'+pair[0]+'" stroke-opacity=".6" stroke-width="1.4"/><rect x="4" y="4" width="40" height="40" rx="10" fill="url(#'+gid+')" fill-opacity=".2"/><g transform="translate(12 12)" stroke="#f8fbff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+path+'</g><circle cx="38" cy="10" r="2" fill="'+pair[0]+'"/></svg>';
  }

  window.TooloraPngIconPath = function() { return ''; };
  window.TooloraIconMarkup = iconSvg;
  function renderToolIcons(root=document) {
    root.querySelectorAll('.tool').forEach(button => {
      const id=button.dataset.tool||button.dataset.advanced||button.dataset.extra;
      const holder=button.querySelector('.tool-icon');
      if(!holder||holder.dataset.iconRendered===id)return;
      holder.setAttribute('aria-hidden','true');
      holder.innerHTML=iconSvg(id);
      holder.classList.remove('tool-icon-png');
      holder.dataset.iconRendered=id;
    });
  }
  renderToolIcons();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>renderToolIcons(),{once:true});
  new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{
    if(node.nodeType===1){if(node.matches?.('.tool'))renderToolIcons(node.parentNode||document);else renderToolIcons(node);}
  }))).observe(document.documentElement,{childList:true,subtree:true});
})();