(() => {
  const MEASUREMENT_ID = 'G-SG7EJFHD13';
  const STORAGE_KEY = 'toolora-analytics-consent-v1';
  const lang = (document.documentElement.lang || 'en').slice(0,2).toLowerCase();
  const copy = {
    en:{title:'Your privacy matters',body:'Toolora uses Google Analytics only if you allow it. This helps us understand which tools are useful and how long visitors engage. You can reject analytics and still use the site.',accept:'Allow analytics',reject:'Reject',settings:'Cookie settings',saved:'Your analytics preference is saved.'},
    de:{title:'Deine Privatsphäre ist wichtig',body:'Toolora verwendet Google Analytics nur mit deiner Zustimmung. So verstehen wir, welche Tools hilfreich sind und wie lange Besucher sie nutzen. Du kannst Analytics ablehnen und die Website trotzdem verwenden.',accept:'Analytics erlauben',reject:'Ablehnen',settings:'Cookie-Einstellungen',saved:'Deine Analytics-Einstellung wurde gespeichert.'},
    fr:{title:'Votre confidentialité compte',body:'Toolora utilise Google Analytics uniquement avec votre accord. Cela nous aide à comprendre quels outils sont utiles et combien de temps les visiteurs les utilisent. Vous pouvez refuser Analytics et continuer à utiliser le site.',accept:'Autoriser Analytics',reject:'Refuser',settings:'Paramètres des cookies',saved:'Votre choix Analytics a été enregistré.'},
    es:{title:'Tu privacidad importa',body:'Toolora utiliza Google Analytics solo si lo autorizas. Esto nos ayuda a saber qué herramientas son útiles y cuánto tiempo las usan los visitantes. Puedes rechazar Analytics y seguir usando el sitio.',accept:'Permitir Analytics',reject:'Rechazar',settings:'Configuración de cookies',saved:'Tu preferencia de Analytics se ha guardado.'},
    it:{title:'La tua privacy è importante',body:'Toolora utilizza Google Analytics solo con il tuo consenso. Questo ci aiuta a capire quali strumenti sono utili e per quanto tempo vengono utilizzati. Puoi rifiutare Analytics e continuare a usare il sito.',accept:'Consenti Analytics',reject:'Rifiuta',settings:'Impostazioni cookie',saved:'La tua preferenza Analytics è stata salvata.'},
    pt:{title:'A sua privacidade é importante',body:'A Toolora utiliza o Google Analytics apenas com a sua autorização. Isto ajuda-nos a perceber quais ferramentas são úteis e durante quanto tempo são utilizadas. Pode recusar e continuar a usar o site.',accept:'Permitir Analytics',reject:'Recusar',settings:'Definições de cookies',saved:'A sua preferência foi guardada.'},
    nl:{title:'Je privacy is belangrijk',body:'Toolora gebruikt Google Analytics alleen met jouw toestemming. Zo begrijpen we welke tools nuttig zijn en hoe lang bezoekers ze gebruiken. Je kunt Analytics weigeren en de website blijven gebruiken.',accept:'Analytics toestaan',reject:'Weigeren',settings:'Cookie-instellingen',saved:'Je Analytics-keuze is opgeslagen.'},
    tr:{title:'Gizliliğiniz önemlidir',body:'Toolora, Google Analytics’i yalnızca izin verirseniz kullanır. Bu, hangi araçların yararlı olduğunu ve ziyaretçilerin araçları ne kadar kullandığını anlamamıza yardımcı olur. Reddedebilir ve siteyi kullanmaya devam edebilirsiniz.',accept:'Analytics’e izin ver',reject:'Reddet',settings:'Çerez ayarları',saved:'Analytics tercihiniz kaydedildi.'}
  };
  const t = copy[lang] || copy.en;
  function loadAnalytics() {
    if (document.getElementById('toolora-ga4-script')) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    const s = document.createElement('script');
    s.id = 'toolora-ga4-script';
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
    document.head.appendChild(s);
    window.gtag('js', new Date());
    window.gtag('config', MEASUREMENT_ID, { anonymize_ip: true });
  }
  function save(value) {
    try { localStorage.setItem(STORAGE_KEY, value); } catch(e) {}
    if (value === 'granted') loadAnalytics();
    const banner = document.getElementById('toolora-consent');
    if (banner) banner.remove();
    showSettingsLink();
  }
  function showSettingsLink() {
    if (document.getElementById('toolora-consent-settings')) return;
    const b = document.createElement('button');
    b.id = 'toolora-consent-settings';
    b.type = 'button';
    b.textContent = t.settings;
    b.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:9998;padding:8px 12px;border:1px solid #9aa6bd;border-radius:9px;background:#fff;color:#17233b;font:600 12px system-ui;box-shadow:0 2px 10px #0002';
    b.addEventListener('click', () => { try { localStorage.removeItem(STORAGE_KEY); } catch(e) {} b.remove(); renderBanner(); });
    document.body.appendChild(b);
  }
  function renderBanner() {
    if (document.getElementById('toolora-consent')) return;
    const wrap = document.createElement('section');
    wrap.id = 'toolora-consent';
    wrap.setAttribute('role','dialog');
    wrap.setAttribute('aria-modal','false');
    wrap.setAttribute('aria-label',t.title);
    wrap.style.cssText = 'position:fixed;left:14px;right:14px;bottom:14px;z-index:9999;max-width:680px;margin:auto;padding:18px;background:#fff;color:#17233b;border:1px solid #d7deea;border-radius:16px;box-shadow:0 8px 32px #0003;font:14px/1.5 system-ui';
    const title = document.createElement('strong'); title.textContent = t.title; title.style.cssText='display:block;font-size:17px;margin-bottom:6px';
    const body = document.createElement('p'); body.textContent = t.body; body.style.cssText='margin:0 0 14px;color:#46536a';
    const row = document.createElement('div'); row.style.cssText='display:flex;gap:10px;flex-wrap:wrap';
    const accept = document.createElement('button'); accept.type='button'; accept.textContent=t.accept; accept.style.cssText='flex:1;min-width:145px;padding:11px 14px;border:0;border-radius:10px;background:#245fe8;color:#fff;font:600 14px system-ui';
    const reject = document.createElement('button'); reject.type='button'; reject.textContent=t.reject; reject.style.cssText='flex:1;min-width:110px;padding:11px 14px;border:1px solid #b8c2d3;border-radius:10px;background:#fff;color:#17233b;font:600 14px system-ui';
    accept.addEventListener('click',()=>save('granted')); reject.addEventListener('click',()=>save('denied'));
    row.append(accept,reject); wrap.append(title,body,row); document.body.appendChild(wrap);
  }
  let choice = null; try { choice = localStorage.getItem(STORAGE_KEY); } catch(e) {}
  if (choice === 'granted') { loadAnalytics(); showSettingsLink(); }
  else if (choice === 'denied') showSettingsLink();
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',renderBanner,{once:true});
  else renderBanner();
})();