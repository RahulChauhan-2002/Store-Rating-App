import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getCurrentUser } from './store/slices/authSlice';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Layout from './components/layout/Layout';
import LoadingSpinner from './components/common/LoadingSpinner';

// Page imports
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import HomePage from './pages/HomePage';
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagement from './pages/admin/UserManagement';
import StoreManagement from './pages/admin/StoreManagement';
import UserDashboard from './pages/user/UserDashboard';
import StoreList from './pages/user/StoreList';
import Profile from './pages/user/Profile';
import StoreOwnerDashboard from './pages/store-owner/StoreOwnerDashboard';

const App = () => {
  const dispatch = useDispatch();
  const { loading, token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, token]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          {/* Protected Routes */}
          <Route path="/" element={
            <ProtectedRoute>
              <Layout>
                <HomePage />
              </Layout>
            </ProtectedRoute>
          } />
          
          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute requiredRole="system_admin">
              <Layout>
                <AdminDashboard />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/admin/users" element={
            <ProtectedRoute requiredRole="system_admin">
              <Layout>
                <UserManagement />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/admin/stores" element={
            <ProtectedRoute requiredRole="system_admin">
              <Layout>
                <StoreManagement />
              </Layout>
            </ProtectedRoute>
          } />
          
          {/* Normal User Routes */}
          <Route path="/user/dashboard" element={
            <ProtectedRoute requiredRole="normal_user">
              <Layout>
                <UserDashboard />
              </Layout>
            </ProtectedRoute>
          } />
          
          <Route path="/stores" element={
            <ProtectedRoute requiredRole="normal_user">
              <Layout>
                <StoreList />
              </Layout>
            </ProtectedRoute>
          } />
          
          {/* Store Owner Routes */}
          <Route path="/store-owner/dashboard" element={
            <ProtectedRoute requiredRole="store_owner">
              <Layout>
                <StoreOwnerDashboard />
              </Layout>
            </ProtectedRoute>
          } />
          
          {/* Common Routes */}
          <Route path="/profile" element={
            <ProtectedRoute>
              <Layout>
                <Profile />
              </Layout>
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
