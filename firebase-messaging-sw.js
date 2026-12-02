/* ISSL 출근 체크 — 푸시 알림 수신용 Service Worker (index.html과 같은 폴더에 두세요)
   알림을 직접 표시해요. 앱이나 관리자 페이지가 열려 있어도 알림이 떠요.
   (예전 Firebase SDK 방식은 화면이 열려 있으면 알림을 띄우지 않았고, iPhone은 표시 안 된 푸시가 쌓이면 구독을 끊어요) */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let p = {};
  try { p = event.data ? event.data.json() : {}; }
  catch (e) { p = { notification: { body: event.data ? event.data.text() : '' } }; }
  const n = p.notification || {}, d = p.data || {};
  const scope = self.registration.scope;
  const link = d.link || (p.fcmOptions && p.fcmOptions.link) || n.click_action || scope;
  const title = d.title || n.title || 'ISSL 출근부';
  const opt = {
    body: d.body || n.body || '',
    tag: d.tag || n.tag || 'issl-attendance',
    renotify: true,
    icon: n.icon || new URL('./icon-192.png', scope).href,     // 오른쪽 큰 아이콘
    badge: n.badge || new URL('./badge-72.png', scope).href,   // 상태 표시줄 작은 아이콘
    data: { link }
  };
  event.waitUntil(self.registration.showNotification(title, opt));   // 푸시마다 반드시 표시
});

/* 알림을 누르면 해당 화면 열기 (이미 열려 있으면 그 창으로) */
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const link = (event.notification.data && event.notification.data.link) || self.registration.scope;
  const path = link.split('#')[0];
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) {
      if (c.url.split('#')[0] === path && 'focus' in c) {
        return c.focus().then((w) => (link !== c.url && w && 'navigate' in w ? w.navigate(link).catch(() => w) : w));
      }
    }
    return clients.openWindow(link);
  }));
});
