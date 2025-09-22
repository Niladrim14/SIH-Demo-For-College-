// src/features/departments/pages/DepartmentsPage.jsx

import { useState, useEffect } from 'react';
import { Card } from '../../../components/ui/Card';
import Badge from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import api from '../../../services/api';

const DepartmentsPage = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load departments from backend
  const loadDepartments = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const departmentsData = await api.getDepartments();
      setDepartments(departmentsData);
      console.log("Loaded departments from backend:", departmentsData);
    } catch (error) {
      console.error("Failed to load departments:", error);
      setError("Failed to load departments from backend");
      
      // Use fallback data from API service
      try {
        const fallbackData = await api.getFallbackDepartments();
        setDepartments(fallbackData);
        console.log("Using fallback departments data:", fallbackData);
      } catch (fallbackError) {
        console.error("Failed to load fallback departments:", fallbackError);
        setDepartments([]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl mb-4">🏢</div>
          <div className="text-white text-xl font-bold">Loading Departments...</div>
          <div className="text-gray-400 mt-2">Fetching department data from backend</div>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'success';
      case 'busy': return 'warning';
      case 'offline': return 'danger';
      default: return 'secondary';
    }
  };

  const getResponseTimeColor = (time) => {
    if (time <= 3) return 'text-green-400';
    if (time <= 5) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="min-h-screen relative">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 p-6 space-y-8">
        {/* Page Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-indigo-100 to-purple-100 bg-clip-text text-transparent">
            Department Management
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real-time department data and coordination system from backend API
          </p>
          {error && (
            <div className="mt-4 mx-auto max-w-md text-sm text-red-400 bg-red-900/20 px-4 py-3 rounded-lg border border-red-800/30">
              {error} - Using fallback data
            </div>
          )}
          <div className="flex justify-center">
            <button
              onClick={loadDepartments}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-200 text-sm"
            >
              🔄 Refresh Departments
            </button>
          </div>
        </div>

        {/* Department Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card variant="glass" className="group hover:scale-105 transition-all duration-300">
            <div className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-2xl mx-auto mb-4 shadow-lg shadow-blue-500/25">
                🏢
              </div>
              <p className="text-3xl font-bold text-white mb-2">{departments.length}</p>
              <p className="text-gray-400 text-sm">Active Departments</p>
            </div>
          </Card>

          <Card variant="glass" className="group hover:scale-105 transition-all duration-300">
            <div className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center text-2xl mx-auto mb-4 shadow-lg shadow-green-500/25">
                ✅
              </div>
              <p className="text-3xl font-bold text-white mb-2">
                {departments.reduce((sum, dept) => sum + dept.resolved, 0)}
              </p>
              <p className="text-gray-400 text-sm">Total Resolved</p>
            </div>
          </Card>

          <Card variant="glass" className="group hover:scale-105 transition-all duration-300">
            <div className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center text-2xl mx-auto mb-4 shadow-lg shadow-yellow-500/25">
                ⏳
              </div>
              <p className="text-3xl font-bold text-white mb-2">
                {departments.reduce((sum, dept) => sum + dept.pending, 0)}
              </p>
              <p className="text-gray-400 text-sm">Total Pending</p>
            </div>
          </Card>

          <Card variant="glass" className="group hover:scale-105 transition-all duration-300">
            <div className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center text-2xl mx-auto mb-4 shadow-lg shadow-purple-500/25">
                ⚡
              </div>
              <p className="text-3xl font-bold text-white mb-2">
                {(departments.reduce((sum, dept) => sum + dept.avgResponseTime, 0) / departments.length).toFixed(1)}
              </p>
              <p className="text-gray-400 text-sm">Avg Response (days)</p>
            </div>
          </Card>
        </div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {departments.map((department) => {
            const resolutionRate = ((department.resolved / department.totalIssues) * 100).toFixed(1);
            
            return (
              <Card key={department.id} variant="glass" className="group hover:scale-[1.02] transition-all duration-300">
                <div className="p-6">
                  {/* Department Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-2xl shadow-lg shadow-indigo-500/25">
                        🏢
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white mb-1">{department.name}</h3>
                        <p className="text-gray-400 text-sm">({department.shortName})</p>
                        <Badge variant={getStatusColor(department.status)} className="mt-2">
                          {department.status.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Department Head Info */}
                  <div className="bg-white/5 rounded-lg p-4 mb-6 border border-white/10">
                    <h4 className="text-white font-semibold mb-2">Department Head</h4>
                    <p className="text-gray-300 mb-1">{department.head}</p>
                    <div className="flex flex-col gap-1 text-sm">
                      <span className="text-gray-400">📞 {department.phone}</span>
                      <span className="text-gray-400">✉️ {department.email}</span>
                    </div>
                  </div>

                  {/* Categories */}
                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3">Handled Categories</h4>
                    <div className="flex flex-wrap gap-2">
                      {department.categories.map((category) => (
                        <Badge key={category} variant="secondary" className="text-xs">
                          {category}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <p className="text-gray-400 text-xs mb-1">Total Issues</p>
                      <p className="text-white font-bold text-lg">{department.totalIssues}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <p className="text-gray-400 text-xs mb-1">Resolution Rate</p>
                      <p className="text-green-400 font-bold text-lg">{resolutionRate}%</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <p className="text-gray-400 text-xs mb-1">Pending</p>
                      <p className="text-yellow-400 font-bold text-lg">{department.pending}</p>
                    </div>
                    <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                      <p className="text-gray-400 text-xs mb-1">Avg Response</p>
                      <p className={`font-bold text-lg ${getResponseTimeColor(department.avgResponseTime)}`}>
                        {department.avgResponseTime}d
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-400 text-sm">Resolution Progress</span>
                      <span className="text-green-400 text-sm font-bold">{resolutionRate}%</span>
                    </div>
                    <div className="w-full bg-gray-700/50 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${resolutionRate}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button 
                      variant="primary" 
                      size="sm" 
                      className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700"
                    >
                      📊 View Details
                    </Button>
                    <Button 
                      variant="secondary" 
                      size="sm" 
                      className="flex-1"
                    >
                      📞 Contact
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DepartmentsPage;