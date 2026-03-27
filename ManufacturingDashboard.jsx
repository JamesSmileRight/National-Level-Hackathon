"use client";
import KpiCard from "./KpiCard";
import EnergyChart from "./EnergyChart";
import AlertTable from "./AlertTable";
import { manufacturingData } from "./demoData";
import DeviceControlPanel from "./components/DeviceControlPanel";
import useAlertResolution from "./useAlertResolution";

const machineStatusConfig = {
  running: { bg: "bg-emerald-100 text-emerald-700 border-emerald-200", label: "Running" },
  standby: { bg: "bg-amber-100 text-amber-700 border-amber-200", label: "Standby" },
  offline: { bg: "bg-stone-100 text-stone-500 border-stone-200", label: "Offline" },
};

function MachineCard({ machine }) {
  const cfg = machineStatusConfig[machine.status];
  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-4">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-sm font-semibold text-stone-700">{machine.name}</p>
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${cfg.bg}`}>
            {cfg.label}
          </span>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold text-stone-800">{machine.kw}</p>
          <p className="text-[10px] text-stone-400">kW</p>
        </div>
      </div>
      {machine.status === "running" && (
        <div>
          <div className="flex justify-between text-[10px] text-stone-400 mb-1">
            <span>Efficiency</span>
            <span className={machine.efficiency >= 85 ? "text-emerald-600" : "text-amber-500"}>{machine.efficiency}%</span>
          </div>
          <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${machine.efficiency}%`,
                backgroundColor: machine.efficiency >= 85 ? "#10b981" : "#f59e0b",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function EmissionIndicator({ status, value }) {
  const config = {
    good: { label: "Good", color: "#10b981", bg: "bg-emerald-50", border: "border-emerald-100", text: "text-emerald-600", pct: 30 },
    warning: { label: "Warning", color: "#f59e0b", bg: "bg-amber-50", border: "border-amber-100", text: "text-amber-600", pct: 64 },
    high: { label: "High", color: "#ef4444", bg: "bg-red-50", border: "border-red-100", text: "text-red-600", pct: 88 },
  };
  const cfg = config[status] || config.warning;

  return (
    <div className={`bg-white rounded-2xl border border-stone-100 shadow-sm p-5`}>
      <p className="text-sm font-semibold text-stone-700 mb-1">CO₂ Emissions</p>
      <p className="text-xs text-stone-400 mb-4">Tonnes per shift</p>
      <div className={`rounded-xl p-4 ${cfg.bg} border ${cfg.border} flex items-center gap-4`}>
        <div className="flex-1">
          <p className={`text-3xl font-serif font-bold ${cfg.text}`}>{value}</p>
          <p className={`text-xs mt-0.5 ${cfg.text}`}>t CO₂ — {cfg.label}</p>
        </div>
        <div className="relative w-14 h-14 flex-shrink-0">
          <svg viewBox="0 0 56 56" className="w-full -rotate-90">
            <circle cx="28" cy="28" r="22" fill="none" stroke="#e7e5e4" strokeWidth="5" />
            <circle cx="28" cy="28" r="22" fill="none" stroke={cfg.color}
              strokeWidth="5" strokeLinecap="round"
              strokeDasharray={`${(cfg.pct / 100) * 138} 138`}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-[11px] font-bold" style={{ color: cfg.color }}>{cfg.pct}%</p>
          </div>
        </div>
      </div>
      <p className="text-xs text-stone-400 mt-3">Daily target: 7.5 t CO₂</p>
    </div>
  );
}

function EnvironmentCard({ env }) {
  const metrics = [
    { label: "CO₂", value: env.co2, unit: "ppm", warn: env.co2 > 800 },
    { label: "PM2.5", value: env.pm25, unit: "μg/m³", warn: env.pm25 > 25 },
    { label: "Humidity", value: env.humidity, unit: "%", warn: env.humidity > 70 },
    { label: "Temperature", value: env.temperature, unit: "°C", warn: env.temperature > 30 },
    { label: "Noise", value: env.noiseDb, unit: "dB", warn: env.noiseDb > 80 },
  ];

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5">
      <p className="text-sm font-semibold text-stone-700 mb-4">Environmental Monitoring</p>
      <div className="space-y-3">
        {metrics.map((m) => (
          <div key={m.label} className="flex items-center justify-between">
            <span className="text-sm text-stone-500">{m.label}</span>
            <span className={`text-sm font-semibold ${m.warn ? "text-amber-500" : "text-stone-700"}`}>
              {m.value} <span className="text-xs font-normal text-stone-400">{m.unit}</span>
              {m.warn && <span className="ml-1.5 text-[10px] bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded-full">High</span>}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ManufacturingDashboard({ activeSection }) {
  const d = manufacturingData;
  const { openAlerts, resolvedAlerts, resolveAlert, reopenAlert } = useAlertResolution(
    "jj_alerts_manufacturing",
    d.alerts
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-stone-800">Manufacturing Dashboard</h1>
        <p className="text-stone-400 text-sm">Apex Manufacturing Co. — Factory floor monitoring</p>
      </div>

      {(activeSection === "overview" || activeSection === "energy") && (
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <KpiCard label="Total kWh Today" value={d.kpis.totalKwh.toLocaleString()} sub="Across all lines" subGood={true} accent="green"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h9l-1 8L21 10h-9l1-8z" stroke="currentColor" strokeWidth="1.5" /></svg>}
          />
          <KpiCard label="CO₂ Emissions" value={`${d.kpis.co2Emissions}t`} sub="↑ Approaching daily limit" subGood={false} accent="amber"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9.59 4.59A2 2 0 1 1 11 8H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>}
          />
          <KpiCard label="Active Lines" value={d.kpis.activeLines} sub="2 lines idle" subGood={false} accent="amber"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="2" y="7" width="20" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" /></svg>}
          />
          <KpiCard label="Daily Savings" value={`£${d.kpis.dailySavings}`} sub="vs. unoptimised baseline" subGood={true} accent="green"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" /></svg>}
          />
        </div>
      )}

      {(activeSection === "overview" || activeSection === "energy") && (
        <EnergyChart data={d.weeklyEnergy} title="Factory Weekly Energy" subtitle="kWh per day" />
      )}

      {(activeSection === "overview" || activeSection === "machines") && (
        <div className="space-y-5">
          <div>
            <h2 className="text-sm font-semibold text-stone-600 mb-3">Equipment Status</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {d.machines.map((m) => <MachineCard key={m.id} machine={m} />)}
            </div>
          </div>
          <DeviceControlPanel dashboardType="manufacturing" title="Production - IoT Equipment" />
        </div>
      )}

      {(activeSection === "overview" || activeSection === "environment") && (
        <div className="grid lg:grid-cols-2 gap-5">
          <EmissionIndicator status={d.kpis.emissionStatus} value={d.kpis.co2Emissions} />
          <EnvironmentCard env={d.environment} />
        </div>
      )}

      {(activeSection === "overview" || activeSection === "alerts") && (
        <div className="space-y-3">
          <AlertTable alerts={openAlerts} title="Safety & Production Alerts" onResolve={resolveAlert} />
          {resolvedAlerts.length > 0 && (
            <AlertTable alerts={resolvedAlerts} title="Resolved Alerts" onReopen={reopenAlert} />
          )}
        </div>
      )}
    </div>
  );
}
