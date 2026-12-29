(function (options) {
  if (window.__tooloraHilltopAdsLoaded) return;

  var d = document;
  var section = d.getElementById('toolora-ad-section');
  var slot = d.getElementById('toolora-ad-content');
  var close = d.getElementById('toolora-ad-close');

  if (!section || !slot || !close) return;

  var dismissedKey = 'toolora_ad_dismissed_session';
  try {
    if (sessionStorage.getItem(dismissedKey) === '1') {
      section.hidden = true;
      return;
    }
  } catch (_) {}

  close.addEventListener('click', function () {
    section.hidden = true;
    try { sessionStorage.setItem(dismissedKey, '1'); } catch (_) {}
  });

  window.__tooloraHilltopAdsLoaded = true;

  var s = d.createElement('script');
  s.settings = options || {};
  s.src = "//unfoldedtrade.com/bGXNVvs.drGvl/0CYbWycu/-eLm/9WuoZGUIlckjPHT/cz3JOZTHkg4DMxD/U/t/NEz/cB5zOpTGg/w/OiQd";
  s.async = true;
  s.referrerPolicy = 'no-referrer-when-downgrade';
  slot.appendChild(s);
})({});
