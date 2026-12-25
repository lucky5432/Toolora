(()=>{'use strict';
const $=s=>document.querySelector(s),KEY='toolora-workspace-v1';
const tools=[
["Text counter","/en/word-counter/","/de/textzaehler/","counter","Aa"],
["Case converter","/en/case-converter/","/de/gross-kleinschreibung/","case","Aa"],
["JSON formatter","/en/json-formatter/","/de/json-formatierer/","json","{}"],
["URL encoder","/en/url-encoder/","/de/url-encoder/","url","↗"],
["Base64 encoder","/en/base64-encoder/","/de/base64-konverter/","base64","64"],
["UUID generator","/en/uuid-generator/","/de/uuid-generator/","uuid","◇"],
["PDF merge","/en/pdf-merge/","/de/pdf-merge/","pdf-merge","＋"],
["PDF split","/en/pdf-split/","/de/pdf-split/","pdf-split","⇱"],
["Image compressor","/en/image-compress/","/de/image-compress/","image-compress","⇲"],
["Image resizer","/en/image-resize/","/de/image-resize/","image-resize","↔"],
["QR code generator","/en/qr-code-generator/","/de/qr-code-generator/","qr","▦"],
["Password generator","/en/password-generator/","/de/password-generator/","password","⚿"],
["PDF optimizer","/en/pdf-optimizer/","/de/pdf-optimizer/","pdf-compress","▤"],
["PDF rotator","/en/pdf-rotator/","/de/pdf-rotator/","pdf-rotate","⟳"],
["Sign PDF","/en/sign-pdf/","/de/sign-pdf/","pdf-sign","✎"],
["PDF to JPG","/en/pdf-to-jpg/","/de/pdf-to-jpg/","pdf-to-jpg","▧"],
["JPG to PDF","/en/jpg-to-pdf/","/de/jpg-to-pdf/","jpg-to-pdf","▤"],
["WebP converter","/en/webp-converter/","/de/webp-converter/","webp-convert","⇄"],
["Image cropper","/en/image-cropper/","/de/image-cropper/","image-crop","⌗"],
["Grayscale image","/en/grayscale-image/","/de/grayscale-image/","image-gray","◐"],
["Text comparer","/en/text-compare/","/de/text-compare/","text-compare","≠"],
["Remove extra spaces","/en/remove-extra-spaces/","/de/remove-extra-spaces/","remove-spaces","↔"],
["Sort lines","/en/sort-lines/","/de/sort-lines/","sort-lines","↕"],
["HTML formatter","/en/html-formatter/","/de/html-formatter/","html-format","</>"],
["CSS minifier","/en/css-minifier/","/de/css-minifier/","css-minify","#"],
["JavaScript formatter","/en/javascript-formatter/","/de/javascript-formatter/","js-format","JS"],
["XML formatter","/en/xml-formatter/","/de/xml-formatter/","xml-format","<>"],
["Percentage calculator","/en/percentage-calculator/","/de/percentage-calculator/","percent-calc","%"],
["Unit converter","/en/unit-converter/","/de/unit-converter/","unit-convert","⇄"],
["Audio URL to MP3","/en/audio-to-mp3/","/de/audio-to-mp3/","url-to-mp3","♫"],
["YAML to JSON","/en/yaml-to-json/","/de/yaml-zu-json/","json","YJ"],
["HEIC to JPG","/en/heic-to-jpg/","/de/heic-zu-jpg/","image-convert","HJ"]
].map((t,i)=>({id:String(i),name:t[0],url:t[1],de:t[2],icon:t[3],glyph:t[4]}));
function load(){try{return Object.assign({favorites:[],recent:[],workflows:[]},JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{return {favorites:[],recent:[],workflows:[]}}}
function persist(){localStorage.setItem(KEY,JSON.stringify(state))}
function t(k){return L[lang][k]||L.en[k]||k}
function applyLang(){document.documentElement.lang=lang;$('#lang').value=lang;document.querySelectorAll('[data-i]').forEach(e=>{const v=t(e.dataset.i);if(e.dataset.i==='title')e.innerHTML=v;else e.textContent=v});document.querySelectorAll('[data-placeholder]').forEach(e=>e.placeholder=t(e.dataset.placeholder));render()}
function toolName(x){return lang==='de'?x.de.replace(/^\/(de)\//,'').split('/')[0].replaceAll('-',' '):x.name}
function urlFor(x){return lang==='de'?x.de:x.url}
function render(){const by=id=>tools.find(x=>x.id===id);const favorites=$('#favorites'),recent=$('#recent');favorites.innerHTML='';recent.innerHTML='';state.favorites.forEach(id=>{const x=by(id);if(x)favorites.append(chip(x,true))});state.recent.forEach(id=>{const x=by(id);if(x)recent.append(chip(x,false))});if(!favorites.children.length){favorites.className='items empty';favorites.textContent=t('emptyFav')}else favorites.className='items';if(!recent.children.length){recent.className='items empty';recent.textContent=t('emptyRecent')}else recent.className='items';$('#fav-count').textContent=state.favorites.length;$('#tool-list').innerHTML='';const q=$('#search').value.toLowerCase();tools.filter(x=>(x.name+' '+x.de).toLowerCase().includes(q)).forEach(x=>{const card=document.createElement('div');card.className='tool-card';const a=document.createElement('a');a.href=urlFor(x);a.innerHTML=iconMarkup(x)+'<span>'+toolName(x)+'</span>';a.addEventListener('click',()=>record(x.id));const b=document.createElement('button');b.type='button';b.textContent=state.favorites.includes(x.id)?'★':'☆';b.setAttribute('aria-label','Favorite '+x.name);b.onclick=()=>toggle(x.id);card.append(a,b);$('#tool-list').append(card)});$('#tool-total').textContent=tools.length+' tools';$('#workflow-tool').innerHTML=tools.map(x=>'<option value="'+x.id+'">'+x.glyph+'  '+toolName(x)+'</option>').join('');renderDraft();renderSaved()}
function iconMarkup(x){return '<span class="tool-symbol icon-'+x.icon+'" aria-hidden="true">'+x.glyph+'</span>'}
function chip(x,fav){const d=document.createElement('div');d.className='tool-chip';const a=document.createElement('a');a.href=urlFor(x);a.innerHTML=iconMarkup(x)+'<span>'+toolName(x)+'</span>';a.onclick=()=>record(x.id);const b=document.createElement('button');b.textContent=fav?'×':'↗';b.title=fav?t('remove'):t('open');b.onclick=()=>fav?toggle(x.id):(location.href=urlFor(x));d.append(a,b);return d}
function record(id){state.recent=[id,...state.recent.filter(x=>x!==id)].slice(0,8);persist()}
function toggle(id){state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];persist();render()}
function renderDraft(){const box=$('#workflow-builder');box.innerHTML='';if(!draft.length){const p=document.createElement('p');p.className='muted';p.textContent=t('workflowEmpty');box.append(p);return}draft.forEach((id,i)=>{const x=tools.find(x=>x.id===id);const s=document.createElement('div');s.className='saved-step';s.textContent=(i+1)+'. '+toolName(x);const b=document.createElement('button');b.textContent='×';b.onclick=()=>{draft.splice(i,1);renderDraft()};s.append(b);box.append(s)});const save=document.createElement('button');save.className='button';save.textContent=t('save');save.onclick=()=>{const name=$('#workflow-name').value.trim();if(!name)return;state.workflows.unshift({id:Date.now().toString(),name,steps:[...draft]});state.workflows=state.workflows.slice(0,30);draft=[];$('#workflow-name').value='';persist();renderDraft();renderSaved();$('#status').textContent=t('saved')};box.append(save)}
function renderSaved(){const box=$('#saved-workflows');box.innerHTML='';state.workflows.forEach(w=>{const d=document.createElement('div');d.className='saved-workflow';const h=document.createElement('h3');h.textContent=w.name;const ol=document.createElement('ol');w.steps.forEach(id=>{const x=tools.find(x=>x.id===id);if(x){const li=document.createElement('li');const a=document.createElement('a');a.href=urlFor(x);a.textContent=toolName(x);a.onclick=()=>record(id);li.append(a);ol.append(li)}});const del=document.createElement('button');del.className='quiet danger';del.textContent=t('remove');del.onclick=()=>{state.workflows=state.workflows.filter(x=>x.id!==w.id);persist();renderSaved();$('#status').textContent=t('deleted')};d.append(h,ol,del);box.append(d)})}
$('#lang').onchange=e=>{lang=e.target.value;applyLang()};$('#search').oninput=render;$('#clear-recent').onclick=()=>{state.recent=[];persist();render()};$('#workflow-form').onsubmit=e=>{e.preventDefault();draft.push($('#workflow-tool').value);renderDraft();$('#status').textContent=t('added')};$('#export').onclick=()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='toolora-workspace.json';a.click();URL.revokeObjectURL(a.href);$('#status').textContent=t('exported')};$('#import-file').onchange=async e=>{try{const data=JSON.parse(await e.target.files[0].text());if(!Array.isArray(data.favorites)||!Array.isArray(data.workflows)||!Array.isArray(data.recent))throw Error();state={favorites:data.favorites.filter(id=>tools.some(x=>x.id===id)),recent:data.recent.filter(id=>tools.some(x=>x.id===id)).slice(0,8),workflows:data.workflows.filter(w=>w&&Array.isArray(w.steps)).slice(0,30)};persist();render();$('#status').textContent=t('imported')}catch{$('#status').textContent=t('invalid')}e.target.value=''};$('#reset').onclick=()=>{if(confirm(t('confirmReset'))){state={favorites:[],recent:[],workflows:[]};draft=[];persist();render();$('#status').textContent=t('resetDone')}};applyLang();
})();