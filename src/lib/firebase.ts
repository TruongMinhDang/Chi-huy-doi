import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Cấu hình Firebase đồng bộ hóa với Thánh chỉ
const firebaseConfig = {
  apiKey: "AIzaSyCASPwnEieEtq6oyGohQsPqllrz8Fi8_TQ",
  authDomain: "studio-8377614755-9d783.firebaseapp.com",
  projectId: "studio-8377614755-9d783",
  storageBucket: "studio-8377614755-9d783.firebasestorage.app",
  messagingSenderId: "13198366064",
  appId: "1:13198366064:web:54cf1f2053fd4f70d6abb5"
};

// Khởi tạo các thực thể
export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export { firebaseConfig };
export const isConfigValid = true;
