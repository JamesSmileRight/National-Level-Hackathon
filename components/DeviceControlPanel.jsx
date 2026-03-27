'use client';

import { useIotDevicesWithFirestore } from '../lib/useIotDevicesWithFirebase';
import DeviceCard from './DeviceCard';

/**
 * Device Control Panel - manages all IoT devices for a dashboard
 */
export default function DeviceControlPanel({ dashboardType, title = 'IoT Devices', useFirebase = true }) {
  const {
    deviceList,
    deviceControls,
    loading,
    isSyncingToFirebase,
    toggleDevice,
    setTargetTemperature,
    setBrightness,
    setMode,
    emergencyStop,
    reset,
    adjustValue
  } = useIotDevicesWithFirestore(dashboardType, useFirebase);

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-stone-200 p-8">
        <div className="text-center">
          <p className="text-stone-500">Loading devices...</p>
        </div>
      </div>
    );
  }

  if (deviceList.length === 0) {
    return (
      <div className="bg-white rounded-lg border border-stone-200 p-8">
        <div className="text-center">
          <p className="text-stone-500">No devices available for this dashboard</p>
        </div>
      </div>
    );
  }

  // Group devices by type
  const groupedDevices = deviceList.reduce((acc, device) => {
    const type = device.type;
    if (!acc[type]) acc[type] = [];
    acc[type].push(device);
    return acc;
  }, {});

  // Count issues across all devices
  const totalIssues = deviceControls.reduce((sum, ctrl) => sum + (ctrl.issues?.length || 0), 0);
  const criticalIssues = deviceControls.reduce((sum, ctrl) => {
    const critical = ctrl.issues?.filter(i => i.level === 'danger') || [];
    return sum + critical.length;
  }, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold text-stone-900">{title}</h2>
          <p className="text-sm text-stone-500 mt-1">
            {deviceList.length} device{deviceList.length !== 1 ? 's' : ''} {totalIssues > 0 && `• ${criticalIssues} critical issue${criticalIssues !== 1 ? 's' : ''}`}
          </p>
        </div>
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
          isSyncingToFirebase
            ? 'bg-blue-50 text-blue-700 border-blue-200'
            : 'bg-stone-50 text-stone-500 border-stone-200'
        }`}>
          {isSyncingToFirebase ? 'Firebase Sync On' : 'Local Simulator'}
        </span>
      </div>

      {/* Status Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white rounded-lg border border-stone-200 p-4">
          <p className="text-sm text-stone-600">Total Devices</p>
          <p className="text-2xl font-bold text-stone-900 mt-1">{deviceList.length}</p>
        </div>
        <div className="bg-white rounded-lg border border-stone-200 p-4">
          <p className="text-sm text-stone-600">Running</p>
          <p className="text-2xl font-bold text-moss-600 mt-1">
            {deviceList.filter(d => d.status === 'running' || d.status === 'online' || d.status === 'on' || d.status === 'recording' || d.status === 'healthy').length}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-stone-200 p-4">
          <p className="text-sm text-stone-600">Warnings</p>
          <p className={`text-2xl font-bold mt-1 ${totalIssues > 0 ? 'text-orange-600' : 'text-stone-600'}`}>
            {deviceControls.reduce((sum, ctrl) => {
              const warnings = ctrl.issues?.filter(i => i.level === 'warning') || [];
              return sum + warnings.length;
            }, 0)}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-stone-200 p-4">
          <p className="text-sm text-stone-600">Critical</p>
          <p className={`text-2xl font-bold mt-1 ${criticalIssues > 0 ? 'text-red-600' : 'text-stone-600'}`}>
            {criticalIssues}
          </p>
        </div>
      </div>

      {/* Device Groups */}
      {Object.entries(groupedDevices).map(([deviceType, devices]) => (
        <div key={deviceType} className="space-y-3">
          <h3 className="text-lg font-semibold text-stone-900 capitalize">
            {deviceType.replace(/_/g, ' ')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {devices.map((device) => {
              const controls = deviceControls.find(c => c.deviceId === device.id);
              return (
                <DeviceCard
                  key={device.id}
                  device={device}
                  controls={controls}
                  issues={controls?.issues || []}
                  onToggle={toggleDevice}
                  onSetTargetTemperature={setTargetTemperature}
                  onSetBrightness={setBrightness}
                  onSetMode={setMode}
                  onEmergencyStop={emergencyStop}
                  onReset={reset}
                  onAdjustValue={adjustValue}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
