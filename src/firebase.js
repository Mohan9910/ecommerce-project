// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyApqa3zYsI1DlHQ3PeBPKHQ_6y4JhX46jE",
  authDomain: "ecommers-react-2b47b.firebaseapp.com",
  projectId: "ecommers-react-2b47b",
  storageBucket: "ecommers-react-2b47b.appspot.com", // ✅ FIXED
  messagingSenderId: "677589164418",
  appId: "1:677589164418:web:4fd2e9888876b1afacaf9b",
  measurementId: "G-0WSFZHB15N",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
