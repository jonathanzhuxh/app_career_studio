'use strict';

const CACHE_NAME = 'career-studio-shell-v7';
const APP_BASE = new URL('./', self.location).pathname;
const SHELL_URLS = [
  './',
  './manifest.webmanifest?v=3',
  './assets/favicon.ico?v=3',
  './assets/favicon.svg?v=3',
  './assets/favicon-32.png?v=3',
  './assets/favicon-16.png?v=3',
  './assets/icon-180.png?v=3',
  './assets/icon-192.png?v=3',
  './assets/icon-512.png?v=3',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL_URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith('career-studio-shell-') && k !== CACHE_NAME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response && response.ok && response.type === 'basic') {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy)).catch(() => {});
    }
    return response;
  } catch {
    const hit = await caches.match(request);
    if (hit) return hit;
    if (request.mode === 'navigate') {
      const shell = await caches.match('./');
      if (shell) return shell;
    }
    return Response.error();
  }
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(APP_BASE)) return;
  // Never cache /private/ auth endpoints, encrypted boxes, or key configs
  if (url.pathname.startsWith('/private/') || /(\.enc|-key)\.json$/i.test(url.pathname)) return;

  event.respondWith(networkFirst(request));
});
