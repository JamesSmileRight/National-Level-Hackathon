"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../../Sidebar";
import Topbar from "../../Topbar";
import ITOfficeDashboard from "../../ITOfficeDashboard";
import ManufacturingDashboard from "../../ManufacturingDashboard";
import HomeDashboard from "../../HomeDashboard";
import AdminDashboard from "../../AdminDashboard";
import { logoutUser } from "../../lib/firebase-service";

export default function PortalPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("jj_user");
    if (!stored) {
      router.push("/login");
      return;
    }

    try {
      const parsed = JSON.parse(stored);
      setUser(parsed);
    } catch {
      sessionStorage.removeItem("jj_user");
      router.push("/login");
    }
  }, [router]);

  const handleLogout = async () => {
    if (user?.authProvider === "firebase") {
      try {
        await logoutUser();
      } catch {
        // Ignore logout errors and clear local session anyway.
      }
    }

    sessionStorage.removeItem("jj_user");
    router.push("/login");
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <svg className="animate-spin w-8 h-8 text-forest" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.2" />
            <path d="M12 2C6.48 2 2 6.48 2 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <p className="text-sm text-stone-400">Loading your portal...</p>
        </div>
      </div>
    );
  }

  const DashboardComponent = {
    it_office: ITOfficeDashboard,
    manufacturing: ManufacturingDashboard,
    home: HomeDashboard,
    admin: AdminDashboard,
  }[user.type] || ITOfficeDashboard;

  return (
    <div className="min-h-screen bg-stone-50 flex">
      <Sidebar
        user={user}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col min-w-0 lg:ml-60">
        <Topbar
          user={user}
          onMenuClick={() => setSidebarOpen(true)}
          onLogout={handleLogout}
        />
        <main className="flex-1 p-5 lg:p-7 overflow-auto">
          <DashboardComponent
            user={user}
            activeSection={activeSection}
            setActiveSection={setActiveSection}
          />
        </main>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}