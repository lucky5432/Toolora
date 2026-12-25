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
    const lang = (document.documentElement.lang || 'en').toLowerCase().split('-')[0];
    const t = translations[lang] || translations.en;
    section.querySelector('#toolora-support-title').textContent = t[0];
    section.querySelector('#toolora-support-copy').textContent = t[1];
    section.querySelector('#toolora-support-link').textContent = t[2];
  }
  updateLanguage();
  document.querySelector('#language')?.addEventListener('change', updateLanguage);

  function showSupport() {
    section.hidden = false;
    updateLanguage();
  }

  const successWords = /^(done\.?|updated\.?|copied to clipboard\.?|conversion complete\b|\d+ page\(s\) converted\b|optimized pdf\b|the re-saved pdf\b|this is already an mp3\b|download is ready\b|download your mp3\b|download your pdf\b)/i;
  function observeStatus(el) {
    if (!el || el.dataset.supportObserved === '1') return;
    el.dataset.supportObserved = '1';
    const check = () => {
      const value = (el.textContent || '').trim();
      if (successWords.test(value) && !/invalid|error|failed|could not|unavailable|processing/i.test(value)) showSupport();
    };
    new MutationObserver(check).observe(el, { childList: true, characterData: true, subtree: true });
    check();
  }

  observeStatus(document.getElementById('message'));
  const dynamicObserver = new MutationObserver(() => {
    observeStatus(document.getElementById('advanced-status'));
    observeStatus(document.getElementById('x-status'));
  });
  dynamicObserver.observe(workspace, { childList: true, subtree: true });
  observeStatus(document.getElementById('advanced-status'));
  observeStatus(document.getElementById('x-status'));
})();