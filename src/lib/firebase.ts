
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";
import { getAuth, Auth } from "firebase/auth";
import { getStorage, FirebaseStorage } from "firebase/storage";

// Cấu hình Firebase chính thức từ người dùng
const firebaseConfig = {
  apiKey: "AIzaSyCASPwnEieEtq6oyGohQsPqllrz8Fi8_TQ",
  authDomain: "studio-8377614755-9d783.firebaseapp.com",
  projectId: "studio-8377614755-9d783",
  storageBucket: "studio-8377614755-9d783.firebasestorage.app",
  messagingSenderId: "13198366064",
  appId: "1:13198366064:web:54cf1f2053fd4f70d6abb5"
};

let app: FirebaseApp;
let db: Firestore;
let auth: Auth;
let storage: FirebaseStorage;

// Kiểm tra và khởi tạo Firebase
try {
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
  db = getFirestore(app);
  auth = getAuth(app);
  storage = getStorage(app);
} catch (error) {
  console.error("Lỗi khởi tạo Firebase:", error);
}

export { db, auth, storage, firebaseConfig };
export const isConfigValid = true; // Đã có config thật
