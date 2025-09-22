import { useState, useEffect } from "react";
import api from "../services/api";

const useReports = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load reports from backend
  const loadReports = async () => {
    setLoading(true);
    setError(null);

    try {
      const reportsData = await api.getReports();
      setIssues(reportsData);
      console.log("Loaded reports from backend:", reportsData);
    } catch (error) {
      console.error("Failed to load reports:", error);
      setError("Failed to load reports from backend");

      // Use fallback data from API service
      try {
        const fallbackData = await api.getFallbackReports();
        setIssues(fallbackData);
        console.log("Using fallback report data:", fallbackData);
      } catch (fallbackError) {
        console.error("Failed to load fallback data:", fallbackError);
        setIssues([]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  const handleUpdateStatus = async (issueId, newStatus) => {
    console.log("Updating issue", issueId, "to status:", newStatus);

    try {
      // Update on backend
      await api.updateIssueStatus(issueId, newStatus);

      // Update local state
      setIssues((prevIssues) =>
        prevIssues.map((issue) =>
          issue.id === issueId ? { ...issue, status: newStatus } : issue
        )
      );

      console.log("Successfully updated issue status");
    } catch (error) {
      console.error("Failed to update issue status:", error);

      // Still update local state for better UX
      setIssues((prevIssues) =>
        prevIssues.map((issue) =>
          issue.id === issueId ? { ...issue, status: newStatus } : issue
        )
      );
    }
  };

  const refreshReports = () => {
    loadReports();
  };

  return {
    issues,
    loading,
    error,
    handleUpdateStatus,
    refreshReports,
  };
};

export default useReports;
