'use strict';

const CACHE_NAME = 'electrical-platform-v5';
const CORE_ASSETS = [
  './',
  './index.html',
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
  './assets/favicon.svg',
  './assets/profile/es_logo.png',
  './assets/products/app-relay.svg',
  './assets/products/knx-actuator.svg',
  './assets/products/dali-gateway.svg',
  './assets/products/curtain-motor.svg',
  './assets/products/bms-panel.svg',
  './assets/products/cctv-camera.svg',
  './assets/products/wifi-access-point.svg',
  './assets/products/motion-sensor.svg',
  './assets/products/dimmer-module.svg'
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
