/**
 * Device Manager - Manages device control operations
 * Handles turning devices on/off, adjusting settings, modes, etc.
 */

import { iotSimulator } from './iotSimulator';

export class DeviceManager {
  /**
   * Toggle device on/off
   */
  static toggleDevice(dashboardType, deviceId) {
    const device = iotSimulator.getDevice(dashboardType, deviceId);
    if (!device) return null;

    const statusMap = {
      online: 'offline',
      offline: 'online',
      running: 'stopped',
      stopped: 'running',
      on: 'off',
      off: 'on',
      locked: 'unlocked',
      unlocked: 'locked',
      closed: 'open',
      open: 'closed',
      heating: 'idle',
      idle: 'heating',
      recording: 'standby',
      standby: 'recording',
      charged: 'discharging',
      discharging: 'charged'
    };

    const newStatus = statusMap[device.status] || device.status;
    return iotSimulator.updateDevice(dashboardType, deviceId, { status: newStatus });
  }

  /**
   * Adjust numeric value (CPU, temperature target, brightness, etc.)
   */
  static adjustValue(dashboardType, deviceId, property, value) {
    const device = iotSimulator.getDevice(dashboardType, deviceId);
    if (!device) return null;

    // Validate ranges based on property
    const ranges = {
      cpuUsage: [0, 100],
      memoryUsage: [0, 100],
      temperature: [-50, 100],
      targetTemperature: [10, 35],
      brightness: [0, 100],
      speed: [0, 100],
      pressure: [0, 15],
      batteryLevel: [0, 100],
      storageUsed: [0, 100],
      humidity: [0, 100],
      flow: [0, 500],
      packetLoss: [0, 100],
      errorRate: [0, 10],
      responseTime: [0, 5000],
      spindle: [0, 5000],
      activeConnections: [0, 1000],
      cycles: [0, 100000],
      powerConsumption: [0, 50000],
      bandwidth: [0, 10000]
    };

    if (ranges[property]) {
      const [min, max] = ranges[property];
      const clampedValue = Math.max(min, Math.min(max, value));
      return iotSimulator.updateDevice(dashboardType, deviceId, { [property]: clampedValue });
    }

    return iotSimulator.updateDevice(dashboardType, deviceId, { [property]: value });
  }

  /**
   * Set device mode (e.g., cool/heat, auto/manual, normal/standby)
   */
  static setMode(dashboardType, deviceId, mode) {
    const device = iotSimulator.getDevice(dashboardType, deviceId);
    if (!device) return null;

    const validModes = {
      thermostat: ['heat', 'cool', 'auto', 'off'],
      server: ['normal', 'standby', 'powered_off'],
      light: ['manual', 'auto', 'schedule'],
      climate: ['cool', 'heat', 'auto'],
      camera: ['record', 'standby', 'motion_detect'],
      lock: ['automatic', 'manual', 'locked'],
      robot: ['production', 'maintenance', 'idle'],
      compressor: ['normal', 'turbo', 'eco']
    };

    const typeKey = device.type;
    const validModesForType = validModes[typeKey] || [];

    if (validModesForType.includes(mode)) {
      return iotSimulator.updateDevice(dashboardType, deviceId, { mode });
    }

    return device;
  }

  /**
   * Set target value for climate devices
   */
  static setTargetTemperature(dashboardType, deviceId, targetTemp) {
    return this.adjustValue(dashboardType, deviceId, 'targetTemperature', targetTemp);
  }

  /**
   * Set brightness for lights
   */
  static setBrightness(dashboardType, deviceId, brightness) {
    return this.adjustValue(dashboardType, deviceId, 'brightness', brightness);
  }

  /**
   * Emergency stop - turns off device immediately
   */
  static emergencyStop(dashboardType, deviceId) {
    const device = iotSimulator.getDevice(dashboardType, deviceId);
    if (!device) return null;

    return iotSimulator.updateDevice(dashboardType, deviceId, {
      status: 'stopped',
      speed: 0,
      powerConsumption: 0,
      mode: 'emergency_stop'
    });
  }

  /**
   * Reset device to default state
   */
  static resetDevice(dashboardType, deviceId) {
    const device = iotSimulator.getDevice(dashboardType, deviceId);
    if (!device) return null;

    const resetState = {
      status: this.getDefaultStatus(device.type),
      speed: 0,
      cycles: 0,
      powerConsumption: 0,
      mode: this.getDefaultMode(device.type),
      error: null
    };

    return iotSimulator.updateDevice(dashboardType, deviceId, resetState);
  }

  /**
   * Get default status for device type
   */
  static getDefaultStatus(type) {
    const defaults = {
      server: 'online',
      network: 'online',
      robot: 'stopped',
      cnc: 'stopped',
      conveyor: 'stopped',
      climate: 'idle',
      light: 'off',
      lock: 'locked',
      camera: 'standby',
      power: 'charged',
      safety: 'closed',
      compressor: 'stopped'
    };
    return defaults[type] || 'offline';
  }

  /**
   * Get default mode for device type
   */
  static getDefaultMode(type) {
    const defaults = {
      thermostat: 'auto',
      server: 'normal',
      light: 'manual',
      climate: 'auto',
      camera: 'standby',
      lock: 'automatic',
      robot: 'idle',
      compressor: 'normal'
    };
    return defaults[type] || 'normal';
  }

  /**
   * Get control options for a device
   */
  static getDeviceControls(device) {
    const baseControls = {
      deviceId: device.id,
      name: device.name,
      type: device.type,
      status: device.status,
      isControlled: device.isControlled
    };

    if (!device.isControlled) {
      return {
        ...baseControls,
        controls: []
      };
    }

    // Add type-specific controls
    switch (device.type) {
      case 'server':
      case 'robot':
      case 'cnc':
      case 'conveyor':
      case 'compressor':
        return {
          ...baseControls,
          controls: [
            { action: 'toggle', label: 'Power', icon: 'power' },
            { action: 'emergencyStop', label: 'Emergency Stop', icon: 'stop' },
            { action: 'reset', label: 'Reset', icon: 'refresh' },
            { action: 'setMode', label: 'Mode', icon: 'settings', options: this.getAvailableModes(device.type) }
          ]
        };

      case 'thermostat':
        return {
          ...baseControls,
          controls: [
            { action: 'setTargetTemperature', label: 'Target Temp', icon: 'thermometer', min: 10, max: 35, value: device.targetTemperature },
            { action: 'setMode', label: 'Mode', icon: 'settings', options: ['heat', 'cool', 'auto', 'off'] }
          ]
        };

      case 'light':
        return {
          ...baseControls,
          controls: [
            { action: 'toggle', label: 'Power', icon: 'power' },
            { action: 'setBrightness', label: 'Brightness', icon: 'brightness', min: 0, max: 100, value: device.brightness },
            { action: 'setMode', label: 'Mode', icon: 'settings', options: ['manual', 'auto', 'schedule'] }
          ]
        };

      case 'lock':
        return {
          ...baseControls,
          controls: [
            { action: 'toggle', label: device.status === 'locked' ? 'Unlock' : 'Lock', icon: 'lock' },
            { action: 'setMode', label: 'Mode', icon: 'settings', options: ['automatic', 'manual'] }
          ]
        };

      case 'camera':
        return {
          ...baseControls,
          controls: [
            { action: 'toggle', label: 'Recording', icon: 'camera' },
            { action: 'setMode', label: 'Mode', icon: 'settings', options: ['record', 'standby', 'motion_detect'] }, 
            { action: 'reset', label: 'Clear Storage', icon: 'trash' }
          ]
        };

      case 'climate':
        return {
          ...baseControls,
          controls: [
            { action: 'toggle', label: 'Power', icon: 'power' },
            { action: 'setTargetTemperature', label: 'Target Temp', icon: 'thermometer', min: 10, max: 35, value: device.targetTemperature },
            { action: 'setMode', label: 'Mode', icon: 'settings', options: ['cool', 'heat', 'auto'] }
          ]
        };

      case 'network':
        return {
          ...baseControls,
          controls: [
            { action: 'toggle', label: 'Power', icon: 'power' },
            { action: 'reset', label: 'Reset', icon: 'refresh' }
          ]
        };

      default:
        return {
          ...baseControls,
          controls: [
            { action: 'toggle', label: 'Power', icon: 'power' }
          ]
        };
    }
  }

  /**
   * Get available modes for a device type
   */
  static getAvailableModes(type) {
    const modeMap = {
      thermostat: ['heat', 'cool', 'auto', 'off'],
      server: ['normal', 'standby', 'powered_off'],
      light: ['manual', 'auto', 'schedule'],
      climate: ['cool', 'heat', 'auto'],
      camera: ['record', 'standby', 'motion_detect'],
      lock: ['automatic', 'manual'],
      robot: ['production', 'maintenance', 'idle'],
      compressor: ['normal', 'turbo', 'eco'],
      cnc: ['production', 'maintenance'],
      conveyor: ['normal', 'slow', 'fast'],
      network: ['normal', 'monitoring']
    };
    return modeMap[type] || ['normal'];
  }

  /**
   * Check if device has critical issues
   */
  static getDeviceStatus(device) {
    if (!device) {
      return [];
    }

    const issues = [];

    // Temperature checks
    if (device.temperature > 80) issues.push({ level: 'danger', message: 'Critical temperature' });
    if (device.temperature > 70) issues.push({ level: 'warning', message: 'High temperature' });

    // CPU/Memory checks
    if (device.cpuUsage > 90) issues.push({ level: 'danger', message: 'CPU critical' });
    if (device.memoryUsage > 85) issues.push({ level: 'warning', message: 'Memory high' });

    // Vibration checks
    if (device.vibration > 2.5) issues.push({ level: 'danger', message: 'Excessive vibration' });
    if (device.vibration > 1.5) issues.push({ level: 'warning', message: 'High vibration' });

    // Power checks
    if (device.batteryLevel < 20) issues.push({ level: 'warning', message: 'Low battery' });
    if (device.batteryLevel < 10) issues.push({ level: 'danger', message: 'Critical battery' });

    // Storage checks
    if (device.storageUsed > 90) issues.push({ level: 'warning', message: 'Storage full' });

    // Network checks
    if (device.packetLoss > 2) issues.push({ level: 'warning', message: 'High packet loss' });
    if (device.packetLoss > 5) issues.push({ level: 'danger', message: 'Critical packet loss' });

    return issues;
  }
}

export default DeviceManager;
