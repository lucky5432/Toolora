(() => {
  'use strict';
  const languages = ['en','de','fr','es','it','pt','nl','tr'];
  const tools = {
    counter:'word-counter', 'word-count':'word-counter',
    case:'case-converter', json:'json-formatter', url:'url-encoder',
    base64:'base64-encoder', uuid:'uuid-generator',
    'pdf-merge':'pdf-merge', 'pdf-split':'pdf-split',
    'image-compress':'image-compress', 'image-resize':'image-resize',
    qr:'qr-code-generator', password:'password-generator',
    'pdf-compress':'pdf-optimizer', 'pdf-rotate':'pdf-rotator',
    'pdf-sign':'sign-pdf', 'pdf-to-jpg':'pdf-to-jpg', 'jpg-to-pdf':'jpg-to-pdf',
    'webp-convert':'webp-converter', 'image-crop':'image-cropper',
    'image-gray':'grayscale-image', 'word-count':'word-counter',
    'text-compare':'text-compare', 'remove-spaces':'remove-extra-spaces',
    'sort-lines':'sort-lines', 'html-format':'html-formatter',
    'css-minify':'css-minifier', 'js-format':'javascript-formatter',
    'xml-format':'xml-formatter', 'percent-calc':'percentage-calculator',
    'unit-convert':'unit-converter', 'url-to-mp3':'audio-to-mp3',
    'yaml-to-json':'yaml-to-json', 'heic-to-jpg':'heic-to-jpg'
  };
  const localized = {
    'case-converter':{de:'gross-kleinschreibung'},
    'json-formatter':{de:'json-formatierer'},
    'base64-encoder':{de:'base64-konverter'},
    'word-counter':{de:'textzaehler'},
    'yaml-to-json':{de:'yaml-zu-json',fr:'yaml-vers-json',es:'yaml-a-json',it:'yaml-in-json',pt:'yaml-para-json',nl:'yaml-naar-json',tr:'yaml-json-donusturucu'},
    'heic-to-jpg':{de:'heic-zu-jpg',fr:'heic-vers-jpg',es:'heic-a-jpg',it:'heic-in-jpg',pt:'heic-para-jpg',nl:'heic-naar-jpg',tr:'heic-jpg-donusturucu'}
  };
  const pathParts = location.pathname.split('/').filter(Boolean);
  const lang = languages.includes(pathParts[0]) ? pathParts[0] : 'en';
  if (pathParts.length > 1) return;
  document.addEventListener('click', event => {
    const button = event.target.closest('.tool[data-tool], .tool[data-advanced], .tool[data-extra]');
    if (!button) return;
    const id = button.dataset.tool || button.dataset.advanced || button.dataset.extra;
    const canonical = tools[id];
    if (!canonical) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const slug = localized[canonical]?.[lang] || canonical;
    location.href = '/' + lang + '/' + slug + '/';
  }, true);
})();