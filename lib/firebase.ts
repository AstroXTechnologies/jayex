// lib/firebase.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCQhvwECDM9ARRki6zA7VmQWpU7OpsWspU",
  authDomain: "jayex-5f03d.firebaseapp.com",
  projectId: "jayex-5f03d",
  storageBucket: "jayex-5f03d.firebasestorage.app",
  messagingSenderId: "399545360604",
  appId: "1:399545360604:web:ef31a54df3dc665de31419"
};

// Initialize Firebase (Singleton pattern)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };