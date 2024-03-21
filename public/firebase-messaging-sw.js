importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js');
importScripts('https://www.gstatic.com/firebasejs/8.10.1/firebase-messaging.js');

firebase.initializeApp({
    apiKey: "AIzaSyAKydsDwxtlzcnEVlt2EWLA3jefZqqd2Nk",
    authDomain: "businessclass-cbb11.firebaseapp.com",
    projectId: "businessclass-cbb11",
    storageBucket: "businessclass-cbb11.appspot.com",
    messagingSenderId: "664171931229",
    appId: "1:664171931229:web:83c408fca99d942519cfb4",
    measurementId: "G-0PS7DB219E"
})

const messaging = firebase.messaging()

messaging.onBackgroundMessage((payload) => {
    console.log("Background message received: ", payload)
    // Customize notification here
    const notificationTitle = payload?.notification?.title
    const notificationOptions = {
        body: payload?.notification?.body,
        icon: payload?.notification?.image
    };

    self.registration.showNotification(notificationTitle, notificationOptions);
})