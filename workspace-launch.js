(() => {
  const params = new URLSearchParams(window.location.search);
  const tool = params.get('tool');
  if (!tool) return;
  const requestedLanguage = params.get('lang');
  const launch = () => {
    const selector = ['counter','case','json','url','base64','uuid'].includes(tool)
      ? '[data-tool="' + tool + '"]'
      : ['pdf-merge','pdf-split','image-compress','image-resize','qr','password'].includes(tool)
        ? '[data-advanced="' + tool + '"]'
        : '[data-extra="' + tool + '"]';
    const button = document.querySelector(selector);
    if (!button) return false;
    if (requestedLanguage) {
      const language = document.getElementById('language');
      if (language && language.value !== requestedLanguage) {
        language.value = requestedLanguage;
        language.dispatchEvent(new Event('change', {bubbles:true}));
      }
    }
    button.click();
    const workspace = document.querySelector('.workspace');
    if (workspace) {
      window.TooloraUI?.scroll(workspace);
      if (!window.TooloraUI?.scroll) workspace.scrollIntoView({behavior:'smooth',block:'start'});
    }
    return true;
  };
  const start = () => {
    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (launch() || attempts >= 40) window.clearInterval(timer);
    }, 100);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once:true});
  else start();
})();