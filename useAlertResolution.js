"use client";

import { useEffect, useMemo, useState } from "react";

function normalizeAlerts(alerts) {
  return alerts.map((alert) => ({
    ...alert,
    status: alert.status || "open",
    resolvedAt: alert.resolvedAt || null,
  }));
}

export default function useAlertResolution(storageKey, seedAlerts) {
  const [alerts, setAlerts] = useState(() => normalizeAlerts(seedAlerts));

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const stored = window.localStorage.getItem(storageKey);
    if (!stored) {
      setAlerts(normalizeAlerts(seedAlerts));
      return;
    }

    try {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        setAlerts(normalizeAlerts(parsed));
        return;
      }
    } catch {
      // Ignore malformed localStorage values and reset to seed data.
    }

    setAlerts(normalizeAlerts(seedAlerts));
  }, [storageKey, seedAlerts]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(storageKey, JSON.stringify(alerts));
  }, [alerts, storageKey]);

  const resolveAlert = (alertId) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === alertId
          ? { ...alert, status: "resolved", resolvedAt: new Date().toISOString() }
          : alert
      )
    );
  };

  const reopenAlert = (alertId) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === alertId
          ? { ...alert, status: "open", resolvedAt: null }
          : alert
      )
    );
  };

  const openAlerts = useMemo(
    () => alerts.filter((alert) => alert.status !== "resolved"),
    [alerts]
  );

  const resolvedAlerts = useMemo(
    () => alerts.filter((alert) => alert.status === "resolved"),
    [alerts]
  );

  return { openAlerts, resolvedAlerts, resolveAlert, reopenAlert };
}
