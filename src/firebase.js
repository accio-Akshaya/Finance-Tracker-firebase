// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCFTsD6GcMO5EkduKMsF9arEQgimIyFz3s",
  authDomain: "financely-575c7.firebaseapp.com",
  projectId: "financely-575c7",
  storageBucket: "financely-575c7.firebasestorage.app",
  messagingSenderId: "736240041482",
  appId: "1:736240041482:web:c65d3ab109e718164229f3",
  measurementId: "G-08445308CL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export { db, auth, provider, doc, setDoc };