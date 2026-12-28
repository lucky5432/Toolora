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
const tool=p.get('tool')||known[location.pathname]||known['/en/'+canonicalSlug+'/'];
// Ensure every dedicated tool explainer page has a bottom ad slot. Pages with
// an existing HilltopAds loader keep their current placement and are not duplicated.
if (tool && !document.querySelector('script[src*="imperturbablemodel.com"]')) {
  const footer = document.querySelector('footer');
  if (footer) {
    const section = document.createElement('section');
    section.className = 'toolora-ad-section';
    section.setAttribute('aria-label', 'Werbung');
    section.innerHTML = '<div class="toolora-ad-slot"><div class="toolora-ad-heading"><span>Werbung</span></div><div class="toolora-ad-content"></div></div>';
    footer.parentNode.insertBefore(section, footer);
    const slot = section.querySelector('.toolora-ad-content');
    const loader = document.createElement('script');
    loader.textContent = `(function(zjvv){
      var d = document,
          s = d.createElement('script'),
          l = d.currentScript || d.scripts[d.scripts.length - 1];
      s.settings = zjvv || {};
      s.src = "//imperturbablemodel.com/bnXDVTsgd.GolR0/YyWtc-/PeMmO9huMZXUaluk/PvT/cQ3yNFzIQk5ZNYDDkStKN/zHcL3zNZDXkp1-MnwY";
      s.async = true;
      s.referrerPolicy = 'no-referrer-when-downgrade';
      l.parentNode.insertBefore(s, l);
    })({});`;
    slot.appendChild(loader);
  }
}const adSrc='//imperturbablemodel.com/b/X-Vds/d.GqlJ0NY/Wccn/qe/mM9qu/Z/U/l/kCPdTYcQ3FNfzAQu5YNLDUk/t_NxzjcB3/NzDYkP1qMewC';if(!document.querySelector('script[src*="imperturbablemodel.com"]')){const ad=document.createElement('script');ad.async=true;ad.src=adSrc;ad.referrerPolicy='no-referrer-when-downgrade';const footer=document.querySelector('footer');if(footer)document.body.insertBefore(ad,footer);else document.body.appendChild(ad);}if(!tool)return;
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