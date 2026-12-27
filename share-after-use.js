(()=>{'use strict';
const params=new URLSearchParams(location.search),tool=params.get('tool');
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
 const url=new URL(location.origin+'/');url.searchParams.set('tool',tool);url.searchParams.set('lang',lang);url.searchParams.set('ref','share');
 const title=document.querySelector('#tool-title')?.textContent||'Toolora';
 const section=document.createElement('section');section.className='toolora-share-after-use';
 section.style.cssText='display:block!important;visibility:visible!important;position:relative;z-index:2;margin:22px 0;padding:18px;border:1px solid rgba(120,160,220,.45);border-radius:16px;background:#101e43;color:inherit;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.12)';
 const h=document.createElement('h3');h.textContent=t.title;h.style.cssText='font-size:18px;margin:0 0 5px';
 const p=document.createElement('p');p.textContent=t.text;p.style.cssText='margin:0 0 13px;font-size:14px;opacity:.9';
 const row=document.createElement('div');row.style.cssText='display:flex;gap:9px;justify-content:center;flex-wrap:wrap';
 const mk=(label,href,primary)=>{const el=document.createElement(href?'a':'button');el.textContent=label;el.style.cssText='display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:9px 15px;border-radius:10px;border:1px solid #53658f;background:'+(primary?'#2563eb':'#17294f')+';color:#fff;font:600 14px system-ui;text-decoration:none;cursor:pointer';if(href){el.href=href;el.target='_blank';el.rel='noopener noreferrer';}return el;};
 const native=mk(t.share,null,true);native.addEventListener('click',async()=>{if(navigator.share){try{await navigator.share({title:title,text:t.text,url:url.href});}catch(e){}}else{try{await navigator.clipboard.writeText(url.href);native.textContent=t.done;}catch(e){native.textContent=url.href;}}});
 const wa=mk(t.wa,'https://wa.me/?text='+encodeURIComponent(title+' — '+t.text+' '+url.href));
 const tg=mk(t.tg,'https://t.me/share/url?url='+encodeURIComponent(url.href)+'&text='+encodeURIComponent(title));
 const cp=mk(t.copy,null);cp.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(url.href);cp.textContent=t.done;}catch(e){cp.textContent=url.href;}});
 row.append(native,wa,tg,cp);section.append(h,p,row);
 const active=document.querySelector('#extra-tool-panel:not([hidden]),#advanced-tool-panel:not([hidden])');
 const target=active||document.querySelector('.workspace');
 if(target)target.append(section);
 section.scrollIntoView({behavior:'smooth',block:'nearest'});
}
window.TooloraShowShare=showShare;
const bad=/(error|invalid|could not|cannot|choose |select |enter |please |failed|unsupported|fehler|ungültig|wähle|bitte |erreur|inválid|errore|fout)/i;
const good=/(done|updated|generated|ready|download|copied|created|converted|merged|split|saved|complete|success|fertig|erstellt|bereit|herunterladen|kopiert|zusammengefügt|konvertiert|gespeichert|erfolgreich|terminé|listo|completato|concluído|klaar|oluşturuldu)/i;
function scan(){
 const nodes=document.querySelectorAll('#message,#advanced-status,#x-status,[role="status"],.tool-status');
 for(const el of nodes){const value=(el.textContent||'').trim();if(value&&good.test(value)&&!bad.test(value)){showShare();return;}}
}
new MutationObserver(scan).observe(document.documentElement,{subtree:true,childList:true,characterData:true});
document.addEventListener('click',e=>{
 const b=e.target.closest('#run,#advanced-run,#x-run,[data-run-tool]');
 if(b){setTimeout(scan,150);setTimeout(scan,500);setTimeout(scan,1100);}
 const dl=e.target.closest('#advanced-download,#x-download,[download]');
 if(dl){setTimeout(showShare,250);}
},true);
})();