'use strict';
/* v9.2.0.0: FoamSpark / Foamia Chat PWA対応。
   - 通知クリック処理は従来どおり
   - /ai・/c : ネットワーク優先 + 直近のシェルを保存(オフライン/低速時に起動可能)
   - 静的アセット : stale-while-revalidate
   - API・認証・管理・クロスオリジン・非GETは一切キャッシュしない */
const OFFLINE_CACHE = 'foamia-offline-v1';
const SHELL_CACHE = 'foamspark-shell-v1';
/* 9.1.9.173: preloadResponse を必ず待つよう修正（SW更新を確実に反映させるため版を記す） */
const SW_REV = '9.1.9.204';
const ASSET_CACHE = 'foamspark-assets-v1';
const OFFLINE_URL = '/offline.html';
const SHELL_KEYS = ['/ai', '/c'];
const PRECACHE = [OFFLINE_URL, '/foamspark-192.png', '/foamspark-512.png', '/foamspark-maskable-512.png', '/icon-192.png', '/logo-512.png', '/foamia-chat-maskable-512.png'];
const NEVER = /^\/(accounts|admin|__|api|forms|app\/(?:accounts|foamia-backend|emergency|login-popup|account-connect(?:-callback)?|account-handoff|manifest\.json))/;
const KEEP = [OFFLINE_CACHE, SHELL_CACHE, ASSET_CACHE];

self.addEventListener('install', function(event) {
  event.waitUntil(caches.open(OFFLINE_CACHE).then(function(cache) {
    return Promise.all(PRECACHE.map(function(u) { return cache.add(u).catch(function() {}); }));
  }).then(function() { return self.skipWaiting(); }).catch(function() {}));
});

self.addEventListener('activate', function(event) {
  event.waitUntil((async function() {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter(function(k) {
        return (k.indexOf('foamia-offline-') === 0 || k.indexOf('foamspark-') === 0) && KEEP.indexOf(k) < 0;
      }).map(function(k) { return caches.delete(k); }));
    } catch (_) {}
    /* 9.1.9.138: Navigation PreloadでSW起動と並行してシェル取得を始める */
    try { if (self.registration.navigationPreload) await self.registration.navigationPreload.enable(); } catch (_) {}
    await self.clients.claim();
  })());
});

self.addEventListener('message', function(event) {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

function offlineResponse() {
  return caches.match(OFFLINE_URL).then(function(res) { return res || Response.error(); });
}

function shellKey(p) { if (p === '/ai' || p.indexOf('/ai/') === 0) return '/ai'; if (p === '/c' || p.indexOf('/c/') === 0) return '/c'; return ''; }

/* 9.1.9.173: Navigation Preload を有効にしている間は、すべてのナビゲーションで
   event.preloadResponse を同期的に waitUntil へ渡して決着まで待つ。
   以前は /ai・/c 以外のページ（respondWith(fetch)）や NEVER のパス（素通し）で
   preloadResponse を使わず、さらにシェルでも await の後で触っていたため、
   "navigation preload request was cancelled before 'preloadResponse' settled" の警告が出ていた。
   素通しせず preload の応答を使うので、二重リクエストもなくなる。 */
function takePreload(event) {
  let p = null;
  try { p = event.preloadResponse; } catch (_) { p = null; }
  const settled = Promise.resolve(p).then(function(res) { return res || null; }, function() { return null; });
  try { event.waitUntil(settled); } catch (_) {}
  return settled;
}

function networkNavigate(event, preload) {
  return preload.then(function(pre) { return pre || fetch(event.request); });
}

async function shellNavigate(event, key, preload) {
  const req = event.request;
  const net = preload.then(function(pre) {
    return pre || fetch(req);
  }).then(function(res) {
    if (res && res.ok && !res.redirected && res.type === 'basic') {
      const copy = res.clone();
      caches.open(SHELL_CACHE).then(function(cache) { return cache.put(key, copy); }).catch(function() {});
    }
    return res;
  });
  /* 9.1.9.25: 遅いときに古いシェルを先に返すと、新しい manifest/app.js と
     組み合わさって最初の読み込みだけエラーになり再リロードで治る状態に
     なっていた。オンライン時はネットワークの新しいシェルを待ち、
     キャッシュは通信失敗（オフライン）時だけ使う。 */
  try {
    return await net;
  } catch (_) {
    const cached = await caches.match(key, { cacheName: SHELL_CACHE }).catch(function() { return null; });
    return cached || offlineResponse();
  }
}

async function staleWhileRevalidate(event) {
  const cache = await caches.open(ASSET_CACHE);
  const hit = await cache.match(event.request);
  const net = fetch(event.request).then(function(res) {
    if (res.ok && res.type === 'basic') cache.put(event.request, res.clone()).catch(function() {});
    return res;
  });
  event.waitUntil(net.catch(function() {}));
  return hit || net;
}

self.addEventListener('fetch', function(event) {
  const req = event.request;
  if (req.mode === 'navigate') {
    /* preloadResponse は同期的に受け取り、必ず決着まで待つ */
    const preload = takePreload(event);
    if (req.method !== 'GET') return; /* フォーム送信など：preload は使われない（undefined で決着）ので素通し */
    const url = new URL(req.url);
    if (url.origin !== self.location.origin || NEVER.test(url.pathname)) {
      /* 管理・認証などはキャッシュもオフライン置き換えもしない。preload の応答をそのまま返して二重取得を避ける */
      event.respondWith(networkNavigate(event, preload));
      return;
    }
    const key = shellKey(url.pathname);
    if (key) { event.respondWith(shellNavigate(event, key, preload)); return; }
    event.respondWith(networkNavigate(event, preload).catch(offlineResponse));
    return;
  }
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || NEVER.test(url.pathname)) return;
  const d = req.destination;
  if (url.pathname.indexOf('/assets/') === 0 || d === 'image' || d === 'font' || d === 'style') {
    event.respondWith(staleWhileRevalidate(event));
  }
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
