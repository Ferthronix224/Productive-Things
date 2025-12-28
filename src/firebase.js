import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCCM6gtb3W4_U8djvZhj68BYY7PPBHejF4",
  authDomain: "productive-things.firebaseapp.com",
  projectId: "productive-things",
  storageBucket: "productive-things.firebasestorage.app",
  messagingSenderId: "750566409354",
  appId: "1:750566409354:web:ec59575067e888ee495973"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
