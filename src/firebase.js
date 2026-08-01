/**
 * Firebase Configuration & Service Initialization
 * Project: AnsoTech Web Application
 */

import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// -----------------------------------------------------------------------------
// 1. Firebase Application Credentials
// -----------------------------------------------------------------------------
const firebaseConfig = {
  apiKey: "AIzaSyDOyh0UpnNpxGQdMesOEbUwZU5sNKl_0q8",
  authDomain: "nexora-1984e.firebaseapp.com",
  projectId: "nexora-1984e",
  storageBucket: "nexora-1984e.firebasestorage.app",
  messagingSenderId: "850476529916",
  appId: "1:850476529916:web:c988e0c3ddb459431cff79",
  measurementId: "G-Y4D1W8842Z"
};

// -----------------------------------------------------------------------------
// 2. Initialize Core Firebase App Instance
// -----------------------------------------------------------------------------
const app = initializeApp(firebaseConfig);

// -----------------------------------------------------------------------------
// 3. Initialize Analytics Safely (Client-side / SSR Guard)
// Safely checks if execution is running in the browser and if Analytics is supported.
// -----------------------------------------------------------------------------
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      getAnalytics(app);
    }
  }).catch((err) => {
    console.warn("Firebase Analytics initialization warning: ", err);
  });
}

// -----------------------------------------------------------------------------
// 4. Initialize Database & Authentication Services
// -----------------------------------------------------------------------------

/** Firestore Database instance for direct contact messages & comment moderation */
export const db = getFirestore(app);

/** Firebase Authentication instance for Admin login and security controls */
export const auth = getAuth(app);

// Export primary Firebase app instance as default
export default app;