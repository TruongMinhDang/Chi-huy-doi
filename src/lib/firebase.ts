
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

// Ensure we don't try to initialize with empty values which causes the "invalid-api-key" error
const isConfigValid = !!firebaseConfig.apiKey && firebaseConfig.apiKey !== 'undefined';

const app = !isConfigValid 
  ? (getApps().length > 0 ? getApp() : initializeApp({ ...firebaseConfig, apiKey: "placeholder-key" })) // Fallback to avoid crash
  : (getApps().length === 0 ? initializeApp(firebaseConfig) : getApp());

const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
