import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// UYBOR Firebase konfiguratsiyasi
const firebaseConfig = {
  apiKey: "AIzaSyABBzUPg7cRUzvTOMcSZfpJRyQKouAf6yC",
  authDomain: "uybor-app.firebaseapp.com",
  projectId: "uybor-app",
  storageBucket: "uybor-app.firebasestorage.app",
  messagingSenderId: "31925212403",
  appId: "1:31925212403:web:2bf1afabcb3c8e8d301386",
  measurementId: "G-0P3KQ39SP5"
};

// Firebase ishga tushirish
const app = initializeApp(firebaseConfig);

// Xizmatlar
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
export const analytics = getAnalytics(app);

export default app;
