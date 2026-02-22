// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBCiYX1mr77O6Hhi9zlawXmcqsnD7kr2wc",
  authDomain: "mayur-movies-gpt.firebaseapp.com",
  projectId: "mayur-movies-gpt",
  storageBucket: "mayur-movies-gpt.firebasestorage.app",
  messagingSenderId: "1004819555613",
  appId: "1:1004819555613:web:59d83ec583afd5cee9adf4",
  // measurementId: "G-6HVFT63BQR",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
