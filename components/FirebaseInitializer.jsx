'use client';

import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../lib/firebase';
import { iotSimulator } from '../lib/iotSimulator';
import { initializeIotSync, startDeviceDataSync } from '../lib/firebaseIotSync';

export default function FirebaseInitializer() {
  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      return;
    }

    let stopSync = null;
    let cancelled = false;
    let initializedForSession = false;

    const init = async (user) => {
      if (!user || cancelled || initializedForSession) {
        return;
      }

      try {
        if (!iotSimulator.isRunning) {
          iotSimulator.initializeDevices();
          iotSimulator.start();
        }

        await initializeIotSync();
        initializedForSession = true;

        if (!cancelled) {
          stopSync = startDeviceDataSync();
        }
      } catch (error) {
        console.warn('Firebase IoT initializer fell back to local simulator mode:', error?.code || error?.message || error);
      }
    };

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      init(user);
    });

    return () => {
      cancelled = true;
      unsubscribeAuth();
      if (typeof stopSync === 'function') {
        stopSync();
      }
    };
  }, []);

  return null;
}
