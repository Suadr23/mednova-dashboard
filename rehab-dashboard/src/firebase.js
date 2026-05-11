// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCKqzXqlzMldpZ_s7FfPEmrcVOKOAXJdko",
  authDomain: "vrdashboard-528ab.firebaseapp.com",
  projectId: "vrdashboard-528ab",
  storageBucket: "vrdashboard-528ab.firebasestorage.app",
  messagingSenderId: "675033767855",
  appId: "1:675033767855:web:22bf0ecd9264a7be71195a",
  measurementId: "G-TK6M70HQ7Q",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Realtime Database
export const db = getDatabase(app);

export default app;

