import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import { SuperAdminRoute } from './SuperAdminRoute';

// Layouts
import AdminLayout from '../components/layout/AdminLayout';
import SuperAdminLayout from '../components/layout/SuperAdminLayout';

// Pages
import GovernmentLogin from '../pages/EnhancedGovernmentLogin';
import DashboardPage from '../features/dashboard/pages/DashboardPage';
import ReportListPage from '../features/reports/pages/ReportListPage';
import ManageUserPage from '../features/userManagement/pages/ManageUserPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />
  },
  {
    path: '/login',
    element: <GovernmentLogin />
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <AdminLayout>
          <DashboardPage />
        </AdminLayout>
      </ProtectedRoute>
    )
  },
  {
    path: '/reports',
    element: (
      <ProtectedRoute>
        <AdminLayout>
          <ReportListPage />
        </AdminLayout>
      </ProtectedRoute>
    )
  },
  {
    path: '/users',
    element: (
      <SuperAdminRoute>
        <SuperAdminLayout>
          <ManageUserPage />
        </SuperAdminLayout>
      </SuperAdminRoute>
    )
  }
]);