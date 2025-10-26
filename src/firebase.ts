// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: 'AIzaSyAV02EA4edLYyHzuPfUJQl-jdIcVC6T1Uo',
  authDomain: 'labwork-4mobile-team5.firebaseapp.com',
  projectId: 'labwork-4mobile-team5_ID',
  storageBucket: 'labwork-4mobile-team5.firebasestorage.app',
  messagingSenderId: '533570040998',
  appId: '1:533570040998:web:b6472efd2fb6940cf6b067ID'
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
