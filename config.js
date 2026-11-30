/* ===== ISSL 출근 체크 설정 — 이 파일 하나만 고치면 돼요 =====
   index.html, admin.html, firebase-messaging-sw.js가 모두 이 값을 씁니다.
   앞으로 다른 파일을 업데이트할 때는 받은 파일을 그대로 올리고, 이 파일은 건드리지 마세요. */
var ISSL_CONFIG = {
  /* Apps Script 웹앱 URL (.../exec) */
  API_URL: 'https://script.google.com/macros/s/AKfycbxN0tqmXPsHsPuCXG9JrUFEmof-K3O3tPx6bekCCItgJWaLAPopCsNjADhXqctFy5up/exec',

  /* Firebase 웹 앱 설정 (Firebase 콘솔 → 프로젝트 설정 → 일반 → 내 앱) */
  FIREBASE: {
    apiKey: 'AIzaSyB3GPAhGw7PyIe8tvzFtHtTBUGb7xG6x0k',
    authDomain: 'i-attendance-43ca3.firebaseapp.com',
    projectId: 'i-attendance-43ca3',
    messagingSenderId: '1006416266741',
    appId: '1:1006416266741:web:59514e923d4e3a06574cbc'
  },

  /* 웹 푸시 인증서 키 쌍 (프로젝트 설정 → 클라우드 메시징 → 웹 푸시 인증서) */
  VAPID_KEY: 'BHuYNlKHpQMHbHMW-TUeqAEyLP4kKFemc1QVEHQbxC6PWdcRaeWu64NoYmTTB8kFXhKsdMuuOAQl_SOXZgaHUi8'
};
