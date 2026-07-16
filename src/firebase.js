import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"; // 1. Import Auth

const firebaseConfig = {
  apiKey: "AIzaSyDOyh0UpnNpxGQdMesOEbUwZU5sNKl_0q8",
  authDomain: "nexora-1984e.firebaseapp.com",
  projectId: "nexora-1984e",
  storageBucket: "nexora-1984e.firebasestorage.app",
  messagingSenderId: "850476529916",
  appId: "1:850476529916:web:c988e0c3ddb459431cff79",
  measurementId: "G-Y4D1W8842Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

if (typeof window !== "undefined") {
  getAnalytics(app);
}

// Initialize and export services
export const db = getFirestore(app);
export const auth = getAuth(app); // 2. Initialize Auth
export default app;