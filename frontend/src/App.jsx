import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Transfer from './pages/Transfer';
import Transactions from './pages/Transactions';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';


const ProtectedRoute = ({ children, roleRequired }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roleRequired && user.role !== roleRequired) {
    return <Navigate to={user.role === 'ROLE_ADMIN' ? '/admin/dashboard' : '/dashboard'} replace />;
  }

  return children;
};

function AppRoutes() {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading application...</div>;

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to={user.role === 'ROLE_ADMIN' ? '/admin/dashboard' : '/dashboard'} replace /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to={user.role === 'ROLE_ADMIN' ? '/admin/dashboard' : '/dashboard'} replace /> : <Register />} />
      
      <Route element={<Layout />}>
        {/* Customer Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute roleRequired="ROLE_CUSTOMER">
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/transfer" element={
          <ProtectedRoute roleRequired="ROLE_CUSTOMER">
            <Transfer />
          </ProtectedRoute>
        } />
        <Route path="/transactions" element={
          <ProtectedRoute roleRequired="ROLE_CUSTOMER">
            <Transactions />
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute roleRequired="ROLE_CUSTOMER">
            <Profile />
          </ProtectedRoute>
        } />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={
          <ProtectedRoute roleRequired="ROLE_ADMIN">
            <AdminDashboard />
          </ProtectedRoute>
        } />
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
