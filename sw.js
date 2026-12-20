/* Service Worker – Lern-App Spedition (RFS). Bei jeder neuen Version VERSION ändern. */
const VERSION = '2026-12-19-5';
const CACHE = 'rfs-lernapp-' + VERSION;
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./favicon.png", "./logo-rfs-spedition.jpg", "./glossar/de.json", "./spiele/1-01-1.html", "./spiele/1-02-1.html", "./spiele/1-04-1.html", "./spiele/1-05-1.html", "./spiele/1-06-1.html", "./spiele/1-07-1.html", "./spiele/1-08-1.html", "./spiele/1-09-1.html", "./spiele/1-10-1.html", "./spiele/1-11-1.html", "./spiele/1-12-1.html", "./spiele/1-13-1.html", "./spiele/1-14-1.html", "./spiele/1-15-1.html", "./spiele/1-15-2.html", "./spiele/1-16-1.html", "./spiele/1-16-2.html", "./spiele/1-17-1.html", "./spiele/2-18-1.html", "./spiele/2-19-1.html", "./spiele/2-19-2.html", "./spiele/2-19-3.html", "./spiele/2-19-4.html", "./spiele/2-19-5.html", "./spiele/2-19-6.html", "./spiele/2-19-7.html", "./spiele/2-20-1.html", "./spiele/2-20-2.html", "./spiele/2-20-3.html", "./spiele/2-20-4.html", "./spiele/2-21-1.html", "./spiele/2-21-2.html", "./spiele/2-21-3.html", "./spiele/2-21-4.html", "./spiele/2-21-5.html", "./spiele/2-22-1.html", "./spiele/2-22-2.html", "./spiele/2-22-3.html", "./spiele/2-22-4.html", "./spiele/3-23-1.html", "./spiele/3-23-2.html", "./spiele/3-23-3.html", "./spiele/3-23-4.html", "./spiele/3-23-5.html", "./spiele/3-23-6.html", "./spiele/3-23-7.html", "./spiele/3-23-8.html", "./spiele/3-23-9.html", "./spiele/1-24-1.html", "./spiele/1-24-2.html", "./spiele/1-24-3.html", "./spiele/1-24-4.html", "./spiele/1-24-5.html", "./spiele/1-24-6.html", "./spiele/1-24-7.html", "./spiele/1-24-8.html", "./spiele/2-25-1.html", "./spiele/2-25-2.html", "./spiele/2-26-1.html", "./spiele/2-26-2.html", "./werkzeuge/lademeter.html", "./werkzeuge/disposition.html", "./werkzeuge/lenkzeiten.html", "./werkzeuge/quiz-sammelgut.html", "./werkzeuge/haftung.html", "./werkzeuge/incoterms.html", "./werkzeuge/luftfracht.html", "./werkzeuge/seefracht.html", "./werkzeuge/escape-room.html"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('rfs-lernapp-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  if (u.pathname.endsWith('/feedback.json')) return;                            /* Rückmeldeweg immer frisch aus dem Netz */   /* KI-Anfragen gehen direkt ins Netz */
  if (e.request.mode === 'navigate') {                                          /* Seiten (App und Spiele): erst Netz, sonst Offline-Kopie */
    const key = u.pathname.endsWith('/') ? './index.html' : e.request;
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(key, c)); } return r; })
      .catch(() => caches.match(key, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return res; })));
});
