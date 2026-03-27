"use client";
import { useState } from "react";

const typeIcons = {
  light: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M9 21h6M12 3v1M3.5 5.5l.7.7M20.5 5.5l-.7.7M3 13h1M20 13h1M17 13a5 5 0 1 0-10 0 3 3 0 0 0 3 3h4a3 3 0 0 0 3-3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  ac: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="7" width="20" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 15v2M12 15v3M17 15v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="17" cy="11" r="1" fill="currentColor" />
    </svg>
  ),
  heater: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M12 2v5M8 4l2 3M16 4l-2 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="3" y="10" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 14h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  door: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M3 3h18v18H3z" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <rect x="7" y="7" width="10" height="14" rx="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="15" cy="14" r="1" fill="currentColor" />
    </svg>
  ),
};

export default function DeviceToggle({ device: initialDevice }) {
  const [on, setOn] = useState(initialDevice.on);

  return (
    <div className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-200
      ${on ? "bg-white border-stone-100" : "bg-stone-50 border-stone-100 opacity-70"}`}
    >
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all
          ${on ? "bg-forest text-cream" : "bg-stone-200 text-stone-400"}`}
        >
          {typeIcons[initialDevice.type] || typeIcons.light}
        </div>
        <div>
          <p className="text-sm font-semibold text-stone-700 leading-tight">{initialDevice.name}</p>
          <p className="text-xs text-stone-400">{initialDevice.room}</p>
        </div>
      </div>

      <button
        onClick={() => setOn(!on)}
        className={`relative w-11 h-6 rounded-full transition-all duration-300 focus:outline-none flex-shrink-0
          ${on ? "bg-forest" : "bg-stone-200"}`}
        role="switch"
        aria-checked={on}
      >
        <span
          className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300
            ${on ? "left-6" : "left-1"}`}
        />
      </button>
    </div>
  );
}
