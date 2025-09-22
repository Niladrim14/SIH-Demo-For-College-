import React, { useEffect, useState } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../../../services/api';

const LocationSpecificDashboard = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [locationData, setLocationData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (user?.location && user?.state) {
      loadLocationData(user.state, user.location, user.locationType);
    }
  }, [user]);

  const loadLocationData = async (state, location, locationType) => {
    setLoading(true);
    setError(null);
    
    try {
      // Use backend API instead of hardcoded data service
      const data = await api.getCityData(location, state, {
        department: user?.department,
        locationType
      });
      setLocationData(data);
      console.log("Loaded location data from backend:", data);
    } catch (error) {
      console.error('Error loading location data:', error);
      setError("Failed to load location data from backend");
      
      // Use fallback data from API service
      try {
        const fallbackData = await api.getFallbackCityData(location, state);
        setLocationData(fallbackData);
        console.log("Using fallback location data:", fallbackData);
      } catch (fallbackError) {
        console.error("Failed to load fallback location data:", fallbackError);
        setLocationData(null);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  // Enhanced dashboard statistics from backend data
  const getDashboardStats = () => {
    if (!locationData) return { pending: 0, inProgress: 0, completed: 0, urgent: 0 };
    
    const operations = locationData.operations || locationData.issues || [];
    const stats = {
      pending: operations.filter(op => op.status === 'pending' || op.status === 'Open').length,
      inProgress: operations.filter(op => op.status === 'in_progress' || op.status === 'In Progress').length,
      completed: operations.filter(op => op.status === 'completed' || op.status === 'Resolved').length,
      urgent: operations.filter(op => op.priority === 'high' || op.priority === 'High').length
    };
    return stats;
  };

  const stats = getDashboardStats();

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
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔄</div>
          <h3 style={{ color: '#1f2937', margin: 0 }}>Loading Dashboard...</h3>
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
        background: 'linear-gradient(135deg, #1e40af 0%, #1e3a8a 50%, #312e81 100%)', 
        borderRadius: '16px', 
        padding: '2.5rem', 
        color: 'white', 
        marginBottom: '2rem', 
        position: 'relative',
        boxShadow: '0 10px 25px rgba(30, 64, 175, 0.3)',
        border: '2px solid rgba(255, 255, 255, 0.1)'
      }}>
        {/* National Emblem Placeholder */}
        <div style={{
          position: 'absolute',
          top: '1rem',
          left: '1.5rem',
          width: '60px',
          height: '60px',
          background: 'rgba(255, 255, 255, 0.15)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          fontWeight: 'bold'
        }}>
          🇮🇳
        </div>

        <button 
          onClick={handleLogout} 
          style={{ 
            position: 'absolute', 
            top: '1.5rem', 
            right: '1.5rem', 
            background: 'rgba(255, 255, 255, 0.2)', 
            border: '2px solid rgba(255, 255, 255, 0.3)', 
            color: 'white', 
            padding: '0.75rem 1.5rem', 
            borderRadius: '8px', 
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '600',
            transition: 'all 0.3s ease',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}
          onMouseOver={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.3)';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseOut={(e) => {
            e.target.style.background = 'rgba(255, 255, 255, 0.2)';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          🚪 Logout
        </button>

        <div style={{ marginTop: '3rem' }}>
          <h1 style={{ 
            fontSize: '2.8rem', 
            fontWeight: '700', 
            marginBottom: '0.5rem',
            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)'
          }}>
            {locationData.location} Administration
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            opacity: '0.95', 
            margin: '0.5rem 0',
            fontWeight: '500'
          }}>
            Government of {locationData.state} | {locationData.type === 'city' ? 'Urban Development Authority' : 'Rural Development Office'}
          </p>
          <p style={{ 
            fontSize: '1rem', 
            opacity: '0.85', 
            margin: 0,
            fontStyle: 'italic'
          }}>
            {user?.username ? `Welcome, ${user.username} |` : 'Welcome, Officer |'} 
            {' '}{user?.role} - {user?.department}
          </p>
        </div>
      </div>

      {/* Key Statistics Dashboard */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        {/* Location Information Card */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '2rem', 
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: '1px solid #e2e8f0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '4px',
            background: 'linear-gradient(90deg, #ff9933 0%, #ffffff 50%, #138808 100%)'
          }}></div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '1rem',
              fontSize: '20px'
            }}>
              📍
            </div>
            <h3 style={{ 
              color: '#1f2937', 
              margin: 0, 
              fontSize: '20px',
              fontWeight: '700'
            }}>
              Location Overview
            </h3>
          </div>
          <div style={{ color: '#4b5563', lineHeight: '1.6' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ fontWeight: '600' }}>Population:</span>
              <span style={{ color: '#1f2937', fontWeight: '700' }}>{locationData.population.toLocaleString()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ fontWeight: '600' }}>Area:</span>
              <span style={{ color: '#1f2937', fontWeight: '700' }}>{locationData.area} sq km</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ fontWeight: '600' }}>Classification:</span>
              <span style={{ 
                color: 'white', 
                background: locationData.type === 'city' ? '#3b82f6' : '#10b981',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '700',
                textTransform: 'uppercase'
              }}>
                {locationData.type === 'city' ? 'Urban Zone' : 'Rural Zone'}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: '600' }}>State:</span>
              <span style={{ color: '#1f2937', fontWeight: '700' }}>{locationData.state}</span>
            </div>
          </div>
        </div>

        {/* Reports Management Card */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '2rem', 
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: '1px solid #e2e8f0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '4px',
            background: 'linear-gradient(90deg, #10b981, #059669)'
          }}></div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'linear-gradient(135deg, #10b981, #059669)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '1rem',
              fontSize: '20px'
            }}>
              📊
            </div>
            <h3 style={{ 
              color: '#1f2937', 
              margin: 0, 
              fontSize: '20px',
              fontWeight: '700'
            }}>
              Citizen Reports
            </h3>
          </div>
          <div style={{ color: '#4b5563', lineHeight: '1.6' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ fontWeight: '600' }}>Total Reports:</span>
              <span style={{ color: '#1f2937', fontWeight: '700', fontSize: '18px' }}>{locationData.totalReports}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ fontWeight: '600' }}>Pending:</span>
              <span style={{ 
                color: 'white',
                background: '#f59e0b',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '700'
              }}>
                {locationData.pendingReports}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ fontWeight: '600' }}>Resolved:</span>
              <span style={{ 
                color: 'white',
                background: '#10b981',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '700'
              }}>
                {locationData.resolvedReports}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: '600' }}>Success Rate:</span>
              <span style={{ 
                color: '#1f2937', 
                fontWeight: '700',
                fontSize: '18px'
              }}>
                {Math.round((locationData.resolvedReports / locationData.totalReports) * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Department Management and Activities */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', 
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        {/* Department Status */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '2rem', 
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: '1px solid #e2e8f0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '4px',
            background: 'linear-gradient(90deg, #f59e0b, #d97706)'
          }}></div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '1rem',
              fontSize: '20px'
            }}>
              🏢
            </div>
            <h3 style={{ 
              color: '#1f2937', 
              margin: 0, 
              fontSize: '20px',
              fontWeight: '700'
            }}>
              Department Operations
            </h3>
          </div>
          <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
            {locationData.departments.map((dept, index) => {
              const operations = dept.operations || [];
              const doneOperations = operations.filter(op => op.status === 'done').length;
              const pendingOperations = operations.filter(op => op.status === 'pending').length;
              const totalOperations = operations.length;
              
              return (
                <div key={index} style={{ 
                  padding: '16px',
                  borderBottom: index < locationData.departments.length - 1 ? '1px solid #f1f5f9' : 'none',
                  backgroundColor: index % 2 === 0 ? '#fafbfc' : 'white',
                  borderRadius: '8px',
                  marginBottom: '8px'
                }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    marginBottom: '12px'
                  }}>
                    <div style={{ flex: 1 }}>
                      <p style={{ 
                        margin: 0, 
                        fontWeight: '700', 
                        color: '#1f2937',
                        fontSize: '16px',
                        marginBottom: '4px'
                      }}>
                        {dept.name}
                      </p>
                      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                        <span style={{ 
                          fontSize: '14px', 
                          color: '#6b7280',
                          fontWeight: '600'
                        }}>
                          👥 {dept.staff} Staff
                        </span>
                        <span style={{ 
                          fontSize: '14px', 
                          color: '#6b7280',
                          fontWeight: '600'
                        }}>
                          📈 {dept.efficiency}
                        </span>
                      </div>
                    </div>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}>
                      <span style={{
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '700',
                        backgroundColor: dept.active ? '#dcfce7' : '#fee2e2',
                        color: dept.active ? '#166534' : '#dc2626',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                      }}>
                        {dept.active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                  
                  {/* Operations Status Display */}
                  <div style={{
                    background: '#f8fafc',
                    borderRadius: '8px',
                    padding: '12px',
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '8px'
                    }}>
                      <span style={{
                        fontSize: '14px',
                        fontWeight: '600',
                        color: '#374151'
                      }}>
                        Operations Status
                      </span>
                      <span style={{
                        fontSize: '12px',
                        color: '#6b7280',
                        fontWeight: '500'
                      }}>
                        {totalOperations} Total
                      </span>
                    </div>
                    
                    <div style={{
                      display: 'flex',
                      gap: '12px',
                      alignItems: 'center'
                    }}>
                      {/* Done Operations */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        flex: 1
                      }}>
                        <div style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          backgroundColor: '#10b981'
                        }}></div>
                        <span style={{
                          fontSize: '13px',
                          fontWeight: '600',
                          color: '#059669'
                        }}>
                          {doneOperations} Done
                        </span>
                      </div>
                      
                      {/* Pending Operations */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        flex: 1
                      }}>
                        <div style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          backgroundColor: '#f59e0b'
                        }}></div>
                        <span style={{
                          fontSize: '13px',
                          fontWeight: '600',
                          color: '#d97706'
                        }}>
                          {pendingOperations} Pending
                        </span>
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div style={{
                      marginTop: '10px',
                      background: '#e5e7eb',
                      borderRadius: '4px',
                      height: '6px',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        width: totalOperations > 0 ? `${(doneOperations / totalOperations) * 100}%` : '0%',
                        height: '100%',
                        background: 'linear-gradient(90deg, #10b981, #059669)',
                        transition: 'width 0.3s ease'
                      }}></div>
                    </div>
                    
                    <div style={{
                      marginTop: '6px',
                      textAlign: 'center'
                    }}>
                      <span style={{
                        fontSize: '11px',
                        color: '#6b7280',
                        fontWeight: '500'
                      }}>
                        {totalOperations > 0 ? Math.round((doneOperations / totalOperations) * 100) : 0}% Complete
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Government Activities */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '2rem', 
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: '1px solid #e2e8f0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '4px',
            background: 'linear-gradient(90deg, #ef4444, #dc2626)'
          }}></div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'linear-gradient(135deg, #ef4444, #dc2626)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '1rem',
              fontSize: '20px'
            }}>
              📋
            </div>
            <h3 style={{ 
              color: '#1f2937', 
              margin: 0, 
              fontSize: '20px',
              fontWeight: '700'
            }}>
              Recent Activities
            </h3>
          </div>
          <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
            {locationData.recentActivities.map((activity) => (
              <div key={activity.id} style={{ 
                padding: '16px',
                borderBottom: activity.id < locationData.recentActivities.length ? '1px solid #f1f5f9' : 'none',
                backgroundColor: activity.id % 2 === 0 ? '#fafbfc' : 'white',
                borderRadius: '8px',
                marginBottom: '8px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <p style={{ 
                    margin: 0, 
                    fontWeight: '700', 
                    color: '#1f2937', 
                    flex: 1,
                    fontSize: '15px',
                    lineHeight: '1.4'
                  }}>
                    {activity.title}
                  </p>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span style={{
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '11px',
                      fontWeight: '700',
                      backgroundColor: activity.status === 'completed' ? '#dcfce7' : '#fef3c7',
                      color: activity.status === 'completed' ? '#166534' : '#92400e',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px'
                    }}>
                      {activity.status}
                    </span>
                    <span style={{
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '11px',
                      fontWeight: '700',
                      backgroundColor: activity.priority === 'high' ? '#fee2e2' : 
                                      activity.priority === 'medium' ? '#fef3c7' : '#f0f9ff',
                      color: activity.priority === 'high' ? '#dc2626' : 
                             activity.priority === 'medium' ? '#d97706' : '#2563eb',
                      textTransform: 'uppercase'
                    }}>
                      {activity.priority}
                    </span>
                  </div>
                </div>
                <p style={{ 
                  margin: 0, 
                  fontSize: '13px', 
                  color: '#6b7280',
                  fontWeight: '600'
                }}>
                  🕒 {activity.time}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Public Services and Quick Actions */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', 
        gap: '2rem'
      }}>
        {/* Local Government Services */}
        <div style={{ 
          background: 'white', 
          borderRadius: '12px', 
          padding: '2rem', 
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          border: '1px solid #e2e8f0',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '4px',
            background: 'linear-gradient(90deg, #06b6d4, #0891b2)'
          }}></div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'linear-gradient(135deg, #06b6d4, #0891b2)',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '1rem',
              fontSize: '20px'
            }}>
              🏛️
            </div>
            <h3 style={{ 
              color: '#1f2937', 
              margin: 0, 
              fontSize: '20px',
              fontWeight: '700'
            }}>
              Public Services
            </h3>
          </div>
          <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {locationData.localServices.map((service, index) => (
              <div key={index} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '16px',
                borderBottom: index < locationData.localServices.length - 1 ? '1px solid #f1f5f9' : 'none',
                backgroundColor: index % 2 === 0 ? '#fafbfc' : 'white',
                borderRadius: '8px',
                marginBottom: '8px'
              }}>
                <div style={{ flex: 1 }}>
                  <p style={{ 
                    margin: 0, 
                    fontWeight: '700', 
                    color: '#1f2937',
                    fontSize: '16px',
                    marginBottom: '4px'
                  }}>
                    {service.name}
                  </p>
                  <p style={{ 
                    margin: 0, 
                    fontSize: '14px', 
                    color: '#6b7280',
                    fontWeight: '600'
                  }}>
                    📞 {service.contact}
                  </p>
                  <p style={{ 
                    margin: '4px 0 0 0', 
                    fontSize: '12px', 
                    color: '#9ca3af',
                    fontStyle: 'italic'
                  }}>
                    Last updated: {service.lastUpdated}
                  </p>
                </div>
                <span style={{
                  padding: '6px 14px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '700',
                  backgroundColor: service.status === 'operational' ? '#dcfce7' : '#fef3c7',
                  color: service.status === 'operational' ? '#166534' : '#92400e',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  {service.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default LocationSpecificDashboard;