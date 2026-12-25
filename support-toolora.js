(() => {
  const workspace = document.querySelector('.workspace');
  if (!workspace || document.getElementById('toolora-support')) return;

  const translations = {
    en: ['Did this tool help you? ❤️', 'Enjoying this free tool? Support Toolora with a coffee and help us keep our tools free and build new ones.', 'Support Toolora ☕'],
    de: ['Hat dir dieses Tool geholfen? ❤️', 'Gefällt dir dieses kostenlose Tool? Unterstütze Toolora mit einem Kaffee und hilf uns, unsere Werkzeuge kostenlos zu halten und neue zu entwickeln.', 'Toolora unterstützen ☕'],
    fr: ['Cet outil vous a aidé ? ❤️', 'Vous aimez cet outil gratuit ? Offrez un café à Toolora pour nous aider à garder nos outils gratuits et à en créer de nouveaux.', 'Soutenir Toolora ☕'],
    es: ['¿Te ha ayudado esta herramienta? ❤️', '¿Te gusta esta herramienta gratuita? Invita a Toolora a un café y ayúdanos a mantener nuestras herramientas gratis y crear otras nuevas.', 'Apoyar a Toolora ☕'],
    it: ['Questo strumento ti è stato utile? ❤️', 'Ti piace questo strumento gratuito? Offri un caffè a Toolora e aiutaci a mantenere gratuiti i nostri strumenti e a crearne di nuovi.', 'Sostieni Toolora ☕'],
    pt: ['Esta ferramenta foi útil? ❤️', 'Gostou desta ferramenta gratuita? Ofereça um café à Toolora e ajude-nos a manter as ferramentas gratuitas e a criar novas.', 'Apoiar a Toolora ☕'],
    nl: ['Was deze tool nuttig? ❤️', 'Blij met deze gratis tool? Trakteer Toolora op een kop koffie en help ons de tools gratis te houden en nieuwe te maken.', 'Steun Toolora ☕'],
    tr: ['Bu araç işinize yaradı mı? ❤️', 'Bu ücretsiz aracı beğendiniz mi? Toolora’ya bir kahve ısmarlayarak araçlarımızı ücretsiz tutmamıza ve yenilerini geliştirmemize destek olun.', 'Toolora’yı destekle ☕']
  };

  const section = document.createElement('section');
  section.id = 'toolora-support';
  section.hidden = true;
  section.style.cssText = 'margin:22px 0 0;padding:22px 20px;border:1px solid rgba(135,171,235,.25);border-radius:18px;background:rgba(255,255,255,.045);text-align:center;';
  section.innerHTML = '<h3 id="toolora-support-title" style="margin:0 0 8px;font-size:1.15rem"></h3><p id="toolora-support-copy" style="max-width:560px;margin:0 auto 16px;line-height:1.6;color:inherit;opacity:.86"></p><a id="toolora-support-link" href="https://www.buymeacoffee.com/Mohamed5432" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:12px 20px;border-radius:9px;background:#FFDD00;border:1px solid #000;color:#000;font-weight:700;text-decoration:none;font-family:inherit">Support Toolora ☕</a>';
  workspace.insertAdjacentElement('afterend', section);

  function updateLanguage() {
    const picker = document.getElementById('language');
    const lang = ((picker && picker.value) || document.documentElement.lang || 'en').toLowerCase().split('-')[0];
    const t = translations[lang] || translations.en;
    section.querySelector('#toolora-support-title').textContent = t[0];
    section.querySelector('#toolora-support-copy').textContent = t[1];
    section.querySelector('#toolora-support-link').textContent = t[2];
  }

  function showSupport() {
    section.hidden = false;
    updateLanguage();
  }

  updateLanguage();
  document.getElementById('language')?.addEventListener('change', updateLanguage);

  // Show the support prompt after a visitor actually interacts with a tool.
  // Delegation also covers tool panels and controls added dynamically later.
  ['click', 'input', 'change'].forEach(eventName => {
    workspace.addEventListener(eventName, event => {
      const control = event.target.closest('button, input, textarea, select');
      if (!control || control.disabled) return;
      if (control.matches('button, input[type="file"], input[type="checkbox"], input[type="radio"], select, textarea, input:not([type])')) {
        showSupport();
      } else if (eventName === 'input' && control.matches('input[type="text"], input[type="number"], input[type="url"], input[type="email"]')) {
        showSupport();
      }
    }, true);
  });

  // Keep the prompt visible and localized if the site language is changed later.
  const languageObserver = new MutationObserver(updateLanguage);
  languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();