import { useEffect, useState, useMemo } from 'react';
import { iotSimulator } from './iotSimulator';
import { DeviceManager } from './DeviceManager';

/**
 * React Hook for managing IoT devices with real-time updates
 * 
 * Usage:
 * const { devices, updateDevice, loading } = useIotDevices('it_office');
 * 
 * @param {string} dashboardType - Type of dashboard (it_office, manufacturing, home, admin)
 * @returns {Object} { devices, deviceControls, updateDevice, toggleDevice, setMode, emergencyStop, loading }
 */
export function useIotDevices(dashboardType) {
  const [devices, setDevices] = useState({});
  const [loading, setLoading] = useState(true);

  // Subscribe to IoT simulator updates
  useEffect(() => {
    // Initialize simulator if not already done
    if (!iotSimulator.isRunning && Object.keys(iotSimulator.devices).length === 0) {
      iotSimulator.initializeDevices();
      iotSimulator.start();
    }

    // Subscribe to device updates
    const unsubscribe = iotSimulator.subscribe((allDevices) => {
      if (dashboardType && allDevices[dashboardType]) {
        setDevices(allDevices[dashboardType]);
        setLoading(false);
      }
    });

    // Set initial state
    if (iotSimulator.devices[dashboardType]) {
      setDevices(iotSimulator.devices[dashboardType]);
      setLoading(false);
    }

    return unsubscribe;
  }, [dashboardType]);

  // Memoize device array for performance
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

  // Handle device updates
  const handleToggleDevice = (deviceId) => {
    DeviceManager.toggleDevice(dashboardType, deviceId);
  };

  const handleSetTargetTemperature = (deviceId, temp) => {
    DeviceManager.setTargetTemperature(dashboardType, deviceId, temp);
  };

  const handleSetBrightness = (deviceId, brightness) => {
    DeviceManager.setBrightness(dashboardType, deviceId, brightness);
  };

  const handleSetMode = (deviceId, mode) => {
    DeviceManager.setMode(dashboardType, deviceId, mode);
  };

  const handleEmergencyStop = (deviceId) => {
    DeviceManager.emergencyStop(dashboardType, deviceId);
  };

  const handleReset = (deviceId) => {
    DeviceManager.resetDevice(dashboardType, deviceId);
  };

  const handleAdjustValue = (deviceId, property, value) => {
    DeviceManager.adjustValue(dashboardType, deviceId, property, value);
  };

  return {
    devices,
    deviceList,
    deviceControls,
    loading,
    
    // Control methods
    toggleDevice: handleToggleDevice,
    setTargetTemperature: handleSetTargetTemperature,
    setBrightness: handleSetBrightness,
    setMode: handleSetMode,
    emergencyStop: handleEmergencyStop,
    reset: handleReset,
    adjustValue: handleAdjustValue,
    
    // Utils
    getDeviceStatus: (deviceId) => DeviceManager.getDeviceStatus(devices[deviceId]),
    getDeviceControls: (deviceId) => DeviceManager.getDeviceControls(devices[deviceId])
  };
}
