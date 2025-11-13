// 📄 src/FcmSetting.js
import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyBpdlq-DbySQZcB6SQevQRaphU_88KYICQ",
  authDomain: "lck-crawling-project.firebaseapp.com",
  projectId: "lck-crawling-project",
  storageBucket: "lck-crawling-project.firebasestorage.app",
  messagingSenderId: "14875322191",
  appId: "1:14875322191:web:4369541a2118987c27c73a",
  measurementId: "G-11ML6V2RWF"
};

// Firebase 초기화
const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

// 서비스 워커 등록
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("/firebase-messaging-sw.js")
    .then((registration) => {
      console.log("Service Worker 등록 완료:", registration);
    })
    .catch((err) => console.error("Service Worker 등록 실패:", err));
}

export { app, messaging };