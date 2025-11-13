// 서비스 워커 파일
self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function () {
  console.log("fcm sw activate..");
});

self.addEventListener("push", function (e) {
  if (!e.data) return;
  const resultData = e.data.json().data;

  const notificationTitle = resultData.title;
  const notificationOptions = {
    body: resultData.body,
  };

  console.log("[ FCM 알림 ] 푸시 수신:", notificationTitle, notificationOptions);

  e.waitUntil(
    self.registration.showNotification(notificationTitle, notificationOptions)
  );
});
