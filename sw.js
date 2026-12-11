// 설치 조건용 최소 서비스 워커: 그냥 네트워크로 넘김 (저장·캐시 안 함)
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => e.respondWith(fetch(e.request)));
