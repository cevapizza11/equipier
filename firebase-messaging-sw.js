// Service worker des notifications push (FCM) — Espace équipier Moule & Smile
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBZ03rRzX8DL5Xgqn7U1p8PfiL83Zqtmvc",
  authDomain: "pointagemarmitebleue.firebaseapp.com",
  projectId: "pointagemarmitebleue",
  storageBucket: "pointagemarmitebleue.firebasestorage.app",
  messagingSenderId: "483578019330",
  appId: "1:483578019330:web:f15b69bfd7d652b773711b"
});

const messaging = firebase.messaging();

// Notification reçue quand l'appli est en arrière-plan / fermée
messaging.onBackgroundMessage((payload) => {
  const n = payload.notification || {};
  self.registration.showNotification(n.title || "Moule & Smile", {
    body: n.body || "",
    icon: "icon-equipier-180.png",
    badge: "icon-equipier-180.png",
    data: { url: "https://cevapizza11.github.io/equipier/" }
  });
});

// Clic sur la notification : ouvre l'appli
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "https://cevapizza11.github.io/equipier/";
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    for(const c of list){ if(c.url.indexOf("equipier") >= 0 && "focus" in c) return c.focus(); }
    if(clients.openWindow) return clients.openWindow(url);
  }));
});
