(() => {
  const workspace = document.querySelector('.workspace');
  if (!workspace || document.getElementById('toolora-support')) return;

  const copy = {
    en: { title: 'Did this tool help you? ❤️', body: 'Enjoying this free tool? Support Toolora with a coffee and help us keep our tools free and build new ones.', button: 'Support Toolora ☕' },
    de: { title: 'Hat dir dieses Tool geholfen? ❤️', body: 'Gefällt dir dieses kostenlose Tool? Unterstütze Toolora mit einem Kaffee und hilf uns, unsere Werkzeuge kostenlos zu halten und neue zu entwickeln.', button: 'Toolora unterstützen ☕' },
    fr: { title: 'Cet outil vous a aidé ? ❤️', body: 'Vous aimez cet outil gratuit ? Offrez un café à Toolora pour nous aider à garder nos outils gratuits et à en créer de nouveaux.', button: 'Soutenir Toolora ☕' },
    es: { title: '¿Te ha ayudado esta herramienta? ❤️', body: '¿Te gusta esta herramienta gratuita? Invita a Toolora a un café y ayúdanos a mantener nuestras herramientas gratis y crear otras nuevas.', button: 'Apoyar a Toolora ☕' },
    it: { title: 'Questo strumento ti è stato utile? ❤️', body: 'Ti piace questo strumento gratuito? Offri un caffè a Toolora e aiutaci a mantenere gratuiti i nostri strumenti e a crearne di nuovi.', button: 'Sostieni Toolora ☕' },
    pt: { title: 'Esta ferramenta foi útil? ❤️', body: 'Gostou desta ferramenta gratuita? Ofereça um café à Toolora e ajude-nos a manter as ferramentas gratuitas e a criar novas.', button: 'Apoiar a Toolora ☕' },
    nl: { title: 'Was deze tool nuttig? ❤️', body: 'Blij met deze gratis tool? Trakteer Toolora op een kop koffie en help ons de tools gratis te houden en nieuwe te maken.', button: 'Steun Toolora ☕' },
    tr: { title: 'Bu araç işinize yaradı mı? ❤️', body: 'Bu ücretsiz aracı beğendiniz mi? Toolora’ya bir kahve ısmarlayarak araçlarımızı ücretsiz tutmamıza ve yenilerini geliştirmemize destek olun.', button: 'Toolora’yı destekle ☕' }
  };

  const section = document.createElement('section');
  section.id = 'toolora-support';
  section.hidden = true;
  section.setAttribute('aria-live', 'polite');
  section.style.cssText = 'margin:22px 0 0;padding:22px 20px;border:1px solid rgba(135,171,235,.25);border-radius:18px;background:rgba(255,255,255,.045);text-align:center;';
  section.innerHTML = '<h3 id="toolora-support-title" style="margin:0 0 8px;font-size:1.15rem"></h3><p id="toolora-support-copy" style="max-width:560px;margin:0 auto 16px;line-height:1.6;color:inherit;opacity:.86"></p><div id="toolora-bmc-slot" style="display:flex;justify-content:center;min-height:42px"></div>';
  workspace.insertAdjacentElement('afterend', section);

  function updateLanguage() {
    const lang = (document.documentElement.lang || 'en').toLowerCase().split('-')[0];
    const t = copy[lang] || copy.en;
    section.querySelector('#toolora-support-title').textContent = t.title;
    section.querySelector('#toolora-support-copy').textContent = t.body;
    const existing = section.querySelector('[data-bmc-fallback]');
    if (existing) existing.textContent = t.button;
  }
  updateLanguage();
  document.querySelector('#language')?.addEventListener('change', updateLanguage);

  let loaded = false;
  function showSupport() {
    section.hidden = false;
    updateLanguage();
    if (!loaded) {
      loaded = true;
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.src = 'https://cdnjs.buymeacoffee.com/1.0.0/button.prod.min.js';
      script.setAttribute('data-name', 'bmc-button');
      script.setAttribute('data-slug', 'Mohamed5432');
      script.setAttribute('data-color', '#FFDD00');
      script.setAttribute('data-emoji', '');
      script.setAttribute('data-font', 'Cookie');
      script.setAttribute('data-text', 'Support Toolora ☕');
      script.setAttribute('data-outline-color', '#000000');
      script.setAttribute('data-font-color', '#000000');
      script.setAttribute('data-coffee-color', '#ffffff');
      section.querySelector('#toolora-bmc-slot').appendChild(script);
      script.onerror = () => {
        const lang = (document.documentElement.lang || 'en').toLowerCase().split('-')[0];
        const t = copy[lang] || copy.en;
        const a = document.createElement('a');
        a.href = 'https://www.buymeacoffee.com/Mohamed5432';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.setAttribute('data-bmc-fallback', 'true');
        a.textContent = t.button;
        a.style.cssText = 'display:inline-block;padding:11px 18px;border-radius:9px;background:#ffdd00;color:#000;font-weight:700;text-decoration:none';
        section.querySelector('#toolora-bmc-slot').replaceChildren(a);
      };
    }
  }

  const isSuccess = value => {
    const s = (value || '').trim();
    if (!s || /invalid|error|failed|could not|unavailable|processing|enter |choose |select /i.test(s)) return false;
    return /^(done\.?|updated\.?|copied to clipboard\.?|conversion complete\..*|\d+ page\(s\) converted\..*|optimized pdf:.*|the re-saved pdf is.*|this is already an mp3\..*|download is ready\.?|download your mp3\.?|download your pdf\.?|\d+.*complete\.?)/i.test(s)
      || /download.*ready|conversion complete|successfully|\bDone\b/i.test(s);
  };
  const observe = el => {
    if (!el) return;
    const check = () => { if (isSuccess(el.textContent)) showSupport(); };
    new MutationObserver(check).observe(el, { childList: true, characterData: true, subtree: true });
    check();
  };
  observe(document.getElementById('message'));
  const watchDynamic = new MutationObserver(() => {
    observe(document.getElementById('advanced-status'));
    observe(document.getElementById('x-status'));
  });
  watchDynamic.observe(workspace, { childList: true, subtree: true });
  observe(document.getElementById('advanced-status'));
  observe(document.getElementById('x-status'));
})();