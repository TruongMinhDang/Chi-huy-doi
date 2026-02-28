import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Cấu hình Firebase "Thánh chỉ" của Bệ hạ
const firebaseConfig = {
  apiKey: "AIzaSyCASPwnEieEtq6oyGohQsPqllrz8Fi8_TQ",
  authDomain: "studio-8377614755-9d783.firebaseapp.com",
  projectId: "studio-8377614755-9d783",
  storageBucket: "studio-8377614755-9d783.firebasestorage.app",
  messagingSenderId: "13198366064",
  appId: "1:13198366064:web:54cf1f2053fd4f70d6abb5"
};

// Khởi tạo và xuất app cho Bệ hạ theo đúng Thánh chỉ
export const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);
export const auth = getAuth(app);
