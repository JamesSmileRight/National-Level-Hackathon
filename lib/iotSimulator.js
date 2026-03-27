/**
 * IoT Data Simulator - Generates realistic fake IoT data with anomalies
 * Updates every 10 seconds with patterns, trends, and occasional spikes
 */

class IotSimulator {
  constructor() {
    this.devices = {};
    this.updateInterval = 10000; // 10 seconds
    this.isRunning = false;
    this.listeners = [];
  }

  /**
   * Initialize IoT devices for all dashboard types
   */
  initializeDevices() {
    this.devices = {
      it_office: this.createItOfficeDevices(),
      manufacturing: this.createManufacturingDevices(),
      home: this.createHomeDevices(),
      admin: this.createAdminDevices()
    };
    return this.devices;
  }

  /**
   * IT Office Devices: Servers, network, AC, power
   */
  createItOfficeDevices() {
    return {
      'server-001': {
        id: 'server-001',
        name: 'Main Server',
        type: 'server',
        status: 'online',
        cpuUsage: 45,
        memoryUsage: 62,
        temperature: 38,
        powerConsumption: 850,
        uptime: 45000,
        mode: 'normal',
        isControlled: true,
        baselineCpu: 40,
        baselineMemory: 60
      },
      'server-002': {
        id: 'server-002',
        name: 'Backup Server',
        type: 'server',
        status: 'online',
        cpuUsage: 20,
        memoryUsage: 48,
        temperature: 35,
        powerConsumption: 620,
        uptime: 45000,
        mode: 'standby',
        isControlled: true,
        baselineCpu: 18,
        baselineMemory: 45
      },
      'network-switch': {
        id: 'network-switch',
        name: 'Network Switch',
        type: 'network',
        status: 'online',
        packetLoss: 0.1,
        bandwidth: 4500,
        activeConnections: 28,
        temperature: 32,
        powerConsumption: 180,
        mode: 'monitoring',
        isControlled: true
      },
      'ac-unit': {
        id: 'ac-unit',
        name: 'AC Unit',
        type: 'climate',
        status: 'running',
        temperature: 22,
        targetTemperature: 22,
        humidity: 45,
        powerConsumption: 3200,
        mode: 'cool',
        isControlled: true
      },
      'ups-system': {
        id: 'ups-system',
        name: 'UPS Battery',
        type: 'power',
        status: 'charged',
        batteryLevel: 98,
        powerInput: 15000,
        powerOutput: 0,
        estimatedBackupTime: 480,
        mode: 'normal',
        isControlled: true
      }
    };
  }

  /**
   * Manufacturing Devices: Machinery, production lines, safety
   */
  createManufacturingDevices() {
    return {
      'machine-001': {
        id: 'machine-001',
        name: 'Assembly Robot A',
        type: 'robot',
        status: 'running',
        cycles: 284,
        speed: 95,
        vibration: 1.2,
        temperature: 48,
        pressure: 6.8,
        mode: 'production',
        isControlled: true,
        cycleTarget: 300
      },
      'machine-002': {
        id: 'machine-002',
        name: 'CNC Machine',
        type: 'cnc',
        status: 'running',
        spindle: 3500,
        temperature: 52,
        vibration: 0.9,
        pressure: 7.2,
        mode: 'production',
        isControlled: true
      },
      'conveyor-01': {
        id: 'conveyor-01',
        name: 'Conveyor Belt A',
        type: 'conveyor',
        status: 'running',
        speed: 0.8,
        temperature: 35,
        load: 78,
        vibration: 0.5,
        mode: 'normal',
        isControlled: true
      },
      'safety-gate': {
        id: 'safety-gate',
        name: 'Safety Gate 1',
        type: 'safety',
        status: 'closed',
        sensorA: true,
        sensorB: true,
        mode: 'normal',
        isControlled: true
      },
      'compressor': {
        id: 'compressor',
        name: 'Air Compressor',
        type: 'compressor',
        status: 'running',
        pressure: 8.5,
        temperature: 55,
        flow: 350,
        powerConsumption: 7500,
        mode: 'normal',
        isControlled: true
      }
    };
  }

  /**
   * Home Devices: Smart home, climate, security
   */
  createHomeDevices() {
    return {
      'thermostat-01': {
        id: 'thermostat-01',
        name: 'Main Thermostat',
        type: 'thermostat',
        status: 'heating',
        temperature: 20,
        targetTemperature: 22,
        humidity: 50,
        mode: 'heat',
        isControlled: true
      },
      'light-living': {
        id: 'light-living',
        name: 'Living Room Light',
        type: 'light',
        status: 'on',
        brightness: 85,
        mode: 'manual',
        isControlled: true
      },
      'light-bedroom': {
        id: 'light-bedroom',
        name: 'Bedroom Light',
        type: 'light',
        status: 'off',
        brightness: 0,
        mode: 'manual',
        isControlled: true
      },
      'security-camera': {
        id: 'security-camera',
        name: 'Front Door Camera',
        type: 'camera',
        status: 'recording',
        resolution: '1080p',
        storageUsed: 42,
        motion: false,
        mode: 'record',
        isControlled: true
      },
      'smart-lock': {
        id: 'smart-lock',
        name: 'Front Door Lock',
        type: 'lock',
        status: 'locked',
        batteryLevel: 85,
        mode: 'automatic',
        isControlled: true
      }
    };
  }

  /**
   * Admin Platform Devices: Aggregated status
   */
  createAdminDevices() {
    return {
      'platform-health': {
        id: 'platform-health',
        name: 'Platform Health',
        type: 'platform',
        status: 'healthy',
        uptime: 99.9,
        responseTime: 45,
        errorRate: 0.05,
        activeUsers: 12,
        mode: 'monitor',
        isControlled: false
      }
    };
  }

  /**
   * Generate realistic data with anomalies and patterns
   */
  simulateUpdate() {
    const timestamp = new Date();

    // Update each dashboard's devices
    Object.keys(this.devices).forEach(dashboardType => {
      const deviceList = this.devices[dashboardType];
      Object.keys(deviceList).forEach(deviceId => {
        const device = deviceList[deviceId];
        this.updateDeviceData(device, timestamp);
      });
    });

    // Notify all listeners
    this.notifyListeners();
  }

  /**
   * Update individual device data with realistic patterns
   */
  updateDeviceData(device, timestamp) {
    const hour = timestamp.getHours();
    const minute = timestamp.getMinutes();
    const second = timestamp.getSeconds();
    const timeOfDay = hour + minute / 60;

    // Probability of anomaly (5% chance)
    const hasAnomaly = Math.random() < 0.05;

    switch (device.type) {
      case 'server':
        this.simulateServer(device, timeOfDay, hasAnomaly);
        break;
      case 'network':
        this.simulateNetwork(device, hasAnomaly);
        break;
      case 'climate':
        this.simulateClimate(device, timeOfDay, hasAnomaly);
        break;
      case 'power':
        this.simulatePower(device, timeOfDay);
        break;
      case 'robot':
        this.simulateRobot(device, hasAnomaly);
        break;
      case 'cnc':
        this.simulateCNC(device, hasAnomaly);
        break;
      case 'conveyor':
        this.simulateConveyor(device, hasAnomaly);
        break;
      case 'safety':
        this.simulateSafety(device, hasAnomaly);
        break;
      case 'compressor':
        this.simulateCompressor(device, hasAnomaly);
        break;
      case 'thermostat':
        this.simulateThermostat(device, timeOfDay, hasAnomaly);
        break;
      case 'light':
        // Lights controlled manually, no auto update
        break;
      case 'camera':
        this.simulateCamera(device, hasAnomaly);
        break;
      case 'lock':
        // Locks don't auto-update
        break;
      case 'platform':
        this.simulatePlatform(device, timeOfDay);
        break;
    }
  }

  /**
   * Server simulation: CPU/Memory vary with workload
   */
  simulateServer(device, timeOfDay, hasAnomaly) {
    // Business hours (9-17) = higher load
    const loadFactor = timeOfDay >= 9 && timeOfDay <= 17 ? 1.3 : 0.7;

    if (hasAnomaly) {
      device.cpuUsage = Math.min(99, device.baselineCpu * loadFactor + Math.random() * 40);
      device.memoryUsage = Math.min(95, device.baselineMemory + Math.random() * 30);
      device.temperature = Math.min(90, device.temperature + Math.random() * 15);
    } else {
      device.cpuUsage = device.baselineCpu * loadFactor + (Math.random() - 0.5) * 8;
      device.memoryUsage = device.baselineMemory + (Math.random() - 0.5) * 5;
      device.temperature = 35 + Math.random() * 8;
    }

    device.cpuUsage = Math.max(5, device.cpuUsage);
    device.memoryUsage = Math.max(20, device.memoryUsage);
  }

  /**
   * Network simulation: Packet loss and bandwidth vary
   */
  simulateNetwork(device, hasAnomaly) {
    if (hasAnomaly) {
      device.packetLoss = Math.random() * 5; // Up to 5% loss
      device.bandwidth = Math.random() * 8000; // Usage jumps
    } else {
      device.packetLoss = Math.random() * 0.3;
      device.bandwidth = 3000 + Math.random() * 2000;
    }

    device.activeConnections = Math.floor(20 + Math.random() * 15);
  }

  /**
   * Climate control simulation
   */
  simulateClimate(device, timeOfDay, hasAnomaly) {
    // Gradually move towards target
    const diff = device.targetTemperature - device.temperature;
    device.temperature += diff * 0.1 + (Math.random() - 0.5) * 0.5;

    if (hasAnomaly) {
      device.temperature += (Math.random() - 0.5) * 5;
    }

    device.humidity = 40 + Math.random() * 20;
  }

  /**
   * Power simulation
   */
  simulatePower(device, timeOfDay) {
    // Battery level stable when not in use
    device.batteryLevel = Math.max(95, device.batteryLevel - 0.1);
  }

  /**
   * Robot simulation: Cycles increase, temperature varies
   */
  simulateRobot(device, hasAnomaly) {
    if (device.status === 'running') {
      device.cycles += Math.floor(Math.random() * 3);

      if (hasAnomaly) {
        device.vibration = 2 + Math.random() * 3;
        device.temperature = Math.min(95, device.temperature + Math.random() * 10);
      } else {
        device.vibration = 0.8 + Math.random() * 0.8;
        device.temperature = 45 + Math.random() * 6;
      }
    }
  }

  /**
   * CNC machine simulation
   */
  simulateCNC(device, hasAnomaly) {
    if (device.status === 'running') {
      device.spindle = 3000 + Math.random() * 1500;

      if (hasAnomaly) {
        device.vibration = 2 + Math.random() * 2;
        device.temperature = Math.min(90, device.temperature + Math.random() * 12);
      } else {
        device.vibration = 0.5 + Math.random() * 1;
        device.temperature = 50 + Math.random() * 8;
      }
    }
  }

  /**
   * Conveyor belt simulation
   */
  simulateConveyor(device, hasAnomaly) {
    if (device.status === 'running') {
      device.load = 60 + Math.random() * 35;

      if (hasAnomaly) {
        device.vibration = 1.5 + Math.random() * 2;
      } else {
        device.vibration = 0.3 + Math.random() * 0.6;
      }
    }
  }

  /**
   * Safety gate simulation: Doors stay open/closed
   */
  simulateSafety(device, hasAnomaly) {
    if (hasAnomaly && Math.random() < 0.1) {
      // Occasional sensor glitch
      device.sensorA = !device.sensorA;
    }
    device.sensorB = device.sensorA; // Synchronized
  }

  /**
   * Compressor simulation
   */
  simulateCompressor(device, hasAnomaly) {
    if (device.status === 'running') {
      device.pressure = 8 + Math.random() * 1;
      device.flow = 300 + Math.random() * 100;

      if (hasAnomaly) {
        device.temperature = Math.min(100, device.temperature + Math.random() * 15);
      } else {
        device.temperature = 50 + Math.random() * 10;
      }
    }
  }

  /**
   * Thermostat simulation: Heating/cooling towards target
   */
  simulateThermostat(device, timeOfDay, hasAnomaly) {
    const diff = device.targetTemperature - device.temperature;
    device.temperature += diff * 0.05 + (Math.random() - 0.5) * 0.3;

    if (hasAnomaly) {
      device.temperature += (Math.random() - 0.5) * 3;
    }

    device.humidity = 45 + Math.random() * 20;
  }

  /**
   * Security camera simulation: Motion detection, storage
   */
  simulateCamera(device, hasAnomaly) {
    device.storageUsed = Math.min(99, device.storageUsed + 0.5 + Math.random() * 2);
    device.motion = hasAnomaly && Math.random() < 0.3; // 30% chance of motion during anomaly
  }

  /**
   * Platform health simulation
   */
  simulatePlatform(device, timeOfDay) {
    const loadFactor = timeOfDay >= 9 && timeOfDay <= 17 ? 1.2 : 0.8;
    device.responseTime = 30 + Math.random() * 40 * loadFactor;
    device.errorRate = Math.random() * 0.2;
    device.activeUsers = Math.floor(5 + Math.random() * 20 * loadFactor);
  }

  /**
   * Register listener for device updates
   */
  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  /**
   * Notify all listeners of device updates
   */
  notifyListeners() {
    this.listeners.forEach(callback => {
      callback(this.devices);
    });
  }

  /**
   * Start the simulator (auto-update every 10 seconds)
   */
  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.simulationTimer = setInterval(() => {
      this.simulateUpdate();
    }, this.updateInterval);
    console.log('IoT Simulator started');
  }

  /**
   * Stop the simulator
   */
  stop() {
    if (this.isRunning) {
      clearInterval(this.simulationTimer);
      this.isRunning = false;
      console.log('IoT Simulator stopped');
    }
  }

  /**
   * Get device by ID
   */
  getDevice(dashboardType, deviceId) {
    return this.devices[dashboardType]?.[deviceId];
  }

  /**
   * Update device manually (for controls)
   */
  updateDevice(dashboardType, deviceId, updates) {
    const device = this.getDevice(dashboardType, deviceId);
    if (device) {
      Object.assign(device, updates);
      this.notifyListeners();
      return device;
    }
    return null;
  }

  /**
   * Get all devices for a dashboard
   */
  getDevicesByDashboard(dashboardType) {
    return this.devices[dashboardType] || {};
  }

  /**
   * Set update frequency (in milliseconds)
   */
  setUpdateFrequency(ms) {
    this.updateInterval = ms;
    if (this.isRunning) {
      this.stop();
      this.start();
    }
  }
}

// Export singleton instance
export const iotSimulator = new IotSimulator();
