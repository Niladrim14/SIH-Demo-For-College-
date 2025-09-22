import React, { useState, useEffect } from 'react';
import { Card, Badge, Button } from '../../../components/atoms/SimpleCard';
import api from '../../../services/api';

const ReportListPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load reports from backend
  const loadReports = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const reportsData = await api.getReports();
      setReports(reportsData);
      console.log("Loaded reports from backend:", reportsData);
    } catch (error) {
      console.error("Failed to load reports:", error);
      setError("Failed to load reports from backend");
      
      // Use fallback data from API service
      try {
        const fallbackData = await api.getFallbackReports();
        setReports(fallbackData);
        console.log("Using fallback report data:", fallbackData);
      } catch (fallbackError) {
        console.error("Failed to load fallback data:", fallbackError);
        setReports([]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  const categories = ['All', 'Roads', 'Utilities', 'Sanitation', 'Parks', 'Safety'];
  const filteredReports = selectedCategory === 'All' 
    ? reports 
    : reports.filter(report => report.category === selectedCategory);

  const stats = {
    total: reports.length,
    new: reports.filter(r => r.status === 'New' || r.status === 'Open').length,
    inProgress: reports.filter(r => r.status === 'In Progress').length,
    resolved: reports.filter(r => r.status === 'Resolved').length
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl mb-4">📋</div>
          <div className="text-white text-xl font-bold">Loading Reports...</div>
          <div className="text-gray-400 mt-2">Fetching real-time data from backend</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 p-8">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative mb-12">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent mb-4">
            Civic Issue Reports
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive management of citizen-reported civic issues and community concerns
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <Card variant="glow" className="text-center group hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 rounded-full bg-gray-600/20">
              <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
          <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-2">Total Reports</h3>
          <p className="text-3xl font-bold text-white">{stats.total}</p>
          <div className="mt-2 text-xs text-gray-500">All submissions</div>
        </Card>

        <Card variant="glow" className="text-center group hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 rounded-full bg-amber-600/20">
              <svg className="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-2">New Reports</h3>
          <p className="text-3xl font-bold text-amber-400">{stats.new}</p>
          <div className="mt-2 text-xs text-gray-500">Pending review</div>
        </Card>

        <Card variant="glow" className="text-center group hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 rounded-full bg-blue-600/20">
              <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-2">In Progress</h3>
          <p className="text-3xl font-bold text-blue-400">{stats.inProgress}</p>
          <div className="mt-2 text-xs text-gray-500">Being addressed</div>
        </Card>

        <Card variant="glow" className="text-center group hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 rounded-full bg-emerald-600/20">
              <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-2">Resolved</h3>
          <p className="text-3xl font-bold text-emerald-400">{stats.resolved}</p>
          <div className="mt-2 text-xs text-gray-500">Completed</div>
        </Card>
      </div>

      <Card variant="glass" padding="lg">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-white mb-2">Reports Management</h2>
            <p className="text-gray-400">Real-time civic issue reports from backend API</p>
            {error && (
              <div className="mt-2 text-sm text-red-400 bg-red-900/20 px-3 py-2 rounded-lg">
                {error} - Using fallback data
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            <button
              onClick={loadReports}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 text-sm"
            >
              🔄 Refresh
            </button>
            {categories.map(category => (
              <Badge
                key={category}
                variant={selectedCategory === category ? 'primary' : 'ghost'}
                className="cursor-pointer hover:scale-105 transition-all duration-200"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>

        {filteredReports.length > 0 ? (
          <div className="space-y-4">
            {filteredReports.map((report) => (
              <Card
                key={report.id}
                variant="default"
                className="group hover:scale-[1.02] transition-all duration-200"
                padding="md"
              >
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      <h3 className="text-lg font-semibold text-white">{report.title}</h3>
                      <Badge variant="info" size="sm">#{report.id.toString().padStart(3, '0')}</Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                        </svg>
                        {report.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {report.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Priority: {report.priority}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge 
                      variant={
                        report.status === 'Resolved' ? 'success' : 
                        report.status === 'In Progress' ? 'primary' : 'warning'
                      }
                    >
                      {report.status}
                    </Badge>
                    <Button variant="ghost" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-800/50 flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              No reports found
            </h3>
            <p className="text-gray-400 max-w-md mx-auto">
              No reports match the selected category. Try changing your filter or check back later.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default ReportListPage;
