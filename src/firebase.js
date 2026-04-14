// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// ─────────────────────────────────────────────────────────────────────────────
// Firebase credentials are loaded from the .env file (never hardcode secrets).
// Get your config from:
//   https://console.firebase.google.com → Project Settings → Your Apps → Config
// ─────────────────────────────────────────────────────────────────────────────
const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId:  import.meta.env.VITE_FIREBASE_MEASUREMENT_ID, // uncomment if Analytics is enabled
};

// Check that ALL required keys are present, not just projectId.
const REQUIRED_KEYS = ["apiKey", "authDomain", "projectId", "appId"];
const isFirebaseConfigured = REQUIRED_KEYS.every(
  (key) => typeof firebaseConfig[key] === "string" && firebaseConfig[key].trim() !== ""
);

if (!isFirebaseConfigured) {
  console.warn(
    "[Firebase] Missing required environment variables.\n" +
    "Add your credentials to the .env file to enable Firebase features.\n" +
    "Required: VITE_FIREBASE_API_KEY, VITE_FIREBASE_AUTH_DOMAIN, VITE_FIREBASE_PROJECT_ID, VITE_FIREBASE_APP_ID"
  );
}

let app, auth, db, loginWithGoogle, logout;

if (isFirebaseConfigured) {
  app = initializeApp(firebaseConfig);

  // Auth
  auth = getAuth(app);
  const provider = new GoogleAuthProvider();
  loginWithGoogle = () => signInWithPopup(auth, provider);
  logout         = () => signOut(auth);

  // Firestore
  db = getFirestore(app);
} else {
  // Harmless stubs — prevents import errors when Firebase is not configured
  auth           = null;
  db             = null;
  loginWithGoogle = () => Promise.reject(new Error("Firebase is not configured. Add your credentials to .env"));
  logout          = () => Promise.reject(new Error("Firebase is not configured."));
}

export { auth, db, loginWithGoogle, logout };
