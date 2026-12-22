importScripts("https://www.gstatic.com/firebasejs/11.1.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.1.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBtHs4g-tKVKs-pUnYXvGo2PCFWE5BY7mg",
  authDomain: "tasks-5a144.firebaseapp.com",
  projectId: "tasks-5a144",
  storageBucket: "tasks-5a144.firebasestorage.app",
  messagingSenderId: "240470566454",
  appId: "1:240470566454:web:5f1738f034fd214bdd1a97"
});

const messaging = firebase.messaging();
messaging.onBackgroundMessage(payload => {
  self.registration.showNotification(payload.notification?.title || "Team Task Update", {
    body: payload.notification?.body || "Check your shared task list."
  });
});