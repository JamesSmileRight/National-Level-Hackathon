"use client";

const navItems = {
  it_office: [
    { id: "overview", label: "Overview", icon: "grid" },
    { id: "energy", label: "Energy Monitoring", icon: "zap" },
    { id: "devices", label: "Devices", icon: "cpu" },
    { id: "airquality", label: "Air Quality", icon: "wind" },
    { id: "alerts", label: "Alerts", icon: "bell" },
  ],
  manufacturing: [
    { id: "overview", label: "Overview", icon: "grid" },
    { id: "energy", label: "Energy Monitoring", icon: "zap" },
    { id: "machines", label: "Equipment", icon: "cpu" },
    { id: "environment", label: "Environment", icon: "wind" },
    { id: "alerts", label: "Safety Alerts", icon: "bell" },
  ],
  home: [
    { id: "overview", label: "Overview", icon: "grid" },
    { id: "energy", label: "Electricity", icon: "zap" },
    { id: "devices", label: "Devices", icon: "cpu" },
    { id: "airquality", label: "Air & Climate", icon: "wind" },
    { id: "alerts", label: "Alerts", icon: "bell" },
  ],
  admin: [
    { id: "overview", label: "Overview", icon: "grid" },
    { id: "users", label: "Users", icon: "users" },
    { id: "buildings", label: "Buildings", icon: "building" },
    { id: "analytics", label: "Analytics", icon: "chart" },
    { id: "system", label: "System Status", icon: "shield" },
  ],
};

const typeLabels = {
  it_office: "IT Office",
  manufacturing: "Manufacturing",
  home: "Home",
  admin: "Admin",
};

function Icon({ name }) {
  const icons = {
    grid: <path d="M3 3h7v7H3zM13 3h7v7h-7zM3 13h7v7H3zM13 13h7v7h-7z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" />,
    zap: <path d="M13 2L3 14h9l-1 8L21 10h-9l1-8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" />,
    cpu: <><rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" /><rect x="9" y="9" width="6" height="6" fill="currentColor" opacity="0.4" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
    wind: <><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" /></>,
    bell: <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" /></>,
    users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.5" fill="none" /><circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.5" fill="none" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" /></>,
    building: <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="1.5" fill="none" /><polyline points="9 22 9 12 15 12 15 22" stroke="currentColor" strokeWidth="1.5" fill="none" /></>,
    chart: <><line x1="18" y1="20" x2="18" y2="10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><line x1="12" y1="20" x2="12" y2="4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><line x1="6" y1="20" x2="6" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.5" fill="none" /><path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></>,
    logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" /></>,
  };

  return (
    <svg width="18" height="18" viewBox="0 0 24 24" className="flex-shrink-0">
      {icons[name]}
    </svg>
  );
}

export default function Sidebar({ user, activeSection, setActiveSection, open, setOpen, onLogout }) {
  const items = navItems[user.type] || navItems.it_office;
  const typeLabel = typeLabels[user.type] || "Client";

  return (
    <aside
      className={`fixed top-0 left-0 h-full w-60 bg-forest z-40 flex flex-col transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-white/10">
        <div className="w-8 h-8 rounded-lg bg-moss/30 flex items-center justify-center flex-shrink-0">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path d="M10 2L15 8H12V13H8V8H5L10 2Z" fill="#F5F0E8" />
            <rect x="3" y="14" width="14" height="2.5" rx="1.25" fill="#F5F0E8" opacity="0.6" />
          </svg>
        </div>
        <div>
          <p className="font-serif text-sm text-cream leading-tight">WattWise</p>
          <p className="text-[10px] text-cream/40">{typeLabel} Portal</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => { setActiveSection(item.id); setOpen(false); }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 text-left
              ${activeSection === item.id
                ? "bg-moss/30 text-cream"
                : "text-cream/50 hover:text-cream hover:bg-white/8"
              }`}
          >
            <Icon name={item.icon} />
            {item.label}
          </button>
        ))}
      </nav>

      {/* User + logout */}
      <div className="px-3 pb-5 border-t border-white/10 pt-4">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-moss/40 flex items-center justify-center text-cream text-xs font-bold flex-shrink-0">
            {user.avatar}
          </div>
          <div className="min-w-0">
            <p className="text-cream text-xs font-semibold truncate">{user.name}</p>
            <p className="text-cream/40 text-[10px] truncate">{user.company}</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-cream/50 hover:text-cream hover:bg-white/8 transition-all duration-150"
        >
          <Icon name="logout" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
