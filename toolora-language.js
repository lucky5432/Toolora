(()=>{'use strict';
const LANGS=['en','de','fr','es','it','pt','nl','tr'];
const LABELS={en:'Language',de:'Sprache',fr:'Langue',es:'Idioma',it:'Lingua',pt:'Idioma',nl:'Taal',tr:'Dil'};
const NAMES={en:'English',de:'Deutsch',fr:'Français',es:'Español',it:'Italiano',pt:'Português',nl:'Nederlands',tr:'Türkçe'};
const path=location.pathname;
const htmlLang=(document.documentElement.lang||'').toLowerCase().slice(0,2);
const prefix=(path.match(/^\/(en|de|fr|es|it|pt|nl|tr)(?:\/|$)/)||[])[1];
const lang=LANGS.includes(prefix)?prefix:(LANGS.includes(htmlLang)?htmlLang:'en');
const alternates={};
document.querySelectorAll('link[rel="alternate"][hreflang][href]').forEach(a=>{const l=a.hreflang.toLowerCase().slice(0,2);if(LANGS.includes(l))alternates[l]=a.href;});
function target(next){
 if(alternates[next])return alternates[next];
 if(path==='/text-counter.html')return '/text-counter.html?lang='+next;
 if(path==='/workspace/'||path==='/workspace')return '/workspace/?lang='+next;
 return next==='en'?'/':'/'+next+'/';
}
function fill(select){
 select.setAttribute('aria-label',LABELS[lang]);
 select.innerHTML=LANGS.map(l=>'<option value="'+l+'">'+NAMES[l]+'</option>').join('');
 select.value=lang;
 select.addEventListener('change',()=>{const next=select.value;if(!LANGS.includes(next))return;try{localStorage.setItem('toolora-language',next);localStorage.setItem('toolora-workspace-lang',next);}catch{}location.href=target(next);});
}
function init(){
 const existing=document.querySelector('#language, .language-picker select, select[data-language-switch]');
 if(existing){fill(existing);return;}
 const header=document.querySelector('header');if(!header)return;
 const wrap=document.createElement('label');wrap.className='toolora-language-switch';wrap.style.cssText='display:inline-flex;align-items:center;gap:8px;margin-inline-start:12px;font:inherit';
 const label=document.createElement('span');label.textContent=LABELS[lang];label.style.cssText='font-size:13px';
 const select=document.createElement('select');select.setAttribute('data-language-switch','');select.style.cssText='max-width:140px;padding:7px 9px;border:1px solid #d7dce5;border-radius:8px;background:#fff;color:#172033;font:inherit';
 wrap.append(label,select);header.appendChild(wrap);fill(select);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();