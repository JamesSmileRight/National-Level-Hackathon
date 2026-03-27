"use client";

export default function EnergyChart({ data = [], title = "Energy Usage", subtitle = "kWh per day", color = "#1C3D2E" }) {
  const max = Math.max(...data.map((d) => d.kwh), 1);
  const width = 420;
  const height = 110;
  const padX = 30;
  const padY = 10;
  const chartW = width - padX * 2;
  const chartH = height - padY * 2;

  const points = data.map((d, i) => {
    const x = padX + (i / (data.length - 1)) * chartW;
    const y = padY + chartH - (d.kwh / max) * chartH;
    return [x, y];
  });

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  const areaPath = linePath + ` L${points[points.length - 1][0]},${height - padY} L${padX},${height - padY} Z`;

  const gradId = `grad_${title.replace(/\s+/g, "_")}`;

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm font-semibold text-stone-700">{title}</p>
          <p className="text-xs text-stone-400">{subtitle}</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-stone-400">
          <span className="w-3 h-0.5 rounded-full inline-block" style={{ backgroundColor: color }} />
          This week
        </div>
      </div>

      <div className="relative w-full overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full" preserveAspectRatio="none" style={{ height: 120 }}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.15" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0.25, 0.5, 0.75, 1].map((t) => {
            const y = padY + (1 - t) * chartH;
            return (
              <line key={t} x1={padX} y1={y} x2={width - padX} y2={y}
                stroke="#e7e5e4" strokeWidth="0.8" strokeDasharray="3,3" />
            );
          })}

          {/* Area */}
          <path d={areaPath} fill={`url(#${gradId})`} />

          {/* Line */}
          <path d={linePath} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />

          {/* Dots */}
          {points.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.5" fill={color} stroke="white" strokeWidth="1.5" />
          ))}

          {/* X labels */}
          {data.map((d, i) => {
            const x = padX + (i / (data.length - 1)) * chartW;
            return (
              <text key={i} x={x} y={height + 2} textAnchor="middle" fontSize="9" fill="#a8a29e">
                {d.day}
              </text>
            );
          })}
        </svg>
      </div>

      {/* Value summary row */}
      <div className="mt-3 grid grid-cols-7 gap-1">
        {data.map((d) => (
          <div key={d.day} className="text-center">
            <p className="text-[10px] font-semibold text-stone-600">{d.kwh.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
