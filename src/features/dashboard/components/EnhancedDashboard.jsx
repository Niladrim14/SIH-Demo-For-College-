import React, { useEffect, useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { appwriteService } from '../../../services/appwriteService';

const EnhancedDashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState({
    stats: { pending: 0, inProgress: 0, completed: 0, urgent: 0 },
    performance: { resolutionRate: 0, responseTime: 0, citizenSatisfaction: 0 },
    recentActivity: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (user?.department && user?.location) {
      loadDashboardData();
    } else {
      // If no user data, still show dashboard with zero stats
      setLoading(false);
    }
  }, [user]);

  const loadDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch all dashboard data from Appwrite service
      const [stats, performance, recentActivity] = await Promise.all([
        appwriteService.getDashboardStats(user.$id, user.department, user.location),
        appwriteService.getPerformanceMetrics(user.department, user.location),
        appwriteService.getRecentActivity(user.department, user.location, 3)
      ]);

      setDashboardData({
        stats,
        performance,
        recentActivity
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Get stats from dashboard data
  const stats = dashboardData.stats;
  const performance = dashboardData.performance;

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        background: '#f8fafc'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ 
            fontSize: '1.5rem', 
            marginBottom: '1rem',
            color: '#4f46e5',
            fontWeight: '600',
            letterSpacing: '0.05em'
          }}>
            LOADING DASHBOARD
          </div>
          <h3 style={{ color: '#1f2937', margin: 0, fontSize: '1.5rem' }}>Loading Dashboard...</h3>
          <p style={{ color: '#6b7280', margin: '0.5rem 0 0 0' }}>Fetching your administrative data</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: '2rem', 
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      background: '#f8fafc',
      minHeight: '100vh'
    }}>
      {/* Enhanced Header Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
        borderRadius: '16px',
        padding: '2rem', 
        color: 'white', 
        marginBottom: '2rem', 
        position: 'relative',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden'
      }}>
        {/* Modern geometric pattern overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '50%',
          height: '100%',
          background: 'linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 50%)',
          clipPath: 'polygon(30% 0%, 100% 0%, 100% 100%, 0% 100%)'
        }}></div>

        {/* Enhanced Header Content */}
        <div style={{ marginTop: '2rem', position: 'relative', zIndex: 2 }}>
          <h1 style={{ 
            fontSize: '2.4rem', 
            fontWeight: '700', 
            marginBottom: '0.5rem',
            backgroundImage: 'linear-gradient(45deg, #ffffff, #f1f5f9)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: '1.1'
          }}>
            {user?.location || 'Government'} Administration
          </h1>
          <p style={{ 
            fontSize: '1.1rem', 
            opacity: '0.9', 
            margin: '0.5rem 0',
            fontWeight: '400',
            letterSpacing: '0.01em'
          }}>
            Government of {user?.state || 'India'} • {user?.department || 'Administrative Department'}
          </p>
          
          <div style={{
            marginTop: '1rem',
            padding: '0.75rem 1.25rem',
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
              boxShadow: '0 0 10px rgba(16, 185, 129, 0.5)',
              animation: 'pulse 2s infinite'
            }}></div>
            <span style={{ fontWeight: '500' }}>
              Backend Status: Ready for Appwrite Integration • All data fetched from services
            </span>
          </div>
          
          <p style={{ 
            fontSize: '1.1rem', 
            opacity: '0.9', 
            margin: '1rem 0 0 0',
            fontWeight: '400'
          }}>
          </p>
          
          {/* Department Performance Bar Graphs */}
          <div style={{ 
            marginTop: '2.5rem',
            padding: '2rem',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)'
          }}>
            <h4 style={{ 
              color: 'white', 
              margin: '0 0 1.5rem 0', 
              fontSize: '1.2rem',
              fontWeight: '700',
              letterSpacing: '0.02em'
            }}>
              Department Performance Metrics
            </h4>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
              {/* Pending Reports Card */}
              <div>
                <div style={{ 
                  background: 'rgba(255, 255, 255, 0.15)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  backdropFilter: 'blur(10px)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '4px',
                    background: 'linear-gradient(90deg, #dc2626, #ef4444)'
                  }}></div>
                  <h3 style={{ color: 'white', margin: '0 0 1rem 0', fontSize: '1.1rem', fontWeight: '600' }}>Pending Reports</h3>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>{stats.pending}</div>
                  <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: 0, fontSize: '0.9rem' }}>Requires immediate attention</p>
                </div>
              </div>

              {/* In Progress Card */}
              <div>
                <div style={{ 
                  background: 'rgba(255, 255, 255, 0.15)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  backdropFilter: 'blur(10px)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '4px',
                    background: 'linear-gradient(90deg, #f59e0b, #fbbf24)'
                  }}></div>
                  <h3 style={{ color: 'white', margin: '0 0 1rem 0', fontSize: '1.1rem', fontWeight: '600' }}>In Progress</h3>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>{stats.inProgress}</div>
                  <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: 0, fontSize: '0.9rem' }}>Currently being processed</p>
                </div>
              </div>

              {/* Resolved Card */}
              <div>
                <div style={{ 
                  background: 'rgba(255, 255, 255, 0.15)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  backdropFilter: 'blur(10px)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '4px',
                    background: 'linear-gradient(90deg, #10b981, #34d399)'
                  }}></div>
                  <h3 style={{ color: 'white', margin: '0 0 1rem 0', fontSize: '1.1rem', fontWeight: '600' }}>Resolved</h3>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>{stats.resolved}</div>
                  <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: 0, fontSize: '0.9rem' }}>Successfully completed</p>
                </div>
              </div>

              {/* Total Reports Card */}
              <div>
                <div style={{ 
                  background: 'rgba(255, 255, 255, 0.15)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  backdropFilter: 'blur(10px)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '4px',
                    background: 'linear-gradient(90deg, #6366f1, #8b5cf6)'
                  }}></div>
                  <h3 style={{ color: 'white', margin: '0 0 1rem 0', fontSize: '1.1rem', fontWeight: '600' }}>Total Reports</h3>
                  <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem' }}>{stats.total}</div>
                  <p style={{ color: 'rgba(255, 255, 255, 0.8)', margin: 0, fontSize: '0.9rem' }}>All time statistics</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', 
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        {/* Additional content can be added here */}
      </div>
    </div>
  );
};

export default EnhancedDashboard;