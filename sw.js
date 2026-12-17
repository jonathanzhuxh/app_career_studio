'use strict';

importScripts('/shared/sw-core.js?v=1');

self.initShellServiceWorker({
  cacheName: 'career-studio-shell-v10',
  cachePrefix: 'career-studio-shell-',
  allowPrefixes: [new URL('./', self.location).pathname],
  shellUrls: [
    './',
    './manifest.webmanifest?v=3',
    './assets/favicon.ico?v=3',
    './assets/favicon.svg?v=3',
    './assets/favicon-32.png?v=3',
    './assets/favicon-16.png?v=3',
    './assets/icon-180.png?v=3',
    './assets/icon-192.png?v=3',
    './assets/icon-512.png?v=3',
  ],
});
