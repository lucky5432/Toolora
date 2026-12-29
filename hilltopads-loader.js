(function () {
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
  s.settings = {};
  s.src = "//unfoldedtrade.com/bEXEVfsSd.GXlx0DYAWLcI/ce/mn9duCZ/UAl_kXP/T/cc3/NNzfQb5kNRD/kVtVN/zUcS3CNfDCkz1gMTwk";
  s.async = true;
  s.referrerPolicy = 'no-referrer-when-downgrade';
  slot.appendChild(s);
})();