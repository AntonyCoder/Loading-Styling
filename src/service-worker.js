self.addEventListener('install', (event) => {
    const cacheKey = 'MyFirstCache';

    event.waitUntil(caches.open(cacheKey).then(cache => {
        cache.addAll([
            '/index.html',
            '/main.css',
            '/main.js'
        ])
    }))
})