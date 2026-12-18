/**
 * Official Yandex.Metrika tag.js bootstrap (counter 115189399).
 * Inlined via YandexMetrika.astro. Runs only on the production hostname so
 * local/LHCI audits are not failed by Metrika third-party cookies.
 */
export const yandexMetrikaBoot = `(function(){
  var h = location.hostname;
  if (h !== 'denisglebko.cv' && h !== 'www.denisglebko.cv') return;
  (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=115189399', 'ym');

    ym(115189399, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
})();`;
