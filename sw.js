/* Çevrimdışı kullanım.
   Sayfa, stil ve dersler: önce internet (en yeni sürüm), internet yoksa ya da çok yavaşsa kayıtlı kopya.
   Ses de böyle: eski ses paketinde yeni derslerin kaydı yoktur, o zaman tarayıcının sesi duyulur.
   Yazı tipi ve simgeler: önce kayıtlı kopya; yenisi varsa arkadan indirilir ve bir sonraki açılışta kullanılır.
   Yeni sürüm yayınlarken burada bir şey değiştirmek gerekmez. Yeni bir dosya eklenirse aşağıdaki listelere yaz. */
const CACHE = "almanca";
const CORE = ["./", "index.html", "style.css", "app.js", "pictures.js", "course.js", "lessons-a0.js", "lessons-a1.js", "lessons-a2.js", "lessons-b1.js", "manifest.webmanifest"];
const HEAVY = ["font-tr.woff2", "font-tr-ext.woff2", "font-de.woff2", "font-de-ext.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "audio-a0.js", "audio-a1.js", "audio-a2.js", "audio-b1.js"];
const WAIT = 3000; // ms: bu kadar bekledikten sonra kayıtlı kopya gösterilir

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(async (c) => {
    await c.addAll(CORE.map((f) => new Request(f, { cache: "no-cache" })));
    for (const f of HEAVY) await c.add(f).catch(() => {}); // biri inmezse diğerleri yine de kaydedilir
  }));
});
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  const key = url.origin + url.pathname, heavy = HEAVY.some((f) => key.endsWith("/" + f) && !f.startsWith("audio-"));
  const fresh = fetch(key, { cache: "no-cache" }).then((r) => {
    if (!r.ok) return r;
    const copy = r.clone();
    return caches.open(CACHE).then((c) => c.put(key, copy)).then(() => r, () => r);
  });
  e.waitUntil(fresh.catch(() => {})); // kayıtlı kopya gösterilse bile yenisi arkadan kaydedilir
  e.respondWith((async () => {
    const saved = await caches.match(key);
    if (heavy && saved) { fresh.catch(() => {}); return saved; }
    if (!saved) return fresh;
    return Promise.race([fresh.then((r) => (r.ok ? r : saved)).catch(() => saved), new Promise((ok) => setTimeout(() => ok(saved.clone()), WAIT))]);
  })());
});
