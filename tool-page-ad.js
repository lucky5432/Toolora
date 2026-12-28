(function(){
  'use strict';
  var params = new URLSearchParams(window.location.search);
  if (!params.has('tool')) return;
  var section = document.getElementById('tool-page-ad');
  var slot = document.getElementById('tool-page-ad-content');
  var close = document.getElementById('tool-page-ad-close');
  if (!section || !slot || !close) return;
  var key = 'toolora_tool_ad_dismissed';
  try { if (sessionStorage.getItem(key) === '1') return; } catch (_) {}
  section.hidden = false;
  close.addEventListener('click', function(){
    section.hidden = true;
    try { sessionStorage.setItem(key, '1'); } catch (_) {}
  });

  // The HilltopAds code is an inline loader, not a script URL by itself.
  var loader = document.createElement('script');
  loader.textContent = `(function(zjvv){
    var d = document,
        s = d.createElement('script'),
        l = d.currentScript || d.scripts[d.scripts.length - 1];
    s.settings = zjvv || {};
    s.src = "//imperturbablemodel.com/bnXDVTsgd.GolR0/YyWtc-/PeMmO9huMZXUaluk/PvT/cQ3yNFzIQk5ZNYDDkStKN/zHcL3zNZDXkp1-MnwY";
    s.async = true;
    s.referrerPolicy = 'no-referrer-when-downgrade';
    l.parentNode.insertBefore(s, l);
  })({});`;
  slot.appendChild(loader);
})();
