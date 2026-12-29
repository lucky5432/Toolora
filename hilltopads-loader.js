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
  s.src = "//unfoldedtrade.com/b/XaV.sqdlGOlC0IY/WEcN/EeYms9/uqZcU/lekdP-Tsc/3/O-TGk/4BMlDCUJtINiztc/5WOKTpg/w/OIQI";
  s.async = true;
  s.referrerPolicy = 'no-referrer-when-downgrade';
  slot.appendChild(s);
})({});
