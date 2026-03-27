"use client";
import KpiCard from "./KpiCard";
import EnergyChart from "./EnergyChart";
import AlertTable from "./AlertTable";
import { homeData } from "./demoData";
import DeviceControlPanel from "./components/DeviceControlPanel";
import useAlertResolution from "./useAlertResolution";

function RoomClimateCard({ room }) {
  const co2Status = room.co2 < 600 ? "Good" : room.co2 < 800 ? "Ok" : "High";
  const co2Color = room.co2 < 600 ? "text-emerald-600" : room.co2 < 800 ? "text-amber-500" : "text-red-500";

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-stone-700">{room.name}</p>
        <p className="text-base font-bold text-stone-800">{room.kw} <span className="text-xs font-normal text-stone-400">kW</span></p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="text-center bg-stone-50 rounded-lg py-2">
          <p className="text-base font-bold text-stone-700">{room.temp}°</p>
          <p className="text-[10px] text-stone-400">Temp</p>
        </div>
        <div className="text-center bg-stone-50 rounded-lg py-2">
          <p className={`text-base font-bold ${co2Color}`}>{co2Status}</p>
          <p className="text-[10px] text-stone-400">Air</p>
        </div>
        <div className="text-center bg-stone-50 rounded-lg py-2">
          <p className="text-base font-bold text-stone-700">{room.humidity}%</p>
          <p className="text-[10px] text-stone-400">Humid</p>
        </div>
      </div>
    </div>
  );
}

function ClimateOverview({ rooms }) {
  const avgTemp = (rooms.reduce((s, r) => s + r.temp, 0) / rooms.length).toFixed(1);
  const avgCo2 = Math.round(rooms.reduce((s, r) => s + r.co2, 0) / rooms.length);
  const avgHumidity = Math.round(rooms.reduce((s, r) => s + r.humidity, 0) / rooms.length);

  const gauges = [
    { label: "Avg Temp", value: `${avgTemp}°C`, pct: ((avgTemp - 15) / 15) * 100, color: "#1C3D2E", note: "Comfortable" },
    { label: "Avg CO₂", value: `${avgCo2} ppm`, pct: (avgCo2 / 1200) * 100, color: avgCo2 > 700 ? "#f59e0b" : "#10b981", note: avgCo2 > 700 ? "Slightly elevated" : "Healthy" },
    { label: "Avg Humidity", value: `${avgHumidity}%`, pct: avgHumidity, color: "#1C3D2E", note: "Normal range" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5">
      <p className="text-sm font-semibold text-stone-700 mb-5">Home Climate Overview</p>
      <div className="space-y-5">
        {gauges.map((g) => (
          <div key={g.label}>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-stone-500 font-medium">{g.label}</span>
              <span className="text-stone-700 font-semibold">{g.value}</span>
            </div>
            <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{ width: `${Math.min(g.pct, 100)}%`, backgroundColor: g.color }}
              />
            </div>
            <p className="text-[10px] text-stone-400 mt-1">{g.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomeDashboard({ activeSection }) {
  const d = homeData;
  const { openAlerts, resolvedAlerts, resolveAlert, reopenAlert } = useAlertResolution(
    "jj_alerts_home",
    d.alerts
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-stone-800">Smart Home Dashboard</h1>
        <p className="text-stone-400 text-sm">James Osei — 5 monitored rooms</p>
      </div>

      {(activeSection === "overview" || activeSection === "energy") && (
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          <KpiCard label="kWh Today" value={d.kpis.todayKwh} sub="Normal usage" subGood={true} accent="green"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h9l-1 8L21 10h-9l1-8z" stroke="currentColor" strokeWidth="1.5" /></svg>}
          />
          <KpiCard label="Monthly Bill (est.)" value={`£${d.kpis.monthlyBill}`} sub="On track" subGood={true} accent="green"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" /></svg>}
          />
          <KpiCard label="Avg Temperature" value={`${d.kpis.avgTemp}°C`} sub="Comfortable" subGood={true} accent="blue"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2v10M12 18a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" stroke="currentColor" strokeWidth="1.5" /></svg>}
          />
          <KpiCard label="Avg CO₂" value={`${d.kpis.avgCo2} ppm`} sub="Healthy indoor air" subGood={true} accent="green"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9.59 4.59A2 2 0 1 1 11 8H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>}
          />
        </div>
      )}

      {(activeSection === "overview" || activeSection === "energy") && (
        <EnergyChart data={d.weeklyEnergy} title="Home Energy This Week" subtitle="kWh per day" color="#4A7C59" />
      )}

      {(activeSection === "overview" || activeSection === "airquality") && (
        <div className="grid lg:grid-cols-3 gap-5">
          <ClimateOverview rooms={d.rooms} />
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-stone-600 mb-3">Room Climate</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {d.rooms.map((room) => <RoomClimateCard key={room.id} room={room} />)}
            </div>
          </div>
        </div>
      )}

      {(activeSection === "overview" || activeSection === "devices") && (
        <DeviceControlPanel dashboardType="home" title="Smart Home - IoT Devices" />
      )}

      {(activeSection === "overview" || activeSection === "alerts") && (
        <div className="space-y-3">
          <AlertTable alerts={openAlerts} title="Home Alerts" onResolve={resolveAlert} />
          {resolvedAlerts.length > 0 && (
            <AlertTable alerts={resolvedAlerts} title="Resolved Alerts" onReopen={reopenAlert} />
          )}
        </div>
      )}
    </div>
  );
}
