self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Giữ kết nối mạng trực tiếp cho dữ liệu báo cáo luôn mới nhất
  event.respondWith(fetch(event.request));
});
