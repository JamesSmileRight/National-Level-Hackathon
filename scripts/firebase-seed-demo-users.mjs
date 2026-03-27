import { readFileSync, existsSync } from 'node:fs';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { getFirestore, doc, setDoc, serverTimestamp } from 'firebase/firestore';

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

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const users = [
  {
    email: 'itclient@jjenergy.com',
    password: 'office123',
    fullName: 'Alex Carter',
    role: 'it_office',
    company: 'NexaTech Ltd',
    location: 'London, UK',
    avatar: 'AC',
    plan: 'Growth',
    joinedDate: 'March 2025'
  },
  {
    email: 'factory@jjenergy.com',
    password: 'factory123',
    fullName: 'Priya Nair',
    role: 'manufacturing',
    company: 'Apex Manufacturing Co.',
    location: 'Birmingham, UK',
    avatar: 'PN',
    plan: 'Growth',
    joinedDate: 'January 2025'
  },
  {
    email: 'home@jjenergy.com',
    password: 'home123',
    fullName: 'James Osei',
    role: 'home',
    company: 'Residential - Smart Home',
    location: 'Manchester, UK',
    avatar: 'JO',
    plan: 'Starter',
    joinedDate: 'June 2025'
  },
  {
    email: 'admin@jjenergy.com',
    password: 'admin123',
    fullName: 'Sarah Mitchell',
    role: 'admin',
    company: 'JJ Sustainable Energy',
    location: 'London, UK',
    avatar: 'SM',
    plan: 'Internal',
    joinedDate: 'Jan 2024'
  }
];

async function seedUser(user) {
  let authUser = null;

  try {
    const created = await createUserWithEmailAndPassword(auth, user.email, user.password);
    authUser = created.user;
    console.log(`SEED: created auth user ${user.email}`);
  } catch (error) {
    if (error.code === 'auth/email-already-in-use') {
      try {
        const existing = await signInWithEmailAndPassword(auth, user.email, user.password);
        authUser = existing.user;
        console.log(`SEED: existing auth user reused ${user.email}`);
      } catch (signInError) {
        console.error(`SEED: could not access existing auth user ${user.email}:`, signInError.code || signInError.message);
        return;
      }
    } else {
      console.error(`SEED: failed creating auth user ${user.email}:`, error.code || error.message);
      return;
    }
  }

  await setDoc(doc(db, 'users', authUser.uid), {
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    company: user.company,
    location: user.location,
    avatar: user.avatar,
    plan: user.plan,
    joinedDate: user.joinedDate,
    createdAt: serverTimestamp(),
    lastLogin: serverTimestamp()
  }, { merge: true });

  console.log(`SEED: firestore profile upserted ${user.email}`);
}

async function main() {
  for (const user of users) {
    await seedUser(user);
  }

  if (auth.currentUser) {
    await signOut(auth);
  }

  console.log('SEED: done');
}

main().catch((error) => {
  console.error('SEED: fatal error', error);
  process.exit(1);
});
