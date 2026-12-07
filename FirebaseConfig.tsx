// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
//@ts-ignore - getReactNativePersistence is available in react-native bundle
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { storage } from "./src/shared/utils/storage";

const MMKVAdapter = {
  getItem: (key: string): Promise<string | null> => {
    const value = storage.getString(key);
    return Promise.resolve(value ?? null);
  },
  setItem: (key: string, value: string): Promise<void> => {
    storage.set(key, value);
    return Promise.resolve();
  },
  removeItem: (key: string): Promise<void> => {
    storage.delete(key);
    return Promise.resolve();
  },
};

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBOyH3eEGe87rCelK-qolmvrKgbPIvWXOk",
  authDomain: "e-commerce-50506.firebaseapp.com",
  databaseURL: "https://e-commerce-50506-default-rtdb.firebaseio.com",
  projectId: "e-commerce-50506",
  storageBucket: "e-commerce-50506.firebasestorage.app",
  messagingSenderId: "583962377812",
  appId: "1:583962377812:web:d70c2a5ffd385ac6fa37c1",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(MMKVAdapter),
});
export const db = getFirestore(app);
