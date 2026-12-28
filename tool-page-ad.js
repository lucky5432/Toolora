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

  // Execute the exact HilltopAds zone loader supplied for this second ad placement.
  var loader = document.createElement('script');
  loader.text = '(function(zjvv){\\n' +
    'var d = document,\\n' +
    '    s = d.createElement(\\'script\\'),\\n' +
    '    l = d.currentScript || d.scripts[d.scripts.length - 1];\\n' +
    's.settings = zjvv || {};\\n' +
    's.src = "\\\\/\\\\/imperturbablemodel.com\\\\/bnXDVTsgd.GolR0\\\\/YyWtc-\\\\/PeMmO9huMZXUaluk\\\\/PvT\\\\/cQ3yNFzIQk5ZNYDDkStKN\\\\/zHcL3zNZDXkp1-MnwY";\\n' +
    's.async = true;\\n' +
    's.referrerPolicy = \'no-referrer-when-downgrade\';\\n' +
    'l.parentNode.insertBefore(s, l);\\n' +
    '})({});';
  slot.appendChild(loader);
})();
