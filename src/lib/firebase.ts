import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";
import { getAuth, Auth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

let app: FirebaseApp;
let db: Firestore;
let auth: Auth;

try {
  // Kiểm tra xem đã có API Key chưa trước khi khởi tạo
  if (firebaseConfig.apiKey && firebaseConfig.apiKey !== "undefined") {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    db = getFirestore(app);
    auth = getAuth(app);
  } else {
    // Nếu chưa có cấu hình, khởi tạo rỗng để tránh crash SSR
    console.warn("Firebase API Key is missing. Please connect to Firebase in the Studio interface.");
    app = null as any;
    db = null as any;
    auth = null as any;
  }
} catch (error) {
  console.error("Firebase initialization error:", error);
}

export { db, auth };
