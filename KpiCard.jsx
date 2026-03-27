export default function KpiCard({ label, value, sub, subGood, icon, accent }) {
  const accentMap = {
    green: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    red: "bg-red-50 text-red-600",
    blue: "bg-blue-50 text-blue-600",
    default: "bg-stone-100 text-stone-500",
  };

  const dotMap = {
    green: "bg-emerald-400",
    amber: "bg-amber-400",
    red: "bg-red-400",
    blue: "bg-blue-400",
    default: "bg-stone-300",
  };

  const a = accent || "default";

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <p className="text-xs font-semibold text-stone-400 uppercase tracking-wide">{label}</p>
        {icon && (
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${accentMap[a]}`}>
            {icon}
          </div>
        )}
      </div>
      <p className="text-3xl font-bold text-stone-800 leading-none">{value}</p>
      {sub && (
        <div className="flex items-center gap-1.5">
          <span className={`w-1.5 h-1.5 rounded-full ${dotMap[subGood === false ? "amber" : subGood ? "green" : "default"]}`} />
          <p className="text-xs text-stone-400">{sub}</p>
        </div>
      )}
    </div>
  );
}
