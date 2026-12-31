import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getAuth, type Auth } from "firebase-admin/auth";
import { getFirestore, type Firestore } from "firebase-admin/firestore";
import { getStorage, type Storage } from "firebase-admin/storage";

export function isFirebaseConfigured(): boolean {
  return Boolean(
    process.env.FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL &&
      process.env.FIREBASE_PRIVATE_KEY &&
      process.env.FIREBASE_STORAGE_BUCKET
  );
}

let cachedApp: App | null = null;

export function getFirebaseAdmin(): {
  app: App;
  db: Firestore;
  storage: Storage;
  auth: Auth;
} | null {
  if (!isFirebaseConfigured()) {
    return null;
  }

  if (!cachedApp) {
    const existing = getApps();
    if (existing.length > 0) {
      cachedApp = existing[0];
    } else {
      const privateKey = process.env.FIREBASE_PRIVATE_KEY!.replace(/\\n/g, "\n");
      cachedApp = initializeApp({
        credential: cert({
          projectId: process.env.FIREBASE_PROJECT_ID!,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL!,
          privateKey,
        }),
        storageBucket: process.env.FIREBASE_STORAGE_BUCKET!,
      });
    }
  }

  return {
    app: cachedApp,
    db: getFirestore(cachedApp),
    storage: getStorage(cachedApp),
    auth: getAuth(cachedApp),
  };
}
