// Replaces the old app's service worker on GitHub Pages. Phones that opened the preview
// would otherwise keep serving the old site offline instead of the "moved" page.
// It takes over at once, deletes every cache, removes itself and reloads open tabs.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
    await self.registration.unregister();
    const tabs = await self.clients.matchAll({ type: 'window' });
    tabs.forEach((tab) => tab.navigate(tab.url));
  })());
});
