import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";
import { getAuth, Auth } from "firebase/auth";
import { getStorage, FirebaseStorage } from "firebase/storage";

// Cấu hình Firebase chính thức - "Thánh chỉ" của Bệ hạ
const firebaseConfig = {
  apiKey: "AIzaSyCASPwnEieEtq6oyGohQsPqllrz8Fi8_TQ",
  authDomain: "studio-8377614755-9d783.firebaseapp.com",
  projectId: "studio-8377614755-9d783",
  storageBucket: "studio-8377614755-9d783.firebasestorage.app",
  messagingSenderId: "13198366064",
  appId: "1:13198366064:web:54cf1f2053fd4f70d6abb5"
};

// Khởi tạo thực thể Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

// Xuất các thực thể để sử dụng trong toàn bộ ứng dụng
export { app, db, auth, storage, firebaseConfig };
export const isConfigValid = true;
