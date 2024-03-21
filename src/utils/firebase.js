import { initializeApp } from "firebase/app"
import { getMessaging } from "firebase/messaging"

const firebaseConfig = {
    apiKey: "AIzaSyAKydsDwxtlzcnEVlt2EWLA3jefZqqd2Nk",
    authDomain: "businessclass-cbb11.firebaseapp.com",
    projectId: "businessclass-cbb11",
    storageBucket: "businessclass-cbb11.appspot.com",
    messagingSenderId: "664171931229",
    appId: "1:664171931229:web:83c408fca99d942519cfb4",
    measurementId: "G-0PS7DB219E"
}

const app = initializeApp(firebaseConfig)
const messaging = getMessaging(app)

export { messaging }