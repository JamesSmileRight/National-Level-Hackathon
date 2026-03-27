import {
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  query,
  where,
  getDocs,
  addDoc,
  serverTimestamp,
  onSnapshot,
  writeBatch,
  orderBy,
  limit as firestoreLimit
} from 'firebase/firestore';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth, db } from './firebase';

function ensureFirebaseReady() {
  if (!auth || !db) {
    const error = new Error('Firebase is not configured.');
    error.code = 'firebase/not-configured';
    throw error;
  }
}

// ============ AUTHENTICATION ============

/**
 * Register a new user and create their profile document
 */
export const registerUser = async (email, password, fullName, role) => {
  try {
    ensureFirebaseReady();
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const userId = userCredential.user.uid;

    await setDoc(doc(db, 'users', userId), {
      email,
      fullName,
      role,
      createdAt: serverTimestamp(),
      lastLogin: serverTimestamp()
    });

    return userCredential.user;
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};

/**
 * Login user with email and password, update lastLogin
 */
export const loginUser = async (email, password) => {
  try {
    ensureFirebaseReady();
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const userId = userCredential.user.uid;

    // Ensure the profile document exists, then update last login.
    await setDoc(doc(db, 'users', userId), {
      email: userCredential.user.email || email,
      lastLogin: serverTimestamp()
    }, { merge: true });

    return userCredential.user;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};

/**
 * Logout current user
 */
export const logoutUser = async () => {
  try {
    ensureFirebaseReady();
    return await signOut(auth);
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
};

/**
 * Get a user's Firestore profile document by uid
 */
export const getUserProfileByUid = async (uid) => {
  ensureFirebaseReady();
  const userDoc = await getDoc(doc(db, 'users', uid));
  if (!userDoc.exists()) {
    return null;
  }
  return {
    id: userDoc.id,
    ...userDoc.data()
  };
};

/**
 * Get current authenticated user with their profile
 */
export const getCurrentUser = async () => {
  return new Promise((resolve, reject) => {
    try {
      ensureFirebaseReady();
    } catch {
      resolve(null);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      unsubscribe(); // Stop listening after first check
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          resolve({ ...user, profile: userDoc.data() });
        } catch (error) {
          reject(error);
        }
      } else {
        resolve(null);
      }
    });
  });
};

/**
 * Subscribe to current user auth state changes
 */
export const onAuthChange = (callback) => {
  if (!auth || !db) {
    callback(null);
    return () => {};
  }

  return onAuthStateChanged(auth, async (user) => {
    if (user) {
      try {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        callback({ ...user, profile: userDoc.data() });
      } catch (error) {
        console.error('Error fetching user profile:', error);
        callback(null);
      }
    } else {
      callback(null);
    }
  });
};

// ============ ALERTS ============

/**
 * Get all alerts for a specific dashboard type
 */
export const getAlerts = async (dashboardType) => {
  try {
    const alertsRef = collection(db, 'alerts', dashboardType, 'alerts');
    const snapshot = await getDocs(alertsRef);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      // Ensure timestamp fields are converted properly
      time: doc.data().time?.toDate?.() || doc.data().time,
      resolvedAt: doc.data().resolvedAt?.toDate?.() || doc.data().resolvedAt,
      createdAt: doc.data().createdAt?.toDate?.() || doc.data().createdAt
    }));
  } catch (error) {
    console.error(`Error fetching alerts for ${dashboardType}:`, error);
    throw error;
  }
};

/**
 * Subscribe to real-time alert updates for a dashboard type
 * Returns unsubscribe function
 */
export const subscribeToAlerts = (dashboardType, callback) => {
  try {
    const alertsRef = collection(db, 'alerts', dashboardType, 'alerts');
    return onSnapshot(alertsRef, (snapshot) => {
      const alerts = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        time: doc.data().time?.toDate?.() || doc.data().time,
        resolvedAt: doc.data().resolvedAt?.toDate?.() || doc.data().resolvedAt,
        createdAt: doc.data().createdAt?.toDate?.() || doc.data().createdAt
      }));
      callback(alerts);
    }, (error) => {
      console.error(`Error subscribing to alerts for ${dashboardType}:`, error);
    });
  } catch (error) {
    console.error('Error setting up alert subscription:', error);
    throw error;
  }
};

/**
 * Mark an alert as resolved
 */
export const resolveAlert = async (dashboardType, alertId, userId) => {
  try {
    const alertRef = doc(db, 'alerts', dashboardType, 'alerts', alertId);

    await updateDoc(alertRef, {
      status: 'resolved',
      resolvedAt: serverTimestamp(),
      resolvedByUserId: userId
    });

    // Log to audit trail
    await addDoc(collection(db, 'auditLogs'), {
      userId,
      action: 'resolve_alert',
      alertId,
      dashboardType,
      timestamp: serverTimestamp(),
      details: { alertId, dashboardType }
    });

    console.log(`Alert ${alertId} resolved by ${userId}`);
  } catch (error) {
    console.error('Error resolving alert:', error);
    throw error;
  }
};

/**
 * Reopen a resolved alert
 */
export const reopenAlert = async (dashboardType, alertId, userId) => {
  try {
    const alertRef = doc(db, 'alerts', dashboardType, 'alerts', alertId);

    await updateDoc(alertRef, {
      status: 'open',
      resolvedAt: null,
      resolvedByUserId: null
    });

    // Log to audit trail
    await addDoc(collection(db, 'auditLogs'), {
      userId,
      action: 'reopen_alert',
      alertId,
      dashboardType,
      timestamp: serverTimestamp(),
      details: { alertId, dashboardType }
    });

    console.log(`Alert ${alertId} reopened by ${userId}`);
  } catch (error) {
    console.error('Error reopening alert:', error);
    throw error;
  }
};

/**
 * Create a new alert (admin only)
 */
export const createAlert = async (dashboardType, alertData) => {
  try {
    const alertsRef = collection(db, 'alerts', dashboardType, 'alerts');
    const docRef = await addDoc(alertsRef, {
      ...alertData,
      status: 'open',
      createdAt: serverTimestamp(),
      resolvedAt: null,
      resolvedByUserId: null
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating alert:', error);
    throw error;
  }
};

/**
 * Resolve multiple alerts at once
 */
export const resolveMultipleAlerts = async (dashboardType, alertIds, userId) => {
  try {
    const batch = writeBatch(db);

    for (const alertId of alertIds) {
      const alertRef = doc(db, 'alerts', dashboardType, 'alerts', alertId);
      batch.update(alertRef, {
        status: 'resolved',
        resolvedAt: serverTimestamp(),
        resolvedByUserId: userId
      });
    }

    await batch.commit();
    console.log(`Resolved ${alertIds.length} alerts`);
  } catch (error) {
    console.error('Error resolving multiple alerts:', error);
    throw error;
  }
};

// ============ DASHBOARD KPIs ============

/**
 * Get KPI data for a dashboard type
 */
export const getKpis = async (dashboardType) => {
  try {
    const kpiRef = doc(db, 'dashboardKpis', dashboardType);
    const snapshot = await getDoc(kpiRef);
    if (snapshot.exists()) {
      return {
        ...snapshot.data(),
        lastUpdated: snapshot.data().lastUpdated?.toDate?.() || snapshot.data().lastUpdated
      };
    }
    return null;
  } catch (error) {
    console.error(`Error fetching KPIs for ${dashboardType}:`, error);
    throw error;
  }
};

/**
 * Subscribe to real-time KPI updates
 * Returns unsubscribe function
 */
export const subscribeToKpis = (dashboardType, callback) => {
  try {
    const kpiRef = doc(db, 'dashboardKpis', dashboardType);
    return onSnapshot(kpiRef, (snapshot) => {
      if (snapshot.exists()) {
        callback({
          ...snapshot.data(),
          lastUpdated: snapshot.data().lastUpdated?.toDate?.() || snapshot.data().lastUpdated
        });
      }
    }, (error) => {
      console.error(`Error subscribing to KPIs for ${dashboardType}:`, error);
    });
  } catch (error) {
    console.error('Error setting up KPI subscription:', error);
    throw error;
  }
};

/**
 * Update KPI data for a dashboard
 */
export const updateKpis = async (dashboardType, kpiData) => {
  try {
    const kpiRef = doc(db, 'dashboardKpis', dashboardType);
    await setDoc(kpiRef, {
      ...kpiData,
      lastUpdated: serverTimestamp()
    }, { merge: true });
    console.log(`KPIs updated for ${dashboardType}`);
  } catch (error) {
    console.error('Error updating KPIs:', error);
    throw error;
  }
};

// ============ USER PREFERENCES ============

/**
 * Get user preferences
 */
export const getUserPreferences = async (userId) => {
  try {
    const prefDoc = await getDoc(doc(db, 'users', userId, 'preferences', 'settings'));
    return prefDoc.data() || {
      theme: 'light',
      notifications: true,
      emailAlerts: true
    };
  } catch (error) {
    console.error('Error fetching user preferences:', error);
    throw error;
  }
};

/**
 * Update user preferences
 */
export const updateUserPreferences = async (userId, preferences) => {
  try {
    await setDoc(
      doc(db, 'users', userId, 'preferences', 'settings'),
      preferences,
      { merge: true }
    );
    console.log(`Preferences updated for user ${userId}`);
  } catch (error) {
    console.error('Error updating preferences:', error);
    throw error;
  }
};

// ============ AUDIT LOGS ============

/**
 * Get recent audit logs
 */
export const getAuditLogs = async (limit = 100) => {
  try {
    const logsRef = collection(db, 'auditLogs');
    const q = query(
      logsRef,
      orderBy('timestamp', 'desc'),
      firestoreLimit(limit)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate?.() || doc.data().timestamp
    }));
  } catch (error) {
    console.error('Error fetching audit logs:', error);
    throw error;
  }
};

/**
 * Subscribe to audit log updates
 * Returns unsubscribe function
 */
export const subscribeToAuditLogs = (callback, limit = 50) => {
  try {
    const logsRef = collection(db, 'auditLogs');
    const q = query(
      logsRef,
      orderBy('timestamp', 'desc'),
      firestoreLimit(limit)
    );
    return onSnapshot(q, (snapshot) => {
      const logs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate?.() || doc.data().timestamp
      }));
      callback(logs);
    }, (error) => {
      console.error('Error subscribing to audit logs:', error);
    });
  } catch (error) {
    console.error('Error setting up audit log subscription:', error);
    throw error;
  }
};

/**
 * Get audit logs for a specific user
 */
export const getUserAuditLogs = async (userId, limit = 50) => {
  try {
    const logsRef = collection(db, 'auditLogs');
    const q = query(
      logsRef,
      where('userId', '==', userId),
      orderBy('timestamp', 'desc'),
      firestoreLimit(limit)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate?.() || doc.data().timestamp
    }));
  } catch (error) {
    console.error('Error fetching user audit logs:', error);
    throw error;
  }
};

/**
 * Get audit logs for a specific alert
 */
export const getAlertAuditLogs = async (alertId, limit = 50) => {
  try {
    const logsRef = collection(db, 'auditLogs');
    const q = query(
      logsRef,
      where('alertId', '==', alertId),
      orderBy('timestamp', 'desc'),
      firestoreLimit(limit)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate?.() || doc.data().timestamp
    }));
  } catch (error) {
    console.error('Error fetching alert audit logs:', error);
    throw error;
  }
};
