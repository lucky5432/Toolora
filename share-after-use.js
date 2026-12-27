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
const relatedCopy={
en:{title:'Continue with a related tool',items:{'pdf-merge':['PDF splitter','Extract selected pages from a PDF.'],'pdf-split':['PDF merger','Combine several PDF files.'],'pdf-compress':['PDF compressor','Reduce the size of a PDF.'],'pdf-to-jpg':['PDF to JPG','Turn PDF pages into images.'],'jpg-to-pdf':['JPG to PDF','Create a PDF from images.']}},
de:{title:'Passendes Tool als Nächstes',items:{'pdf-merge':['PDF teilen','Bestimmte Seiten aus einer PDF extrahieren.'],'pdf-split':['PDF zusammenfügen','Mehrere PDF-Dateien kombinieren.'],'pdf-compress':['PDF komprimieren','Die Dateigrösse einer PDF reduzieren.'],'pdf-to-jpg':['PDF zu JPG','PDF-Seiten in Bilder umwandeln.'],'jpg-to-pdf':['JPG zu PDF','Aus Bildern eine PDF erstellen.']}},
fr:{title:'Continuer avec un outil associé',items:{'pdf-merge':['Diviser un PDF','Extraire certaines pages.'],'pdf-split':['Fusionner des PDF','Combiner plusieurs fichiers PDF.'],'pdf-compress':['Compresser un PDF','Réduire la taille du fichier.'],'pdf-to-jpg':['PDF en JPG','Convertir les pages en images.'],'jpg-to-pdf':['JPG en PDF','Créer un PDF à partir d’images.']}},
es:{title:'Continúa con una herramienta relacionada',items:{'pdf-merge':['Dividir PDF','Extrae páginas seleccionadas.'],'pdf-split':['Unir PDF','Combina varios archivos PDF.'],'pdf-compress':['Comprimir PDF','Reduce el tamaño del archivo.'],'pdf-to-jpg':['PDF a JPG','Convierte páginas en imágenes.'],'jpg-to-pdf':['JPG a PDF','Crea un PDF a partir de imágenes.']}},
it:{title:'Continua con uno strumento correlato',items:{'pdf-merge':['Dividi PDF','Estrai le pagine selezionate.'],'pdf-split':['Unisci PDF','Combina più file PDF.'],'pdf-compress':['Comprimi PDF','Riduci le dimensioni del file.'],'pdf-to-jpg':['PDF in JPG','Converti le pagine in immagini.'],'jpg-to-pdf':['JPG in PDF','Crea un PDF dalle immagini.']}},
pt:{title:'Continue com uma ferramenta relacionada',items:{'pdf-merge':['Dividir PDF','Extraia páginas selecionadas.'],'pdf-split':['Juntar PDF','Combine vários ficheiros PDF.'],'pdf-compress':['Comprimir PDF','Reduza o tamanho do ficheiro.'],'pdf-to-jpg':['PDF para JPG','Converta páginas em imagens.'],'jpg-to-pdf':['JPG para PDF','Crie um PDF a partir de imagens.']}},
nl:{title:'Ga verder met een bijpassende tool',items:{'pdf-merge':['PDF splitsen','Haal geselecteerde pagina’s eruit.'],'pdf-split':['PDF samenvoegen','Combineer meerdere PDF-bestanden.'],'pdf-compress':['PDF comprimeren','Verklein het PDF-bestand.'],'pdf-to-jpg':['PDF naar JPG','Zet PDF-pagina’s om naar afbeeldingen.'],'jpg-to-pdf':['JPG naar PDF','Maak een PDF van afbeeldingen.']}},
tr:{title:'İlgili bir araçla devam edin',items:{'pdf-merge':['PDF bölücü','Seçili sayfaları çıkarın.'],'pdf-split':['PDF birleştirici','Birden fazla PDF dosyasını birleştirin.'],'pdf-compress':['PDF sıkıştırıcı','PDF dosyasının boyutunu küçültün.'],'pdf-to-jpg':['PDF’den JPG’ye','PDF sayfalarını görsellere dönüştürün.'],'jpg-to-pdf':['JPG’den PDF’ye','Görsellerden PDF oluşturun.']}}
};
const relatedByTool={
'pdf-merge':['pdf-split','pdf-compress','pdf-to-jpg'],
'pdf-split':['pdf-merge','pdf-compress','pdf-to-jpg'],
'pdf-compress':['pdf-merge','pdf-split','pdf-to-jpg'],
'pdf-to-jpg':['pdf-compress','pdf-merge','jpg-to-pdf'],
'jpg-to-pdf':['pdf-compress','pdf-merge','pdf-to-jpg']
};
const relatedSlugs={'pdf-merge':'pdf-merge','pdf-split':'pdf-split','pdf-compress':'pdf-optimizer','pdf-to-jpg':'pdf-to-jpg','jpg-to-pdf':'jpg-to-pdf'};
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
 const suggestions=relatedByTool[tool],rc=relatedCopy[lang]||relatedCopy.en;
 if(suggestions){
  const related=document.createElement('section');related.className='toolora-related-tools';
  related.style.cssText='display:block!important;visibility:visible!important;margin:14px 0 0;padding:16px;border:1px solid rgba(120,160,220,.35);border-radius:14px;background:#0b1837;color:#f5f7ff;text-align:left';
  const heading=document.createElement('h3');heading.textContent=rc.title;heading.style.cssText='font-size:16px;margin:0 0 10px';
  const cards=document.createElement('div');cards.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:9px';
  suggestions.forEach(id=>{
   const item=rc.items[id];if(!item)return;
   const a=document.createElement('a');a.href='/'+lang+'/'+relatedSlugs[id]+'/';a.style.cssText='display:block;padding:12px;border:1px solid rgba(120,160,220,.3);border-radius:10px;background:#14264c;color:#fff;text-decoration:none';
   const name=document.createElement('strong');name.textContent=item[0];name.style.cssText='display:block;font-size:14px;margin-bottom:4px';
   const desc=document.createElement('span');desc.textContent=item[1];desc.style.cssText='display:block;font-size:12px;line-height:1.45;opacity:.85';
   a.append(name,desc);cards.append(a);
  });
  related.append(heading,cards);section.append(related);
 }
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