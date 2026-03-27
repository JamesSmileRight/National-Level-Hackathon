/**
 * Firestore Integration for IoT Devices
 * This updated hook uses Firestore for persistent, multi-user device control
 * Falls back to local simulator if Firestore is unavailable
 */

import { useEffect, useState, useMemo } from 'react';
import { subscribeToDeviceUpdates, syncDeviceControl } from './firebaseIotSync';
import { iotSimulator } from './iotSimulator';
import { DeviceManager } from './DeviceManager';
import { auth, isFirebaseConfigured } from './firebase';

/**
 * Enhanced React Hook for managing IoT devices with Firestore sync
 * 
 * Usage:
 * const { devices, deviceControls, updateDevice, loading } = useIotDevicesWithFirestore('it_office');
 * 
 * @param {string} dashboardType - Type of dashboard (it_office, manufacturing, home, admin)
 * @param {boolean} useFirestore - Enable Firestore sync (default: false until Firebase is set up)
 * @returns {Object} Device management object
 */
export function useIotDevicesWithFirestore(dashboardType, useFirestore = false) {
  const [devices, setDevices] = useState({});
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [isSyncingToFirebase, setIsSyncingToFirebase] = useState(false);
  const firestoreEnabled = Boolean(useFirestore && isFirebaseConfigured);

  // Get current Firebase user
  useEffect(() => {
    if (!firestoreEnabled || !auth) {
      setCurrentUserId(null);
      return;
    }

    const unsubscribe = auth.onAuthStateChanged((user) => {
      setCurrentUserId(user?.uid || null);
    });
    return unsubscribe;
  }, [firestoreEnabled]);

  // Subscribe to device updates
  useEffect(() => {
    // Initialize simulator if needed
    if (!iotSimulator.isRunning && Object.keys(iotSimulator.devices).length === 0) {
      iotSimulator.initializeDevices();
      iotSimulator.start();
    }

    let unsubscribeFb = null;
    let unsubscribeSim = null;

    if (firestoreEnabled) {
      // Subscribe to Firestore updates instead
      try {
        unsubscribeFb = subscribeToDeviceUpdates(dashboardType, (firestoreDevices) => {
          // Merge Firestore data with simulator for real-time updates
          const mergedDevices = { ...firestoreDevices };
          setDevices(mergedDevices);
          setLoading(false);
          setIsSyncingToFirebase(true);
        });

        if (typeof unsubscribeFb !== 'function') {
          throw new Error('Firestore subscription unavailable');
        }
      } catch (error) {
        console.warn('Firestore sync unavailable, falling back to local simulator');
        setIsSyncingToFirebase(false);
        // Fall back to simulator if Firestore fails
        unsubscribeSim = iotSimulator.subscribe((allDevices) => {
          if (dashboardType && allDevices[dashboardType]) {
            setDevices(allDevices[dashboardType]);
            setLoading(false);
          }
        });
      }
    } else {
      // Use local simulator only
      setIsSyncingToFirebase(false);
      unsubscribeSim = iotSimulator.subscribe((allDevices) => {
        if (dashboardType && allDevices[dashboardType]) {
          setDevices(allDevices[dashboardType]);
          setLoading(false);
        }
      });
    }

    // Set initial state
    if (iotSimulator.devices[dashboardType]) {
      setDevices(iotSimulator.devices[dashboardType]);
      setLoading(false);
    }

    return () => {
      unsubscribeFb?.();
      unsubscribeSim?.();
    };
  }, [dashboardType, firestoreEnabled]);

  // Memoize device array
  const deviceList = useMemo(() => {
    return Object.values(devices || {});
  }, [devices]);

  // Get device controls for all devices
  const deviceControls = useMemo(() => {
    return deviceList.map(device => ({
      ...DeviceManager.getDeviceControls(device),
      issues: DeviceManager.getDeviceStatus(device)
    }));
  }, [deviceList]);

  // Handle device control with Firestore sync
  const handleDeviceControl = async (action, deviceId, ...args) => {
    // First update locally
    let updatedDevice = null;
    
    switch (action) {
      case 'toggle':
        updatedDevice = DeviceManager.toggleDevice(dashboardType, deviceId);
        break;
      case 'setTargetTemperature':
        updatedDevice = DeviceManager.setTargetTemperature(dashboardType, deviceId, args[0]);
        break;
      case 'setBrightness':
        updatedDevice = DeviceManager.setBrightness(dashboardType, deviceId, args[0]);
        break;
      case 'setMode':
        updatedDevice = DeviceManager.setMode(dashboardType, deviceId, args[0]);
        break;
      case 'emergencyStop':
        updatedDevice = DeviceManager.emergencyStop(dashboardType, deviceId);
        break;
      case 'reset':
        updatedDevice = DeviceManager.resetDevice(dashboardType, deviceId);
        break;
      case 'adjustValue':
        updatedDevice = DeviceManager.adjustValue(dashboardType, deviceId, args[0], args[1]);
        break;
      default:
        return;
    }

    // Then sync to Firestore if enabled
    if (firestoreEnabled && updatedDevice && currentUserId) {
      try {
        await syncDeviceControl(dashboardType, deviceId, updatedDevice, currentUserId);
      } catch (error) {
        console.error('Failed to sync device control to Firestore:', error);
        // Device was updated locally, but sync failed
      }
    }
  };

  return {
    devices,
    deviceList,
    deviceControls,
    loading,
    isSyncingToFirebase,
    
    // Control methods
    toggleDevice: (deviceId) => handleDeviceControl('toggle', deviceId),
    setTargetTemperature: (deviceId, temp) => handleDeviceControl('setTargetTemperature', deviceId, temp),
    setBrightness: (deviceId, brightness) => handleDeviceControl('setBrightness', deviceId, brightness),
    setMode: (deviceId, mode) => handleDeviceControl('setMode', deviceId, mode),
    emergencyStop: (deviceId) => handleDeviceControl('emergencyStop', deviceId),
    reset: (deviceId) => handleDeviceControl('reset', deviceId),
    adjustValue: (deviceId, property, value) => handleDeviceControl('adjustValue', deviceId, property, value),
    
    // Utilities
    getDeviceStatus: (deviceId) => DeviceManager.getDeviceStatus(devices[deviceId]),
    getDeviceControls: (deviceId) => DeviceManager.getDeviceControls(devices[deviceId])
  };
}

// Export the original hook too for backward compatibility during transition
export { useIotDevices } from './useIotDevices';
