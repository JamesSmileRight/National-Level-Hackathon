import { useEffect, useState, useMemo } from 'react';
import { subscribeToAlerts, resolveAlert, reopenAlert } from './firebase-service';
import { auth } from './firebase';

/**
 * React Hook for managing alerts with Firestore real-time sync
 * 
 * Usage:
 * const { openAlerts, resolvedAlerts, resolveAlert, reopenAlert, loading } = useAlertResolution('it_office');
 * 
 * @param {string} dashboardType - Type of dashboard (it_office, manufacturing, home, admin)
 * @returns {Object} { openAlerts, resolvedAlerts, resolveAlert, reopenAlert, loading }
 */
export function useAlertResolution(dashboardType) {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState(null);

  // Get current Firebase user
  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(user => {
      setCurrentUserId(user?.uid || null);
    });
    return unsubscribe;
  }, []);

  // Subscribe to real-time alerts from Firestore
  useEffect(() => {
    if (!dashboardType) {
      setLoading(false);
      return;
    }

    const unsubscribe = subscribeToAlerts(dashboardType, (updatedAlerts) => {
      // Ensure all alerts have proper status field
      const normalizedAlerts = updatedAlerts.map(alert => ({
        ...alert,
        status: alert.status || 'open',
        resolvedAt: alert.resolvedAt || null
      }));
      setAlerts(normalizedAlerts);
      setLoading(false);
    });

    // Cleanup subscription on unmount
    return () => unsubscribe?.();
  }, [dashboardType]);

  // Memoized open alerts list
  const openAlerts = useMemo(() => 
    alerts.filter(a => !a.status || a.status === 'open'),
    [alerts]
  );

  // Memoized resolved alerts list
  const resolvedAlerts = useMemo(() => 
    alerts.filter(a => a.status === 'resolved'),
    [alerts]
  );

  // Handle resolve action
  const handleResolve = async (alertId) => {
    if (!currentUserId) {
      console.warn('Cannot resolve alert: user not authenticated');
      return;
    }
    try {
      await resolveAlert(dashboardType, alertId, currentUserId);
    } catch (error) {
      console.error('Failed to resolve alert:', error);
    }
  };

  // Handle reopen action
  const handleReopen = async (alertId) => {
    if (!currentUserId) {
      console.warn('Cannot reopen alert: user not authenticated');
      return;
    }
    try {
      await reopenAlert(dashboardType, alertId, currentUserId);
    } catch (error) {
      console.error('Failed to reopen alert:', error);
    }
  };

  return {
    alerts,
    openAlerts,
    resolvedAlerts,
    resolveAlert: handleResolve,
    reopenAlert: handleReopen,
    loading,
    currentUserId
  };
}
