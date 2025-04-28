// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDVjJtqyBZK0-G46sXt9jnDzalipsyWVUk",
    authDomain: "silverbank-auth.firebaseapp.com",
    projectId: "silverbank-auth",
    storageBucket: "silverbank-auth.firebasestorage.app",
    messagingSenderId: "208514141009",
    appId: "1:208514141009:web:97b63c39e5d0fa82fc2170"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);
export const db = getFirestore(app);
