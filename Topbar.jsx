"use client";
import { useState } from "react";

const typeLabels = {
  it_office: "IT Office Dashboard",
  manufacturing: "Manufacturing Dashboard",
  home: "Home Dashboard",
  admin: "Admin Dashboard",
};

export default function Topbar({ user, onMenuClick, onLogout }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const now = new Date().toLocaleDateString("en-GB", {
    weekday: "short", year: "numeric", month: "short", day: "numeric",
  });

  return (
    <header className="h-14 bg-white border-b border-stone-100 px-5 flex items-center justify-between sticky top-0 z-20 shadow-sm">
      {/* Left */}
      <div className="flex items-center gap-3">
        {/* Mobile hamburger */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-1.5 text-stone-500 hover:text-forest transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M3 12H21M3 6H21M3 18H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
        <div>
          <p className="text-sm font-semibold text-stone-700">{typeLabels[user.type]}</p>
          <p className="text-[11px] text-stone-400 hidden sm:block">{now}</p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Live badge */}
        <div className="hidden sm:flex items-center gap-1.5 bg-emerald-50 text-emerald-600 text-xs font-medium px-2.5 py-1 rounded-full border border-emerald-100">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live
        </div>

        {/* User avatar / dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 hover:bg-stone-50 rounded-xl px-2 py-1.5 transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-forest flex items-center justify-center text-cream text-xs font-bold">
              {user.avatar}
            </div>
            <span className="text-sm text-stone-700 font-medium hidden sm:block">{user.name}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-stone-400">
              <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 top-11 w-52 bg-white rounded-xl shadow-lg border border-stone-100 py-1.5 z-50">
              <div className="px-4 py-2.5 border-b border-stone-50">
                <p className="text-sm font-semibold text-stone-700">{user.name}</p>
                <p className="text-xs text-stone-400">{user.email}</p>
              </div>
              <div className="px-4 py-2.5 border-b border-stone-50">
                <p className="text-xs text-stone-400">Plan: <span className="text-stone-600 font-medium">{user.plan}</span></p>
                <p className="text-xs text-stone-400">Member since: <span className="text-stone-600 font-medium">{user.joinedDate}</span></p>
              </div>
              <button
                onClick={() => { setDropdownOpen(false); onLogout(); }}
                className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Close dropdown on outside click */}
      {dropdownOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
      )}
    </header>
  );
}
