self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Để trống để trình duyệt tự tải trực tiếp từ mạng, không can thiệp và không gây lỗi
});
