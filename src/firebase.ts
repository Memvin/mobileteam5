// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // ✅ Firestore import

// 🔥 Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAV02EA4edLYyHzuPfUJQl-jdIcVC6T1Uo",
  authDomain: "labwork-4mobile-team5.firebaseapp.com",
  projectId: "labwork-4mobile-team5", // ✅ no _ID
  storageBucket: "labwork-4mobile-team5.appspot.com", // ✅ correct domain
  messagingSenderId: "533570040998",
  appId: "1:533570040998:web:b6472efd2fb6940cf6b067",
};

// 🚀 Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔐 Authentication
export const auth = getAuth(app);

// 🗄️ Firestore
export const db = getFirestore(app);
