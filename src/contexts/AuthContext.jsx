import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { appwriteService } from '../services/appwriteService';

/**
 * Auth Context
 */
const AuthContext = createContext(null);

/**
 * Auth Provider  
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for stored auth on mount and verify with Appwrite
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    setIsLoading(true);
    try {
      // First check localStorage for quick UI response
      const storedUser = localStorage.getItem('govUser');
      console.log('AuthContext - storedUser from localStorage:', storedUser); // Debug log
      if (storedUser) {
        try {
          const parsedUser = JSON.parse(storedUser);
          console.log('AuthContext - parsedUser:', parsedUser); // Debug log
          setUser(parsedUser);
        } catch (error) {
          console.error('Error parsing stored user:', error);
          localStorage.removeItem('govUser');
        }
      }

      // Then verify with Appwrite backend
      const currentUser = await appwriteService.getCurrentUser();
      console.log('AuthContext - currentUser from Appwrite:', currentUser); // Debug log
      if (currentUser) {
        const userData = {
          $id: currentUser.$id,
          username: currentUser.name,
          email: currentUser.email,
          department: currentUser.prefs?.department,
          role: currentUser.prefs?.role,
          state: currentUser.prefs?.state,
          location: currentUser.prefs?.location,
          locationType: currentUser.prefs?.locationType,
          permissions: currentUser.labels || []
        };
        setUser(userData);
        localStorage.setItem('govUser', JSON.stringify(userData));
      } else {
        // No valid session, clear local storage
        setUser(null);
        localStorage.removeItem('govUser');
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      // Keep local user if backend is unreachable
    } finally {
      setIsLoading(false);
    }
  };

  const login = useCallback(async (loginData) => {
    try {
      setIsLoading(true);
      
      // Handle both old (email, password) and new (form data) login formats
      if (typeof loginData === 'string') {
        // Old format: login(email, password) - this would be the second parameter
        const email = loginData;
        const password = arguments[1];
        const appwriteUser = await appwriteService.login(email, password);
        
        const userData = {
          $id: appwriteUser.$id,
          username: appwriteUser.name,
          email: appwriteUser.email,
          department: appwriteUser.prefs?.department,
          role: appwriteUser.prefs?.role,
          state: appwriteUser.prefs?.state,
          location: appwriteUser.prefs?.location,
          locationType: appwriteUser.prefs?.locationType,
          permissions: appwriteUser.labels || []
        };

        setUser(userData);
        localStorage.setItem('govUser', JSON.stringify(userData));
        return { success: true, user: userData };
      } else {
        // New format: login(formData) - handle form data from EnhancedGovernmentLogin
        const userData = {
          username: loginData.username,
          department: loginData.department,
          role: loginData.role,
          state: loginData.state,
          location: loginData.location,
          locationType: loginData.locationType,
          email: `${loginData.username}@gov.in`, // Generate email for consistency
          permissions: []
        };

        console.log('AuthContext - Setting user data from form:', userData);
        setUser(userData);
        console.log('AuthContext - User state after setUser:', userData); // Debug log
        localStorage.setItem('govUser', JSON.stringify(userData));
        console.log('AuthContext - Stored to localStorage:', JSON.stringify(userData)); // Debug log
        return { success: true, user: userData };
      }
    } catch (error) {
      console.error('Login failed:', error);
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await appwriteService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
    setUser(null);
    localStorage.removeItem('govUser');
  }, []);

  const hasPermission = useMemo(() => 
    (permission) => user?.permissions?.includes(permission) || false,
    [user?.permissions]
  );

  const value = useMemo(() => ({
    user,
    isLoading,
    login,
    logout,
    hasPermission,
    isAuthenticated: !!user
  }), [user, isLoading, login, logout, hasPermission]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Auth Hook
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};