import { readFileSync, existsSync } from 'node:fs';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  addDoc,
  getDoc,
  getDocs,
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
  console.error('IOT_DB_CHECK: missing config values ->', missing.join(', '));
  process.exit(1);
}

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const email = process.env.FIREBASE_TEST_EMAIL || 'admin@jjenergy.com';
const password = process.env.FIREBASE_TEST_PASSWORD || 'admin123';

let authOk = false;
let iotWriteOk = false;
let iotReadOk = false;
let logsWriteOk = false;
let errorCode = null;

try {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const uid = credential.user.uid;
  authOk = true;
  console.log('IOT_DB_CHECK: auth sign-in OK for', email);

  const devicePathRef = doc(db, 'iot_devices', 'it_office', 'devices', 'server-001');

  await setDoc(devicePathRef, {
    id: 'server-001',
    name: 'Main Server',
    type: 'server',
    status: 'online',
    cpuUsage: 45,
    memoryUsage: 62,
    temperature: 38,
    dashboardType: 'it_office',
    checkedByUid: uid,
    checkedAt: serverTimestamp(),
    lastSync: serverTimestamp()
  }, { merge: true });
  iotWriteOk = true;
  console.log('IOT_DB_CHECK: iot_devices write OK');

  const readSnap = await getDoc(devicePathRef);
  iotReadOk = readSnap.exists();
  console.log('IOT_DB_CHECK: iot_devices read OK, exists =', iotReadOk);

  await addDoc(collection(db, 'device_control_logs'), {
    dashboardType: 'it_office',
    deviceId: 'server-001',
    userId: uid,
    action: 'healthcheck_device_control',
    updates: { checked: true },
    timestamp: serverTimestamp()
  });
  logsWriteOk = true;
  console.log('IOT_DB_CHECK: device_control_logs write OK');

  const iotCollection = collection(db, 'iot_devices', 'it_office', 'devices');
  const countSnap = await getDocs(iotCollection);
  console.log('IOT_DB_CHECK: current it_office device docs count =', countSnap.size);
} catch (error) {
  errorCode = error.code || error.message;
  console.error('IOT_DB_CHECK: failure:', errorCode);
} finally {
  if (auth.currentUser) {
    try {
      await signOut(auth);
    } catch {
      // Ignore sign-out errors.
    }
  }
}

const summary = {
  authOk,
  iotWriteOk,
  iotReadOk,
  logsWriteOk,
  errorCode,
  verdict: authOk && iotWriteOk && iotReadOk && logsWriteOk
};

console.log('IOT_DB_CHECK_SUMMARY:', JSON.stringify(summary, null, 2));

if (!summary.verdict) {
  process.exit(2);
}
