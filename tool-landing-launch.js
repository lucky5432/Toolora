(()=>{'use strict';
const p=new URLSearchParams(location.search);const known={"/text-counter.html":"counter","/en/case-converter/":"case","/de/gross-kleinschreibung/":"case","/en/json-formatter/":"json","/de/json-formatierer/":"json","/en/url-encoder/":"url","/de/url-encoder/":"url","/en/base64-encoder/":"base64","/de/base64-konverter/":"base64","/en/uuid-generator/":"uuid","/de/uuid-generator/":"uuid","/en/pdf-merge/":"pdf-merge","/de/pdf-merge/":"pdf-merge","/en/pdf-split/":"pdf-split","/de/pdf-split/":"pdf-split","/en/image-compress/":"image-compress","/de/image-compress/":"image-compress","/en/image-resize/":"image-resize","/de/image-resize/":"image-resize","/en/qr-code-generator/":"qr","/de/qr-code-generator/":"qr","/en/password-generator/":"password","/de/password-generator/":"password","/en/pdf-optimizer/":"pdf-compress","/de/pdf-optimizer/":"pdf-compress","/en/pdf-rotator/":"pdf-rotate","/de/pdf-rotator/":"pdf-rotate","/en/sign-pdf/":"pdf-sign","/de/sign-pdf/":"pdf-sign","/en/pdf-to-jpg/":"pdf-to-jpg","/de/pdf-to-jpg/":"pdf-to-jpg","/en/jpg-to-pdf/":"jpg-to-pdf","/de/jpg-to-pdf/":"jpg-to-pdf","/en/webp-converter/":"webp-convert","/de/webp-converter/":"webp-convert","/en/image-cropper/":"image-crop","/de/image-cropper/":"image-crop","/en/grayscale-image/":"image-gray","/de/grayscale-image/":"image-gray","/en/text-compare/":"text-compare","/de/text-compare/":"text-compare","/en/remove-extra-spaces/":"remove-spaces","/de/remove-extra-spaces/":"remove-spaces","/en/sort-lines/":"sort-lines","/de/sort-lines/":"sort-lines","/en/html-formatter/":"html-format","/de/html-formatter/":"html-format","/en/css-minifier/":"css-minify","/de/css-minifier/":"css-minify","/en/javascript-formatter/":"js-format","/de/javascript-formatter/":"js-format","/en/xml-formatter/":"xml-format","/de/xml-formatter/":"xml-format","/en/percentage-calculator/":"percent-calc","/de/percentage-calculator/":"percent-calc","/en/unit-converter/":"unit-convert","/de/unit-converter/":"unit-convert","/en/audio-to-mp3/":"url-to-mp3","/de/audio-to-mp3/":"url-to-mp3","/en/yaml-to-json/":"yaml-to-json","/de/yaml-zu-json/":"yaml-to-json","/en/heic-to-jpg/":"heic-to-jpg","/de/heic-zu-jpg/":"heic-to-jpg","/fr/heic-vers-jpg/":"heic-to-jpg","/es/heic-a-jpg/":"heic-to-jpg","/it/heic-in-jpg/":"heic-to-jpg","/pt/heic-para-jpg/":"heic-to-jpg","/nl/heic-naar-jpg/":"heic-to-jpg","/tr/heic-jpg-donusturucu/":"heic-to-jpg","/fr/yaml-vers-json/":"yaml-to-json","/es/yaml-a-json/":"yaml-to-json","/it/yaml-in-json/":"yaml-to-json","/pt/yaml-para-json/":"yaml-to-json","/nl/yaml-naar-json/":"yaml-to-json","/tr/yaml-json-donusturucu/":"yaml-to-json","/en/word-counter/":"word-count","/de/textzaehler/":"word-count"};const langs=['en','de','fr','es','it','pt','nl','tr'];
const aliases={
  'base64-encoder':{de:'base64-konverter'},
  'case-converter':{de:'gross-kleinschreibung'},
  'json-formatter':{de:'json-formatierer'},
  'word-counter':{de:'textzaehler'},
  'yaml-to-json':{de:'yaml-zu-json',es:'yaml-a-json',fr:'yaml-vers-json',it:'yaml-in-json',pt:'yaml-para-json',nl:'yaml-naar-json',tr:'yaml-json-donusturucu'},
  'heic-to-jpg':{de:'heic-zu-jpg',es:'heic-a-jpg',fr:'heic-vers-jpg',it:'heic-in-jpg',pt:'heic-para-jpg',nl:'heic-naar-jpg',tr:'heic-jpg-donusturucu'}
};
const reverseAliases={};Object.entries(aliases).forEach(([canonical,localized])=>Object.entries(localized).forEach(([lang,slug])=>reverseAliases[lang+'/'+slug]=canonical));
const parts=location.pathname.split('/').filter(Boolean),currentLang=langs.includes(parts[0])?parts[0]:'en';
const slug=parts.length>1?parts[1]:(parts[0]||'');
const canonicalSlug=reverseAliases[currentLang+'/'+slug]||slug;
const tool=p.get('tool')||known[location.pathname]||known['/en/'+canonicalSlug+'/'];const adSrc='//imperturbablemodel.com/b/XHV_sZd.Gglo0cYzWIcQ/keAm/9zuKZCUeloktPhTkc/3INuz/Qr5FN_Dvk_tONJzZcK3ANFDIkp1/MIwv';if(!document.querySelector('script[src*="imperturbablemodel.com"]')){const ad=document.createElement('script');ad.async=true;ad.src=adSrc;ad.referrerPolicy='no-referrer-when-downgrade';document.body.appendChild(ad);}if(!tool)return;
const lang=currentLang;
const href='/?tool='+encodeURIComponent(tool)+'&lang='+encodeURIComponent(lang)+'#tools';
document.querySelectorAll('main a[href*="#tools"],main a[href="/#tools"]').forEach(a=>{a.href=href});
const cta=document.querySelector('main a.cta');if(cta)cta.href=href;
const localizedFooter={
  about:'/'+lang+'/about/',
  privacy:{en:'/en/privacy/',de:'/de/datenschutz/',fr:'/fr/privacy/',es:'/es/privacy/',it:'/it/privacy/',pt:'/pt/privacy/',nl:'/nl/privacy/',tr:'/tr/privacy/'}[lang],
  legal:{en:'/en/imprint/',de:'/de/impressum/',fr:'/fr/mentions-legales/',es:'/es/aviso-legal/',it:'/it/note-legali/',pt:'/pt/aviso-legal/',nl:'/nl/colofon/',tr:'/tr/yasal-bildirim/'}[lang]
};
document.querySelectorAll('a[href="/about.html"],a[href="/'+lang+'/about/"]').forEach(a=>a.href=localizedFooter.about);
document.querySelectorAll('a[href="/privacy.html"],a[href="/'+lang+'/privacy/"],a[href="/de/datenschutz/"]').forEach(a=>a.href=localizedFooter.privacy);
document.querySelectorAll('a[href="/imprint/"],a[href="/impressum/"]').forEach(a=>a.href=localizedFooter.legal);

const shareCopy={
 en:{title:'Found this tool useful?',text:'Share this free Toolora tool:',share:'Share this tool',whatsapp:'WhatsApp',telegram:'Telegram',copy:'Copy link',copied:'Link copied!'},
 de:{title:'War dieses Tool hilfreich?',text:'Teile dieses kostenlose Tool von Toolora:',share:'Tool teilen',whatsapp:'WhatsApp',telegram:'Telegram',copy:'Link kopieren',copied:'Link kopiert!'},
 fr:{title:'Cet outil vous a aidé ?',text:'Partagez cet outil gratuit de Toolora :',share:'Partager cet outil',whatsapp:'WhatsApp',telegram:'Telegram',copy:'Copier le lien',copied:'Lien copié !'},
 es:{title:'¿Te ha resultado útil esta herramienta?',text:'Comparte esta herramienta gratuita de Toolora:',share:'Compartir herramienta',whatsapp:'WhatsApp',telegram:'Telegram',copy:'Copiar enlace',copied:'¡Enlace copiado!'},
 it:{title:'Questo strumento ti è stato utile?',text:'Condividi questo strumento gratuito di Toolora:',share:'Condividi strumento',whatsapp:'WhatsApp',telegram:'Telegram',copy:'Copia link',copied:'Link copiato!'},
 pt:{title:'Esta ferramenta foi útil?',text:'Partilhe esta ferramenta gratuita da Toolora:',share:'Partilhar ferramenta',whatsapp:'WhatsApp',telegram:'Telegram',copy:'Copiar link',copied:'Link copiado!'},
 nl:{title:'Was deze tool nuttig?',text:'Deel deze gratis Toolora-tool:',share:'Deel deze tool',whatsapp:'WhatsApp',telegram:'Telegram',copy:'Link kopiëren',copied:'Link gekopieerd!'},
 tr:{title:'Bu araç işinize yaradı mı?',text:'Bu ücretsiz Toolora aracını paylaşın:',share:'Aracı paylaş',whatsapp:'WhatsApp',telegram:'Telegram',copy:'Bağlantıyı kopyala',copied:'Bağlantı kopyalandı!'}
};
const copy=shareCopy[lang]||shareCopy.en;
if(tool&&!document.querySelector('.toolora-share')){
 const share=document.createElement('section');share.className='toolora-share';
 share.style.cssText='max-width:900px;margin:24px auto 30px;padding:20px;border:1px solid rgba(120,160,220,.28);border-radius:16px;background:rgba(20,38,75,.07);text-align:center';
 const heading=document.createElement('h2');heading.textContent=copy.title;heading.style.cssText='font-size:18px;margin:0 0 5px';
 const desc=document.createElement('p');desc.textContent=copy.text;desc.style.cssText='margin:0 0 14px;font-size:14px;opacity:.82';
 const actions=document.createElement('div');actions.style.cssText='display:flex;gap:9px;justify-content:center;flex-wrap:wrap';
 const shareUrl=new URL(location.href);shareUrl.search='';shareUrl.hash='';shareUrl.searchParams.set('ref','share');
 const url=shareUrl.toString();
 const pageTitle=document.querySelector('h1')?.textContent?.trim()||'Toolora';
 const message=pageTitle+' — '+copy.text+' '+url;
 const makeButton=(label,href,primary=false)=>{const a=document.createElement(href?'a':'button');a.textContent=label;a.style.cssText='display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:9px 15px;border-radius:10px;border:1px solid rgba(100,140,210,.4);background:'+(primary?'#2563eb':'transparent')+';color:inherit;font:600 14px system-ui;text-decoration:none;cursor:pointer';if(href){a.href=href;a.target='_blank';a.rel='noopener noreferrer';}return a;};
 const native=makeButton(copy.share,null,true);native.addEventListener('click',async()=>{if(navigator.share){try{await navigator.share({title:pageTitle,text:copy.text,url});}catch(e){if(e.name!=='AbortError'){} }}else{try{await navigator.clipboard.writeText(url);native.textContent=copy.copied;}catch(e){native.textContent=url;}}});
 const wa=makeButton(copy.whatsapp,'https://wa.me/?text='+encodeURIComponent(message));
 const tg=makeButton(copy.telegram,'https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent(pageTitle));
 const cp=makeButton(copy.copy,null);cp.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(url);cp.textContent=copy.copied;}catch(e){const field=document.createElement('textarea');field.value=url;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();try{document.execCommand('copy');cp.textContent=copy.copied;}catch(_){cp.textContent=url;}field.remove();}});
 actions.append(native,wa,tg,cp);share.append(heading,desc,actions);
 const main=document.querySelector('main');const cta=main?.querySelector('a.cta');
 if(cta)cta.insertAdjacentElement('afterend',share);else if(main)main.appendChild(share);
}

const picker=document.querySelector('.language-picker select');
if(picker){
  picker.removeAttribute('onchange');
  picker.addEventListener('change',()=>{
    const targetLang=picker.value.split('/').filter(Boolean)[0];
    if(!langs.includes(targetLang))return;
    const targetSlug=aliases[canonicalSlug]?.[targetLang]||canonicalSlug;
    const target='/'+targetLang+'/'+targetSlug+'/';
    location.href=target;
  });
}
})();