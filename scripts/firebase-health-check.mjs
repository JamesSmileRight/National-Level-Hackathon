import { readFileSync, existsSync } from 'node:fs';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  fetchSignInMethodsForEmail,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from 'firebase/firestore';

function loadEnvFile(path) {
  if (!existsSync(path)) {
    return;
  }

  const content = readFileSync(path, 'utf8');
  const lines = content.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    const separatorIndex = trimmed.indexOf('=');
    if (separatorIndex < 0) {
      continue;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim();

    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnvFile('.env.local');

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

const required = ['apiKey', 'authDomain', 'projectId', 'appId'];
const missing = required.filter((key) => !firebaseConfig[key]);

if (missing.length > 0) {
  console.error('FIREBASE_CHECK: missing config values ->', missing.join(', '));
  process.exit(1);
}

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

console.log('FIREBASE_CHECK: app initialization OK');

let authServiceOk = false;
try {
  // This checks whether Auth endpoints are reachable.
  const methods = await fetchSignInMethodsForEmail(auth, 'healthcheck@wattwise-energy.dev');
  authServiceOk = true;
  console.log('FIREBASE_CHECK: auth service reachable, sign-in methods result length =', methods.length);
} catch (error) {
  console.error('FIREBASE_CHECK: auth service check failed:', error.code || error.message);
}

let authLoginOk = false;
let signedInUid = null;
try {
  const testEmail = process.env.FIREBASE_TEST_EMAIL || 'admin@jjenergy.com';
  const testPassword = process.env.FIREBASE_TEST_PASSWORD || 'admin123';
  const credential = await signInWithEmailAndPassword(auth, testEmail, testPassword);
  authLoginOk = true;
  signedInUid = credential.user.uid;
  console.log('FIREBASE_CHECK: email/password sign-in OK for', testEmail);
} catch (error) {
  console.warn('FIREBASE_CHECK: email/password sign-in failed (this can be normal if user not created yet):', error.code || error.message);
}

let firestoreWriteOk = false;
let firestoreReadOk = false;
let firestoreErrorCode = null;

try {
  const ref = doc(db, '_healthchecks', 'web-sdk-check');
  await setDoc(ref, {
    checkedAt: serverTimestamp(),
    by: 'firebase-health-check-script',
    signedInUid
  }, { merge: true });
  firestoreWriteOk = true;

  const snapshot = await getDoc(ref);
  firestoreReadOk = snapshot.exists();
  console.log('FIREBASE_CHECK: firestore read/write OK');
} catch (error) {
  firestoreErrorCode = error.code || error.message;
  console.warn('FIREBASE_CHECK: firestore read/write check failed:', firestoreErrorCode);
}

if (auth.currentUser) {
  try {
    await signOut(auth);
  } catch {
    // Ignore sign-out errors in check script.
  }
}

const summary = {
  appInit: true,
  authServiceOk,
  authLoginOk,
  firestoreWriteOk,
  firestoreReadOk,
  firestoreErrorCode,
  verdict: authServiceOk && (authLoginOk || firestoreWriteOk)
};

console.log('FIREBASE_CHECK_SUMMARY:', JSON.stringify(summary, null, 2));

if (!summary.verdict) {
  process.exit(2);
}
