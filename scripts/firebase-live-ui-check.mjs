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

function normalizeStatusText(value) {
  return String(value || '').trim().toLowerCase();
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

      // Smoke test to avoid returning a browser process that exits immediately.
      const smokeContext = await browser.newContext();
      const smokePage = await smokeContext.newPage();
      await smokePage.goto('about:blank');
      await smokeContext.close();

      console.log(`LIVE_UI_CHECK: browser launch OK via ${attempt.label}`);
      return browser;
    } catch (error) {
      lastError = error;
      console.warn(`LIVE_UI_CHECK: browser launch failed via ${attempt.label}:`, error?.message || error);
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
  await page.waitForSelector('[data-testid="device-card-server-001"]', { timeout: 20000 });
}

async function getDeviceStatus(page, deviceId) {
  const text = await page.locator(`[data-testid="device-status-${deviceId}"]`).first().textContent();
  return normalizeStatusText(text);
}

async function waitForStatus(page, deviceId, expected, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const current = await getDeviceStatus(page, deviceId);
    if (current === expected) {
      return true;
    }
    await page.waitForTimeout(300);
  }
  return false;
}

async function readFirestoreStatus(deviceId) {
  const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
  };

  const app = initializeApp(firebaseConfig, 'live-ui-check-app');
  const auth = getAuth(app);
  const db = getFirestore(app);

  const email = process.env.FIREBASE_TEST_EMAIL || 'itclient@jjenergy.com';
  const password = process.env.FIREBASE_TEST_PASSWORD || 'office123';

  await signInWithEmailAndPassword(auth, email, password);

  const snap = await getDoc(doc(db, 'iot_devices', 'it_office', 'devices', deviceId));
  const status = normalizeStatusText(snap.exists() ? snap.data().status : '');

  if (auth.currentUser) {
    await signOut(auth);
  }

  return status;
}

async function main() {
  loadEnvFile('.env.local');

  const baseUrl = process.env.APP_BASE_URL || 'http://localhost:3000';
  const email = process.env.FIREBASE_TEST_EMAIL || 'itclient@jjenergy.com';
  const password = process.env.FIREBASE_TEST_PASSWORD || 'office123';
  const deviceId = 'server-001';

  const browser = await launchBrowserWithFallbacks();
  const contextA = await browser.newContext();
  const contextB = await browser.newContext();
  const pageA = await contextA.newPage();
  const pageB = await contextB.newPage();

  const result = {
    authLoginTabA: false,
    authLoginTabB: false,
    toggledStatus: null,
    realtimeReflectedInTabB: false,
    firestoreMatchesUi: false,
    firestoreStatus: null,
    error: null
  };

  try {
    await login(pageA, baseUrl, email, password);
    result.authLoginTabA = true;

    await login(pageB, baseUrl, email, password);
    result.authLoginTabB = true;

    const statusBeforeA = await getDeviceStatus(pageA, deviceId);

    await pageA.locator(`[data-testid="device-card-header-${deviceId}"]`).click();
    await pageA.waitForSelector(`[data-testid="toggle-${deviceId}"]`, { timeout: 10000 });
    await pageA.locator(`[data-testid="toggle-${deviceId}"]`).click();

    const expectedAfterToggle = statusBeforeA === 'online' ? 'offline' : 'online';
    result.toggledStatus = expectedAfterToggle;

    const reflected = await waitForStatus(pageB, deviceId, expectedAfterToggle, 15000);
    result.realtimeReflectedInTabB = reflected;

    const firestoreStatus = await readFirestoreStatus(deviceId);
    result.firestoreStatus = firestoreStatus;
    result.firestoreMatchesUi = firestoreStatus === expectedAfterToggle;
  } catch (error) {
    result.error = error?.message || String(error);
  } finally {
    await contextA.close();
    await contextB.close();
    await browser.close();
  }

  const verdict = Boolean(
    result.authLoginTabA &&
    result.authLoginTabB &&
    result.realtimeReflectedInTabB &&
    result.firestoreMatchesUi
  );

  console.log('LIVE_UI_CHECK_RESULT:', JSON.stringify({ ...result, verdict }, null, 2));

  if (!verdict) {
    process.exit(2);
  }
}

main().catch((error) => {
  console.error('LIVE_UI_CHECK_FATAL:', error?.message || error);
  process.exit(1);
});
