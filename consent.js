(function(){
'use strict';
var KEY='toolora-ad-consent-v1';
var AD_SRC='//imperturbablemodel.com/b/XHV_sZd.Gglo0cYzWIcQ/keAm/9zuKZCUeloktPhTkc/3INuz/Qr5FN_Dvk_tONJzZcK3ANFDIkp1/MIwv';
var lang=(document.documentElement.lang||location.pathname.split('/')[1]||'en').toLowerCase().slice(0,2);
var T={
en:{title:'Your privacy matters',body:'Toolora uses HilltopAds to display advertising. If you agree, the advertising provider may use cookies or similar technologies for ad delivery, measurement and, where available, personalization. You can reject optional advertising technologies; ads may then be limited or not shown.',accept:'Accept advertising',reject:'Reject',settings:'Privacy choices',saved:'Your choice has been saved.',change:'Change privacy choices'},
de:{title:'Deine Privatsphäre ist wichtig',body:'Toolora verwendet HilltopAds zur Anzeige von Werbung. Wenn du zustimmst, kann der Werbeanbieter Cookies oder ähnliche Technologien für Auslieferung, Messung und – sofern verfügbar – Personalisierung verwenden. Du kannst optionale Werbetechnologien ablehnen; dann kann Werbung eingeschränkt sein oder ausbleiben.',accept:'Werbung akzeptieren',reject:'Ablehnen',settings:'Datenschutzauswahl',saved:'Deine Auswahl wurde gespeichert.',change:'Datenschutzauswahl ändern'},
fr:{title:'Votre vie privée compte',body:'Toolora utilise HilltopAds pour afficher des publicités. Avec votre accord, le fournisseur peut utiliser des cookies ou technologies similaires pour diffuser, mesurer et, si disponible, personnaliser les annonces. Vous pouvez refuser ces technologies facultatives ; les annonces peuvent alors être limitées ou absentes.',accept:'Accepter la publicité',reject:'Refuser',settings:'Choix de confidentialité',saved:'Votre choix a été enregistré.',change:'Modifier les choix'},
es:{title:'Tu privacidad importa',body:'Toolora utiliza HilltopAds para mostrar publicidad. Si aceptas, el proveedor puede usar cookies o tecnologías similares para publicar, medir y, cuando esté disponible, personalizar anuncios. Puedes rechazar las tecnologías publicitarias opcionales; en ese caso, los anuncios pueden limitarse o no mostrarse.',accept:'Aceptar publicidad',reject:'Rechazar',settings:'Opciones de privacidad',saved:'Tu elección se ha guardado.',change:'Cambiar opciones'},
it:{title:'La tua privacy è importante',body:'Toolora utilizza HilltopAds per mostrare annunci. Se acconsenti, il fornitore pubblicitario può usare cookie o tecnologie simili per erogazione, misurazione e, ove disponibile, personalizzazione degli annunci. Puoi rifiutare le tecnologie pubblicitarie facoltative; gli annunci potrebbero essere limitati o non mostrati.',accept:'Accetta pubblicità',reject:'Rifiuta',settings:'Scelte privacy',saved:'La tua scelta è stata salvata.',change:'Modifica le scelte'},
pt:{title:'A tua privacidade é importante',body:'A Toolora utiliza a HilltopAds para apresentar anúncios. Se concordares, o fornecedor pode utilizar cookies ou tecnologias semelhantes para apresentar, medir e, quando disponível, personalizar anúncios. Podes recusar tecnologias publicitárias opcionais; nesse caso, os anúncios podem ser limitados ou não apresentados.',accept:'Aceitar publicidade',reject:'Rejeitar',settings:'Opções de privacidade',saved:'A tua escolha foi guardada.',change:'Alterar opções'},
nl:{title:'Je privacy is belangrijk',body:'Toolora gebruikt HilltopAds om advertenties te tonen. Als je toestemming geeft, kan de aanbieder cookies of vergelijkbare technologieën gebruiken voor levering, meting en, indien beschikbaar, personalisatie van advertenties. Je kunt optionele advertentietechnologieën weigeren; advertenties kunnen dan beperkt zijn of ontbreken.',accept:'Advertenties accepteren',reject:'Weigeren',settings:'Privacykeuzes',saved:'Je keuze is opgeslagen.',change:'Privacykeuzes wijzigen'},
tr:{title:'Gizliliğiniz önemlidir',body:'Toolora reklam göstermek için HilltopAds kullanır. Onay verirseniz reklam sağlayıcısı reklam sunumu, ölçümü ve mevcut olduğunda kişiselleştirme için çerezler veya benzer teknolojiler kullanabilir. İsteğe bağlı reklam teknolojilerini reddedebilirsiniz; bu durumda reklamlar sınırlı olabilir veya gösterilmeyebilir.',accept:'Reklamları kabul et',reject:'Reddet',settings:'Gizlilik tercihleri',saved:'Tercihiniz kaydedildi.',change:'Tercihleri değiştir'}
};
var t=T[lang]||T.en;
function read(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function loadAds(){
 if(document.querySelector('script[data-toolora-ad="active"]'))return;
 var s=document.createElement('script');s.src=AD_SRC;s.async=true;s.referrerPolicy='no-referrer-when-downgrade';s.setAttribute('data-toolora-ad','active');(document.body||document.documentElement).appendChild(s);
}
function save(v){try{localStorage.setItem(KEY,v)}catch(e){};renderStatus();if(v==='accepted')loadAds()}
function renderStatus(){
 var old=document.getElementById('toolora-consent-panel');if(old)old.remove();
 var status=document.createElement('div');status.id='toolora-consent-status';status.style.cssText='position:fixed;z-index:99998;right:14px;bottom:12px;font:12px system-ui;color:#dce7ff;background:#0b1733;border:1px solid #344a75;border-radius:9px;padding:6px 10px;opacity:.88';
 var link=document.createElement('button');link.type='button';link.textContent=t.change;link.style.cssText='background:none;border:0;color:#7edcff;text-decoration:underline;cursor:pointer;font:inherit;padding:0';link.onclick=show;
 status.appendChild(link);document.body.appendChild(status);
}
function show(){
 var old=document.getElementById('toolora-consent-panel');if(old)old.remove();
 var box=document.createElement('section');box.id='toolora-consent-panel';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-labelledby','toolora-consent-title');
 box.style.cssText='position:fixed;z-index:99999;left:16px;right:16px;bottom:16px;max-width:720px;margin:auto;background:#0b1733;color:#f5f7ff;border:1px solid #5272a8;border-radius:16px;padding:20px;box-shadow:0 12px 50px #0009;font:14px/1.55 system-ui,Arial,sans-serif';
 var h=document.createElement('h2');h.id='toolora-consent-title';h.textContent=t.title;h.style.cssText='font-size:18px;margin:0 0 8px';
 var p=document.createElement('p');p.textContent=t.body;p.style.cssText='margin:0 0 14px;color:#d0dcf4';
 var row=document.createElement('div');row.style.cssText='display:flex;gap:9px;flex-wrap:wrap';
 function btn(label,primary,fn){var b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;b.style.cssText='padding:10px 14px;border-radius:9px;border:1px solid '+(primary?'#55e58d':'#7084aa')+';background:'+(primary?'#55e58d':'#13264d')+';color:'+(primary?'#052318':'#fff')+';font:600 14px system-ui;cursor:pointer';row.appendChild(b)}
 btn(t.accept,true,function(){save('accepted');box.remove()});
 btn(t.reject,false,function(){save('rejected');box.remove()});
 var policy=document.createElement('a');policy.href=(lang==='de'?'/de/datenschutz/':'/privacy.html');policy.textContent=(lang==='de'?'Datenschutzerklärung':'Privacy policy');policy.style.cssText='color:#7edcff;align-self:center;margin-left:auto';
 box.append(h,p,row,policy);document.body.appendChild(box);
}
window.TooloraPrivacy={openSettings:show,getConsent:function(){return {ads:read()==='accepted',choice:read()||'unset'}}};
function start(){var choice=read();if(choice==='accepted')loadAds();if(choice!=='accepted'&&choice!=='rejected')show();renderStatus()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();