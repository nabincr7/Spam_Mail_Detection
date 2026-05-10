// src/firebase/setup.js

import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration object
const firebaseConfig = {
  apiKey: "AIzaSyDIwXaxoWMnXhdDSkHMHN5lX56G_VzfNpA",
  authDomain: "spam-mail-detection-32728.firebaseapp.com",
  projectId: "spam-mail-detection-32728",
  storageBucket: "spam-mail-detection-32728.appspot.com",
  messagingSenderId: "330017420389",
  appId: "1:330017420389:web:9c6ac6bd3b47c63608c28c",
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Exporting Firebase services
export const auth = getAuth(app); // Firebase Authentication
export const googleProvider = new GoogleAuthProvider(); // Google Sign-In Provider
export const database = getFirestore(app); // Firestore Database
