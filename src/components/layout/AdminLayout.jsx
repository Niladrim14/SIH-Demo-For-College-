import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { appwriteService } from '../../services/appwriteService';
import api from '../../services/api';
import { useDashboard } from '../../hooks/useDashboard';
import SimpleMap from '../../features/dashboard/components/SimpleMap';

const AdminLayout = ({ children }) => {
  const [activeSection, setActiveSection] = useState('Dashboard');
  const [showContent, setShowContent] = useState('Dashboard');
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  // Real-time dashboard hook
  const {
    dashboardData,
    loading: dashboardLoading,
    error: dashboardError,
    lastUpdated,
    updateIssueStatus,
    createReport,
    refreshData
  } = useDashboard(user);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  // Load data based on current section
  useEffect(() => {
    if (user && showContent === 'Reports') {
      loadReportsForUser();
    }
  }, [showContent, user]);

  const loadReportsForUser = async () => {
    setLoading(true);
    setError(null);
    try {
      // Use dashboard data if available, otherwise fetch separately
      if (dashboardData.reports && dashboardData.reports.length > 0) {
        setReports(dashboardData.reports);
      } else {
        // First try to get reports from new API
        const apiReports = await api.getReports({
          department: user.department,
          state: user.state,
          city: user.location
        });
        setReports(apiReports);
      }
    } catch (apiError) {
      console.warn('API reports failed, falling back to appwrite:', apiError);
      try {
        // Fallback to existing appwrite service
        const filters = {
          department: user.department,
          state: user.state,
          city: user.location
        };
        const reportsData = await appwriteService.getCitizenReports(filters);
        setReports(reportsData);
      } catch (error) {
        console.error('Error loading reports for user:', error);
        setError('Failed to load reports for your area. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAssignOfficer = async (reportId, officerId, officerName) => {
    try {
      await appwriteService.assignOfficer(reportId, officerId, officerName);
      // Reload reports to reflect changes
      loadReportsForUser();
    } catch (error) {
      console.error('Error assigning officer:', error);
    }
  };

  const handleUpdateStatus = async (reportId, newStatus) => {
    try {
      await appwriteService.updateReportStatus(reportId, newStatus);
      // Reload reports to reflect changes  
      loadReportsForUser();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  // Get priority styling
  const getPriorityStyle = (priority) => {
    switch (priority.toLowerCase()) {
      case 'high': return { color: '#dc2626', icon: 'HIGH' };
      case 'medium': return { color: '#f59e0b', icon: 'MED' };
      case 'low': return { color: '#10b981', icon: 'LOW' };
      default: return { color: '#6b7280', icon: 'N/A' };
    }
  };

  // Format time ago
  const formatTimeAgo = (date) => {
    const now = new Date();
    const reportDate = new Date(date);
    const diffInHours = Math.floor((now - reportDate) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  };

  const menuItems = [
    { id: 'Dashboard', label: 'Dashboard', icon: 'dashboard' },
    { id: 'Reports', label: 'Citizen Reports', icon: 'reports' },
    { id: 'RecentActivity', label: 'Recent Activity', icon: 'activity' },
    { id: 'Tasks', label: 'Administrative Tasks', icon: 'tasks' },
    { id: 'Analytics', label: 'Analytics & Reports', icon: 'analytics' },
    { id: 'Guidelines', label: 'Guidelines & Policies', icon: 'guidelines' },
    { id: 'Officers', label: 'Officer Management', icon: 'officers' },
    { id: 'Settings', label: 'System Settings', icon: 'settings' }
  ];

  // Professional icon component
  const getIcon = (iconType) => {
    const iconStyles = {
      width: '18px',
      height: '18px',
      fill: 'currentColor'
    };

    switch (iconType) {
      case 'dashboard':
        return <span style={{display: 'inline-block', width: '18px', textAlign: 'center', fontWeight: 'bold'}}>■</span>;
      case 'reports':
        return <span style={{display: 'inline-block', width: '18px', textAlign: 'center', fontWeight: 'bold'}}>□</span>;
      case 'activity':
        return <span style={{display: 'inline-block', width: '18px', textAlign: 'center', fontWeight: 'bold'}}>⟳</span>;
      case 'tasks':
        return <span style={{display: 'inline-block', width: '18px', textAlign: 'center', fontWeight: 'bold'}}>◆</span>;
      case 'analytics':
        return <span style={{display: 'inline-block', width: '18px', textAlign: 'center', fontWeight: 'bold'}}>▲</span>;
      case 'guidelines':
        return <span style={{display: 'inline-block', width: '18px', textAlign: 'center', fontWeight: 'bold'}}>●</span>;
      case 'officers':
        return <span style={{display: 'inline-block', width: '18px', textAlign: 'center', fontWeight: 'bold'}}>◈</span>;
      case 'settings':
        return <span style={{display: 'inline-block', width: '18px', textAlign: 'center', fontWeight: 'bold'}}>⚙</span>;
      default:
        return <span style={{display: 'inline-block', width: '18px', textAlign: 'center', fontWeight: 'bold'}}>•</span>;
    }
  };

  const renderContent = () => {
    switch (showContent) {
      case 'Dashboard':
        // No hardcoded data - everything from backend
        const userProfile = user;
        console.log('AdminLayout - user data:', user); // Debug log
        console.log('AdminLayout - userProfile:', userProfile); // Debug log
        
        return (
          <div style={{ 
            padding: '2rem', 
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            background: '#f8fafc',
            minHeight: '100vh'
          }}>
            {/* Dashboard Header with Real-time Backend Stats */}
            {dashboardData.stats && (
              <div style={{
                background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
                borderRadius: '16px',
                padding: '2rem',
                color: 'white',
                marginBottom: '2rem',
                boxShadow: '0 8px 32px rgba(25, 118, 210, 0.3)',
                position: 'relative'
              }}>
                {/* Refresh Button */}
                <button
                  onClick={refreshData}
                  disabled={dashboardLoading}
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    background: 'rgba(255,255,255,0.2)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    cursor: dashboardLoading ? 'not-allowed' : 'pointer',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    opacity: dashboardLoading ? 0.7 : 1
                  }}
                >
                  {dashboardLoading ? '🔄 Refreshing...' : '🔄 Refresh Data'}
                </button>

                <h1 style={{ 
                  fontSize: '2.5rem', 
                  fontWeight: '700', 
                  marginBottom: '0.5rem',
                  margin: 0
                }}>
                  {userProfile?.location || user?.state || user?.city || 'Loading...'} Administration Dashboard
                </h1>
                
                {/* Last Updated Info */}
                {lastUpdated && (
                  <div style={{ 
                    fontSize: '0.9rem', 
                    opacity: 0.8, 
                    marginBottom: '1.5rem' 
                  }}>
                    📊 Last updated: {lastUpdated.toLocaleTimeString()} • 🔄 Auto-refresh every 30s
                  </div>
                )}

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1.5rem',
                  marginTop: '1.5rem'
                }}>
                
                
                  
                
                
                </div>
              </div>
            )}

            {/* Loading State */}
            {dashboardLoading && !dashboardData.stats && (
              <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '3rem',
                textAlign: 'center',
                marginBottom: '2rem'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
                <div style={{ fontSize: '1.2rem', color: '#1976d2', fontWeight: 'bold' }}>Loading Real-time Dashboard Data...</div>
                <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem' }}>Fetching latest statistics from backend API</div>
              </div>
            )}

            {/* Error State */}
            {dashboardError && (
              <div style={{
                background: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '12px',
                padding: '1rem',
                marginBottom: '2rem',
                color: '#dc2626'
              }}>
                <strong>Backend API Error:</strong> {dashboardError}
                <button 
                  onClick={refreshData}
                  style={{ 
                    marginLeft: '1rem', 
                    background: '#dc2626', 
                    color: 'white', 
                    border: 'none', 
                    padding: '0.5rem 1rem', 
                    borderRadius: '6px', 
                    cursor: 'pointer' 
                  }}
                >
                  Retry
                </button>
              </div>
            )}

            {/* Department Performance */}
            {dashboardData.stats?.departmentBreakdown && (
              <div style={{
                background: 'white',
                borderRadius: '16px',
                padding: '1.5rem',
                marginBottom: '2rem',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
              }}>
                <h3 style={{ margin: '0 0 1rem 0', color: '#1f2937' }}>📈 Department-wise Issue Distribution</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
                  {Object.entries(dashboardData.stats.departmentBreakdown).map(([dept, count]) => (
                    <div key={dept} style={{ 
                      background: '#f9fafb', 
                      padding: '1rem', 
                      borderRadius: '8px',
                      textAlign: 'center'
                    }}>
                      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1976d2' }}>{count}</div>
                      <div style={{ fontSize: '0.8rem', color: '#666' }}>{dept}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Interactive Map Section */}
            <div style={{ 
              background: 'white', 
              borderRadius: '16px', 
              padding: '2rem', 
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              maxWidth: '1200px',
              margin: '0 auto'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ 
                  color: '#1f2937', 
                  margin: 0,
                  fontSize: '1.5rem', 
                  fontWeight: '600' 
                }}>
                  📍 Live Issue Tracking Map
                </h2>
              
              
              </div>
              <SimpleMap 
                user={userProfile} 
                dashboardData={dashboardData}
                onIssueStatusUpdate={updateIssueStatus}
              />
            </div>
            
            {children}
          </div>
        );

      case 'Reports':
        return (
          <div style={{ 
            padding: '2rem', 
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            background: '#f8fafc',
            minHeight: '100vh'
          }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 50%, #1e40af 100%)', 
              borderRadius: '20px',
              padding: '3rem', 
              color: 'white', 
              marginBottom: '2rem',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(59, 130, 246, 0.3)'
            }}>
              {/* Decorative background elements */}
              <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-20%',
                width: '40%',
                height: '200%',
                background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%)',
                transform: 'rotate(15deg)'
              }}></div>
              
              <div style={{ position: 'relative', zIndex: 2 }}>
                <h1 style={{ 
                  fontSize: '3rem', 
                  fontWeight: '800', 
                  marginBottom: '0.75rem',
                  color: '#ffffff',
                  backgroundImage: 'linear-gradient(45deg, #ffffff, #dbeafe)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  lineHeight: '1.1'
                }}>
                  Citizen Reports Management
                </h1>
                <p style={{ 
                  fontSize: '1.3rem', 
                  opacity: '0.95', 
                  margin: 0,
                  fontWeight: '400',
                  letterSpacing: '0.02em'
                }}>
                  Monitor and manage citizen reports for {user?.location || 'your area'} • {user?.department || 'Department'} Division
                </p>
                
                <div style={{
                  marginTop: '1.5rem',
                  padding: '1rem 1.5rem',
                  background: 'rgba(255, 255, 255, 0.15)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  fontSize: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  backdropFilter: 'blur(10px)'
                }}>
                  <div style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    background: '#10b981',
                    boxShadow: '0 0 10px rgba(16, 185, 129, 0.5)'
                  }}></div>
                  <span style={{ fontWeight: '500' }}>
                    Real-time monitoring • Automatic jurisdiction filtering • Priority-based sorting
                  </span>
                </div>
              </div>
            </div>

            {/* Area Information Display */}
            <div style={{ 
              background: 'white', 
              borderRadius: '12px', 
              padding: '1.5rem', 
              marginBottom: '2rem',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)' 
            }}>
              <h3 style={{ color: '#1f2937', marginBottom: '1rem' }}>Your Jurisdiction</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div style={{ 
                  padding: '1rem', 
                  background: '#f8fafc', 
                  borderRadius: '8px', 
                  border: '1px solid #e2e8f0' 
                }}>
                  <div style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Department</div>
                  <div style={{ color: '#1f2937', fontWeight: '600' }}>{user?.department || 'Not specified'}</div>
                </div>
                <div style={{ 
                  padding: '1rem', 
                  background: '#f8fafc', 
                  borderRadius: '8px', 
                  border: '1px solid #e2e8f0' 
                }}>
                  <div style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '0.25rem' }}>State</div>
                  <div style={{ color: '#1f2937', fontWeight: '600' }}>{user?.state || 'Not specified'}</div>
                </div>
                <div style={{ 
                  padding: '1rem', 
                  background: '#f8fafc', 
                  borderRadius: '8px', 
                  border: '1px solid #e2e8f0' 
                }}>
                  <div style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '0.25rem' }}>Area/City</div>
                  <div style={{ color: '#1f2937', fontWeight: '600' }}>{user?.location || 'Not specified'}</div>
                </div>
              </div>
              <div style={{ 
                marginTop: '1rem', 
                padding: '0.75rem', 
                background: '#eff6ff', 
                borderRadius: '6px',
                color: '#1e40af',
                fontSize: '0.9rem'
              }}>
                Reports are automatically filtered based on your department and assigned area from the backend system.
              </div>
            </div>

            {/* Reports Display */}
            <div style={{ 
              background: 'white', 
              borderRadius: '12px', 
              padding: '2rem',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)' 
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ color: '#1f2937', margin: 0 }}>
                  Reports for {user?.location || 'Your Area'}
                </h3>
                <button 
                  onClick={loadReportsForUser}
                  style={{ 
                    background: '#3b82f6', 
                    color: 'white', 
                    border: 'none', 
                    padding: '0.5rem 1rem', 
                    borderRadius: '6px', 
                    cursor: 'pointer' 
                  }}
                >
                  Refresh
                </button>
              </div>

              {loading && (
                <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>Loading...</div>
                  <p>Loading reports...</p>
                </div>
              )}

              {error && (
                <div style={{ 
                  background: '#fef2f2', 
                  border: '1px solid #fecaca', 
                  borderRadius: '8px', 
                  padding: '1rem', 
                  color: '#dc2626',
                  marginBottom: '1rem'
                }}>
                  {error}
                </div>
              )}

              {!loading && !error && reports.length === 0 && (
                <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>No Data</div>
                  <h4 style={{ margin: '0 0 0.5rem 0' }}>No Reports Found</h4>
                  <p style={{ margin: 0 }}>
                    No citizen reports available for {user?.location || 'your area'} in {user?.department || 'your department'} at this time.
                  </p>
                  <div style={{ 
                    marginTop: '1rem', 
                    padding: '0.75rem', 
                    background: '#eff6ff', 
                    borderRadius: '6px',
                    color: '#1e40af',
                    fontSize: '0.9rem'
                  }}>
                    Connect Appwrite backend to see real citizen reports for your jurisdiction.
                  </div>
                </div>
              )}

              {!loading && reports.length > 0 && (
                <div style={{ display: 'grid', gap: '1rem' }}>
                  {reports.map((report) => {
                    const priorityStyle = getPriorityStyle(report.priority);
                    return (
                      <div 
                        key={report.id} 
                        style={{ 
                          border: '1px solid #e5e7eb', 
                          borderRadius: '8px', 
                          padding: '1.5rem',
                          background: '#fafafa'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                              <h4 style={{ margin: 0, color: '#1f2937' }}>{report.citizenName}</h4>
                              <span style={{ color: priorityStyle.color, fontSize: '0.8rem' }}>
                                {priorityStyle.icon} {report.priority}
                              </span>
                            </div>
                            <p style={{ margin: '0 0 0.5rem 0', color: '#6b7280', fontSize: '0.9rem' }}>
                              📧 {report.email} | 📱 {report.phone}
                            </p>
                            <p style={{ margin: '0 0 0.5rem 0', color: '#6b7280', fontSize: '0.9rem' }}>
                              📍 {report.address}
                            </p>
                            <p style={{ margin: '0 0 0.5rem 0', color: '#1f2937', fontWeight: '500' }}>
                              {report.description}
                            </p>
                            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.85rem', color: '#6b7280' }}>
                              <span>Department: {report.department}</span>
                              <span>📂 {report.issueType}</span>
                              <span>⏰ {formatTimeAgo(report.createdAt)}</span>
                            </div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <button 
                            onClick={() => handleUpdateStatus(report.id, 'in_progress')}
                            style={{ 
                              background: '#f59e0b', 
                              color: 'white', 
                              border: 'none', 
                              padding: '0.5rem 1rem', 
                              borderRadius: '4px', 
                              cursor: 'pointer',
                              fontSize: '0.85rem'
                            }}
                          >
                            ⚡ Start Progress
                          </button>
                          <button 
                            onClick={() => handleUpdateStatus(report.id, 'completed')}
                            style={{ 
                              background: '#10b981', 
                              color: 'white', 
                              border: 'none', 
                              padding: '0.5rem 1rem', 
                              borderRadius: '4px', 
                              cursor: 'pointer',
                              fontSize: '0.85rem'
                            }}
                          >
                            ✅ Mark Complete
                          </button>
                          <button 
                            style={{ 
                              background: '#6b7280', 
                              color: 'white', 
                              border: 'none', 
                              padding: '0.5rem 1rem', 
                              borderRadius: '4px', 
                              cursor: 'pointer',
                              fontSize: '0.85rem'
                            }}
                          >
                            Assign Officer
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        );

      case 'RecentActivity':
        return (
          <div style={{ 
            padding: '2rem', 
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            background: '#f8fafc',
            minHeight: '100vh'
          }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)', 
              borderRadius: '20px',
              padding: '3rem', 
              color: 'white', 
              marginBottom: '2rem',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(16, 185, 129, 0.3)'
            }}>
              {/* Decorative background elements */}
              <div style={{
                position: 'absolute',
                top: '-30%',
                left: '-10%',
                width: '30%',
                height: '160%',
                background: 'linear-gradient(45deg, rgba(255,255,255,0.15) 0%, transparent 50%)',
                transform: 'rotate(-15deg)',
                borderRadius: '50%'
              }}></div>
              
              <div style={{ position: 'relative', zIndex: 2 }}>
                <h1 style={{ 
                  fontSize: '3rem', 
                  fontWeight: '800', 
                  marginBottom: '0.75rem',
                  color: '#ffffff',
                  backgroundImage: 'linear-gradient(45deg, #ffffff, #d1fae5)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  lineHeight: '1.1'
                }}>
                  Recent Activity Dashboard
                </h1>
                <p style={{ 
                  fontSize: '1.3rem', 
                  opacity: '0.95', 
                  margin: 0,
                  fontWeight: '400',
                  letterSpacing: '0.02em'
                }}>
                  Real-time tracking of system activities and administrative actions
                </p>
                
                <div style={{
                  marginTop: '1.5rem',
                  padding: '1rem 1.5rem',
                  background: 'rgba(255, 255, 255, 0.15)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  fontSize: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  backdropFilter: 'blur(10px)'
                }}>
                  <div style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    background: '#fbbf24',
                    boxShadow: '0 0 10px rgba(251, 191, 36, 0.5)'
                  }}></div>
                  <span style={{ fontWeight: '500' }}>
                    Live updates • Activity logs • Performance tracking • System notifications
                  </span>
                </div>
              </div>
            </div>

            <div style={{ 
              background: 'white', 
              borderRadius: '12px', 
              padding: '2rem', 
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
              border: '1px solid #e2e8f0'
            }}>
              <h3 style={{ color: '#1f2937', marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: '600' }}>Recent Activities</h3>
              <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>Activity Log</div>
                <p>Recent activity tracking will be available once connected to Appwrite backend.</p>
                <div style={{ 
                  marginTop: '1rem', 
                  padding: '0.75rem', 
                  background: '#eff6ff', 
                  borderRadius: '6px',
                  color: '#1e40af',
                  fontSize: '0.9rem'
                }}>
                  This will show report assignments, status updates, and system notifications.
                </div>
              </div>
            </div>
          </div>
        );

      case 'Tasks':
        return (
          <div style={{ 
            padding: '2rem', 
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            background: '#f8fafc',
            minHeight: '100vh'
          }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', 
              borderRadius: '16px',
              padding: '2rem', 
              color: 'white', 
              marginBottom: '2rem'
            }}>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Administrative Tasks</h1>
              <p style={{ fontSize: '1.1rem', opacity: '0.9', margin: 0 }}>Manage and track administrative tasks efficiently</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              <div style={{ background: 'white', borderRadius: '10px', padding: '1.5rem', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1f2937', marginBottom: '1rem' }}>Pending Tasks</h3>
                <div style={{ color: '#6b7280' }}>
                  <p>Task management will be available once backend is connected.</p>
                  <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#fef3c7', borderRadius: '6px', color: '#92400e' }}>
                    Will show assigned tasks, deadlines, and priority levels.
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Analytics':
        return (
          <div style={{ 
            padding: '2rem', 
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            background: '#f8fafc',
            minHeight: '100vh'
          }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)', 
              borderRadius: '16px',
              padding: '2rem', 
              color: 'white', 
              marginBottom: '2rem'
            }}>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Analytics & Reports</h1>
              <p style={{ fontSize: '1.1rem', opacity: '0.9', margin: 0 }}>Data insights and comprehensive reporting</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              <div style={{ background: 'white', borderRadius: '10px', padding: '1.5rem', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1f2937', marginBottom: '1rem' }}>Performance Metrics</h3>
                <div style={{ color: '#6b7280' }}>
                  <p>Analytics dashboard will show performance metrics once backend is connected.</p>
                  <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#ede9fe', borderRadius: '6px', color: '#6b21a8' }}>
                    Charts, graphs, and statistical analysis will be displayed here.
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Guidelines':
        return (
          <div style={{ 
            padding: '2rem', 
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            background: '#f8fafc',
            minHeight: '100vh'
          }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)', 
              borderRadius: '16px',
              padding: '2rem', 
              color: 'white', 
              marginBottom: '2rem'
            }}>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Guidelines & Policies</h1>
              <p style={{ fontSize: '1.1rem', opacity: '0.9', margin: 0 }}>Access official guidelines and policy documents</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              <div style={{ background: 'white', borderRadius: '10px', padding: '1.5rem', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1f2937', marginBottom: '1rem' }}>Policy Documents</h3>
                <div style={{ color: '#6b7280' }}>
                  <p>Official policy documents and guidelines will be available once backend is connected.</p>
                  <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#cffafe', borderRadius: '6px', color: '#155e75' }}>
                    Document management system with search and categorization.
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Officers':
        return (
          <div style={{ 
            padding: '2rem', 
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            background: '#f8fafc',
            minHeight: '100vh'
          }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', 
              borderRadius: '16px',
              padding: '2rem', 
              color: 'white', 
              marginBottom: '2rem'
            }}>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Officer Management</h1>
              <p style={{ fontSize: '1.1rem', opacity: '0.9', margin: 0 }}>Manage officers and administrative staff</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              <div style={{ background: 'white', borderRadius: '10px', padding: '1.5rem', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1f2937', marginBottom: '1rem' }}>Officer Directory</h3>
                <div style={{ color: '#6b7280' }}>
                  <p>Officer management system will be available once backend is connected.</p>
                  <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#fee2e2', borderRadius: '6px', color: '#991b1b' }}>
                    Staff profiles, assignments, and performance tracking.
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'Settings':
        return (
          <div style={{ 
            padding: '2rem', 
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            background: '#f8fafc',
            minHeight: '100vh'
          }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)', 
              borderRadius: '16px',
              padding: '2rem', 
              color: 'white', 
              marginBottom: '2rem'
            }}>
              <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>System Settings</h1>
              <p style={{ fontSize: '1.1rem', opacity: '0.9', margin: 0 }}>Configure system preferences and settings</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              <div style={{ background: 'white', borderRadius: '10px', padding: '1.5rem', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                <h3 style={{ color: '#1f2937', marginBottom: '1rem' }}>System Configuration</h3>
                <div style={{ color: '#6b7280' }}>
                  <p>System settings and configuration options will be available once backend is connected.</p>
                  <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#f3f4f6', borderRadius: '6px', color: '#374151' }}>
                    User preferences, notifications, and system parameters.
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div style={{ padding: '2rem', textAlign: 'center' }}>
            <div style={{ 
              fontSize: '1.5rem', 
              marginBottom: '1rem',
              color: '#9ca3af',
              fontWeight: '600',
              letterSpacing: '0.1em'
            }}>
              UNDER CONSTRUCTION
            </div>
            <h3 style={{ color: '#1f2937' }}>{showContent} Section</h3>
            <p style={{ color: '#6b7280' }}>This section is under development and will be connected to Appwrite backend.</p>
          </div>
        );
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#f8fafc' }}>
      {/* Government Portal Header */}
      <div style={{ 
        background: 'linear-gradient(135deg, #1e40af 0%, #1e3a8a 50%, #312e81 100%)', 
        color: 'white',
        padding: '1rem 2rem',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        {/* Top Row - Branding and User Info */}
        <div style={{ 
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1rem'
        }}>
          {/* Left side - Government Portal Branding */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              background: 'rgba(255,255,255,0.15)',
              borderRadius: '12px',
              padding: '0.75rem',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              <span style={{ fontSize: '32px', color: 'white' }}>🛡️</span>
            </div>
            <div>
              <h1 style={{ 
                margin: 0, 
                fontSize: '1.75rem', 
                fontWeight: '700',
                letterSpacing: '-0.025em',
                lineHeight: '1.2'
              }}>
                Civic Issue Report Portal - Government of India
              </h1>
              <p style={{ 
                margin: '0.25rem 0 0 0', 
                fontSize: '0.95rem', 
                opacity: '0.85',
                fontWeight: '400',
                letterSpacing: '0.01em'
              }}>
                Digital India Initiative • Citizen Services Dashboard
              </p>
            </div>
          </div>

          {/* Right side - User Info only */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            {/* User Info */}
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                {user?.username || 'Government Official'}
              </div>
              <div style={{ fontSize: '0.875rem', opacity: '0.8', marginBottom: '0.125rem' }}>
                {user?.department || 'Department'} • {user?.role || 'Officer'}
              </div>
              <div style={{ fontSize: '0.8rem', opacity: '0.7' }}>
                {user?.state || 'State'}, {user?.location || 'City'}
              </div>
            </div>

            {/* Only keep logout button */}
            <button 
              onClick={handleLogout}
              style={{ 
                background: 'rgba(239,68,68,0.9)', 
                border: '1px solid rgba(239,68,68,1)', 
                color: 'white', 
                padding: '0.75rem 1.25rem', 
                borderRadius: '8px', 
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: '500',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <span style={{ fontSize: '16px' }}>↗</span>
              Logout
            </button>
          </div>
        </div>

        {/* Navigation Menu Row */}
        <nav style={{
          borderTop: '1px solid rgba(255,255,255,0.15)',
          paddingTop: '1rem',
          display: 'flex',
          gap: '1.25rem',
          flexWrap: 'wrap'
        }}>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveSection(item.id);
                setShowContent(item.id);
              }}
              style={{
                padding: '0.875rem 1.5rem',
                background: activeSection === item.id ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)',
                border: activeSection === item.id ? '1px solid rgba(255,255,255,0.3)' : '1px solid rgba(255,255,255,0.1)',
                color: 'white',
                cursor: 'pointer',
                fontSize: '0.875rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                borderRadius: '10px',
                transition: 'all 0.3s ease',
                fontWeight: activeSection === item.id ? '600' : '500',
                transform: activeSection === item.id ? 'translateY(-2px)' : 'none',
                boxShadow: activeSection === item.id ? '0 4px 12px rgba(0,0,0,0.2)' : '0 2px 4px rgba(0,0,0,0.1)',
                backdropFilter: 'blur(10px)',
                letterSpacing: '0.01em'
              }}
              onMouseOver={(e) => {
                if (activeSection !== item.id) {
                  e.target.style.background = 'rgba(255,255,255,0.15)';
                  e.target.style.transform = 'translateY(-1px)';
                  e.target.style.boxShadow = '0 3px 8px rgba(0,0,0,0.15)';
                }
              }}
              onMouseOut={(e) => {
                if (activeSection !== item.id) {
                  e.target.style.background = 'rgba(255,255,255,0.08)';
                  e.target.style.transform = 'none';
                  e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
                }
              }}
            >
              {getIcon(item.icon)}
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content - Full Width */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        {renderContent()}
      </div>
    </div>
  );
};

export default AdminLayout;