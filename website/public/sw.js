// Retire the previous Athena PWA's cache-first navigation on existing devices.
// No fetch handler, storage deletion, or forced reload of open workspaces.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.clients.claim()
    await self.registration.unregister()
  })())
})
