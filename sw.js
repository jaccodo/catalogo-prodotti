// La vecchia app Catalogo prodotti è stata chiusa: ora è una sezione del gestionale Cactus Cafe.
// Questo service worker cancella la sua cache (solo quelle che iniziano con "catalogo-"), si disinstalla e porta al gestionale.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('catalogo-')) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate('/gestionale-bar/');
})()));
