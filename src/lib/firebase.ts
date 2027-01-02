import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  type Firestore,
} from 'firebase/firestore';
import type { SiteData } from '../types';

const DUMMY_FIREBASE_VALUES = new Set([
  '',
  'YOUR_FIREBASE_API_KEY',
  'your-project-id',
  'your-project-id.firebaseapp.com',
  'your-project-id.firebasestorage.app',
  '000000000000',
  '1:000000000000:web:placeholder000000',
]);

export const firebaseConfig = {
  apiKey: (import.meta.env.VITE_FIREBASE_API_KEY ?? '').trim(),
  authDomain: (import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? '').trim(),
  projectId: (import.meta.env.VITE_FIREBASE_PROJECT_ID ?? '').trim(),
  storageBucket: (import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? '').trim(),
  messagingSenderId: (import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '').trim(),
  appId: (import.meta.env.VITE_FIREBASE_APP_ID ?? '').trim(),
};

export const isFirebaseConfigured: boolean =
  Boolean(firebaseConfig.apiKey) &&
  Boolean(firebaseConfig.projectId) &&
  Boolean(firebaseConfig.appId) &&
  !DUMMY_FIREBASE_VALUES.has(firebaseConfig.apiKey) &&
  !DUMMY_FIREBASE_VALUES.has(firebaseConfig.projectId) &&
  !DUMMY_FIREBASE_VALUES.has(firebaseConfig.appId);

const SITE_COLLECTION = 'site';
const SITE_DOC_ID = 'content';

let appInstance: FirebaseApp | null = null;
let dbInstance: Firestore | null = null;

export function getDb(): Firestore | null {
  if (!isFirebaseConfigured) return null;
  if (!appInstance) {
    appInstance = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  }
  if (!dbInstance) {
    dbInstance = getFirestore(appInstance);
  }
  return dbInstance;
}

/** Remove `undefined` values recursively so Firestore `setDoc` never rejects them. */
function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefined(v);
      }
    }
    return out as T;
  }
  return value;
}

export async function fetchSiteDataFromFirestore(): Promise<Partial<SiteData> | null> {
  const db = getDb();
  if (!db) return null;
  const snap = await getDoc(doc(db, SITE_COLLECTION, SITE_DOC_ID));
  if (!snap.exists()) return null;
  return snap.data() as Partial<SiteData>;
}

export async function saveSiteDataToFirestore(data: SiteData): Promise<void> {
  const db = getDb();
  if (!db) {
    throw new Error('Firebase is not configured yet. Add VITE_FIREBASE_* keys to .env.local.');
  }
  const cleanPayload = stripUndefined({
    ...data,
    _updatedAt: new Date().toISOString(),
  });
  await setDoc(doc(db, SITE_COLLECTION, SITE_DOC_ID), cleanPayload, { merge: false });
}

export function subscribeSiteData(
  onData: (remote: Partial<SiteData>) => void,
  onError?: (err: Error) => void
): () => void {
  const db = getDb();
  if (!db) return () => {};
  return onSnapshot(
    doc(db, SITE_COLLECTION, SITE_DOC_ID),
    (snap) => {
      if (snap.exists()) {
        onData(snap.data() as Partial<SiteData>);
      }
    },
    (err) => {
      onError?.(err);
    }
  );
}
