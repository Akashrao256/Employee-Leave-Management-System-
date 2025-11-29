import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import EmployeeDashboard from './pages/employee/Dashboard';
import ApplyLeave from './pages/employee/ApplyLeave';
import MyRequests from './pages/employee/MyRequests';
import Profile from './pages/employee/Profile';
import ManagerDashboard from './pages/manager/Dashboard';
import PendingRequests from './pages/manager/PendingRequests';
import AllRequests from './pages/manager/AllRequests';
import Layout from './components/Layout';

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to={user?.role === 'manager' ? '/manager/dashboard' : '/dashboard'} />;
  }
  
  return children;
};

function App() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  return (
    <Routes>
      <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to={user?.role === 'manager' ? '/manager/dashboard' : '/dashboard'} />} />
      <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to={user?.role === 'manager' ? '/manager/dashboard' : '/dashboard'} />} />
      
      <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
        <Route path="dashboard" element={<PrivateRoute allowedRoles={['employee']}><EmployeeDashboard /></PrivateRoute>} />
        <Route path="apply-leave" element={<PrivateRoute allowedRoles={['employee']}><ApplyLeave /></PrivateRoute>} />
        <Route path="my-requests" element={<PrivateRoute allowedRoles={['employee']}><MyRequests /></PrivateRoute>} />
        <Route path="profile" element={<PrivateRoute allowedRoles={['employee']}><Profile /></PrivateRoute>} />
      </Route>

      <Route path="/manager" element={<PrivateRoute><Layout /></PrivateRoute>}>
        <Route path="dashboard" element={<PrivateRoute allowedRoles={['manager']}><ManagerDashboard /></PrivateRoute>} />
        <Route path="pending-requests" element={<PrivateRoute allowedRoles={['manager']}><PendingRequests /></PrivateRoute>} />
        <Route path="all-requests" element={<PrivateRoute allowedRoles={['manager']}><AllRequests /></PrivateRoute>} />
      </Route>

      <Route path="*" element={<Navigate to={isAuthenticated ? (user?.role === 'manager' ? '/manager/dashboard' : '/dashboard') : '/login'} />} />
    </Routes>
  );
}

export default App;

