/* 예전에 홈 화면에 추가한 앱이 저장해 둔 화면을 지우고 스스로 없어진다. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k)))).then(() => self.registration.unregister()));
});
