import React, { useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout, getMe } from '../store/slices/authSlice';
import './Layout.css';

const Layout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated && !user) {
      dispatch(getMe());
    }
  }, [dispatch, isAuthenticated, user]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const isManager = user?.role === 'manager';
  const basePath = isManager ? '/manager' : '';

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="nav-container">
          <h2 className="nav-logo">Leave Management</h2>
          <div className="nav-menu">
            {isManager ? (
              <>
                <Link to="/manager/dashboard" className={location.pathname === '/manager/dashboard' ? 'active' : ''}>
                  Dashboard
                </Link>
                <Link to="/manager/pending-requests" className={location.pathname === '/manager/pending-requests' ? 'active' : ''}>
                  Pending Requests
                </Link>
                <Link to="/manager/all-requests" className={location.pathname === '/manager/all-requests' ? 'active' : ''}>
                  All Requests
                </Link>
              </>
            ) : (
              <>
                <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>
                  Dashboard
                </Link>
                <Link to="/apply-leave" className={location.pathname === '/apply-leave' ? 'active' : ''}>
                  Apply Leave
                </Link>
                <Link to="/my-requests" className={location.pathname === '/my-requests' ? 'active' : ''}>
                  My Requests
                </Link>
                <Link to="/profile" className={location.pathname === '/profile' ? 'active' : ''}>
                  Profile
                </Link>
              </>
            )}
            <div className="user-info">
              <span className="user-name">{user?.name}</span>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
          </div>
        </div>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;

