// ══════════════════════════════════════════
// Service Worker — SELF 대시보드
// 캐시 전략: Cache First (정적 자산) + Network First (API)
// ══════════════════════════════════════════

const CACHE_NAME = 'self-v1';

// 오프라인에서도 동작할 핵심 파일들
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon.svg',
  // Google Fonts는 네트워크 우선, 실패 시 캐시 사용
];

// ── Install: 핵심 파일 미리 캐싱
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

// ── Activate: 이전 버전 캐시 정리
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// ── Fetch: 요청 인터셉트
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // ① 외부 API (명언, Anthropic) → Network Only (캐시 안 함)
  if (
    url.hostname.includes('korean-advice-open-api') ||
    url.hostname.includes('anthropic.com')
  ) {
    return; // 기본 fetch 동작
  }

  // ② Google Fonts → Network First, fallback to cache
  if (url.hostname.includes('fonts.googleapis.com') || url.hostname.includes('fonts.gstatic.com')) {
    event.respondWith(
      fetch(event.request)
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // ③ 정적 자산 (HTML, CSS, JS, 이미지) → Cache First, fallback to network
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(res => {
        // 성공 응답이면 캐시에 저장
        if (res && res.status === 200 && event.request.method === 'GET') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
        }
        return res;
      });
    })
  );
});
