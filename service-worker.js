 2\. Service Worker (`service-worker.js`)

यह एक JavaScript फ़ाइल है जो बैकग्राउंड में चलती है, ब्राउज़र के मुख्य थ्रेड से अलग। यही वह हिस्सा है जो आपके ऐप को **ऑफ़लाइन काम करने** की सुविधा देता है और **पुश नोटिफिकेशन** भेजता है।

**यह क्या करता है:**

  * **कैशिंग (Caching):** यह आपके ऐप के महत्वपूर्ण हिस्से (HTML, CSS, JS, images) को डिवाइस पर सेव कर लेता है।
  * **ऑफ़लाइन सपोर्ट:** जब इंटरनेट नहीं होता, तो यह कैश की गई फाइलों को लोड करके ऐप को ऑफ़लाइन चलाता है।

**`service-worker.js` का उदाहरण:**

```javascript
const CACHE_NAME = 'quiz-app-cache-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/script.js',
    '/icons/icon-192x192.png'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
  
      });