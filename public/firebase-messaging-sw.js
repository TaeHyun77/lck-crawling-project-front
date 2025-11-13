self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  console.log("FCM Service Worker가 활성화 되었습니다.");
});

self.addEventListener("push", (event) => {
  console.log("알림을 받았습니다. :", event.data ? event.data.text() : "No data");

  if (!event.data) return;

  let payload;

  try {
    payload = event.data.json();
  } catch (e) {
    console.error("JSON 파싱 실패:", e);
    payload = { title: "알림", body: event.data.text() };
  }

  const notification = payload.notification || payload.data || payload;
  const title = notification.title || "알림";
  const body = notification.body || "새 메시지가 있습니다.";

  console.log("알림 :", title, body);

  const options = {
    body,
    icon: "/noti.jpg", 
    badge: "/noti.jpg",
  };

  try {
    event.waitUntil(
      self.registration.showNotification(title, options)
    );
  } catch (e) {
    console.error("직접 알림으로 대체합니다 :", e);

    new Notification(title, options);
  }
});