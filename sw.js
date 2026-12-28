/* Megamind Educare service worker — Master V2.0 (local, not deployed)
   কৌশল: app shell cache-first; books-index ও অধ্যায়ের .md network-first,
   সফল হলে cache-এ রাখা হয় যাতে একবার খোলা অধ্যায় offline-এও পড়া যায়।
   Version বদলালে পুরনো cache মুছে যায়। */
var CACHE = "megamind-formula-mcq-2026-12-28i";
var SHELL = ["./", "./index.html", "./manifest.webmanifest", "./assets/megamind-logo.png"];
self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return; /* বাইরের (font/YouTube) cache নয় */
  var isData = /(books-index|formula-[a-z]+|reactions-chemistry)\.json$/.test(url.pathname) || /\.md$/.test(url.pathname) || req.mode === "navigate" || /index\.html$/.test(url.pathname) || url.pathname.endsWith("/");
  if (isData) {
    /* network-first: নতুন data আগে, offline হলে cache */
    e.respondWith(
      fetch(req).then(function (res) {
        if (res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return caches.match(req); })
    );
    return;
  }
  /* shell ও assets: cache-first, পেছনে update */
  e.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
