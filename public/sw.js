// オフライン動作用の Service Worker。
// ナビゲーションは network-first（更新を取りこぼさない）、
// ハッシュ付きアセットは cache-first（一度取れば以後オフラインで動く）。
const VERSION = 'v1'
const CACHE = `toeic-app-${VERSION}`
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png']

// 単一オリジンのアプリなので Vary は無視してよい。
// dev/preview サーバーが返す `Vary: Origin` でキャッシュを取り逃さないため。
const MATCH = { ignoreVary: true }

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

// ページ側から、いま読み込んでいるハッシュ付きアセットのURLを受け取って先にキャッシュする。
// 初回訪問では SW がページを制御する前にアセットが読み込まれてしまうため。
self.addEventListener('message', (e) => {
  if (e.data?.type !== 'cache-assets' || !Array.isArray(e.data.urls)) return
  e.waitUntil(
    caches.open(CACHE).then((c) =>
      Promise.all(
        e.data.urls.map((u) =>
          c.match(u, MATCH).then((hit) => (hit ? null : c.add(u).catch(() => null))),
        ),
      ),
    ),
  )
})

self.addEventListener('fetch', (e) => {
  const { request } = e
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    e.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone()
          caches.open(CACHE).then((c) => c.put(request, copy))
          return res
        })
        .catch(() =>
          caches
            .match(request, MATCH)
            .then((r) => r || caches.match('./index.html', MATCH)),
        ),
    )
    return
  }

  e.respondWith(
    caches.match(request, MATCH).then(
      (cached) =>
        cached ||
        fetch(request).then((res) => {
          if (res.ok && res.type === 'basic') {
            const copy = res.clone()
            caches.open(CACHE).then((c) => c.put(request, copy))
          }
          return res
        }),
    ),
  )
})
