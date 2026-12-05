importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyBtE7xSCMKB5jgW3yXv7fwAEVvLDW4RLlw",
  authDomain: "mi-ruta-eb2c3.firebaseapp.com",
  projectId: "mi-ruta-eb2c3",
  storageBucket: "mi-ruta-eb2c3.firebasestorage.app",
  messagingSenderId: "252338478970",
  appId: "1:252338478970:web:4736b1046f80e4cdbdc0c3"
});
const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload)=>{
  self.registration.showNotification(payload.notification.title, {body: payload.notification.body, icon: 'icon-192.png'});
});
