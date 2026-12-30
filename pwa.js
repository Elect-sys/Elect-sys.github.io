(() => {
  'use strict';

  if (!('serviceWorker' in navigator) || !/^https?:$/.test(window.location.protocol)) return;

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js', { scope: './' })
      .catch((error) => {
        console.error('Service worker registration failed:', error);
      });
  });
})();
