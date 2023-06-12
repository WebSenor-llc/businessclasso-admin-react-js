// import firebase from 'firebase/app';
import firebase from 'firebase';
// import 'firebase/analytics';
// import 'firebase/firebase-messaging';
// const settings = { timestampsInSnapshots: true };

var config = {
	apiKey: 'AIzaSyDWPm2QGIa_4PeKu-AQQ73erK-iXe3R-98',
	authDomain: 'xyz-2f057.firebaseapp.com',
	projectId: 'xyz-2f057',
	storageBucket: 'xyz-2f057.appspot.com',
	messagingSenderId: '2353903350',
	databaseURL: 'https://xyz-2f057-default-rtdb.asia-southeast1.firebasedatabase.app/',
	appId: '1:2353903350:web:1801c82b1986d9dc981ed7',
	measurementId: 'G-55VGVGMJ5N'
};
firebase.initializeApp(config);

// firebase.firestore().settings(settings);

export default firebase;
