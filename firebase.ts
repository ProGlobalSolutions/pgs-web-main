import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
 apiKey: "AIzaSyDZFgm03I2ZcSXCMX05k2Le8ZztzXaURgI",
  authDomain: "pro-global-solutions-2026.firebaseapp.com",
  projectId: "pro-global-solutions-2026",
  storageBucket: "pro-global-solutions-2026.firebasestorage.app",
  messagingSenderId: "206335688752",
  appId: "1:206335688752:web:0bd65735c4bc9e7b06edf5",
  measurementId: "G-3W5295VV43"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
