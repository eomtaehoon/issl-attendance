/* ISSL 출근 체크 — 푸시 알림 수신용 Service Worker (index.html과 같은 폴더에 두세요) */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

/* ===== index.html의 FIREBASE_CONFIG와 같은 값을 붙여넣으세요 ===== */
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyB3GPAhGw7PyIe8tvzFtHtTBUGb7xG6x0k',
  authDomain: 'i-attendance-43ca3.firebaseapp.com',
  projectId: 'i-attendance-43ca3',
  messagingSenderId: '1006416266741',
  appId: '1:1006416266741:web:59514e923d4e3a06574cbc'
};
/* ================================================================ */

if (FIREBASE_CONFIG.apiKey) {
  firebase.initializeApp(FIREBASE_CONFIG);
  firebase.messaging();   // notification 메시지는 백그라운드에서 자동 표시됨
}

/* 알림을 누르면 출근 체크 화면 열기 (이미 열려 있으면 그 창으로) */
self.addEventListener('notificationclick', (event) => {
  if (event.notification.data && event.notification.data.FCM_MSG) return;   // FCM SDK가 표시한 알림은 SDK가 처리 (중복 열기 방지)
  event.notification.close();
  const url = new URL('./', self.registration.scope).href;
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if (c.url.startsWith(url) && 'focus' in c) return c.focus(); }
    return clients.openWindow(url);
  }));
});
