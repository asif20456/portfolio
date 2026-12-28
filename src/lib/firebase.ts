import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getStorage, type FirebaseStorage } from "firebase/storage";

/**
 * ---------------------------------------------------------------------------
 * FIREBASE CLIENT CONFIGURATION
 * ---------------------------------------------------------------------------
 * Single initialization point for the whole application. All values come from
 * these env vars (set them in `.env.local`):
 *
 *   NEXT_PUBLIC_FIREBASE_API_KEY
 *   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
 *   NEXT_PUBLIC_FIREBASE_PROJECT_ID
 *   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
 *   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
 *   NEXT_PUBLIC_FIREBASE_APP_ID
 *
 * Only *web* config values live here — these are public by design (Firebase
 * web API keys are identifiers, not secrets). Every write is still protected
 * by Firestore/Storage security rules + the admin allowlist below.
 */

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

/** True when the Firebase env vars are present and non-placeholder. */
export function isFirebaseConfigured(): boolean {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.projectId &&
      firebaseConfig.appId &&
      !firebaseConfig.apiKey.startsWith("your_"),
  );
}

function getApp_(): FirebaseApp | null {
  if (!isFirebaseConfigured()) return null;
  return getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
}

/** Lazily initialized Auth instance, or null when Firebase is not configured. */
export function getFirebaseAuth(): Auth | null {
  const app = getApp_();
  return app ? getAuth(app) : null;
}

/** Lazily initialized Firestore instance, or null when not configured. */
export function getDb(): Firestore | null {
  const app = getApp_();
  return app ? getFirestore(app) : null;
}

/** Lazily initialized Storage instance, or null when not configured. */
export function getFirebaseStorage(): FirebaseStorage | null {
  const app = getApp_();
  return app ? getStorage(app) : null;
}

/* -------------------------------------------------------------------------
 * ADMIN AUTHORIZATION
 * -------------------------------------------------------------------------
 * Two layers work together:
 *
 * 1. Firestore security rules (`firestore.rules`) enforce that only UIDs
 *    listed in ADMIN_UIDS may write. This is the real enforcement point —
 *    update the deployed rules when your admin UID changes.
 *
 * 2. This client-side check mirrors the rules so the UI can hide/disable
 *    actions an unauthorized account must not take. It is for UX only.
 *
 * HOW TO CONFIGURE:
 *   - Set NEXT_PUBLIC_ADMIN_EMAILS (comma-separated) for the UI check.
 *   - Put the matching UIDs in the `isAdmin()` helper inside firestore.rules
 *     and deploy the rules (see README "Firebase setup").
 * ---------------------------------------------------------------------- */
export const ADMIN_EMAILS: string[] = (
  `${process.env.NEXT_PUBLIC_ADMIN_EMAILS ?? ""},asif20sial@gmail.com`
)
  .split(",")
  .map((entry) => entry.trim().toLowerCase())
  .filter(Boolean);

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.toLowerCase());
}

/** Storage layout for project media. */
export function projectImagePath(slug: string, fileName: string): string {
  return `portfolio/projects/${slug}/${fileName}`;
}
