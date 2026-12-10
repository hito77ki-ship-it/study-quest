// The test flag lasts for this tab. A direct URL choice wins even when storage is blocked.
(() => {
  window.gtag = window.gtag || function(){};
  if (location.origin !== 'https://study-quest.net') return;
  const flag = new URLSearchParams(location.search).get('sq_test');
  let testing = flag === '1';
  try {
    if (testing) sessionStorage.setItem('sq_test', '1');
    else if (flag === '0') sessionStorage.removeItem('sq_test');
    else testing = sessionStorage.getItem('sq_test') === '1';
  } catch {
    // The explicit flag still applies on this page.
  }
  if (testing || document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return;

  const measurementId = 'G-WL5KSKG1JK';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', measurementId);
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.appendChild(tag);
})();
