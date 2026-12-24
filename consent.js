(function(){'use strict';
/* Toolora advertising: load the configured HilltopAds tag on every page that includes this file. */
var AD_SRC="//imperturbablemodel.com/b/XHV_sZd.Gglo0cYzWIcQ/keAm/9zuKZCUeloktPhTkc/3INuz/Qr5FN_Dvk_tONJzZcK3ANFDIkp1/MIwv";
function loadTooloraAds(){
  if(document.querySelector('script[data-toolora-ad="active"]')) return;
  var s=document.createElement('script');
  s.src=AD_SRC;
  s.async=true;
  s.referrerPolicy='no-referrer-when-downgrade';
  s.setAttribute('data-toolora-ad','active');
  (document.head||document.body||document.documentElement).appendChild(s);
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',loadTooloraAds,{once:true});
else loadTooloraAds();
window.TooloraPrivacy={openSettings:function(){},getConsent:function(){return {ads:true,mode:'always-on'}}};
})();