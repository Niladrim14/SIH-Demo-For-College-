// src/features/analytics/pages/AnalyticsPage.jsx

import { useState, useEffect } from 'react';
import { Card } from '../../../components/ui/Card';
import Badge from '../../../components/ui/Badge';
import api from '../../../services/api';

const AnalyticsPage = () => {
  const [analytics, setAnalytics] = useState({
    totalIssues: 0,
    resolvedIssues: 0,
    pendingIssues: 0,
    avgResolutionTime: 0,
    categoryStats: {},
    monthlyTrends: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load analytics from backend
  const loadAnalytics = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const analyticsData = await api.getAnalytics();
      setAnalytics(analyticsData);
      console.log("Loaded analytics from backend:", analyticsData);
    } catch (error) {
      console.error("Failed to load analytics:", error);
      setError("Failed to load analytics from backend");
      
      // Use fallback data from API service
      try {
        const fallbackData = await api.getFallbackAnalytics();
        setAnalytics(fallbackData);
        console.log("Using fallback analytics data:", fallbackData);
      } catch (fallbackError) {
        console.error("Failed to load fallback analytics:", fallbackError);
        setAnalytics({
          totalIssues: 0,
          resolvedIssues: 0,
          pendingIssues: 0,
          avgResolutionTime: 0,
          categoryStats: {},
          monthlyTrends: []
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const resolutionRate = analytics.totalIssues > 0 
    ? ((analytics.resolvedIssues / analytics.totalIssues) * 100).toFixed(1)
    : '0.0';

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl mb-4">📊</div>
          <div className="text-white text-xl font-bold">Loading Analytics...</div>
          <div className="text-gray-400 mt-2">Fetching real-time data from backend</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 p-6 space-y-8">
        {/* Page Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
            Analytics & Reports
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real-time analytics from backend API with comprehensive insights
          </p>
          {error && (
            <div className="mt-4 mx-auto max-w-md text-sm text-red-400 bg-red-900/20 px-4 py-3 rounded-lg border border-red-800/30">
              {error} - Using fallback data
            </div>
          )}
          <div className="flex justify-center">
            <button
              onClick={loadAnalytics}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-200 text-sm"
            >
              🔄 Refresh Analytics
            </button>
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Issues */}
          <Card variant="glass" className="group hover:scale-105 transition-all duration-300">
            <div className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-blue-500/25">
                  📊
                </div>
                <div>
                  <h3 className="text-gray-400 text-sm font-medium">Total Issues</h3>
                  <p className="text-3xl font-bold text-white mt-1">
                    {analytics.totalIssues.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="w-full bg-gray-700/50 rounded-full h-2">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full w-full"></div>
              </div>
            </div>
          </Card>

          {/* Resolved Issues */}
          <Card variant="glass" className="group hover:scale-105 transition-all duration-300">
            <div className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-green-500/25">
                  ✅
                </div>
                <div>
                  <h3 className="text-gray-400 text-sm font-medium">Resolved</h3>
                  <p className="text-3xl font-bold text-white mt-1">
                    {analytics.resolvedIssues.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-green-400 font-bold text-sm">
                  {resolutionRate}% Resolution Rate
                </div>
                <div className="text-green-400">↗</div>
              </div>
            </div>
          </Card>

          {/* Pending Issues */}
          <Card variant="glass" className="group hover:scale-105 transition-all duration-300">
            <div className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-yellow-500/25">
                  ⏳
                </div>
                <div>
                  <h3 className="text-gray-400 text-sm font-medium">Pending</h3>
                  <p className="text-3xl font-bold text-white mt-1">
                    {analytics.pendingIssues.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="w-full bg-gray-700/50 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-yellow-500 to-orange-500 h-2 rounded-full"
                  style={{ width: `${(analytics.pendingIssues / analytics.totalIssues) * 100}%` }}
                ></div>
              </div>
            </div>
          </Card>

          {/* Average Resolution Time */}
          <Card variant="glass" className="group hover:scale-105 transition-all duration-300">
            <div className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-purple-500/25">
                  ⚡
                </div>
                <div>
                  <h3 className="text-gray-400 text-sm font-medium">Avg Resolution</h3>
                  <p className="text-3xl font-bold text-white mt-1">
                    {analytics.avgResolutionTime} days
                  </p>
                </div>
              </div>
              <div className="text-purple-400 font-bold text-sm">
                -12% from last month
              </div>
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Category Distribution */}
          <Card variant="glass" className="col-span-1">
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-2xl">📈</span>
                Issues by Category
              </h3>
              <div className="space-y-4">
                {Object.entries(analytics.categoryStats).map(([category, count], index) => {
                  const colors = [
                    'from-blue-500 to-blue-600',
                    'from-green-500 to-green-600',
                    'from-purple-500 to-purple-600',
                    'from-yellow-500 to-orange-500',
                    'from-pink-500 to-pink-600',
                    'from-indigo-500 to-indigo-600',
                    'from-red-500 to-red-600'
                  ];
                  const percentage = ((count / analytics.totalIssues) * 100).toFixed(1);
                  
                  return (
                    <div key={category} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300 font-medium">{category}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-white font-bold">{count}</span>
                          <Badge variant="secondary" className="text-xs">
                            {percentage}%
                          </Badge>
                        </div>
                      </div>
                      <div className="w-full bg-gray-700/50 rounded-full h-3">
                        <div 
                          className={`bg-gradient-to-r ${colors[index]} h-3 rounded-full transition-all duration-1000 ease-out`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Monthly Trends */}
          <Card variant="glass" className="col-span-1">
            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-2xl">📊</span>
                Monthly Trends
              </h3>
              <div className="space-y-4">
                {analytics.monthlyTrends.map((month, index) => {
                  const resolutionRate = ((month.resolved / month.issues) * 100).toFixed(1);
                  
                  return (
                    <div key={month.month} className="bg-white/5 rounded-lg p-4 border border-white/10">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-white font-semibold">{month.month}</span>
                        <div className="flex gap-4 text-sm">
                          <span className="text-blue-400">Issues: {month.issues}</span>
                          <span className="text-green-400">Resolved: {month.resolved}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-gray-700/50 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-500 to-green-600 h-2 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${resolutionRate}%` }}
                          ></div>
                        </div>
                        <span className="text-green-400 font-bold text-sm">{resolutionRate}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>

        {/* Performance Insights */}
        <Card variant="glass">
          <div className="p-6">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-2xl">💡</span>
              Performance Insights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <span className="text-green-400">↗</span>
                  </div>
                  <span className="text-green-400 font-bold">Improvement</span>
                </div>
                <p className="text-gray-300 text-sm">
                  Resolution rate improved by 12% this month compared to previous month
                </p>
              </div>
              
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <span className="text-blue-400">🎯</span>
                  </div>
                  <span className="text-blue-400 font-bold">Top Category</span>
                </div>
                <p className="text-gray-300 text-sm">
                  Roads & Transportation issues account for 31% of total reports
                </p>
              </div>
              
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center">
                    <span className="text-purple-400">⚡</span>
                  </div>
                  <span className="text-purple-400 font-bold">Efficiency</span>
                </div>
                <p className="text-gray-300 text-sm">
                  Average resolution time decreased from 6.1 to 5.2 days
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AnalyticsPage;