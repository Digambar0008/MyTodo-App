// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // ✅ Add this
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBY-tbuBhdyrY9_UZAtJJnrHVBnM_Sde3E",
    authDomain: "todo-20104.firebaseapp.com",
    projectId: "todo-20104",
    storageBucket: "todo-20104.appspot.com",
    messagingSenderId: "1065127389498",
    appId: "1:1065127389498:web:d0cee84730021031728803",
    measurementId: "G-SM4FHXCERV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firestore
const db = getFirestore(app); // ✅ db is now properly defined

// Export Firestore
export { db };
