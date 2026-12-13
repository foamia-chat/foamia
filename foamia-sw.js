'use strict';
/* v9.0.0.1: 通知クリック処理 + ページ移動時のオフライン表示 (ナビゲーションのみ。API・アプリ本体はキャッシュしない) */
const OFFLINE_CACHE = 'foamia-offline-v1';
const OFFLINE_URL = '/offline.html';

self.addEventListener('install', function(event) {
  event.waitUntil(caches.open(OFFLINE_CACHE).then(function(cache) { return cache.add(OFFLINE_URL); }).catch(function() {}));
});

self.addEventListener('activate', function(event) {
  event.waitUntil(caches.keys().then(function(keys) {
    return Promise.all(keys.filter(function(k) { return k.indexOf('foamia-offline-') === 0 && k !== OFFLINE_CACHE; }).map(function(k) { return caches.delete(k); }));
  }).catch(function() {}));
});

self.addEventListener('fetch', function(event) {
  const req = event.request;
  if (req.mode !== 'navigate' || req.method !== 'GET') return;
  event.respondWith(fetch(req).catch(function() {
    return caches.match(OFFLINE_URL).then(function(res) { return res || Response.error(); });
  }));
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  const target = new URL((event.notification.data && event.notification.data.url) || '/', self.location.origin).href;
  event.waitUntil((async function() {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of windows) {
      if (client.url.startsWith(self.location.origin) && 'focus' in client) {
        await client.focus();
        try { client.postMessage({ type: 'foamia-open-chat', url: target }); } catch (_) {}
        return;
      }
    }
    if (self.clients.openWindow) await self.clients.openWindow(target);
  })());
});
