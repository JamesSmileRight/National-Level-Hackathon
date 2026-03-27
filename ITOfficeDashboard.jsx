"use client";
import KpiCard from "./KpiCard";
import EnergyChart from "./EnergyChart";
import AlertTable from "./AlertTable";
import DeviceControlPanel from "./components/DeviceControlPanel";
import { itOfficeData } from "./demoData";
import useAlertResolution from "./useAlertResolution";

const statusColors = {
  critical: "bg-red-100 text-red-600 border-red-200",
  warning: "bg-amber-100 text-amber-600 border-amber-200",
  good: "bg-emerald-100 text-emerald-600 border-emerald-200",
};

function RoomCard({ room }) {
  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-stone-700">{room.name}</p>
        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border capitalize ${statusColors[room.status]}`}>
          {room.status}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-stone-50 rounded-lg p-2.5">
          <p className="text-[10px] text-stone-400 mb-0.5">Power</p>
          <p className="text-base font-bold text-stone-800">{room.kw} <span className="text-xs font-normal text-stone-400">kW</span></p>
        </div>
        <div className="bg-stone-50 rounded-lg p-2.5">
          <p className="text-[10px] text-stone-400 mb-0.5">Temp</p>
          <p className="text-base font-bold text-stone-800">{room.temp}°<span className="text-xs font-normal text-stone-400">C</span></p>
        </div>
        <div className="bg-stone-50 rounded-lg p-2.5">
          <p className="text-[10px] text-stone-400 mb-0.5">CO₂</p>
          <p className={`text-base font-bold ${room.co2 > 900 ? "text-amber-500" : "text-stone-800"}`}>
            {room.co2} <span className="text-xs font-normal text-stone-400">ppm</span>
          </p>
        </div>
        <div className="bg-stone-50 rounded-lg p-2.5">
          <p className="text-[10px] text-stone-400 mb-0.5">Humidity</p>
          <p className="text-base font-bold text-stone-800">{room.humidity}<span className="text-xs font-normal text-stone-400">%</span></p>
        </div>
      </div>
    </div>
  );
}

// Simple bar chart for rooms
function RoomBarChart({ rooms }) {
  const max = Math.max(...rooms.map((r) => r.kw));
  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5">
      <p className="text-sm font-semibold text-stone-700 mb-1">Power by Room</p>
      <p className="text-xs text-stone-400 mb-5">Current draw (kW)</p>
      <div className="space-y-3">
        {rooms.map((room) => (
          <div key={room.id}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-stone-600 font-medium">{room.name}</span>
              <span className="text-stone-400">{room.kw} kW</span>
            </div>
            <div className="h-2.5 bg-stone-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${(room.kw / max) * 100}%`,
                  backgroundColor: room.status === "critical" ? "#ef4444" : room.status === "warning" ? "#f59e0b" : "#1C3D2E",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Air quality gauge
function AirQualityCard({ rooms }) {
  const avg = Math.round(rooms.reduce((s, r) => s + r.co2, 0) / rooms.length);
  const level = avg < 700 ? "Good" : avg < 900 ? "Moderate" : "Poor";
  const levelColor = avg < 700 ? "text-emerald-600" : avg < 900 ? "text-amber-500" : "text-red-500";
  const pct = Math.min((avg / 1500) * 100, 100);

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5">
      <p className="text-sm font-semibold text-stone-700 mb-1">Avg Air Quality</p>
      <p className="text-xs text-stone-400 mb-4">CO₂ across all rooms</p>
      <div className="flex items-center gap-4">
        <div className="relative w-20 h-20 flex-shrink-0">
          <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
            <circle cx="40" cy="40" r="30" fill="none" stroke="#f5f5f4" strokeWidth="8" />
            <circle cx="40" cy="40" r="30" fill="none"
              stroke={avg < 700 ? "#10b981" : avg < 900 ? "#f59e0b" : "#ef4444"}
              strokeWidth="8" strokeLinecap="round"
              strokeDasharray={`${(pct / 100) * 188.5} 188.5`}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-xs font-bold text-stone-700">{avg}</p>
          </div>
        </div>
        <div>
          <p className={`text-2xl font-serif font-bold ${levelColor}`}>{level}</p>
          <p className="text-xs text-stone-400 mt-1">Avg CO₂: {avg} ppm</p>
          <p className="text-xs text-stone-400">Target: below 800 ppm</p>
        </div>
      </div>
    </div>
  );
}

export default function ITOfficeDashboard({ activeSection }) {
  const d = itOfficeData;
  const { openAlerts, resolvedAlerts, resolveAlert, reopenAlert } = useAlertResolution(
    "jj_alerts_it_office",
    d.alerts
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-stone-800">IT Office Overview</h1>
        <p className="text-stone-400 text-sm">NexaTech Ltd — 5 monitored rooms</p>
      </div>

      {(activeSection === "overview" || activeSection === "energy") && (
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <KpiCard label="Total kWh Today" value={d.kpis.totalKwh.toLocaleString()} sub="↓ 12% vs yesterday" subGood={true} accent="green"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h9l-1 8L21 10h-9l1-8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>}
          />
          <KpiCard label="Avg CO₂" value={`${d.kpis.avgCo2} ppm`} sub="Within healthy range" subGood={true} accent="green"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9.59 4.59A2 2 0 1 1 11 8H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>}
          />
          <KpiCard label="Active Devices" value={d.kpis.activeDevices} sub="2 devices offline" subGood={false} accent="amber"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" /><rect x="9" y="9" width="6" height="6" fill="currentColor" opacity="0.5" /></svg>}
          />
          <KpiCard label="Monthly Savings" value={`£${d.kpis.monthlySavings}`} sub="vs. pre-monitoring baseline" subGood={true} accent="green"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" /><path d="M12 7v10M9 9.5C9 8.1 10.3 7 12 7s3 1.1 3 2.5c0 2.5-3 3-3 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>}
          />
        </div>
      )}

      {(activeSection === "overview" || activeSection === "energy") && (
        <div className="grid lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <EnergyChart data={d.weeklyEnergy} title="Weekly Energy Trend" subtitle="kWh per day" />
          </div>
          <RoomBarChart rooms={d.rooms} />
        </div>
      )}

      {(activeSection === "overview" || activeSection === "airquality" || activeSection === "energy") && (
        <div>
          <h2 className="text-sm font-semibold text-stone-600 mb-3">Room Breakdown</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {d.rooms.map((room) => <RoomCard key={room.id} room={room} />)}
          </div>
        </div>
      )}

      {(activeSection === "overview" || activeSection === "airquality") && (
        <AirQualityCard rooms={d.rooms} />
      )}

      {(activeSection === "overview" || activeSection === "devices") && (
        <DeviceControlPanel dashboardType="it_office" title="IT Infrastructure - IoT Devices" />
      )}

      {(activeSection === "overview" || activeSection === "alerts") && (
        <div className="space-y-3">
          <AlertTable alerts={openAlerts} title="Office Alerts" onResolve={resolveAlert} />
          {resolvedAlerts.length > 0 && (
            <AlertTable alerts={resolvedAlerts} title="Resolved Alerts" onReopen={reopenAlert} />
          )}
        </div>
      )}
    </div>
  );
}
