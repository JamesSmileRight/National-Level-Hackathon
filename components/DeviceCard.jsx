'use client';

import { useState } from 'react';

/**
 * Device Card - displays a single device with controls
 */
export default function DeviceCard({
  device,
  controls,
  issues,
  onToggle,
  onSetTargetTemperature,
  onSetBrightness,
  onSetMode,
  onEmergencyStop,
  onReset,
  onAdjustValue
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const statusColors = {
    healthy: 'bg-green-100 text-green-800',
    online: 'bg-green-100 text-green-800',
    offline: 'bg-red-100 text-red-800',
    running: 'bg-green-100 text-green-800',
    stopped: 'bg-gray-100 text-gray-800',
    on: 'bg-green-100 text-green-800',
    off: 'bg-gray-100 text-gray-800',
    open: 'bg-yellow-100 text-yellow-800',
    closed: 'bg-blue-100 text-blue-800',
    locked: 'bg-blue-100 text-blue-800',
    unlocked: 'bg-yellow-100 text-yellow-800',
    recording: 'bg-red-100 text-red-800',
    standby: 'bg-gray-100 text-gray-800',
    heating: 'bg-orange-100 text-orange-800',
    idle: 'bg-gray-100 text-gray-800',
    charged: 'bg-green-100 text-green-800',
    discharging: 'bg-yellow-100 text-yellow-800'
  };

  const statusColor = statusColors[device.status] || 'bg-gray-100 text-gray-800';

  // Get highest severity issue
  const topIssue = issues?.[0];
  const issueColors = {
    danger: 'bg-red-100 border-red-300 text-red-800',
    warning: 'bg-yellow-100 border-yellow-300 text-yellow-800',
    info: 'bg-blue-100 border-blue-300 text-blue-800'
  };

  return (
    <div className="bg-white rounded-lg border border-stone-200 overflow-hidden hover:shadow-md transition-shadow" data-testid={`device-card-${device.id}`}>
      {/* Header */}
      <div
        className="p-4 cursor-pointer hover:bg-stone-50"
        onClick={() => setIsExpanded(!isExpanded)}
        data-testid={`device-card-header-${device.id}`}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-stone-900">{device.name}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor}`} data-testid={`device-status-${device.id}`}>
                {device.status}
              </span>
            </div>
            <p className="text-sm text-stone-500 mt-1">{device.type}</p>
          </div>
          <button
            className="text-stone-500 hover:text-stone-700"
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
          >
            {isExpanded ? '▼' : '▶'}
          </button>
        </div>

        {/* Top Issue Badge */}
        {topIssue && (
          <div className={`mt-3 p-2 rounded-md border ${issueColors[topIssue.level]}`}>
            <p className="text-sm font-medium">{topIssue.message}</p>
          </div>
        )}
      </div>

      {/* Expandable Controls */}
      {isExpanded && (
        <div className="border-t border-stone-200 p-4 bg-stone-50 space-y-4">
          {/* Device Details */}
          <DeviceDetails device={device} />

          {/* Control Buttons */}
          {controls?.controls && (
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-stone-700">Controls</h4>
              <div className="grid grid-cols-2 gap-2">
                {controls.controls.map((control, idx) => (
                  <ControlButton
                    key={idx}
                    control={control}
                    device={device}
                    onToggle={onToggle}
                    onSetTargetTemperature={onSetTargetTemperature}
                    onSetBrightness={onSetBrightness}
                    onSetMode={onSetMode}
                    onEmergencyStop={onEmergencyStop}
                    onReset={onReset}
                    onAdjustValue={onAdjustValue}
                  />
                ))}
              </div>
            </div>
          )}

          {/* All Issues */}
          {issues && issues.length > 0 && (
            <div className="pt-3 border-t border-stone-200">
              <h4 className="text-sm font-semibold text-stone-700 mb-2">Issues ({issues.length})</h4>
              <div className="space-y-2">
                {issues.map((issue, idx) => (
                  <div key={idx} className={`p-2 rounded-md border text-sm ${issueColors[issue.level]}`}>
                    {issue.message}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Device Details - shows key metrics
 */
function DeviceDetails({ device }) {
  const details = [];

  // Extract key metrics based on device type
  if (device.cpuUsage !== undefined) details.push({ label: 'CPU', value: `${device.cpuUsage.toFixed(1)}%`, color: 'text-blue-600' });
  if (device.memoryUsage !== undefined) details.push({ label: 'Memory', value: `${device.memoryUsage.toFixed(1)}%`, color: 'text-purple-600' });
  if (device.temperature !== undefined) details.push({ label: 'Temp', value: `${device.temperature.toFixed(1)}°C`, color: device.temperature > 70 ? 'text-red-600' : 'text-orange-600' });
  if (device.powerConsumption !== undefined) details.push({ label: 'Power', value: `${device.powerConsumption.toFixed(0)}W`, color: 'text-yellow-600' });
  if (device.cycles !== undefined) details.push({ label: 'Cycles', value: `${device.cycles}`, color: 'text-green-600' });
  if (device.vibration !== undefined) details.push({ label: 'Vibration', value: `${device.vibration.toFixed(2)}`, color: device.vibration > 1.5 ? 'text-red-600' : 'text-stone-600' });
  if (device.batteryLevel !== undefined) details.push({ label: 'Battery', value: `${device.batteryLevel.toFixed(0)}%`, color: device.batteryLevel < 20 ? 'text-red-600' : 'text-green-600' });
  if (device.brightness !== undefined) details.push({ label: 'Brightness', value: `${device.brightness}%`, color: 'text-yellow-600' });
  if (device.humidity !== undefined) details.push({ label: 'Humidity', value: `${device.humidity.toFixed(0)}%`, color: 'text-blue-600' });
  if (device.storageUsed !== undefined) details.push({ label: 'Storage', value: `${device.storageUsed.toFixed(0)}%`, color: device.storageUsed > 90 ? 'text-red-600' : 'text-stone-600' });
  if (device.bandwidth !== undefined) details.push({ label: 'Bandwidth', value: `${device.bandwidth.toFixed(0)}Mbps`, color: 'text-blue-600' });
  if (device.packetLoss !== undefined) details.push({ label: 'Packet Loss', value: `${device.packetLoss.toFixed(2)}%`, color: device.packetLoss > 2 ? 'text-red-600' : 'text-stone-600' });

  if (details.length === 0) return null;

  return (
    <div className="grid grid-cols-2 gap-3">
      {details.map((detail, idx) => (
        <div key={idx} className="bg-white p-2 rounded-md">
          <p className="text-xs text-stone-600">{detail.label}</p>
          <p className={`text-sm font-semibold ${detail.color}`}>{detail.value}</p>
        </div>
      ))}
    </div>
  );
}

/**
 * Control Button - renders different control types
 */
function ControlButton({
  control,
  device,
  onToggle,
  onSetTargetTemperature,
  onSetBrightness,
  onSetMode,
  onEmergencyStop,
  onReset,
  onAdjustValue
}) {
  const [showOptions, setShowOptions] = useState(false);

  const buttonBaseClass = 'w-full px-3 py-2 rounded-md text-sm font-medium transition-colors';

  const handleToggle = () => {
    onToggle(device.id);
  };

  const handleEmergencyStop = () => {
    if (window.confirm('Are you sure? This will stop the device immediately.')) {
      onEmergencyStop(device.id);
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset device to default state?')) {
      onReset(device.id);
    }
  };

  if (control.action === 'toggle') {
    return (
      <button
        onClick={handleToggle}
        className={`${buttonBaseClass} ${
          device.status === 'offline' || device.status === 'stopped' || device.status === 'off' || device.status === 'unlocked'
            ? 'bg-stone-200 hover:bg-stone-300 text-stone-800'
            : 'bg-moss-500 hover:bg-moss-600 text-white'
        }`}
        data-testid={`toggle-${device.id}`}
      >
        {control.label}
      </button>
    );
  }

  if (control.action === 'emergencyStop') {
    return (
      <button
        onClick={handleEmergencyStop}
        className={`${buttonBaseClass} bg-red-500 hover:bg-red-600 text-white`}
      >
        {control.label}
      </button>
    );
  }

  if (control.action === 'reset') {
    return (
      <button
        onClick={handleReset}
        className={`${buttonBaseClass} bg-stone-300 hover:bg-stone-400 text-stone-800`}
      >
        {control.label}
      </button>
    );
  }

  if (control.action === 'setTargetTemperature') {
    return (
      <div className="col-span-2">
        <label className="text-sm font-medium text-stone-700 block mb-2">{control.label}</label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={control.min}
            max={control.max}
            value={control.value}
            onChange={(e) => onSetTargetTemperature(device.id, parseFloat(e.target.value))}
            className="flex-1"
          />
          <span className="text-sm font-semibold text-stone-900 min-w-[45px]">{control.value}°C</span>
        </div>
      </div>
    );
  }

  if (control.action === 'setBrightness') {
    return (
      <div className="col-span-2">
        <label className="text-sm font-medium text-stone-700 block mb-2">{control.label}</label>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={control.min}
            max={control.max}
            value={control.value}
            onChange={(e) => onSetBrightness(device.id, parseInt(e.target.value))}
            className="flex-1"
          />
          <span className="text-sm font-semibold text-stone-900 min-w-[35px]">{control.value}%</span>
        </div>
      </div>
    );
  }

  if (control.action === 'setMode') {
    return (
      <div className="col-span-2 relative">
        <label className="text-sm font-medium text-stone-700 block mb-2">{control.label}</label>
        <button
          onClick={() => setShowOptions(!showOptions)}
          className={`${buttonBaseClass} w-full bg-stone-200 hover:bg-stone-300 text-steel-800 text-left flex justify-between items-center`}
        >
          <span>{device.mode || 'Select'}</span>
          <span>{showOptions ? '▲' : '▼'}</span>
        </button>
        {showOptions && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-stone-200 rounded-md shadow-lg z-10">
            {control.options.map((option) => (
              <button
                key={option}
                onClick={() => {
                  onSetMode(device.id, option);
                  setShowOptions(false);
                }}
                className="w-full text-left px-3 py-2 hover:bg-stone-100 text-sm"
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return null;
}
