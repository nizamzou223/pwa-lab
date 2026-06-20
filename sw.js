/* PWA Lab — Service Worker
 * Strategi:
 *  - install: precache aset inti (app shell) agar bisa dibuka offline
 *  - fetch: cache-first untuk aset yang sudah disimpan, fallback ke jaringan,
 *           dan fallback ke halaman utama jika navigasi gagal saat offline
 *  - activate: hapus cache versi lama
 */

const CACHE_NAME = "pwa-lab-v1";

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192x192.png",
  "./icons/icon-512x512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-64.png"
];

// Pasang: simpan app shell ke cache
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

// Aktif: bersihkan cache lama
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Ambil: cache-first dengan fallback jaringan, lalu fallback offline
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;

      return fetch(request)
        .then((response) => {
          // simpan salinan respons same-origin yang valid
          const copy = response.clone();
          if (response.ok && request.url.startsWith(self.location.origin)) {
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => {
          // saat offline & request adalah navigasi halaman → tampilkan app shell
          if (request.mode === "navigate") {
            return caches.match("./index.html");
          }
        });
    })
  );
});
