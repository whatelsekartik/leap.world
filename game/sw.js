const CACHE_NAME = 'assets-bad-city-v1'
const ASSET_HOSTS = [
  'assets.bad.city',
  'cdnjs.cloudflare.com',
]
function isCacheableUrl(url) {
  try {
    return ASSET_HOSTS.includes(new URL(url).hostname)
  } catch (e) {
    return false
  }
}

self.addEventListener('install', (event) => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.map(key => key !== CACHE_NAME ? caches.delete(key) : null))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  if (!isCacheableUrl(request.url)) return
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME)
    const cached = await cache.match(request)
    if (cached) return cached
    const response = await fetch(request)
    if (response && (response.status === 200 || response.type === 'opaque')) {
      cache.put(request, response.clone())
    }
    return response
  })())
})
