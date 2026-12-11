const CACHE_NAME = 'shikoku88-cache-v6';

// 初回インストール時に事前キャッシュする主要ファイル
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.json',

  // メインページ群
  './pages/henro.html',
  './pages/history.html',
  './pages/manner.html',
  './pages/travel.html',
  './pages/food.html',
  './pages/review.html',

  // CSSファイル群
  './css/common.css',
  './css/style.css',
  './css/henro.css',
  './css/history.css',
  './css/manner.css',
  './css/travel.css',
  './css/food.css',
  './css/review.css',
  './css/temple-detail.css',

  // JSファイル群
  './js/script.js',
  './js/henro.js',
  './js/travel.js',
  './js/food.js',
  './js/review.js',
  './js/temple-weather.js',
  "./js/pilgrimage-db.js",

  // アイコン・共通画像
  './images/favicon.png',
  './images/180-icon.png',
  './images/192-icon.png',
  './images/512-icon.png'
];

// 1. インストール処理：主要アセットをキャッシュ
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        return cache.addAll(PRECACHE_ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

// 2. アクティベート処理：古いバージョンのキャッシュを削除
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

// 3. フェッチ処理：ネットワーク優先（オンライン時は最新を取得＆キャッシュ更新、オフライン時はキャッシュを返す）
self.addEventListener('fetch', (event) => {
  const request = event.request;

  // GETリクエスト以外は対象外
  if (request.method !== 'GET') return;

  // 外部API（天気情報など）やGoogle Fonts以外の外部オリジンはキャッシュせずそのまま通信
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    fetch(request)
      .then((networkResponse) => {
        // 正常なレスポンスであればキャッシュに保存・更新（88ヶ所の詳細ページもここで自動保存される）
        if (networkResponse && networkResponse.status === 200) {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        // オフライン時（圏外など）はキャッシュから返す
        return caches.match(request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          // ページ遷移（HTML）でキャッシュも見つからない場合はトップページをフォールバック表示
          if (request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
      })
  );
});
