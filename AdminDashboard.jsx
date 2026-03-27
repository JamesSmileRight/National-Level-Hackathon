"use client";
import KpiCard from "./KpiCard";
import EnergyChart from "./EnergyChart";
import AlertTable from "./AlertTable";
import { adminData } from "./demoData";
import { demoUsers } from "./demoUsers";
import DeviceControlPanel from "./components/DeviceControlPanel";
import useAlertResolution from "./useAlertResolution";

const statusConfig = {
  active: { bg: "bg-emerald-50 text-emerald-700 border-emerald-100", label: "Active" },
  warning: { bg: "bg-amber-50 text-amber-700 border-amber-100", label: "Warning" },
  offline: { bg: "bg-red-50 text-red-700 border-red-100", label: "Offline" },
};

const typeColors = {
  "IT Office": "bg-blue-50 text-blue-600",
  "Manufacturing": "bg-purple-50 text-purple-600",
  "Home": "bg-emerald-50 text-emerald-600",
  "Commercial": "bg-amber-50 text-amber-600",
};

function ClientsTable({ clients }) {
  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-stone-50 flex items-center justify-between">
        <p className="text-sm font-semibold text-stone-700">Client Overview</p>
        <span className="text-xs bg-stone-100 text-stone-500 px-2 py-0.5 rounded-full">{clients.length} shown</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-stone-50 bg-stone-50/50">
              <th className="text-left px-5 py-3 text-xs text-stone-400 font-semibold uppercase tracking-wide">Client</th>
              <th className="text-left px-4 py-3 text-xs text-stone-400 font-semibold uppercase tracking-wide hidden sm:table-cell">Type</th>
              <th className="text-right px-4 py-3 text-xs text-stone-400 font-semibold uppercase tracking-wide hidden md:table-cell">Buildings</th>
              <th className="text-right px-4 py-3 text-xs text-stone-400 font-semibold uppercase tracking-wide hidden lg:table-cell">Devices</th>
              <th className="text-center px-4 py-3 text-xs text-stone-400 font-semibold uppercase tracking-wide">Status</th>
              <th className="text-center px-4 py-3 text-xs text-stone-400 font-semibold uppercase tracking-wide hidden md:table-cell">Plan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-50">
            {clients.map((c) => {
              const sc = statusConfig[c.status] || statusConfig.active;
              const tc = typeColors[c.type] || "bg-stone-100 text-stone-500";
              return (
                <tr key={c.id} className="hover:bg-stone-50/50 transition-colors">
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-stone-700">{c.name}</p>
                  </td>
                  <td className="px-4 py-3.5 hidden sm:table-cell">
                    <span className={`text-[10px] font-semibold px-2 py-1 rounded-full ${tc}`}>{c.type}</span>
                  </td>
                  <td className="px-4 py-3.5 text-right text-stone-500 hidden md:table-cell">{c.buildings}</td>
                  <td className="px-4 py-3.5 text-right text-stone-500 hidden lg:table-cell">{c.devices}</td>
                  <td className="px-4 py-3.5 text-center">
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${sc.bg}`}>{sc.label}</span>
                  </td>
                  <td className="px-4 py-3.5 text-center text-xs text-stone-500 hidden md:table-cell">{c.plan}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function UserAccountCard({ user }) {
  const typeLabel = { it_office: "IT Office", manufacturing: "Manufacturing", home: "Home", admin: "Admin" };
  const typeColor = { it_office: "bg-blue-50 text-blue-600", manufacturing: "bg-purple-50 text-purple-600", home: "bg-emerald-50 text-emerald-600", admin: "bg-stone-100 text-stone-600" };

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-4 flex items-center gap-4">
      <div className="w-10 h-10 rounded-full bg-forest flex items-center justify-center text-cream text-sm font-bold flex-shrink-0">
        {user.avatar}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="text-sm font-semibold text-stone-700">{user.name}</p>
          <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${typeColor[user.type]}`}>
            {typeLabel[user.type]}
          </span>
        </div>
        <p className="text-xs text-stone-400 truncate">{user.email}</p>
        <p className="text-xs text-stone-400">{user.company} · {user.location}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-xs font-semibold text-stone-500">{user.plan}</p>
        <p className="text-[10px] text-stone-400">Since {user.joinedDate}</p>
      </div>
    </div>
  );
}

function SystemStatusCard() {
  const services = [
    { name: "Data Ingestion", status: "operational", latency: "18ms" },
    { name: "Dashboard API", status: "operational", latency: "24ms" },
    { name: "Alert Engine", status: "operational", latency: "11ms" },
    { name: "EU Data Pipeline", status: "degraded", latency: "340ms" },
    { name: "Report Generator", status: "operational", latency: "52ms" },
    { name: "IoT MQTT Broker", status: "operational", latency: "9ms" },
  ];
  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-semibold text-stone-700">System Status</p>
        <span className="text-xs bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full border border-amber-100">1 degraded</span>
      </div>
      <div className="space-y-2.5">
        {services.map((s) => (
          <div key={s.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2.5">
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${s.status === "operational" ? "bg-emerald-400" : "bg-amber-400"}`} />
              <span className="text-stone-600">{s.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-stone-400">{s.latency}</span>
              <span className={`text-[10px] font-semibold ${s.status === "operational" ? "text-emerald-600" : "text-amber-600"}`}>
                {s.status === "operational" ? "OK" : "Slow"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboard({ activeSection }) {
  const d = adminData;
  const users = demoUsers;
  const { openAlerts, resolvedAlerts, resolveAlert, reopenAlert } = useAlertResolution(
    "jj_alerts_admin",
    d.systemAlerts
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl text-stone-800">Admin Dashboard</h1>
        <p className="text-stone-400 text-sm">WattWise — Platform Overview</p>
      </div>

      {(activeSection === "overview" || activeSection === "analytics") && (
        <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
          <KpiCard label="Total Clients" value={d.platformKpis.totalClients} sub="Active accounts" subGood={true} accent="green"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.5" fill="none" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" fill="none" /></svg>}
          />
          <KpiCard label="Buildings Monitored" value={d.platformKpis.totalBuildings} sub="Across all clients" subGood={true} accent="blue"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="1.5" fill="none" /></svg>}
          />
          <KpiCard label="Active IoT Devices" value={d.platformKpis.totalDevices.toLocaleString()} sub="Streaming live data" subGood={true} accent="green"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" /></svg>}
          />
          <KpiCard label="Platform Uptime" value={d.platformKpis.uptime} sub="Last 30 days" subGood={true} accent="green"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.5" fill="none" /></svg>}
          />
          <KpiCard label="Active Alerts" value={openAlerts.length} sub={openAlerts.length === 0 ? "No active incidents" : "Requires attention"} subGood={openAlerts.length === 0} accent={openAlerts.length === 0 ? "green" : "amber"}
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" /></svg>}
          />
          <KpiCard label="Data Points Today" value={d.platformKpis.dataPointsToday} sub="Ingested this UTC day" subGood={true} accent="blue"
            icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="5" rx="9" ry="3" stroke="currentColor" strokeWidth="1.5" fill="none" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3M21 19c0 1.66-4 3-9 3s-9-1.34-9-3" stroke="currentColor" strokeWidth="1.5" fill="none" /><path d="M3 5v14M21 5v14" stroke="currentColor" strokeWidth="1.5" /></svg>}
          />
        </div>
      )}

      {(activeSection === "overview" || activeSection === "analytics") && (
        <EnergyChart data={d.weeklyPlatformEnergy} title="Platform-Wide Energy (All Clients)" subtitle="Total kWh per day" color="#1C3D2E" />
      )}

      {(activeSection === "overview" || activeSection === "users") && (
        <div>
          <h2 className="text-sm font-semibold text-stone-600 mb-3">User Accounts</h2>
          <div className="space-y-2.5">
            {users.map((u) => <UserAccountCard key={u.id} user={u} />)}
          </div>
        </div>
      )}

      {(activeSection === "overview" || activeSection === "buildings") && (
        <ClientsTable clients={d.clientList} />
      )}

      {(activeSection === "overview" || activeSection === "system") && (
        <SystemStatusCard />
      )}

      {(activeSection === "overview" || activeSection === "system") && (
        <DeviceControlPanel dashboardType="admin" title="Platform Device Stream" />
      )}

      {(activeSection === "overview" || activeSection === "system") && (
        <div className="space-y-3">
          <AlertTable alerts={openAlerts} title="Platform Alerts" onResolve={resolveAlert} />
          {resolvedAlerts.length > 0 && (
            <AlertTable alerts={resolvedAlerts} title="Resolved Alerts" onReopen={reopenAlert} />
          )}
        </div>
      )}
    </div>
  );
}
