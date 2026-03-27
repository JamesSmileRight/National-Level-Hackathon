"use client";

export default function Hero() {
  return (
    <section className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Copy */}
          <div>
            <div className="inline-flex items-center gap-2 bg-moss/10 text-moss text-xs font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-moss animate-pulse" />
              IoT-Powered Office Monitoring
            </div>
            <h1 className="font-serif text-5xl lg:text-6xl xl:text-7xl text-forest leading-[1.08] mb-6">
              Smart Energy &<br />
              <span className="text-moss">Air Quality</span><br />
              Monitoring
            </h1>
            <p className="text-stone-500 text-lg leading-relaxed mb-10 max-w-md">
              We install IoT meters and air-quality sensors in your building and give you real-time dashboards to monitor electricity usage, plug loads, and workplace air quality.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="btn-primary text-base px-7 py-3.5">
                Book a free consultation
              </a>
              <a href="#dashboard-preview" className="btn-secondary text-base px-7 py-3.5">
                See example dashboard
              </a>
            </div>

            {/* Trust badges */}
            <div className="mt-12 flex flex-wrap gap-6 items-center">
              <div className="flex items-center gap-2 text-stone-500 text-sm">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1L10 6H15L11 9.5L12.5 14.5L8 11.5L3.5 14.5L5 9.5L1 6H6L8 1Z" fill="#4A7C59" />
                </svg>
                ISO 50001 aligned
              </div>
              <div className="flex items-center gap-2 text-stone-500 text-sm">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect x="1" y="3" width="14" height="10" rx="2" stroke="#4A7C59" strokeWidth="1.5" />
                  <path d="M5 8L7 10L11 6" stroke="#4A7C59" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                GDPR compliant
              </div>
              <div className="flex items-center gap-2 text-stone-500 text-sm">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1L14 4V8C14 11.5 11.5 14.5 8 15.5C4.5 14.5 2 11.5 2 8V4L8 1Z" stroke="#4A7C59" strokeWidth="1.5" />
                </svg>
                Enterprise-ready
              </div>
            </div>
          </div>

          {/* Right — Mock Dashboard */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-moss/10 to-forest/5 rounded-3xl blur-xl" />
            <div className="relative bg-white rounded-2xl shadow-2xl border border-stone-100 p-5 overflow-hidden">
              {/* Dashboard Header */}
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs text-stone-400 font-medium">Live Dashboard</p>
                  <h3 className="text-sm font-semibold text-stone-800">Office Building Overview</h3>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-stone-400">Live</span>
                </div>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                {[
                  { label: "Total kWh", value: "12,480", delta: "-8%", up: false },
                  { label: "CO₂ (ppm)", value: "892", delta: "Good", up: true },
                  { label: "Active Alerts", value: "2", delta: "⚠", up: false },
                ].map((kpi) => (
                  <div key={kpi.label} className="bg-stone-50 rounded-xl p-3">
                    <p className="text-[10px] text-stone-400 font-medium mb-1">{kpi.label}</p>
                    <p className="text-lg font-bold text-stone-800 leading-none">{kpi.value}</p>
                    <p className={`text-[10px] mt-1 font-medium ${kpi.up ? "text-emerald-500" : "text-amber-500"}`}>
                      {kpi.delta}
                    </p>
                  </div>
                ))}
              </div>

              {/* Chart Placeholder */}
              <div className="bg-stone-50 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-semibold text-stone-600">Energy Usage — This Week</p>
                  <p className="text-[10px] text-stone-400">kWh/day</p>
                </div>
                {/* SVG chart simulation */}
                <svg viewBox="0 0 280 60" className="w-full" fill="none">
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4A7C59" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#4A7C59" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 45 C30 40 50 20 80 22 S130 38 160 28 S220 15 260 18 L260 60 L0 60 Z" fill="url(#areaGrad)" />
                  <path d="M0 45 C30 40 50 20 80 22 S130 38 160 28 S220 15 260 18" stroke="#4A7C59" strokeWidth="1.5" strokeLinecap="round" />
                  {/* X axis ticks */}
                  {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d,i) => (
                    <text key={d} x={i * 43 + 2} y="58" fontSize="7" fill="#a8a29e">{d}</text>
                  ))}
                </svg>
              </div>

              {/* Alerts */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-stone-600 mb-2">Recent Alerts</p>
                {[
                  { icon: "⚡", msg: "Floor 3 — High plug load after hours", time: "2h ago", color: "bg-amber-50 border-amber-200" },
                  { icon: "💨", msg: "Meeting room CO₂ above 1000 ppm", time: "4h ago", color: "bg-red-50 border-red-200" },
                ].map((alert, i) => (
                  <div key={i} className={`flex items-center gap-2.5 text-[11px] rounded-lg px-3 py-2 border ${alert.color}`}>
                    <span>{alert.icon}</span>
                    <span className="text-stone-600 flex-1">{alert.msg}</span>
                    <span className="text-stone-400 flex-shrink-0">{alert.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
