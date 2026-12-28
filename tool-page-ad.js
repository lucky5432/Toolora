(function(){
  'use strict';

  var params = new URLSearchParams(window.location.search);
  var tool = params.get('tool');
  if (!tool) return;

  var section = document.getElementById('tool-page-ad');
  var slot = document.getElementById('tool-page-ad-content');
  var close = document.getElementById('tool-page-ad-close');
  if (!section || !slot || !close) return;

  // Remember dismissal per tool, not globally for every tool in the session.
  var key = 'toolora_tool_ad_dismissed_' + tool;
  try {
    if (sessionStorage.getItem(key) === '1') return;
  } catch (_) {}

  section.hidden = false;
  close.addEventListener('click', function(){
    section.hidden = true;
    try { sessionStorage.setItem(key, '1'); } catch (_) {}
  });

  // Load the actual external HilltopAds script directly. Dynamically inserted
  // inline scripts are unreliable; this is the same script created by the
  // provider's wrapper, with its settings and referrer policy preserved.
  if (slot.querySelector('script[src*="imperturbablemodel.com"]')) return;
  var adScript = document.createElement('script');
  adScript.settings = {};
  adScript.src = '//imperturbablemodel.com/bnXDVTsgd.GolR0/YyWtc-/PeMmO9huMZXUaluk/PvT/cQ3yNFzIQk5ZNYDDkStKN/zHcL3zNZDXkp1-MnwY';
  adScript.async = true;
  adScript.referrerPolicy = 'no-referrer-when-downgrade';
  slot.appendChild(adScript);
})();
