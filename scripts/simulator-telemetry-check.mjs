import { readFileSync, existsSync } from 'node:fs';
import { chromium } from 'playwright';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { getFirestore, doc, getDoc } from 'firebase/firestore';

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

async function launchBrowserWithFallbacks() {
  const attempts = [
    { label: 'playwright-bundled', options: { headless: true, args: ['--no-sandbox'] } },
    { label: 'edge-channel', options: { headless: true, channel: 'msedge', args: ['--no-sandbox'] } },
    { label: 'chrome-channel', options: { headless: true, channel: 'chrome', args: ['--no-sandbox'] } }
  ];

  let lastError = null;

  for (const attempt of attempts) {
    try {
      const browser = await chromium.launch(attempt.options);
      const context = await browser.newContext();
      const page = await context.newPage();
      await page.goto('about:blank');
      await context.close();
      console.log(`SIM_TELEMETRY_CHECK: browser launch OK via ${attempt.label}`);
      return browser;
    } catch (error) {
      lastError = error;
      console.warn(`SIM_TELEMETRY_CHECK: browser launch failed via ${attempt.label}:`, error?.message || error);
    }
  }

  throw lastError || new Error('No browser launch strategy succeeded.');
}

async function login(page, baseUrl, email, password) {
  await page.goto(`${baseUrl}/login`, { waitUntil: 'networkidle' });
  await page.locator('[data-testid="login-email"]').fill(email);
  await page.locator('[data-testid="login-password"]').fill(password);
  await page.locator('[data-testid="login-submit"]').click();
  await page.waitForURL('**/portal', { timeout: 20000 });
}

function createFirebaseClients() {
  const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
  };

  const app = initializeApp(firebaseConfig, 'simulator-telemetry-check-app');
  const auth = getAuth(app);
  const db = getFirestore(app);
  return { auth, db };
}

async function readCpu(db, deviceId = 'server-002') {
  const snap = await getDoc(doc(db, 'iot_devices', 'it_office', 'devices', deviceId));
  if (!snap.exists()) {
    return null;
  }
  const data = snap.data();
  return typeof data.cpuUsage === 'number' ? data.cpuUsage : null;
}

async function main() {
  loadEnvFile('.env.local');

  const baseUrl = process.env.APP_BASE_URL || 'http://localhost:3000';
  const email = process.env.FIREBASE_TEST_EMAIL || 'itclient@jjenergy.com';
  const password = process.env.FIREBASE_TEST_PASSWORD || 'office123';

  const browser = await launchBrowserWithFallbacks();
  const context = await browser.newContext();
  const page = await context.newPage();

  const { auth, db } = createFirebaseClients();

  const result = {
    loginOk: false,
    firestoreAuthOk: false,
    cpuBefore: null,
    cpuAfter: null,
    changed: false,
    waitSeconds: 35,
    error: null
  };

  try {
    await login(page, baseUrl, email, password);
    result.loginOk = true;

    await signInWithEmailAndPassword(auth, email, password);
    result.firestoreAuthOk = true;

    result.cpuBefore = await readCpu(db, 'server-002');

    // Wait long enough for startDeviceDataSync (30s) to push simulator updates.
    await page.waitForTimeout(result.waitSeconds * 1000);

    result.cpuAfter = await readCpu(db, 'server-002');

    if (typeof result.cpuBefore === 'number' && typeof result.cpuAfter === 'number') {
      result.changed = Math.abs(result.cpuAfter - result.cpuBefore) > 0.0001;
    }
  } catch (error) {
    result.error = error?.message || String(error);
  } finally {
    if (auth.currentUser) {
      await signOut(auth);
    }
    await context.close();
    await browser.close();
  }

  const verdict = Boolean(result.loginOk && result.firestoreAuthOk && result.changed);
  console.log('SIM_TELEMETRY_CHECK_RESULT:', JSON.stringify({ ...result, verdict }, null, 2));

  if (!verdict) {
    process.exit(2);
  }
}

main().catch((error) => {
  console.error('SIM_TELEMETRY_CHECK_FATAL:', error?.message || error);
  process.exit(1);
});
