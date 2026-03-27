function formatResolvedAt(value) {
  if (!value) {
    return "";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AlertTable({ alerts = [], title = "Alerts", onResolve, onReopen }) {
  const levelConfig = {
    danger: {
      bg: "bg-red-50",
      border: "border-red-100",
      badge: "bg-red-100 text-red-700",
      dot: "bg-red-500",
      label: "Critical",
    },
    warning: {
      bg: "bg-amber-50",
      border: "border-amber-100",
      badge: "bg-amber-100 text-amber-700",
      dot: "bg-amber-400",
      label: "Warning",
    },
    info: {
      bg: "bg-blue-50",
      border: "border-blue-100",
      badge: "bg-blue-100 text-blue-700",
      dot: "bg-blue-400",
      label: "Info",
    },
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-stone-50 flex items-center justify-between">
        <p className="text-sm font-semibold text-stone-700">{title}</p>
        <span className="text-xs bg-stone-100 text-stone-500 px-2 py-0.5 rounded-full">
          {alerts.length} total
        </span>
      </div>
      <div className="divide-y divide-stone-50">
        {alerts.length === 0 && (
          <div className="px-5 py-8 text-center text-sm text-stone-400">No alerts at this time</div>
        )}
        {alerts.map((alert) => {
          const cfg = levelConfig[alert.level] || levelConfig.info;
          const isResolved = alert.status === "resolved";
          const resolvedAt = formatResolvedAt(alert.resolvedAt);

          return (
            <div key={alert.id} className={`flex items-start gap-3 px-5 py-3.5 ${isResolved ? "bg-stone-50" : cfg.bg}`}>
              <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${isResolved ? "bg-stone-400" : cfg.dot}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-stone-700">{alert.message}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${isResolved ? "bg-stone-200 text-stone-600" : cfg.badge}`}>
                    {isResolved ? "Resolved" : cfg.label}
                  </span>
                  {(alert.room || alert.zone || alert.client) && (
                    <span className="text-[10px] text-stone-400">
                      {alert.room || alert.zone || alert.client}
                    </span>
                  )}
                  <span className="text-[10px] text-stone-400 ml-auto flex-shrink-0">
                    {isResolved && resolvedAt ? `Resolved ${resolvedAt}` : alert.time}
                  </span>
                  {onResolve && !isResolved && (
                    <button
                      type="button"
                      onClick={() => onResolve(alert.id)}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition-colors"
                    >
                      Resolve
                    </button>
                  )}
                  {onReopen && isResolved && (
                    <button
                      type="button"
                      onClick={() => onReopen(alert.id)}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-stone-200 text-stone-700 hover:bg-stone-300 transition-colors"
                    >
                      Reopen
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
