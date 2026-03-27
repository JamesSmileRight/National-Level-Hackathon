/**
 * Firebase IoT Data Sync
 * Syncs simulated IoT device data to Firestore for persistence and multi-user updates
 * This will be integrated after Firebase setup is complete
 */

import {
  collection,
  doc,
  setDoc,
  updateDoc,
  getDocs,
  onSnapshot,
  serverTimestamp,
  writeBatch,
  addDoc
} from 'firebase/firestore';
import { db } from './firebase';
import { iotSimulator } from './iotSimulator';

/**
 * Initialize Firestore IoT collections and sync with simulator
 * Call this once when app starts
 */
export const initializeIotSync = async () => {
  try {
    // Create initial device documents in Firestore for each dashboard
    const dashboardTypes = ['it_office', 'manufacturing', 'home', 'admin'];
    
    for (const dashboardType of dashboardTypes) {
      const devices = iotSimulator.getDevicesByDashboard(dashboardType);
      const iotRef = collection(db, 'iot_devices', dashboardType, 'devices');
      
      // Create device docs if they don't exist
      for (const [deviceId, device] of Object.entries(devices)) {
        await setDoc(
          doc(iotRef, deviceId),
          {
            ...device,
            dashboardType,
            lastSync: serverTimestamp(),
            syncedAt: new Date().toISOString()
          },
          { merge: true }
        );
      }
    }
    
    console.log('✓ IoT Firestore collections initialized');
  } catch (error) {
    console.error('Error initializing IoT sync:', error);
  }
};

/**
 * Subscribe to real-time device updates from Firestore
 * Updates local simulator when other users control devices
 */
export const subscribeToDeviceUpdates = (dashboardType, callback) => {
  try {
    const iotRef = collection(db, 'iot_devices', dashboardType, 'devices');
    
    return onSnapshot(iotRef, (snapshot) => {
      const devices = {};
      snapshot.docs.forEach(doc => {
        devices[doc.id] = { id: doc.id, ...doc.data() };
      });
      callback(devices);
    }, (error) => {
      console.error(`Error subscribing to devices for ${dashboardType}:`, error);
    });
  } catch (error) {
    console.error('Error setting up device subscription:', error);
  }
};

/**
 * Sync device control action to Firestore
 * When user controls a device, update Firestore so all users see it
 */
export const syncDeviceControl = async (dashboardType, deviceId, updates, userId) => {
  try {
    const deviceRef = doc(db, 'iot_devices', dashboardType, 'devices', deviceId);
    
    await setDoc(deviceRef, {
      ...updates,
      dashboardType,
      id: deviceId,
      lastControlledBy: userId,
      lastControlledAt: serverTimestamp(),
      lastSync: serverTimestamp()
    }, { merge: true });
    
    // Log device control action
    await addDoc(collection(db, 'device_control_logs'), {
      dashboardType,
      deviceId,
      userId,
      action: 'device_control',
      updates,
      timestamp: serverTimestamp()
    });
    
    console.log(`✓ Device ${deviceId} control synced to Firestore`);
  } catch (error) {
    console.error('Error syncing device control:', error);
  }
};

/**
 * Sync all device states periodically (every 30 seconds)
 * Keeps Firestore updated with simulated device data
 */
export const startDeviceDataSync = () => {
  try {
    const syncInterval = setInterval(async () => {
      const dashboardTypes = ['it_office', 'manufacturing', 'home', 'admin'];
      const batch = writeBatch(db);
      
      for (const dashboardType of dashboardTypes) {
        const devices = iotSimulator.getDevicesByDashboard(dashboardType);
        
        for (const [deviceId, device] of Object.entries(devices)) {
          const deviceRef = doc(db, 'iot_devices', dashboardType, 'devices', deviceId);
          
          batch.set(deviceRef, {
            ...device,
            dashboardType,
            lastSync: serverTimestamp(),
            syncedAt: new Date().toISOString()
          }, { merge: true });
        }
      }
      
      await batch.commit();
      console.log('✓ Device data synced to Firestore');
    }, 30000); // Sync every 30 seconds
    
    return () => clearInterval(syncInterval);
  } catch (error) {
    console.error('Error starting device sync:', error);
  }
};

/**
 * Get device by ID from Firestore
 */
export const getDeviceFromFirestore = async (dashboardType, deviceId) => {
  try {
    const deviceRef = doc(db, 'iot_devices', dashboardType, 'devices', deviceId);
    const snapshot = await getDocs(collection(db, 'iot_devices', dashboardType, 'devices'));
    
    const device = snapshot.docs.find(d => d.id === deviceId)?.data();
    return device || null;
  } catch (error) {
    console.error('Error fetching device from Firestore:', error);
    return null;
  }
};

/**
 * Get all devices for a dashboard from Firestore
 */
export const getDevicesFromFirestore = async (dashboardType) => {
  try {
    const iotRef = collection(db, 'iot_devices', dashboardType, 'devices');
    const snapshot = await getDocs(iotRef);
    
    const devices = {};
    snapshot.docs.forEach(doc => {
      devices[doc.id] = { id: doc.id, ...doc.data() };
    });
    
    return devices;
  } catch (error) {
    console.error(`Error fetching devices for ${dashboardType} from Firestore:`, error);
    return {};
  }
};

/**
 * Create Firestore collection schema for IoT data
 * Run once to create the structure
 */
export const createIotCollectionStructure = async () => {
  console.log(`
  Create the following Firestore collections manually OR run this code once:

  Collection: iot_devices/{dashboardType}/devices/{deviceId}
  Structure:
  {
    id: string,
    name: string,
    type: string (server|robot|thermostat|etc),
    status: string (online|offline|running|stopped),
    [device-specific fields based on type],
    dashboardType: string,
    lastSync: timestamp,
    lastControlledBy: string (userId),
    lastControlledAt: timestamp,
    syncedAt: string (ISO timestamp)
  }

  Collection: device_control_logs/{logId}
  Structure:
  {
    dashboardType: string,
    deviceId: string,
    userId: string,
    action: string,
    updates: object,
    timestamp: timestamp
  }
  `);
};

export default {
  initializeIotSync,
  subscribeToDeviceUpdates,
  syncDeviceControl,
  startDeviceDataSync,
  getDeviceFromFirestore,
  getDevicesFromFirestore,
  createIotCollectionStructure
};
