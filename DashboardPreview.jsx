export default function DashboardPreview() {
  const alerts = [
    { level: "warning", msg: "Floor 2 — Plug load 40% above average", time: "10 min ago" },
    { level: "danger", msg: "Server room temp reached 26°C", time: "32 min ago" },
    { level: "info", msg: "CO₂ normalized in open workspace", time: "1h ago" },
  ];

  const floors = [
    { label: "Floor 1", value: 68, kw: "12.4" },
    { label: "Floor 2", value: 92, kw: "16.8" },
    { label: "Floor 3", value: 54, kw: "9.9" },
    { label: "Floor 4", value: 40, kw: "7.3" },
  ];

  const kpis = [
    { label: "kWh Today", value: "2,841", change: "↓ 12% vs yesterday", good: true },
    { label: "Avg CO₂", value: "748 ppm", change: "Healthy", good: true },
    { label: "Active Devices", value: "38/40", change: "2 offline", good: false },
    { label: "Est. Monthly Cost", value: "£4,120", change: "↓ £380 saved", good: true },
  ];

  return (
    <section id="dashboard-preview" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-moss text-sm font-semibold tracking-wider uppercase mb-3">Dashboard Preview</p>
          <h2 className="font-serif text-4xl lg:text-5xl text-forest">
            Your building, at a glance
          </h2>
          <p className="text-stone-500 mt-4 max-w-lg mx-auto text-base">
            One unified view of energy, air quality, and alerts — accessible from any device.
          </p>
        </div>

        {/* Mock Dashboard Shell */}
        <div className="bg-white rounded-3xl border border-stone-100 shadow-2xl overflow-hidden">
          {/* Top bar */}
          <div className="bg-forest px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <div className="w-3 h-3 rounded-full bg-white/20" />
                <div className="w-3 h-3 rounded-full bg-white/20" />
              </div>
              <span className="text-cream/60 text-xs">WattWise — Dashboard</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-cream/60 text-xs">Live data</span>
            </div>
          </div>

          <div className="p-6 lg:p-8">
            {/* KPI Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {kpis.map((kpi, i) => (
                <div key={i} className="bg-stone-50 rounded-xl p-4 border border-stone-100">
                  <p className="text-[11px] text-stone-400 font-medium uppercase tracking-wide mb-1">{kpi.label}</p>
                  <p className="text-2xl font-bold text-forest mb-1">{kpi.value}</p>
                  <p className={`text-xs font-medium ${kpi.good ? "text-emerald-600" : "text-amber-500"}`}>
                    {kpi.change}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-5 gap-6">
              {/* Energy Line Chart */}
              <div className="lg:col-span-3 bg-stone-50 rounded-2xl border border-stone-100 p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-semibold text-stone-700">Energy Usage — 7 Day Trend</p>
                    <p className="text-xs text-stone-400">kWh consumed per day</p>
                  </div>
                  <div className="flex gap-3 text-xs text-stone-400">
                    <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-forest inline-block" />This week</span>
                    <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-stone-300 inline-block" />Last week</span>
                  </div>
                </div>
                <svg viewBox="0 0 400 100" className="w-full" fill="none">
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1C3D2E" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#1C3D2E" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* Last week */}
                  <path d="M0 60 C40 55 80 45 120 50 S200 65 260 55 S340 40 400 45" stroke="#d4c9b8" strokeWidth="1.5" strokeDasharray="4 3" strokeLinecap="round" />
                  {/* This week */}
                  <path d="M0 70 C40 60 80 35 120 40 S200 55 260 40 S340 25 400 30 L400 100 L0 100 Z" fill="url(#g1)" />
                  <path d="M0 70 C40 60 80 35 120 40 S200 55 260 40 S340 25 400 30" stroke="#1C3D2E" strokeWidth="2" strokeLinecap="round" />
                  {/* Data points */}
                  {[[0,70],[57,35],[114,40],[171,55],[228,40],[285,25],[342,30],[399,30]].map(([x,y],i) => (
                    <circle key={i} cx={x} cy={y} r="3" fill="#1C3D2E" />
                  ))}
                  {/* X axis */}
                  {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d,i) => (
                    <text key={d} x={i * 57 + 2} y="97" fontSize="9" fill="#a8a29e">{d}</text>
                  ))}
                </svg>
              </div>

              {/* Floor Bar Chart */}
              <div className="lg:col-span-2 bg-stone-50 rounded-2xl border border-stone-100 p-5">
                <p className="text-sm font-semibold text-stone-700 mb-1">Energy by Floor</p>
                <p className="text-xs text-stone-400 mb-5">Current kW draw</p>
                <div className="space-y-4">
                  {floors.map((floor, i) => (
                    <div key={i}>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-stone-600 font-medium">{floor.label}</span>
                        <span className="text-stone-400">{floor.kw} kW</span>
                      </div>
                      <div className="h-2.5 bg-stone-200 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{
                            width: `${floor.value}%`,
                            background: floor.value > 85
                              ? "#f59e0b"
                              : "#1C3D2E",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Alerts */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-stone-700 mb-3">Recent Alerts</p>
              <div className="space-y-2">
                {alerts.map((alert, i) => {
                  const colors = {
                    warning: "bg-amber-50 border-amber-200 text-amber-700",
                    danger: "bg-red-50 border-red-200 text-red-700",
                    info: "bg-emerald-50 border-emerald-200 text-emerald-700",
                  };
                  const icons = { warning: "⚡", danger: "🌡️", info: "✅" };
                  return (
                    <div
                      key={i}
                      className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border text-sm ${colors[alert.level]}`}
                    >
                      <span>{icons[alert.level]}</span>
                      <span className="flex-1 font-medium">{alert.msg}</span>
                      <span className="text-xs opacity-60 flex-shrink-0">{alert.time}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
