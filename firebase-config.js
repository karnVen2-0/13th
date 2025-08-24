const firebaseConfig = {
  apiKey: "AIzaSyAvwC7n8Rap05Mqyjuks9VVtFx6wbx9t00",
  authDomain: "fire-now-cc2b6.firebaseapp.com",
  projectId: "fire-now-cc2b6",
  storageBucket: "fire-now-cc2b6.appspot.com",
  messagingSenderId: "174358495539",
  appId: "1:174358495539:web:98d054cf540042ba4e3e46",
  measurementId: "G-24E69GKXQR"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize services
const db = firebase.firestore();
const auth = firebase.auth();

// Make available globally (instead of exporting)
window.firebaseConfig = { db, auth };