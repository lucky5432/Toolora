(()=>{'use strict';
const params=new URLSearchParams(location.search);
const tool=params.get('tool');
if(!tool)return;
const lang=(params.get('lang')||document.documentElement.lang||'en').slice(0,2);
const copy={
en:{title:'Did this tool help you?',text:'Share this free Toolora tool:',share:'Share tool',wa:'WhatsApp',tg:'Telegram',copy:'Copy link',done:'Link copied!'},
de:{title:'Hat dir dieses Tool geholfen?',text:'Teile dieses kostenlose Tool von Toolora:',share:'Tool teilen',wa:'WhatsApp',tg:'Telegram',copy:'Link kopieren',done:'Link kopiert!'},
fr:{title:'Cet outil vous a-t-il aidé ?',text:'Partagez cet outil gratuit de Toolora :',share:'Partager',wa:'WhatsApp',tg:'Telegram',copy:'Copier le lien',done:'Lien copié !'},
es:{title:'¿Te ayudó esta herramienta?',text:'Comparte esta herramienta gratuita de Toolora:',share:'Compartir',wa:'WhatsApp',tg:'Telegram',copy:'Copiar enlace',done:'¡Enlace copiado!'},
it:{title:'Questo strumento ti è stato utile?',text:'Condividi questo strumento gratuito di Toolora:',share:'Condividi',wa:'WhatsApp',tg:'Telegram',copy:'Copia link',done:'Link copiato!'},
pt:{title:'Esta ferramenta foi útil?',text:'Partilhe esta ferramenta gratuita da Toolora:',share:'Partilhar',wa:'WhatsApp',tg:'Telegram',copy:'Copiar link',done:'Link copiado!'},
nl:{title:'Heeft deze tool geholpen?',text:'Deel deze gratis Toolora-tool:',share:'Delen',wa:'WhatsApp',tg:'Telegram',copy:'Link kopiëren',done:'Link gekopieerd!'},
tr:{title:'Bu araç size yardımcı oldu mu?',text:'Bu ücretsiz Toolora aracını paylaşın:',share:'Paylaş',wa:'WhatsApp',tg:'Telegram',copy:'Bağlantıyı kopyala',done:'Bağlantı kopyalandı!'}
};
const t=copy[lang]||copy.en;
function showShare(){
 if(document.querySelector('.toolora-share-after-use'))return;
 const url=new URL(location.origin+'/');
 url.searchParams.set('tool',tool);url.searchParams.set('lang',lang);url.searchParams.set('ref','share');
 const title=document.querySelector('#tool-title')?.textContent||document.querySelector('h1')?.textContent||'Toolora';
 const section=document.createElement('section');section.className='toolora-share-after-use';
 section.style.cssText='margin:24px 0 12px;padding:18px;border:1px solid rgba(120,160,220,.3);border-radius:16px;background:rgba(20,38,75,.18);text-align:center';
 const h=document.createElement('h3');h.textContent=t.title;h.style.cssText='font-size:18px;margin:0 0 5px';
 const p=document.createElement('p');p.textContent=t.text;p.style.cssText='margin:0 0 13px;font-size:14px;opacity:.85';
 const row=document.createElement('div');row.style.cssText='display:flex;gap:9px;justify-content:center;flex-wrap:wrap';
 const mk=(label,href,primary)=>{const el=document.createElement(href?'a':'button');el.textContent=label;el.style.cssText='display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:9px 15px;border-radius:10px;border:1px solid rgba(100,140,210,.4);background:'+(primary?'#2563eb':'transparent')+';color:inherit;font:600 14px system-ui;text-decoration:none;cursor:pointer';if(href){el.href=href;el.target='_blank';el.rel='noopener noreferrer';}return el;};
 const native=mk(t.share,null,true);native.addEventListener('click',async()=>{if(navigator.share){try{await navigator.share({title:title,text:t.text,url:url.href});}catch(e){}}else{try{await navigator.clipboard.writeText(url.href);native.textContent=t.done;}catch(e){native.textContent=url.href;}}});
 const wa=mk(t.wa,'https://wa.me/?text='+encodeURIComponent(title+' — '+t.text+' '+url.href));
 const tg=mk(t.tg,'https://t.me/share/url?url='+encodeURIComponent(url.href)+'&text='+encodeURIComponent(title));
 const cp=mk(t.copy,null);cp.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(url.href);cp.textContent=t.done;}catch(e){cp.textContent=url.href;}});
 row.append(native,wa,tg,cp);section.append(h,p,row);
 const workspace=document.querySelector('.workspace')||document.querySelector('#advanced-tool-panel')?.parentElement||document.querySelector('main');
 if(workspace)workspace.append(section);
}
function successText(value){return /\b(done\.?|updated\.?|generated locally\.?|password generated|ready to download|download the|copied to clipboard|fertig\.?|erstellt\.?|wurde kopiert|ergebnis herunterladen|terminé\.?|listo\.?|completato\.?|concluído\.?|klaar\.?|oluşturuldu)\b/i.test(value||'');}
const seen=new WeakMap();
const scan=()=>document.querySelectorAll('#message,#advanced-status,[role="status"],#x-status,.tool-status').forEach(el=>{const value=(el.textContent||'').trim();if(value&&value!==seen.get(el)){seen.set(el,value);if(successText(value))showShare();}});
new MutationObserver(scan).observe(document.documentElement,{subtree:true,childList:true,characterData:true});
document.addEventListener('click',e=>{const b=e.target.closest('#run,#advanced-run,#extra-run,#x-run,[data-run-tool]');if(b)setTimeout(scan,250);},true);
})();