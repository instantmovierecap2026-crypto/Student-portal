import { initializeApp } from 'firebase/app';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check';

// Initialize Firebase with environment variables (Vite-prefixed)
// Fallback values provided for immediate preview functionality
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBRF-mBXWZYhvAlong_hXa8X5BY0o1oQgU",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "chercher-secondary-school.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "chercher-secondary-school",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "chercher-secondary-school.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "322650988258",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:322650988258:web:17eb6ef13a2d0aed2fc8bb"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Initialize App Check
if (typeof window !== 'undefined') {
  try {
    const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY || '6Lc5mG4qAAAAAPuJv-S7fK_zK-9X_9p6-u4S2Uv-';
    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(siteKey),
      isTokenAutoRefreshEnabled: true
    });
  } catch (err) {
    console.warn("App check initialization failed:", err);
  }
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: null, // No auth in this student portal
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Validate connection on boot
async function testConnection() {
  try {
    // Attempting to read a non-existent doc to check network connectivity
    await getDocFromServer(doc(db, 'system', 'health'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration or internet connection.");
    }
  }
}
testConnection();
