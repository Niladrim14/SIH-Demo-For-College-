import { useState, useEffect, useCallback } from "react";
import api from "../services/api";

// Custom hook for real-time dashboard updates
export const useDashboard = (user) => {
  const [dashboardData, setDashboardData] = useState({
    stats: null,
    issues: [],
    reports: [],
    analytics: null,
    recentUpdates: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const city = user?.location || user?.city || "Malda";
  const department = user?.department || "Municipal";

  console.log("useDashboard - Using city/department:", city, department); // Debug log

  // Fetch all dashboard data
  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Sync all data from backend
      const syncedData = await api.syncDashboardData(city, department);

      // Also fetch analytics
      const analytics = await api.getAnalytics(city, department);

      // Get recent updates
      const recentUpdates = await api.getRecentIssueUpdates(city);

      setDashboardData({
        stats: syncedData.stats,
        issues: syncedData.issues,
        reports: syncedData.reports,
        analytics,
        recentUpdates,
      });

      setLastUpdated(new Date());
    } catch (err) {
      console.error("Failed to fetch dashboard data:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [city, department]);

  // Update issue status and refresh data
  const updateIssueStatus = useCallback(
    async (issueId, newStatus) => {
      try {
        await api.updateIssueStatus(issueId, newStatus);

        // Refresh dashboard data after update
        await fetchDashboardData();

        return { success: true };
      } catch (err) {
        console.error("Failed to update issue status:", err);
        return { success: false, error: err.message };
      }
    },
    [fetchDashboardData]
  );

  // Create new report
  const createReport = useCallback(
    async (reportData) => {
      try {
        const newReport = await api.createReport({
          ...reportData,
          city,
          department,
          createdAt: new Date().toISOString(),
        });

        // Refresh data to include new report
        await fetchDashboardData();

        return { success: true, data: newReport };
      } catch (err) {
        console.error("Failed to create report:", err);
        return { success: false, error: err.message };
      }
    },
    [city, department, fetchDashboardData]
  );

  // Auto-refresh data every 30 seconds
  useEffect(() => {
    if (user) {
      fetchDashboardData();

      const interval = setInterval(() => {
        fetchDashboardData();
      }, 30000); // 30 seconds

      return () => clearInterval(interval);
    }
  }, [user, fetchDashboardData]);

  // Manual refresh function
  const refreshData = useCallback(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  return {
    dashboardData,
    loading,
    error,
    lastUpdated,
    updateIssueStatus,
    createReport,
    refreshData,
  };
};

export default useDashboard;
