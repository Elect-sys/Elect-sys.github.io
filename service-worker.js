'use strict';

const CACHE_NAME = 'electrical-platform-v11';
const CORE_ASSETS = [
  './',
  './index.html',
  './services.html',
  './apps.html',
  './gallery.html',
  './styles.css',
  './app.js',
  './qr.js',
  './gallery.css',
  './product-store.js',
  './pwa.js',
  './products.json',
  './manifest.json',
  './assets/logo-v6.svg',
  './assets/logo-v6-transparent.png',
  './assets/favicon.svg',
  './assets/profile/es_logo.png',
  './assets/products/prod-wifi-relay.jpg',
  './assets/products/prod-knx-actuator.jpg',
  './assets/products/prod-dali-gateway.jpg',
  './assets/products/prod-curtain-motor.jpg',
  './assets/products/prod-bms-panel.jpg',
  './assets/products/prod-cctv-camera.jpg',
  './assets/products/prod-wifi-ap.jpg',
  './assets/products/prod-pir-sensor.jpg',
  './assets/products/prod-dali-dimmer.jpg',
  './assets/products/prod-touch-switch.jpg',
  './assets/products/prod-knx-keypad.jpg',
  './assets/products/prod-shutter-ctrl.jpg',
  './assets/products/prod-bms-temp.jpg',
  './assets/products/prod-nvr-8ch.jpg',
  './assets/products/prod-presence-detector.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key.startsWith('electrical-platform-') && key !== CACHE_NAME)
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (url.pathname.endsWith('/products.json') || url.pathname.endsWith('/apps-manifest.json')) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => (await caches.match(request)) || Response.error())
    );
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => (await caches.match(request)) || (await caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((response) => {
      if (response.ok && response.type === 'basic') {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
      }
      return response;
    }))
  );
});
