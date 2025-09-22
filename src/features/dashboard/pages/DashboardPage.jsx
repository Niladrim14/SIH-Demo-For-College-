import React, { useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div style={{ padding: '2rem', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
      {/* Just show basic user info without welcome banner */}
      <div style={{ background: 'white', borderRadius: '10px', padding: '1.5rem', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', marginBottom: '2rem' }}>
        <h3 style={{ color: '#1f2937', marginBottom: '1rem' }}>User Information</h3>
        <div style={{ color: '#6b7280' }}>
          <p><strong>Department:</strong> {user?.department || 'Not specified'}</p>
          <p><strong>Role:</strong> {user?.role || 'Not specified'}</p>
          <p><strong>State:</strong> {user?.state || 'Not specified'}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
